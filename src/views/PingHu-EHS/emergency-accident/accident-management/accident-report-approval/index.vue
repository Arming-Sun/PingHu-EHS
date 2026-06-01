<template>
  <page-card border class="accident-report-approval-page">
    <div class="m-page-head">
      <div class="m-breadcrumb">
        <span class="m-breadcrumb__parent">事故报告</span>
        <span class="m-breadcrumb__sep">/</span>
        <span class="m-breadcrumb__current">事故报告审批</span>
      </div>
    </div>

    <div class="m-stat-cards">
      <div class="m-stat-card m-stat-card--pending">
        <div class="m-stat-card__label">待我审批</div>
        <div class="m-stat-card__value">{{ stat.pending }}</div>
      </div>
      <div class="m-stat-card m-stat-card--done">
        <div class="m-stat-card__label">我已审批</div>
        <div class="m-stat-card__value">{{ stat.done }}</div>
      </div>
      <div class="m-stat-card">
        <div class="m-stat-card__label">审批记录总数</div>
        <div class="m-stat-card__value">{{ stat.total }}</div>
      </div>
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
        <span
          v-if="tab.key === 'pending' && stat.pending"
          class="u-tab-badge"
          >{{ stat.pending }}</span
        >
      </button>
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
        <span class="u-search-label">报告类型</span>
        <el-select
          v-model="searchForm.reportType"
          placeholder="请选择"
          clearable
          class="f-type-select"
          @change="handleSearch"
        >
          <el-option
            v-for="item in reportTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <span class="u-search-label">事故事件名称</span>
        <el-input
          v-model="searchForm.eventName"
          placeholder="请输入内容"
          clearable
          class="f-event-name-input"
          @keyup.enter.native="handleSearch"
        />
        <el-button @click="handleReset">重置</el-button>
      </template>

      <template #reportTypeLabel="{ row }">
        <el-tag
          size="mini"
          :type="row.reportType === 'safety' ? 'warning' : 'info'"
          effect="plain"
        >
          {{ row.reportTypeLabel }}
        </el-tag>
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
        <el-table-column label="操作" width="160" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button
              v-if="canApprove(scope.row)"
              type="text"
              size="small"
              @click="handleApprove(scope.row)"
            >
              审批
            </el-button>
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >详情</el-button
            >
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  APPROVAL_TAB_LIST,
  REPORT_TYPE_FILTER_OPTIONS,
  getApprovalList,
  filterByApprovalTab,
  calcApprovalStat,
  isPendingApproval
} from "./mock/accident-report-approval-mock";
import { getApprovalStatusStyle } from "../accident-report/mock/accident-report-mock";

export default {
  name: "PhEhsEaAccidentReportApproval",
  data() {
    return {
      activeTab: "pending",
      tabList: APPROVAL_TAB_LIST,
      reportTypeOptions: REPORT_TYPE_FILTER_OPTIONS,
      allData: [],
      tableData: [],
      tableLoading: false,
      stat: { pending: 0, done: 0, total: 0 },
      searchForm: {
        eventName: "",
        reportType: ""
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
    tableProps() {
      return [
        {
          prop: "reportCode",
          label: "报告编号",
          attrs: { minWidth: 130, fixed: "left" }
        },
        {
          prop: "eventName",
          label: "事故事件名称",
          attrs: { minWidth: 200, showOverflowTooltip: true }
        },
        {
          prop: "reportTypeLabel",
          label: "报告类型",
          attrs: { minWidth: 120, align: "center" },
          slot: true
        },
        {
          prop: "orgName",
          label: "所属单位",
          attrs: { minWidth: 130, showOverflowTooltip: true }
        },
        { prop: "reporter", label: "上报人", attrs: { minWidth: 90 } },
        { prop: "reportTime", label: "上报时间", attrs: { minWidth: 160 } },
        { prop: "currentNode", label: "当前节点", attrs: { minWidth: 130 } },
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
    this.refreshData();
  },
  methods: {
    getApprovalStatusStyle,
    /**
     * 刷新数据
     */
    refreshData() {
      this.allData = getApprovalList();
      this.stat = calcApprovalStat(this.allData);
      this.handleSearch();
    },
    /**
     * 筛选列表
     */
    getFilteredList() {
      const tabList = filterByApprovalTab(this.allData, this.activeTab);
      const nameKw = (this.searchForm.eventName || "").trim().toLowerCase();
      const reportType = this.searchForm.reportType;
      return tabList.filter(row => {
        const matchName =
          !nameKw ||
          String(row.eventName || "")
            .toLowerCase()
            .includes(nameKw);
        const matchType = !reportType || row.reportType === reportType;
        return matchName && matchType;
      });
    },
    /**
     * 查询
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
     * @param {string} tabKey - 页签
     */
    handleTabChange(tabKey) {
      if (this.activeTab === tabKey) {
        return;
      }
      this.activeTab = tabKey;
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 重置
     */
    handleReset() {
      this.searchForm = { eventName: "", reportType: "" };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 是否可审批
     * @param {Object} row - 行数据
     */
    canApprove(row) {
      return (
        this.activeTab === "pending" && isPendingApproval(row.approvalStatus)
      );
    },
    /**
     * 跳转审批页
     * @param {Object} row - 行数据
     */
    handleApprove(row) {
      this.$router.push({
        name: "PingHuEhsEaAccidentReportApprovalAction",
        params: { id: String(row.id) }
      });
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      const name =
        row.reportType === "nearMiss"
          ? "PingHuEhsEaNearMissDetail"
          : "PingHuEhsEaSafetyAccidentDetail";
      this.$router.push({
        name,
        params: { id: String(row.id) },
        query: { from: "approval" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.accident-report-approval-page {
  ::v-deep .page-card__content {
    padding-top: 0;
  }

  .m-page-head {
    margin-bottom: 16px;
  }

  .m-breadcrumb {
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

  .m-stat-cards {
    display: flex;
    gap: 16px;
    margin-bottom: 16px;
  }

  .m-stat-card {
    flex: 1;
    min-width: 160px;
    padding: 16px 20px;
    background: #fff;
    border-radius: 4px;
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.06);

    &__label {
      font-size: 13px;
      color: #909399;
      margin-bottom: 8px;
    }

    &__value {
      font-size: 28px;
      font-weight: 600;
      color: #303133;
      line-height: 1;
    }

    &--pending .m-stat-card__value {
      color: #e6a23c;
    }

    &--done .m-stat-card__value {
      color: #67c23a;
    }
  }

  .m-tab-bar {
    display: flex;
    margin-bottom: 16px;
    border-radius: 4px;
    overflow: hidden;

    &__item {
      position: relative;
      min-width: 120px;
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

  .u-tab-badge {
    display: inline-block;
    min-width: 18px;
    height: 18px;
    margin-left: 6px;
    padding: 0 5px;
    font-size: 12px;
    line-height: 18px;
    text-align: center;
    color: #fff;
    background: #f56c6c;
    border-radius: 9px;
    vertical-align: middle;
  }

  .u-search-label {
    margin: 0 8px 0 0;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  .f-type-select {
    width: 140px;
    margin-right: 12px;
  }

  .f-event-name-input {
    width: 200px;
    margin-right: 8px;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
