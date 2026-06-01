<template>
  <page-card :title="$route.meta.title" border class="hazard-list-page">
    <template #header>
      <el-date-picker
        v-model="dateRange"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        value-format="yyyy-MM-dd"
        size="small"
        class="m-date-range"
        @change="handleSearch"
      />
    </template>

    <div class="m-stat-cards">
      <div
        v-for="card in statCards"
        :key="card.key"
        class="m-stat-card"
        :class="{ 'is-clickable': card.status }"
        @click="handleStatCardClick(card)"
      >
        <div class="m-stat-card__label">{{ card.label }}</div>
        <div class="m-stat-card__value" :style="{ color: card.color }">
          {{ card.count }}
        </div>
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
      :selected="selected"
      :table-index="true"
      index-lable="序号"
      size="small"
      @selection-change="handleSelectionChange"
    >
      <template #search>
        <el-input
          v-model="searchForm.keyword"
          placeholder="隐患编号/隐患名称/区域/部门/整改责任人"
          clearable
          prefix-icon="el-icon-search"
          class="f-keyword-input"
          @keyup.enter.native="handleSearch"
        />
        <span class="u-search-label">隐患状态：</span>
        <el-select
          v-model="searchForm.hazardStatus"
          clearable
          style="width: 130px"
          @change="handleSearch"
        >
          <el-option
            v-for="item in statusOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <span class="u-search-label">隐患等级：</span>
        <el-select
          v-model="searchForm.hazardLevel"
          clearable
          style="width: 120px"
          @change="handleSearch"
        >
          <el-option label="全部" value="" />
          <el-option label="一般隐患" value="一般隐患" />
          <el-option label="重大隐患" value="重大隐患" />
        </el-select>
        <el-button @click="handleReset">重置</el-button>
        <div class="f-search-actions">
          <el-button icon="el-icon-download" @click="handleExport"
            >导出</el-button
          >
        </div>
      </template>

      <template #multiple>
        <el-button
          size="small"
          :disabled="!selected.length"
          @click="handleBatchDelete"
          >批量删除</el-button
        >
      </template>

      <template #columnBefore>
        <el-table-column type="selection" width="48" fixed="left" />
      </template>

      <template #hazardName="{ row }">
        <span class="u-ellipsis" :title="row.hazardName">{{
          row.hazardName
        }}</span>
      </template>

      <template #hazardLevel="{ row }">
        <span
          class="u-status-tag"
          :class="row.hazardLevel === '重大隐患' ? 'is-major' : ''"
          >{{ row.hazardLevel }}</span
        >
      </template>

      <template #hazardStatus="{ row }">
        <span class="u-status-tag" :style="getStatusStyle(row.hazardStatus)">{{
          row.hazardStatus
        }}</span>
      </template>

      <template #riskLevel="{ row }">
        <span
          v-if="row.riskLevel"
          class="u-risk-dot"
          :style="getRiskStyle(row.riskLevel)"
          >{{ row.riskLevel }}</span
        >
        <span v-else>-</span>
      </template>

      <template #overdueDays="{ row }">
        <span v-if="row.overdueDays > 0" class="u-overdue"
          >{{ row.overdueDays }}天</span
        >
        <span v-else>-</span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >详情</el-button
            >
            <el-divider direction="vertical" />
            <el-button
              type="text"
              size="small"
              @click="handleSupervise(scope.row)"
              >督办</el-button
            >
            <el-divider direction="vertical" />
            <el-button
              type="text"
              size="small"
              class="u-danger-text"
              @click="handleDelete(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  MOCK_HAZARD_LIST,
  MOCK_HAZARD_STAT_SUMMARY,
  HAZARD_LIST_STATUS_OPTIONS
} from "../mock/hazard-list-mock";
import {
  getStatusTagStyle,
  RISK_LEVEL_STYLE
} from "../mock/hazard-governance-constants";

export default {
  name: "PhEhsHazardList",
  data() {
    return {
      tableLoading: false,
      allData: [],
      tableData: [],
      selected: [],
      dateRange: [],
      statusFilter: "",
      searchForm: { keyword: "", hazardStatus: "", hazardLevel: "" },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      pageProps: { total: 0, currentPage: 1, pageSize: 10 },
      statusOptions: HAZARD_LIST_STATUS_OPTIONS
    };
  },
  computed: {
    statCards() {
      const s = MOCK_HAZARD_STAT_SUMMARY;
      return [
        {
          key: "total",
          label: "总计",
          count: s.total,
          color: "#409eff",
          status: ""
        },
        {
          key: "overdue",
          label: "超期未整改",
          count: s.overdue,
          color: "#f56c6c",
          status: "超期"
        },
        {
          key: "pending",
          label: "待整改",
          count: s.pendingRectify,
          color: "#e6a23c",
          status: "待整改"
        },
        {
          key: "rectifying",
          label: "整改中",
          count: s.rectifying,
          color: "#36a3f7",
          status: "整改中"
        },
        {
          key: "accept",
          label: "待验收",
          count: s.pendingAccept,
          color: "#f0a020",
          status: "待验收"
        },
        {
          key: "review",
          label: "待复查",
          count: s.pendingReview,
          color: "#e6c23c",
          status: ""
        },
        {
          key: "closed",
          label: "已整改",
          count: s.closed,
          color: "#67c23a",
          status: "已销项"
        }
      ];
    },
    tableProps() {
      return [
        {
          prop: "hazardCode",
          label: "隐患编号",
          attrs: { minWidth: 140, fixed: "left" }
        },
        {
          prop: "hazardName",
          label: "隐患名称",
          attrs: { minWidth: 180 },
          slot: true
        },
        { prop: "hazardSource", label: "隐患来源", attrs: { minWidth: 100 } },
        {
          prop: "hazardLevel",
          label: "隐患等级",
          attrs: { minWidth: 90, align: "center" },
          slot: true
        },
        { prop: "hazardType", label: "隐患类型", attrs: { minWidth: 90 } },
        { prop: "discoverDate", label: "发现日期", attrs: { minWidth: 150 } },
        { prop: "discoverPerson", label: "发现人", attrs: { minWidth: 80 } },
        {
          prop: "hazardStatus",
          label: "隐患状态",
          attrs: { minWidth: 100, align: "center" },
          slot: true
        },
        {
          prop: "areaName",
          label: "所在区域",
          attrs: { minWidth: 160, showOverflowTooltip: true }
        },
        { prop: "deptName", label: "所属部门", attrs: { minWidth: 100 } },
        {
          prop: "riskPointName",
          label: "关联风险点",
          attrs: { minWidth: 120, showOverflowTooltip: true }
        },
        {
          prop: "riskLevel",
          label: "关联风险等级",
          attrs: { minWidth: 110, align: "center" },
          slot: true
        },
        {
          prop: "rectifyPerson",
          label: "整改责任人",
          attrs: { minWidth: 100 }
        },
        {
          prop: "rectifyDeadline",
          label: "整改期限",
          attrs: { minWidth: 100 }
        },
        {
          prop: "overdueDays",
          label: "超期天数",
          attrs: { minWidth: 80, align: "center" },
          slot: true
        }
      ];
    }
  },
  mounted() {
    this.allData = MOCK_HAZARD_LIST.map(i => ({ ...i }));
    this.handleSearch();
  },
  methods: {
    getStatusStyle: getStatusTagStyle,
    getRiskStyle(level) {
      const s = RISK_LEVEL_STYLE[level];
      return s ? { color: s.color } : {};
    },
    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const [start, end] = this.dateRange || [];
      return this.allData.filter(row => {
        let matchStatus = true;
        if (this.statusFilter === "超期") matchStatus = row.overdueDays > 0;
        else if (this.statusFilter)
          matchStatus = row.hazardStatus === this.statusFilter;
        else if (this.searchForm.hazardStatus)
          matchStatus = row.hazardStatus === this.searchForm.hazardStatus;
        const matchLevel =
          !this.searchForm.hazardLevel ||
          row.hazardLevel === this.searchForm.hazardLevel;
        const matchDate =
          !start ||
          !end ||
          (row.discoverDate >= start && row.discoverDate <= end + " 23:59:59");
        const matchKw =
          !kw ||
          [
            row.hazardCode,
            row.hazardName,
            row.areaName,
            row.deptName,
            row.rectifyPerson
          ].some(v =>
            String(v)
              .toLowerCase()
              .includes(kw)
          );
        return matchStatus && matchLevel && matchDate && matchKw;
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
    handleStatCardClick(card) {
      this.statusFilter =
        card.status && this.statusFilter === card.status ? "" : card.status;
      this.searchForm.hazardStatus =
        this.statusFilter && card.status !== "超期" ? card.status : "";
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    handleReset() {
      this.searchForm = { keyword: "", hazardStatus: "", hazardLevel: "" };
      this.dateRange = [];
      this.statusFilter = "";
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    handleSelectionChange(rows) {
      this.selected = rows || [];
    },
    handleExport() {
      this.$message.success(
        `已筛选 ${this.getFilteredList().length} 条，导出功能待开发`
      );
    },
    handleDetail(row) {
      this.$message.info(`查看隐患「${row.hazardCode}」详情，功能待开发`);
    },
    handleSupervise(row) {
      this.$message.info(`督办隐患「${row.hazardCode}」，功能待开发`);
    },
    handleDelete(row) {
      this.$confirm(`确认删除隐患「${row.hazardCode}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          this.allData = this.allData.filter(i => i.id !== row.id);
          this.handleSearch();
          this.$message.success("删除成功");
        })
        .catch(() => {});
    },
    handleBatchDelete() {
      if (!this.selected.length) return;
      this.$confirm(`确认删除所选 ${this.selected.length} 条？`, "提示", {
        type: "warning"
      })
        .then(() => {
          const ids = this.selected.map(i => i.id);
          this.allData = this.allData.filter(i => !ids.includes(i.id));
          this.selected = [];
          this.handleSearch();
          this.$message.success("删除成功");
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.hazard-list-page {
  .m-date-range {
    width: 280px;
  }
  .m-stat-cards {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
  }
  .m-stat-card {
    flex: 1;
    min-width: 110px;
    padding: 12px 16px;
    border-radius: 4px;
    background: #f8fafc;
    border: 1px solid #e8eef5;
    &.is-clickable {
      cursor: pointer;
      &:hover {
        border-color: #c6e2ff;
      }
    }
    &__label {
      font-size: 13px;
      color: #606266;
      margin-bottom: 8px;
    }
    &__value {
      font-size: 28px;
      font-weight: 600;
    }
  }
  .f-keyword-input {
    width: 360px;
    margin-right: 8px;
  }
  .u-search-label {
    margin: 0 4px 0 8px;
    font-size: 13px;
    color: #606266;
  }
  .f-search-actions {
    margin-left: auto;
    display: inline-flex;
    gap: 8px;
  }
  .u-status-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid #dcdfe6;
    &.is-major {
      color: #f56c6c;
      background: #fef0f0;
      border-color: #fbc4c4;
    }
  }
  .u-overdue {
    color: #f56c6c;
    font-weight: 500;
  }
  .u-danger-text {
    color: #f56c6c;
  }
  .u-ellipsis {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
