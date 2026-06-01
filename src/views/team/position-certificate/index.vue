<template>
  <page-card :title="$route.meta.title" border>
    <space-table-page
      ref="tableRef"
      :columns="columns"
      :action="getList"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :loading="loading"
      @filter-method="filterMethod"
      @sort-method="sortMethod"
    >
      <!-- 搜索栏 -->
      <template #search>
        <el-form-item label="岗位名称">
          <el-input
            v-model="searchForm.positionName"
            placeholder="请输入岗位名称"
            clearable
          />
        </el-form-item>
      </template>

      <!-- 操作列 -->
      <template #columnAfter>
        <el-table-column label="操作" width="280" fixed="right">
          <template slot-scope="scope">
            <button-set
              :btn-data="getOperationButtons(scope.row)"
              :option="{
                isHidden: false,
                showNum: 4,
                trigger: 'click',
                placement: 'top'
              }"
            >
              <el-button type="text" @click="handleEdit(scope.row)"
                >编辑</el-button
              >
              <el-button type="text" @click="handleDelete(scope.row)"
                >删除</el-button
              >
            </button-set>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <!-- 新增/编辑弹窗 -->
    <position-certificate-dialog
      v-if="dialogVisible"
      :visible.sync="dialogVisible"
      :title="dialogTitle"
      :form="editForm"
      @success="handleSuccess"
      @close="handleDialogClose"
    />
  </page-card>
</template>

<script>
export default {
  name: "PositionCertificate",
  components: {
    PositionCertificateDialog: () =>
      import("./components/PositionCertificateDialog.vue")
  },
  data() {
    return {
      loading: false,
      // 查询参数
      searchForm: {
        positionName: ""
      },
      // 表格数据
      tableData: [],
      // 分页参数
      pageProps: {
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
        handleQuery: this.handleQuery
      },
      // 弹窗控制
      dialogVisible: false,
      dialogTitle: "",
      // 表单数据
      editForm: {}
    };
  },
  computed: {
    columns() {
      return [
        {
          prop: "positionName",
          label: "岗位名称",
          sortable: true,
          sortProps: {
            prop: "positionName"
          },
          attrs: {
            minWidth: 150
          }
        },
        {
          prop: "certificates",
          label: "证书要求",
          attrs: {
            minWidth: 300
          },
          formatter: row => {
            if (!row.certificates || !row.certificates.length) return "--";
            return row.certificates
              .map(cert => {
                return `${cert.certificateType}${
                  cert.isRequired ? "（必需）" : "（可选）"
                }`;
              })
              .join("、");
          }
        },
        {
          prop: "remark",
          label: "备注",
          attrs: {
            minWidth: 200
          }
        }
      ];
    }
  },
  methods: {
    // 获取操作按钮配置
    getOperationButtons(row) {
      return [
        {
          label: "编辑",
          type: "text",
          onClick: () => this.handleEdit(row)
        },
        {
          label: "删除",
          type: "text",
          onClick: () => this.handleDelete(row)
        }
      ];
    },

    // 获取列表数据
    async getList() {
      this.loading = true;
      try {
        // 模拟数据
        const allData = [
          {
            id: 1,
            positionName: "电工",
            certificates: [
              {
                id: 1,
                certificateType: "电工证",
                isRequired: true
              },
              {
                id: 2,
                certificateType: "安全生产证",
                isRequired: false
              }
            ],
            remark: "负责电气设备的运行维护"
          },
          {
            id: 2,
            positionName: "焊工",
            certificates: [
              {
                id: 3,
                certificateType: "焊工证",
                isRequired: true
              },
              {
                id: 4,
                certificateType: "特种设备作业人员证",
                isRequired: true
              },
              {
                id: 5,
                certificateType: "安全生产证",
                isRequired: false
              }
            ],
            remark: "负责设备焊接作业"
          }
        ];

        // 根据搜索条件过滤数据
        let filteredData = allData.filter(item => {
          // 岗位名称匹配
          if (
            this.searchForm.positionName &&
            !item.positionName.includes(this.searchForm.positionName)
          ) {
            return false;
          }
          return true;
        });

        this.tableData = filteredData;
        this.pageProps.total = filteredData.length;
      } finally {
        this.loading = false;
      }
    },

    // 新增
    handleAdd() {
      this.dialogTitle = "新增岗位证书";
      this.editForm = {
        certificates: []
      };
      this.dialogVisible = true;
    },

    // 编辑
    handleEdit(row) {
      this.dialogTitle = "编辑岗位证书";
      this.editForm = { ...row };
      this.dialogVisible = true;
    },

    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该记录?", "提示", {
        type: "warning"
      })
        .then(() => {
          // 调用删除接口
          this.$message.success("删除成功");
          this.getList();
        })
        .catch(() => {});
    },

    // 新增/编辑成功回调
    handleSuccess() {
      this.dialogVisible = false;
      this.editForm = {};
      this.getList();
    },

    // 编辑弹窗关闭回调
    handleDialogClose() {
      this.editForm = {};
      this.dialogVisible = false;
    },

    // 查询
    handleQuery() {
      this.pageProps.currentPage = 1;
      this.getList();
    },

    // 重置
    handleReset() {
      this.searchForm = {
        positionName: ""
      };
      this.pageProps.currentPage = 1;
      this.getList();
    },

    // 数据筛选
    filterMethod(val) {
      console.log("filterMethod:", val);
      this.getList();
    },

    // 数据排序
    sortMethod(val) {
      console.log("sortMethod:", val);
      this.getList();
    }
  }
};
</script>

<style lang="scss" scoped>
::v-deep {
  .el-form-item {
    margin-bottom: 0;
  }
}
</style>
