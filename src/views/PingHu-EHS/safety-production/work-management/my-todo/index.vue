<template>
  <page-card border class="work-my-todo-page">
    <div class="m-page-head">
      <div class="m-breadcrumb">
        <span class="m-breadcrumb__parent">我的待办</span>
        <span class="m-breadcrumb__sep">/</span>
        <span class="m-breadcrumb__current">{{ cpActiveTabLabel }}</span>
      </div>
      <div class="m-tab-bar">
        <button
          v-for="tab in tabList"
          :key="tab.key"
          type="button"
          class="m-tab-bar__item"
          :class="{ 'is-active': activeTab === tab.key }"
          @click="handleTabClick(tab.key)"
        >
          {{ tab.label }}({{ tabCounts[tab.key] }})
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
      :table-index="false"
      size="small"
    >
      <template #search>
        <span class="u-search-label">作业类型</span>
        <el-select
          v-model="searchForm.workType"
          placeholder="请选择作业类型"
          clearable
          style="width: 160px"
          @change="handleSearch"
        >
          <el-option
            v-for="item in workTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <el-input
          v-model="searchForm.keyword"
          placeholder="搜索作业内容、作业单位、负责人等"
          clearable
          prefix-icon="el-icon-search"
          class="f-keyword-input"
          @keyup.enter.native="handleSearch"
        />
      </template>

      <template #workTypeLevel="{ row }">
        <span v-if="row.workTypeLevel">{{ row.workTypeLevel }}</span>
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

      <template #applicantUnit="{ row }">
        <span v-if="row.applicant || row.applyUnit">
          {{ row.applicant
          }}<template v-if="row.applicant && row.applyUnit"> / </template
          >{{ row.applyUnit }}
        </span>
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
        <el-table-column label="操作" width="100" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click="handleProcess(scope.row)"
            >
              {{ cpActionLabel }}
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  TODO_TAB_LIST,
  WORK_TYPE_OPTIONS,
  TODO_HANDLE_ROUTE_MAP,
  getTodoActionLabel,
  loadMyTodoList,
  getWorkProgressStyle
} from "./mock/my-todo-mock";

export default {
  name: "PhEhsWorkMyTodo",
  data() {
    return {
      activeTab: "approval",
      tabList: TODO_TAB_LIST,
      workTypeOptions: WORK_TYPE_OPTIONS,
      allData: [],
      tableData: [],
      tableLoading: false,
      searchForm: {
        workType: "",
        keyword: ""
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
      },
      tableProps: [
        {
          prop: "ticketNo",
          label: "作业票编号",
          attrs: { minWidth: 140, fixed: "left" }
        },
        {
          prop: "workContent",
          label: "作业内容",
          attrs: { minWidth: 180, showOverflowTooltip: true }
        },
        {
          prop: "workTypeLevel",
          label: "作业类型/等级",
          attrs: { minWidth: 130 },
          slot: true
        },
        { prop: "planTime", label: "计划时间", attrs: { minWidth: 170 } },
        {
          prop: "chargePersonUnit",
          label: "负责人/作业单位",
          attrs: { minWidth: 160, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "applicantUnit",
          label: "申请人/申请单位",
          attrs: { minWidth: 160, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "workProgress",
          label: "作业进度",
          attrs: { minWidth: 100, align: "center" },
          slot: true
        },
        { prop: "applyTime", label: "申请时间", attrs: { minWidth: 150 } }
      ]
    };
  },
  computed: {
    cpActiveTabLabel() {
      const tab = this.tabList.find(item => item.key === this.activeTab);
      return tab ? tab.label : "";
    },
    cpActionLabel() {
      return getTodoActionLabel(this.activeTab);
    },
    tabCounts() {
      const counts = {};
      this.tabList.forEach(tab => {
        counts[tab.key] = this.allData.filter(
          item => item.tabType === tab.key
        ).length;
      });
      return counts;
    }
  },
  mounted() {
    const tab = this.$route.query.tab;
    if (tab && this.tabList.some(t => t.key === tab)) {
      this.activeTab = tab;
    }
    this.loadList();
  },
  activated() {
    this.loadList();
  },
  methods: {
    getWorkProgressStyle,
    /**
     * 加载待办数据
     */
    loadList() {
      this.allData = loadMyTodoList();
      this.handleSearch();
    },
    /**
     * 切换待办标签
     * @param {string} tabKey - 标签 key
     */
    handleTabClick(tabKey) {
      if (this.activeTab === tabKey) {
        return;
      }
      this.activeTab = tabKey;
      this.searchForm = { workType: "", keyword: "" };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 获取当前标签筛选后的列表
     */
    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const workType = this.searchForm.workType;
      return this.allData.filter(row => {
        if (row.tabType !== this.activeTab) {
          return false;
        }
        const matchType = !workType || row.workType === workType;
        const fields = [
          row.ticketNo,
          row.workContent,
          row.workTypeLevel,
          row.chargePerson,
          row.workUnit,
          row.applicant,
          row.applyUnit,
          row.workProgress
        ];
        const matchKw =
          !kw ||
          fields.some(v =>
            String(v || "")
              .toLowerCase()
              .includes(kw)
          );
        return matchType && matchKw;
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
     * 处理/审批待办任务
     * @param {Object} row - 行数据
     */
    handleProcess(row) {
      const routeName = TODO_HANDLE_ROUTE_MAP[row.tabType || this.activeTab];
      if (!routeName) {
        this.$message.warning("暂不支持该类型待办处理");
        return;
      }
      this.$router.push({
        name: routeName,
        params: { id: row.id }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.work-my-todo-page {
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
    color: #909399;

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
    flex-wrap: wrap;
    gap: 0;
    border-radius: 4px 4px 0 0;
    overflow: hidden;

    &__item {
      flex: 1;
      min-width: 120px;
      height: 40px;
      padding: 0 12px;
      border: none;
      outline: none;
      cursor: pointer;
      font-size: 14px;
      color: #606266;
      background: #e8eef5;
      transition: all 0.2s;

      &:not(:last-child) {
        border-right: 1px solid #dce4ed;
      }

      &:hover:not(.is-active) {
        color: #409eff;
        background: #dfeaf5;
      }

      &.is-active {
        color: #fff;
        font-weight: 500;
        background: #409eff;
      }
    }
  }

  .u-search-label {
    margin-right: 8px;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  .f-keyword-input {
    width: 320px;
    margin-left: 16px;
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

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
