<template>
  <page-card border class="scattered-small-work-page">
    <div class="m-page-head">
      <div class="m-breadcrumb">
        <span class="m-breadcrumb__parent">作业管理</span>

        <span class="m-breadcrumb__sep">/</span>

        <span class="m-breadcrumb__current">零星小散作业</span>
      </div>

      <div class="m-tab-bar">
        <button
          v-for="tab in primaryTabList"
          :key="tab.key"
          type="button"
          class="m-tab-bar__item"
          :class="{ 'is-active': primaryTab === tab.key }"
          @click="handlePrimaryTabClick(tab.key)"
        >
          {{ tab.label }}({{ primaryTabCounts[tab.key] }})
        </button>
      </div>

      <div class="m-status-bar">
        <button
          v-for="tab in statusTabList"
          :key="tab.key"
          type="button"
          class="m-status-bar__item"
          :class="{ 'is-active': statusTab === tab.key }"
          @click="handleStatusTabClick(tab.key)"
        >
          {{ tab.label }}({{ statusTabCounts[tab.key] }})
        </button>
      </div>
    </div>

    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :table-index="true"
      index-lable="序号"
      size="small"
    >
      <template #search>
        <el-input
          v-model="searchForm.keyword"
          placeholder="支持编号、人员、单位搜索"
          clearable
          prefix-icon="el-icon-search"
          class="f-keyword-input"
          @keyup.enter.native="handleSearch"
        />

        <div class="f-search-actions">
          <el-button type="primary" icon="el-icon-plus" @click="handleApply"
            >申请作业票</el-button
          >

          <el-button
            type="primary"
            plain
            icon="el-icon-upload2"
            @click="handleBatchImport"
            >批量导入</el-button
          >
        </div>
      </template>

      <template #workType="{ row }">
        <el-tag v-if="row.workType" size="mini" type="success" effect="plain">{{
          row.workType
        }}</el-tag>

        <span v-else class="u-empty-text">--</span>
      </template>

      <template #workLevel="{ row }">
        <span v-if="row.workLevel" class="u-level-tag">{{
          row.workLevel
        }}</span>

        <span v-else class="u-empty-text">--</span>
      </template>

      <template #chargePersonUnit="{ row }">
        <span v-if="row.chargePerson || row.workUnit">
          {{ row.chargePerson
          }}<template v-if="row.chargePerson && row.workUnit"> / </template
          >{{ row.workUnit }}
        </span>

        <span v-else class="u-empty-text">--</span>
      </template>

      <template #planTime="{ row }">
        <div v-if="row.planStartTime || row.planEndTime" class="m-plan-time">
          <div v-if="row.planStartTime" class="m-plan-time__row">
            <span class="u-time-tag is-start">起</span>

            <span>{{ row.planStartTime }}</span>
          </div>

          <div v-if="row.planEndTime" class="m-plan-time__row">
            <span class="u-time-tag is-end">末</span>

            <span>{{ row.planEndTime }}</span>
          </div>
        </div>

        <span v-else class="u-empty-text">--</span>
      </template>

      <template #workProgress="{ row }">
        <span
          v-if="row.workProgress"
          class="u-status-tag"
          :style="getWorkProgressStyle(row.workProgress)"
        >
          {{ row.workProgress }}
        </span>

        <span v-else class="u-empty-text">--</span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="380" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >作业详情</el-button
            >

            <el-button type="text" size="small" @click="handleTicket(scope.row)"
              >作业票</el-button
            >

            <el-button
              type="text"
              size="small"
              class="u-danger-text"
              @click="handleDelete(scope.row)"
              >删除</el-button
            >

            <el-button
              type="text"
              size="small"
              @click="handleSupervision(scope.row)"
              >监护记录</el-button
            >

            <el-button
              type="text"
              size="small"
              :disabled="!scope.row.monitorEnabled"
              @click="handleMonitor(scope.row)"
            >
              实时/回放监控
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  PRIMARY_TAB_LIST,
  STATUS_TAB_LIST,
  loadWorkList,
  removeWork,
  getWorkProgressStyle
} from "./mock/scattered-small-work-mock";

export default {
  name: "PhEhsWorkScatteredSmallWork",

  data() {
    return {
      primaryTab: "applied",

      statusTab: "completed",

      primaryTabList: PRIMARY_TAB_LIST,

      statusTabList: STATUS_TAB_LIST,

      allData: [],

      tableData: [],

      tableLoading: false,

      searchForm: { keyword: "" },

      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },

      pageProps: { total: 0, currentPage: 1, pageSize: 10 },

      tableProps: [
        {
          prop: "ticketNo",
          label: "作业票编号",
          attrs: { minWidth: 140, fixed: "left" }
        },

        {
          prop: "workType",
          label: "作业类型",
          attrs: { minWidth: 100, align: "center" },
          slot: true
        },

        {
          prop: "workLevel",
          label: "作业等级",
          attrs: { minWidth: 90, align: "center" },
          slot: true
        },

        {
          prop: "workContent",
          label: "作业内容",
          attrs: { minWidth: 180, showOverflowTooltip: true }
        },

        {
          prop: "chargePersonUnit",
          label: "负责人/作业单位",
          attrs: { minWidth: 160, showOverflowTooltip: true },
          slot: true
        },

        {
          prop: "planTime",
          label: "计划时间",
          attrs: { minWidth: 170 },
          slot: true
        },

        {
          prop: "workLocation",
          label: "作业所在单位",
          attrs: { minWidth: 120, showOverflowTooltip: true }
        },

        {
          prop: "workProgress",
          label: "作业进度",
          attrs: { minWidth: 100, align: "center" },
          slot: true
        },

        { prop: "applyTime", label: "申请时间", attrs: { minWidth: 150 } },

        {
          prop: "pendingHandler",
          label: "待处理人",
          attrs: { minWidth: 100, showOverflowTooltip: true }
        }
      ]
    };
  },

  computed: {
    primaryTabCounts() {
      const counts = {};

      this.primaryTabList.forEach(tab => {
        counts[tab.key] =
          tab.key === "all"
            ? this.allData.length
            : this.allData.filter(item => item.primaryTab === tab.key).length;
      });

      return counts;
    },

    statusTabCounts() {
      const base = this.allData.filter(
        item => this.primaryTab === "all" || item.primaryTab === this.primaryTab
      );

      const counts = {};

      this.statusTabList.forEach(tab => {
        counts[tab.key] = base.filter(
          item => item.statusTab === tab.key
        ).length;
      });

      return counts;
    }
  },

  mounted() {
    this.loadList();
  },

  activated() {
    this.loadList();
  },

  methods: {
    getWorkProgressStyle,

    loadList() {
      this.allData = loadWorkList();

      this.handleSearch();
    },

    handlePrimaryTabClick(key) {
      if (this.primaryTab === key) return;

      this.primaryTab = key;

      this.statusTab = "applying";

      this.pageProps.currentPage = 1;

      this.handleSearch();
    },

    handleStatusTabClick(key) {
      if (this.statusTab === key) return;

      this.statusTab = key;

      this.pageProps.currentPage = 1;

      this.handleSearch();
    },

    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();

      return this.allData.filter(row => {
        const matchPrimary =
          this.primaryTab === "all" || row.primaryTab === this.primaryTab;

        const matchStatus = row.statusTab === this.statusTab;

        const fields = [
          row.ticketNo,

          row.workType,

          row.workLevel,

          row.workContent,

          row.chargePerson,

          row.workUnit,

          row.workLocation,

          row.pendingHandler,

          row.applicant
        ];

        const matchKw =
          !kw ||
          fields.some(v =>
            String(v || "")
              .toLowerCase()
              .includes(kw)
          );

        return matchPrimary && matchStatus && matchKw;
      });
    },

    handleSearch() {
      this.tableLoading = true;

      const list = this.getFilteredList();

      this.pageProps.total = list.length;

      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;

      this.tableData = list.slice(start, start + this.pageProps.pageSize);

      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },

    handleApply() {
      this.$router.push({ name: "PingHuEhsWorkScatteredSmallApply" });
    },

    handleBatchImport() {
      this.$message.success("批量导入成功（mock）");

      this.loadList();
    },

    handleDetail(row) {
      this.$router.push({
        name: "PingHuEhsWorkScatteredSmallDetail",
        params: { id: row.id }
      });
    },

    handleTicket(row) {
      this.$router.push({
        name: "PingHuEhsWorkScatteredSmallTicket",
        params: { id: row.id }
      });
    },

    handleDelete(row) {
      this.$confirm(`确认删除作业票「${row.ticketNo}」？`, "提示", {
        type: "warning"
      })

        .then(() => {
          removeWork(row.id);

          this.loadList();

          this.$message.success("删除成功");
        })

        .catch(() => {});
    },

    handleSupervision(row) {
      this.$router.push({
        name: "PingHuEhsWorkScatteredSmallDetail",

        params: { id: row.id },

        query: { tab: "supervision" }
      });
    },

    handleMonitor(row) {
      if (!row.monitorEnabled) return;

      this.$message.info(`查看监控：${row.ticketNo}（mock）`);
    }
  }
};
</script>

<style lang="scss" scoped>
.scattered-small-work-page {
  ::v-deep .page-card__content {
    padding-top: 0;
  }

  .m-page-head {
    margin: -4px 0 16px;
  }

  .m-breadcrumb {
    margin-bottom: 12px;

    font-size: 13px;

    .m-breadcrumb__parent {
      color: #606266;
    }

    .m-breadcrumb__sep {
      margin: 0 6px;
      color: #c0c4cc;
    }

    .m-breadcrumb__current {
      color: #303133;
      font-weight: 500;
    }
  }

  .m-tab-bar {
    display: flex;

    overflow: hidden;

    .m-tab-bar__item {
      flex: 1;

      min-width: 120px;

      height: 40px;

      border: none;

      cursor: pointer;

      font-size: 14px;

      color: #606266;

      background: #e8eef5;

      &:not(:last-child) {
        border-right: 1px solid #dce4ed;
      }

      &.is-active {
        color: #fff;
        font-weight: 500;
        background: #20b2aa;
      }
    }
  }

  .m-status-bar {
    display: flex;

    flex-wrap: wrap;

    gap: 8px;

    margin-top: 12px;

    .m-status-bar__item {
      height: 32px;

      padding: 0 16px;

      border: 1px solid #dcdfe6;

      border-radius: 4px;

      background: #fff;

      cursor: pointer;

      font-size: 13px;

      &.is-active {
        color: #fff;
        border-color: #20b2aa;
        background: #20b2aa;
      }
    }
  }

  .f-keyword-input {
    width: 280px;
  }

  .f-search-actions {
    margin-left: auto;
    display: inline-flex;
    gap: 8px;
  }

  .m-plan-time__row {
    display: flex;
    align-items: center;
    line-height: 22px;
    font-size: 13px;
  }

  .u-time-tag {
    width: 18px;

    height: 18px;

    margin-right: 6px;

    border-radius: 2px;

    font-size: 12px;

    line-height: 18px;

    text-align: center;

    color: #fff;

    &.is-start {
      background: #67c23a;
    }

    &.is-end {
      background: #f56c6c;
    }
  }

  .u-level-tag {
    padding: 2px 8px;

    font-size: 12px;

    color: #20b2aa;

    background: #e8f8f6;

    border: 1px solid #a8e6df;

    border-radius: 2px;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  .u-empty-text {
    color: #c0c4cc;
  }

  .u-danger-text {
    color: #f56c6c !important;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
