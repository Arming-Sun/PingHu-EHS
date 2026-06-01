<template>
  <page-card border class="accident-report-page">
    <div class="m-page-head">
      <div class="m-breadcrumb">
        <span class="m-breadcrumb__parent">事故报告</span>
        <span class="m-breadcrumb__sep">/</span>
        <span class="m-breadcrumb__current">{{ cpBreadcrumbCurrent }}</span>
      </div>
      <div class="m-tab-bar">
        <button
          v-for="tab in tabList"
          :key="tab.key"
          type="button"
          class="m-tab-bar__item"
          :class="{ 'is-active': activeTab === tab.key }"
          @click="handleTabChange(tab.key)"
        >
          {{ tab.label }}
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
        <span class="u-search-label">事故事件名称</span>
        <el-input
          v-model="searchForm.eventName"
          placeholder="请输入内容"
          clearable
          class="f-event-name-input"
          @keyup.enter.native="handleSearch"
        />
        <span class="u-search-label">审批状态</span>
        <el-select
          v-model="searchForm.approvalStatus"
          placeholder="请选择内容"
          clearable
          class="f-approval-select"
          @change="handleSearch"
        >
          <el-option
            v-for="item in approvalStatusOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <span class="u-search-label">发生时间</span>
        <el-date-picker
          v-model="searchForm.occurTimeRange"
          type="datetimerange"
          range-separator="-"
          start-placeholder="请输入开始时间"
          end-placeholder="请输入结束时间"
          value-format="yyyy-MM-dd HH:mm:ss"
          :default-time="['00:00:00', '23:59:59']"
          class="f-date-range"
          @change="handleSearch"
        />
        <div class="f-search-actions">
          <el-button @click="handleGoApproval">事故报告审批</el-button>
          <el-button type="primary" icon="el-icon-plus" @click="handleAdd">{{
            cpAddButtonText
          }}</el-button>
        </div>
      </template>

      <template #eventName="{ row }">
        <span class="u-ellipsis" :title="row.eventName">{{
          row.eventName
        }}</span>
      </template>

      <template #approvalStatus="{ row }">
        <span
          class="u-status-tag"
          :style="getApprovalStatusStyle(row.approvalStatus)"
        >
          {{ row.approvalStatus }}
        </span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >详情</el-button
            >
            <template v-if="canEdit(scope.row)">
              <el-divider direction="vertical" />
              <el-button type="text" size="small" @click="handleEdit(scope.row)"
                >编辑</el-button
              >
            </template>
            <template v-if="canDelete(scope.row)">
              <el-divider direction="vertical" />
              <el-button
                type="text"
                size="small"
                class="u-danger-text"
                @click="handleDelete(scope.row)"
              >
                删除
              </el-button>
            </template>
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  ACCIDENT_REPORT_TAB_LIST,
  APPROVAL_STATUS_OPTIONS,
  loadReportList,
  saveReportList,
  getApprovalStatusStyle
} from "./mock/accident-report-mock";

export default {
  name: "PhEhsEaAccidentReport",
  data() {
    return {
      activeTab: "safety",
      tabList: ACCIDENT_REPORT_TAB_LIST,
      approvalStatusOptions: APPROVAL_STATUS_OPTIONS,
      allData: [],
      tableData: [],
      tableLoading: false,
      searchForm: {
        eventName: "",
        approvalStatus: "",
        occurTimeRange: null
      },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      }
    };
  },
  computed: {
    cpBreadcrumbCurrent() {
      const tab = this.tabList.find(item => item.key === this.activeTab);
      return tab ? tab.label : "安全生产事故";
    },
    cpAddButtonText() {
      return this.activeTab === "nearMiss"
        ? "添加未遂事件"
        : "添加安全生产事故";
    },
    tableProps() {
      return [
        {
          prop: "orgName",
          label: "所属单位",
          attrs: { minWidth: 140, showOverflowTooltip: true }
        },
        {
          prop: "eventName",
          label: "事故事件名称",
          attrs: { minWidth: 200, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "occurTime",
          label: "事故事件发生时间",
          attrs: { minWidth: 160 }
        },
        {
          prop: "eventType",
          label: "事故事件类型",
          attrs: { minWidth: 110, align: "center" }
        },
        {
          prop: "occurParty",
          label: "事故事件发生方",
          attrs: { minWidth: 130, showOverflowTooltip: true }
        },
        {
          prop: "totalLoss",
          label: "总损失",
          attrs: { minWidth: 100, align: "right" }
        },
        {
          prop: "approvalStatus",
          label: "审批状态",
          attrs: { minWidth: 100, align: "center" },
          slot: true
        }
      ];
    }
  },
  mounted() {
    const tab = this.$route.query.tab;
    if (tab && this.tabList.some(item => item.key === tab)) {
      this.activeTab = tab;
    }
    this.allData = loadReportList().map(item => ({ ...item }));
    this.handleSearch();
  },
  methods: {
    getApprovalStatusStyle,
    /**
     * 当前页签数据
     */
    getTabScopedList() {
      return this.allData.filter(item => item.reportType === this.activeTab);
    },
    /**
     * 筛选列表
     */
    getFilteredList() {
      const nameKw = (this.searchForm.eventName || "").trim().toLowerCase();
      const status = this.searchForm.approvalStatus;
      const range = this.searchForm.occurTimeRange || [];
      const [start, end] = range;
      return this.getTabScopedList().filter(row => {
        const matchName =
          !nameKw ||
          String(row.eventName || "")
            .toLowerCase()
            .includes(nameKw);
        const matchStatus = !status || row.approvalStatus === status;
        let matchTime = true;
        if (start && end) {
          matchTime = row.occurTime >= start && row.occurTime <= end;
        }
        return matchName && matchStatus && matchTime;
      });
    },
    /**
     * 查询列表
     */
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
    /**
     * 切换页签
     * @param {string} tabKey - 页签标识
     */
    handleTabChange(tabKey) {
      if (this.activeTab === tabKey) {
        return;
      }
      this.activeTab = tabKey;
      this.searchForm = {
        eventName: "",
        approvalStatus: "",
        occurTimeRange: null
      };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 是否可编辑
     * @param {Object} row - 行数据
     */
    canEdit(row) {
      return ["草稿", "已驳回"].includes(row.approvalStatus);
    },
    /**
     * 是否可删除
     * @param {Object} row - 行数据
     */
    canDelete(row) {
      return row.approvalStatus === "草稿";
    },
    /**
     * 添加事故报告
     */
    /**
     * 跳转事故报告审批
     */
    handleGoApproval() {
      this.$router.push({ name: "PingHuEhsEaAccidentReportApproval" });
    },
    /**
     * 添加事故报告
     */
    handleAdd() {
      if (this.activeTab === "nearMiss") {
        this.$router.push({ name: "PingHuEhsEaNearMissAdd" });
        return;
      }
      this.$router.push({ name: "PingHuEhsEaSafetyAccidentAdd" });
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      if (row.reportType === "nearMiss") {
        this.$router.push({
          name: "PingHuEhsEaNearMissDetail",
          params: { id: String(row.id) }
        });
        return;
      }
      this.$router.push({
        name: "PingHuEhsEaSafetyAccidentDetail",
        params: { id: String(row.id) }
      });
    },
    /**
     * 编辑
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      if (row.reportType === "nearMiss") {
        this.$router.push({
          name: "PingHuEhsEaNearMissEdit",
          params: { id: String(row.id) }
        });
        return;
      }
      this.$router.push({
        name: "PingHuEhsEaSafetyAccidentEdit",
        params: { id: String(row.id) }
      });
    },
    /**
     * 删除
     * @param {Object} row - 行数据
     */
    handleDelete(row) {
      this.$confirm(`确认删除「${row.eventName}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          this.allData = this.allData.filter(item => item.id !== row.id);
          saveReportList(this.allData);
          this.handleSearch();
          this.$message.success("删除成功");
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.accident-report-page {
  ::v-deep .page-card__content {
    padding-top: 0;
  }

  .m-page-head {
    margin: -4px 0 16px;
  }

  .m-breadcrumb {
    margin-bottom: 12px;
    font-size: 13px;
    line-height: 20px;

    &__parent {
      color: #606266;
    }

    &__sep {
      margin: 0 6px;
      color: #c0c4cc;
    }

    &__current {
      color: #303133;
      font-weight: 500;
    }
  }

  .m-tab-bar {
    display: flex;
    border-radius: 4px;
    overflow: hidden;

    &__item {
      min-width: 140px;
      height: 40px;
      padding: 0 20px;
      border: none;
      cursor: pointer;
      font-size: 14px;
      color: #606266;
      background: #e8eef5;
      transition: all 0.2s;

      &:not(:last-child) {
        border-right: 1px solid #dce4ed;
      }

      &.is-active {
        color: #fff;
        font-weight: 500;
        background: #409eff;
      }
    }
  }

  .u-search-label {
    margin: 0 8px 0 0;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  .f-event-name-input {
    width: 180px;
    margin-right: 12px;
  }

  .f-approval-select {
    width: 140px;
    margin-right: 12px;
  }

  .f-date-range {
    width: 380px;
    margin-right: 8px;
  }

  .f-search-actions {
    margin-left: auto;
    display: inline-flex;
    gap: 8px;
  }

  .u-ellipsis {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    vertical-align: middle;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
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
