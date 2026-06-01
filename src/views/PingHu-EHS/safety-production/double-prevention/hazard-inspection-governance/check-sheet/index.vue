<template>
  <page-card :title="$route.meta.title" border class="check-sheet-page">
    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :table-index="true"
      size="small"
    >
      <template #search>
        <el-input
          v-model="searchForm.keyword"
          placeholder="检查表编号/检查表名称"
          clearable
          prefix-icon="el-icon-search"
          class="f-keyword-input"
          @keyup.enter.native="handleSearch"
        />
        <span class="u-search-label">检查表类型：</span>
        <el-select
          v-model="searchForm.sheetType"
          clearable
          style="width: 130px"
          @change="handleSearch"
        >
          <el-option
            v-for="item in typeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <el-button @click="handleReset">重置</el-button>
        <div class="f-search-actions">
          <el-button type="primary" icon="el-icon-plus" @click="handleAdd"
            >新增检查表</el-button
          >
          <el-button @click="handleGenerate">从管控措施生成</el-button>
        </div>
      </template>

      <template #status="{ row }">
        <span class="u-status-tag" :style="getStatusStyle(row.status)">{{
          row.status
        }}</span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="220" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >详情</el-button
            >
            <el-divider direction="vertical" />
            <el-button type="text" size="small" @click="handleEdit(scope.row)"
              >编辑</el-button
            >
            <el-divider direction="vertical" />
            <el-button type="text" size="small" @click="handleItems(scope.row)"
              >检查项</el-button
            >
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  MOCK_CHECK_SHEET_LIST,
  CHECK_SHEET_TYPE_OPTIONS
} from "../mock/check-sheet-mock";
import { getStatusTagStyle } from "../mock/hazard-governance-constants";

export default {
  name: "PhEhsCheckSheet",
  data() {
    return {
      tableLoading: false,
      allData: [],
      tableData: [],
      typeOptions: CHECK_SHEET_TYPE_OPTIONS,
      searchForm: { keyword: "", sheetType: "" },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      pageProps: { total: 0, currentPage: 1, pageSize: 10 }
    };
  },
  computed: {
    tableProps() {
      return [
        {
          prop: "sheetCode",
          label: "检查表编号",
          attrs: { minWidth: 130, fixed: "left" }
        },
        {
          prop: "sheetName",
          label: "检查表名称",
          attrs: { minWidth: 200, showOverflowTooltip: true }
        },
        { prop: "sheetType", label: "检查表类型", attrs: { minWidth: 100 } },
        {
          prop: "applyRiskType",
          label: "适用风险点类型",
          attrs: { minWidth: 120 }
        },
        { prop: "createType", label: "创建方式", attrs: { minWidth: 100 } },
        {
          prop: "itemCount",
          label: "检查项数量",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "version",
          label: "版本号",
          attrs: { minWidth: 70, align: "center" }
        },
        {
          prop: "status",
          label: "状态",
          attrs: { minWidth: 90, align: "center" },
          slot: true
        },
        { prop: "creator", label: "创建人", attrs: { minWidth: 80 } },
        {
          prop: "relatedRiskPoints",
          label: "关联风险点",
          attrs: { minWidth: 140, showOverflowTooltip: true }
        },
        { prop: "updateTime", label: "更新时间", attrs: { minWidth: 150 } }
      ];
    }
  },
  mounted() {
    this.allData = MOCK_CHECK_SHEET_LIST.map(i => ({ ...i }));
    this.handleSearch();
  },
  methods: {
    getStatusStyle: getStatusTagStyle,
    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      return this.allData.filter(row => {
        const matchType =
          !this.searchForm.sheetType ||
          row.sheetType === this.searchForm.sheetType;
        const matchKw =
          !kw ||
          [row.sheetCode, row.sheetName].some(v =>
            String(v)
              .toLowerCase()
              .includes(kw)
          );
        return matchType && matchKw;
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
    handleReset() {
      this.searchForm = { keyword: "", sheetType: "" };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    handleAdd() {
      this.$router.push({ name: "PingHuEhsCheckSheetCreate" });
    },
    handleGenerate() {
      this.$message.info("从管控措施生成检查表功能待开发");
    },
    /**
     * 查看检查表详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      this.$router.push({
        name: "PingHuEhsCheckSheetDetail",
        params: { id: String(row.id) }
      });
    },
    handleEdit(row) {
      this.$message.info(`编辑检查表「${row.sheetName}」`);
    },
    handleItems(row) {
      this.$message.info(`管理检查项「${row.sheetName}」`);
    }
  }
};
</script>

<style lang="scss" scoped>
.check-sheet-page {
  .f-keyword-input {
    width: 260px;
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
    border: 1px solid;
  }
  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
