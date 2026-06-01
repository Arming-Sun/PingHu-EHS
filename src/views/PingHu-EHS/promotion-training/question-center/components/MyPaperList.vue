<template>
  <div class="my-paper-list">
    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableColumns"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :table-index="true"
      index-lable="序号"
      size="small"
    >
      <template #search>
        <span class="u-search-label">试卷名称</span>
        <el-input
          v-model="searchForm.paperName"
          placeholder="请输入试卷名称"
          clearable
          class="f-name-input"
          @keyup.enter.native="handleSearch"
        />
        <el-button type="primary" size="small" @click="handleSearch"
          >搜索</el-button
        >
        <el-button size="small" @click="handleReset">重置</el-button>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="220" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click="handlePreview(scope.row)"
              >预览</el-button
            >
            <el-button type="text" size="small" @click="handleRename(scope.row)"
              >重命名</el-button
            >
            <el-button
              type="text"
              size="small"
              @click="handleDownload(scope.row)"
              >下载</el-button
            >
            <el-button
              type="text"
              size="small"
              class="u-danger-text"
              @click="handleDelete(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <rename-paper-dialog ref="renameDialog" @confirm="handleRenameConfirm" />
  </div>
</template>

<script>
import RenamePaperDialog from "./RenamePaperDialog.vue";
import { loadPaperList, savePaperList } from "../mock/my-paper-mock";

export default {
  name: "MyPaperList",
  components: { RenamePaperDialog },
  data() {
    return {
      allData: [],
      tableData: [],
      tableLoading: false,
      searchForm: { paperName: "" },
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
    tableColumns() {
      return [
        {
          prop: "paperName",
          label: "试卷名称",
          attrs: { minWidth: 220, showOverflowTooltip: true }
        },
        { prop: "createTime", label: "创建时间", attrs: { minWidth: 160 } },
        {
          prop: "questionCount",
          label: "总题数",
          attrs: { minWidth: 80, align: "center" }
        },
        {
          prop: "totalScore",
          label: "总分",
          attrs: { minWidth: 80, align: "center" }
        },
        {
          prop: "trainingType",
          label: "适用培训类型",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "assemblyMethod",
          label: "组卷方式",
          attrs: { minWidth: 100, align: "center" }
        }
      ];
    }
  },
  mounted() {
    this.refreshList();
  },
  methods: {
    /**
     * 刷新列表
     */
    refreshList() {
      this.allData = loadPaperList();
      this.handleSearch();
    },
    /**
     * 筛选
     */
    getFilteredList() {
      const kw = (this.searchForm.paperName || "").trim().toLowerCase();
      return this.allData.filter(row => {
        return (
          !kw ||
          String(row.paperName || "")
            .toLowerCase()
            .includes(kw)
        );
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
     * 重置
     */
    handleReset() {
      this.searchForm.paperName = "";
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 预览
     */
    handlePreview(row) {
      this.$router.push({
        name: "PingHuEhsPtPaperPreview",
        params: { id: String(row.id) }
      });
    },
    /**
     * 重命名
     */
    handleRename(row) {
      this.$refs.renameDialog.open(row);
    },
    /**
     * 确认重命名
     */
    handleRenameConfirm({ id, paperName }) {
      const list = loadPaperList();
      const idx = list.findIndex(item => item.id === id);
      if (idx > -1) {
        list[idx] = { ...list[idx], paperName };
        savePaperList(list);
        this.refreshList();
        this.$message.success("重命名成功");
      }
    },
    /**
     * 下载
     */
    handleDownload(row) {
      this.$message.success(`「${row.paperName}」下载成功（mock）`);
    },
    /**
     * 删除
     */
    handleDelete(row) {
      this.$confirm(`确认删除试卷「${row.paperName}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          const list = loadPaperList().filter(item => item.id !== row.id);
          savePaperList(list);
          this.refreshList();
          this.$message.success("删除成功");
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.my-paper-list {
  .u-search-label {
    margin-right: 8px;
    font-size: 13px;
    color: #606266;
  }

  .f-name-input {
    width: 220px;
    margin-right: 8px;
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
