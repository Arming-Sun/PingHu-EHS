<template>
  <page-card :title="$route.meta.title" border class="hazard-database-page">
    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      size="small"
    >
      <template #search>
        <span class="u-search-label">编制时间：</span>
        <el-date-picker
          v-model="searchForm.compileDateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="yyyy-MM-dd"
          size="small"
          style="width: 260px"
          @change="handleSearch"
        />
        <el-input
          v-model="searchForm.keyword"
          placeholder="请输入隐患库名称模糊搜索"
          clearable
          maxlength="50"
          show-word-limit
          prefix-icon="el-icon-search"
          class="f-keyword-input"
          @keyup.enter.native="handleSearch"
        />
        <div class="f-search-actions">
          <el-button type="primary" icon="el-icon-plus" @click="handleAdd"
            >新建</el-button
          >
        </div>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >详情</el-button
            >
            <el-button type="text" size="small" @click="handleEdit(scope.row)"
              >编辑</el-button
            >
            <el-dropdown
              trigger="click"
              @command="cmd => handleMore(cmd, scope.row)"
            >
              <el-button type="text" size="small">
                更多<i class="el-icon-arrow-down el-icon--right" />
              </el-button>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item command="export">导出</el-dropdown-item>
                <el-dropdown-item command="delete" divided
                  >删除</el-dropdown-item
                >
              </el-dropdown-menu>
            </el-dropdown>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <library-form-dialog ref="libraryFormDialog" @confirm="handleLibrarySave" />
  </page-card>
</template>

<script>
import LibraryFormDialog from "./components/LibraryFormDialog.vue";
import { MOCK_HAZARD_LIBRARIES } from "./mock/hazard-library-mock";

export default {
  name: "PhEhsHazardDatabase",
  components: {
    LibraryFormDialog
  },
  data() {
    return {
      tableLoading: false,
      allData: [],
      tableData: [],
      searchForm: {
        keyword: "",
        compileDateRange: []
      },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      pageProps: { total: 0, currentPage: 1, pageSize: 10 },
      tableProps: [
        {
          prop: "libraryName",
          label: "隐患库名称",
          attrs: { minWidth: 220, showOverflowTooltip: true }
        },
        { prop: "compileTime", label: "编制时间", attrs: { minWidth: 170 } }
      ]
    };
  },
  mounted() {
    this.allData = MOCK_HAZARD_LIBRARIES.map(item => ({ ...item }));
    this.handleSearch();
  },
  methods: {
    /**
     * 筛选列表
     */
    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const [start, end] = this.searchForm.compileDateRange || [];
      return this.allData.filter(row => {
        const matchKw =
          !kw ||
          String(row.libraryName)
            .toLowerCase()
            .includes(kw);
        if (!start || !end) {
          return matchKw;
        }
        const dateStr = (row.compileTime || "").slice(0, 10);
        return matchKw && dateStr >= start && dateStr <= end;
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
    /**
     * 新建隐患库
     */
    handleAdd() {
      this.$refs.libraryFormDialog.open("add");
    },
    /**
     * 编辑隐患库
     */
    handleEdit(row) {
      this.$refs.libraryFormDialog.open("edit", row);
    },
    /**
     * 进入隐患库检查项
     */
    handleDetail(row) {
      this.$router.push({
        name: "PingHuEhsHazardDatabaseItems",
        params: { id: row.id },
        query: { name: row.libraryName }
      });
    },
    /**
     * 更多操作
     */
    handleMore(command, row) {
      if (command === "export") {
        this.$message.success(`导出「${row.libraryName}」数据，功能待对接`);
        return;
      }
      if (command === "delete") {
        this.$confirm(`确认删除隐患库「${row.libraryName}」？`, "提示", {
          type: "warning"
        })
          .then(() => {
            this.allData = this.allData.filter(item => item.id !== row.id);
            this.handleSearch();
            this.$message.success("删除成功");
          })
          .catch(() => {});
      }
    },
    /**
     * 保存隐患库
     */
    handleLibrarySave(payload) {
      if (payload.mode === "add") {
        this.allData.unshift({
          id: `lib-${Date.now()}`,
          libraryName: payload.form.libraryName,
          compileTime: this.formatNow(),
          itemCount: 0,
          syncCount: 0,
          manualCount: 0,
          remark: payload.form.remark || ""
        });
        this.$message.success("新建隐患库成功");
      } else {
        const target = this.allData.find(item => item.id === payload.row.id);
        if (target) {
          target.libraryName = payload.form.libraryName;
          target.remark = payload.form.remark || "";
        }
        this.$message.success("保存成功");
      }
      this.handleSearch();
    },
    formatNow() {
      const d = new Date();
      const pad = n => String(n).padStart(2, "0");
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
        d.getDate()
      )} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    }
  }
};
</script>

<style lang="scss" scoped>
.hazard-database-page {
  .u-search-label {
    margin-right: 4px;
    font-size: 13px;
    color: #606266;
  }

  .f-keyword-input {
    width: 320px;
    margin: 0 8px;
  }

  .f-search-actions {
    margin-left: auto;
    display: inline-flex;
    gap: 8px;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
