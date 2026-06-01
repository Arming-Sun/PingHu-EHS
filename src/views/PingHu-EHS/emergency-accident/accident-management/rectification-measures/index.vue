<template>
  <page-card
    :title="$route.meta.title"
    border
    class="rectification-measures-page"
  >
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
        <span class="u-search-label">整改状态</span>
        <el-select
          v-model="searchForm.rectifyStatus"
          placeholder="请选择内容"
          clearable
          class="f-status-select"
          @change="handleSearch"
        >
          <el-option
            v-for="item in rectifyStatusOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </template>

      <template #eventName="{ row }">
        <span class="u-ellipsis" :title="row.eventName">{{
          row.eventName
        }}</span>
      </template>

      <template #measureContent="{ row }">
        <span class="u-ellipsis" :title="row.measureContent">{{
          row.measureContent
        }}</span>
      </template>

      <template #rectifyStatus="{ row }">
        <span
          class="u-status-tag"
          :style="getRectifyStatusStyle(row.rectifyStatus)"
        >
          {{ row.rectifyStatus }}
        </span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="80" fixed="right" align="center">
          <template slot-scope="scope">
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
  RECTIFY_STATUS_OPTIONS,
  loadRectificationList,
  syncOverdueStatus,
  getRectifyStatusStyle
} from "./mock/rectification-measures-mock";

export default {
  name: "PhEhsEaRectificationMeasures",
  data() {
    return {
      allData: [],
      tableData: [],
      tableLoading: false,
      rectifyStatusOptions: RECTIFY_STATUS_OPTIONS,
      searchForm: {
        eventName: "",
        rectifyStatus: ""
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
          prop: "orgName",
          label: "所属单位",
          attrs: { minWidth: 130, showOverflowTooltip: true }
        },
        {
          prop: "eventName",
          label: "事故事件名称",
          attrs: { minWidth: 180, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "measureContent",
          label: "措施内容",
          attrs: { minWidth: 220, showOverflowTooltip: true },
          slot: true
        },
        { prop: "dutyDept", label: "责任部门", attrs: { minWidth: 110 } },
        { prop: "dutyPerson", label: "责任负责人", attrs: { minWidth: 100 } },
        { prop: "acceptDept", label: "验收部门", attrs: { minWidth: 110 } },
        { prop: "acceptPerson", label: "验收负责人", attrs: { minWidth: 100 } },
        { prop: "completeTime", label: "完成时间", attrs: { minWidth: 110 } },
        {
          prop: "rectifyStatus",
          label: "整改状态",
          attrs: { minWidth: 90, align: "center" },
          slot: true
        }
      ];
    }
  },
  mounted() {
    this.refreshList();
  },
  activated() {
    this.refreshList();
  },
  methods: {
    getRectifyStatusStyle,
    /**
     * 刷新列表数据
     */
    refreshList() {
      this.allData = loadRectificationList().map(item =>
        syncOverdueStatus({ ...item })
      );
      this.handleSearch();
    },
    /**
     * 筛选列表
     */
    getFilteredList() {
      const nameKw = (this.searchForm.eventName || "").trim().toLowerCase();
      const status = this.searchForm.rectifyStatus;
      return this.allData.filter(row => {
        const matchName =
          !nameKw ||
          String(row.eventName || "")
            .toLowerCase()
            .includes(nameKw);
        const matchStatus = !status || row.rectifyStatus === status;
        return matchName && matchStatus;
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
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      this.$router.push({
        name: "PingHuEhsEaRectificationMeasuresDetail",
        params: { id: String(row.id) }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.rectification-measures-page {
  .u-search-label {
    margin: 0 8px 0 0;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  .f-event-name-input {
    width: 200px;
    margin-right: 16px;
  }

  .f-status-select {
    width: 160px;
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

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
