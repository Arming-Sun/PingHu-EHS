<template>
  <page-card :title="$route.meta.title">
    <space-table-page
      ref="tableRef"
      :columns="columns"
      :table-data="tableData"
      :loading="loading"
      :action="fetchData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pagination"
      @filter-method="filterMethod"
      @sort-method="sortMethod"
    >
      <!-- 搜索栏 -->
      <template #search>
        <el-form-item label="所属年度">
          <el-select
            v-model="searchForm.year"
            placeholder="请选择年度"
            clearable
          >
            <el-option label="2024年" value="2024" />
            <el-option label="2023年" value="2023" />
          </el-select>
        </el-form-item>
        <el-form-item label="指标">
          <el-input
            v-model="searchForm.indicator"
            placeholder="请输入指标名称"
            clearable
          ></el-input>
        </el-form-item>
      </template>

      <!-- 操作列 -->
      <template #columnAfter>
        <el-table-column label="操作" width="280" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleEdit(scope.row)"
              >编辑</el-button
            >
            <el-button
              type="text"
              class="delete-btn"
              @click="handleDelete(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <!-- 新增/编辑弹窗 -->
    <safety-target-dialog
      v-if="dialogVisible"
      :visible.sync="dialogVisible"
      :row-data="currentRow"
      @success="handleSuccess"
    />
  </page-card>
</template>

<script>
export default {
  name: "SafetyTarget",
  components: {
    SafetyTargetDialog: () => import("./components/SafetyTargetDialog.vue")
  },
  data() {
    return {
      // 搜索表单
      searchForm: {
        year: "",
        indicator: ""
      },
      // 表格加载状态
      loading: false,
      // 表格数据
      tableData: [],
      // 表格列配置
      columns: [
        {
          prop: "year",
          label: "所属年度",
          sortable: true,
          sortProps: {
            prop: "year"
          }
        },
        {
          prop: "serialNumber",
          label: "序号",
          sortable: true,
          sortProps: {
            prop: "serialNumber"
          }
        },
        {
          prop: "indicator",
          label: "指标",
          minWidth: 150
        },
        {
          prop: "targetValue",
          label: "指标值",
          minWidth: 120
        }
      ],
      // 分页配置
      pagination: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      // 搜索栏配置
      searchProps: {
        resetBtn: true,
        resetText: "重置",
        queryBtn: true,
        queryText: "查询",
        addBtn: true,
        addText: "新增",
        filterBtn: true,
        handleReset: this.handleReset,
        handleAdd: this.handleAdd,
        handleQuery: this.handleSearch
      },
      // 弹窗显示状态
      dialogVisible: false,
      // 当前操作行数据
      currentRow: null
    };
  },
  created() {
    this.fetchData();
  },
  methods: {
    // 获取表格数据
    async fetchData() {
      this.loading = true;
      try {
        // 模拟数据，实际项目中替换为真实接口
        this.tableData = [
          {
            id: 1,
            year: "2024",
            serialNumber: "001",
            indicator: "安全事故发生率",
            targetValue: "0%"
          },
          {
            id: 2,
            year: "2024",
            serialNumber: "002",
            indicator: "安全培训覆盖率",
            targetValue: "100%"
          },
          {
            id: 3,
            year: "2024",
            serialNumber: "003",
            indicator: "安全隐患整改率",
            targetValue: "100%"
          },
          {
            id: 4,
            year: "2024",
            serialNumber: "004",
            indicator: "员工安全考核合格率",
            targetValue: "≥95%"
          },
          {
            id: 5,
            year: "2024",
            serialNumber: "005",
            indicator: "安全生产投入达标率",
            targetValue: "100%"
          },
          {
            id: 6,
            year: "2024",
            serialNumber: "006",
            indicator: "重大危险源监控率",
            targetValue: "100%"
          },
          {
            id: 7,
            year: "2024",
            serialNumber: "007",
            indicator: "应急演练完成率",
            targetValue: "100%"
          },
          {
            id: 8,
            year: "2024",
            serialNumber: "008",
            indicator: "职业病防护设施配备率",
            targetValue: "100%"
          }
        ];
        this.pagination.total = this.tableData.length;
      } finally {
        this.loading = false;
      }
    },
    // 搜索
    handleSearch() {
      this.pagination.currentPage = 1;
      this.fetchData();
    },
    // 重置搜索
    handleReset() {
      this.searchForm = {
        year: "",
        indicator: ""
      };
      this.handleSearch();
    },
    // 新增
    handleAdd() {
      this.currentRow = null;
      this.dialogVisible = true;
    },
    // 编辑
    handleEdit(row) {
      this.currentRow = { ...row };
      this.dialogVisible = true;
    },
    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该安全目标?", "提示", {
        type: "warning"
      })
        .then(() => {
          // 模拟删除操作
          const index = this.tableData.findIndex(item => item.id === row.id);
          if (index > -1) {
            this.tableData.splice(index, 1);
            this.pagination.total = this.tableData.length;
          }
          this.$message.success("删除成功");
        })
        .catch(() => {});
    },
    // 新增/编辑成功回调
    handleSuccess(data) {
      if (this.currentRow) {
        // 编辑
        const index = this.tableData.findIndex(item => item.id === data.id);
        if (index > -1) {
          this.tableData.splice(index, 1, data);
        }
      } else {
        // 新增
        this.tableData.unshift(data);
        this.pagination.total = this.tableData.length;
      }
      this.dialogVisible = false;
      this.$message.success(this.currentRow ? "编辑成功" : "新增成功");
    },
    // 表格筛选方法
    filterMethod(val) {
      console.log("filterMethod:", val);
      this.fetchData();
    },
    // 表格排序方法
    sortMethod(val) {
      console.log("sortMethod:", val);
      this.fetchData();
    }
  }
};
</script>

<style lang="scss" scoped>
.delete-btn {
  color: #f56c6c;
}
</style>
