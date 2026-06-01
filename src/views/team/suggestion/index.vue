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
        <el-form-item label="建议标题">
          <el-input
            v-model="searchForm.title"
            placeholder="请输入建议标题"
            clearable
          />
        </el-form-item>
        <el-form-item label="提交时间">
          <el-date-picker
            v-model="searchForm.submitTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          />
        </el-form-item>
        <el-form-item label="审核状态">
          <el-select
            v-model="searchForm.status"
            placeholder="请选择审核状态"
            clearable
          >
            <el-option label="待审核" value="pending" />
            <el-option label="已通过" value="approved" />
            <el-option label="已驳回" value="rejected" />
          </el-select>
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
              <el-button type="text" @click="handleView(scope.row)"
                >查看</el-button
              >
              <el-button
                v-if="scope.row.status === 'pending'"
                type="text"
                @click="handleEdit(scope.row)"
              >
                编辑
              </el-button>
              <el-button
                v-if="scope.row.status === 'pending'"
                type="text"
                @click="handleDelete(scope.row)"
              >
                删除
              </el-button>
              <el-button
                v-if="scope.row.status === 'pending' && isAdmin"
                type="text"
                @click="handleAudit(scope.row)"
              >
                审核
              </el-button>
            </button-set>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <!-- 新增/编辑弹窗 -->
    <suggestion-dialog
      v-if="dialogVisible"
      :visible.sync="dialogVisible"
      :title="dialogTitle"
      :form="editForm"
      @success="handleSuccess"
      @close="handleDialogClose"
    />

    <!-- 查看弹窗 -->
    <suggestion-detail-dialog
      v-if="detailVisible"
      :visible.sync="detailVisible"
      :form="detailForm"
      @close="handleDetailClose"
    />

    <!-- 审核弹窗 -->
    <suggestion-audit-dialog
      v-if="auditVisible"
      :visible.sync="auditVisible"
      :form="auditForm"
      @success="handleAuditSuccess"
      @close="handleAuditClose"
    />
  </page-card>
</template>

<script>
export default {
  name: "TeamSuggestion",
  components: {
    SuggestionDialog: () => import("./components/SuggestionDialog.vue"),
    SuggestionDetailDialog: () =>
      import("./components/SuggestionDetailDialog.vue"),
    SuggestionAuditDialog: () =>
      import("./components/SuggestionAuditDialog.vue")
  },
  data() {
    return {
      loading: false,
      isAdmin: true, // 这里应该根据实际权限判断
      // 查询参数
      searchForm: {
        title: "",
        submitTime: [],
        status: ""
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
        addText: "提交建议",
        filterBtn: true,
        handleReset: this.handleReset,
        handleAdd: this.handleAdd,
        handleQuery: this.handleQuery
      },
      // 弹窗控制
      dialogVisible: false,
      detailVisible: false,
      auditVisible: false,
      dialogTitle: "",
      // 表单数据
      editForm: {},
      detailForm: {},
      auditForm: {}
    };
  },
  computed: {
    columns() {
      return [
        {
          prop: "title",
          label: "建议标题",
          sortable: true,
          sortProps: {
            prop: "title"
          },
          attrs: {
            minWidth: 200
          }
        },
        {
          prop: "type",
          label: "建议类型",
          attrs: {
            minWidth: 120
          }
        },
        {
          prop: "submitter",
          label: "提交人",
          attrs: {
            minWidth: 100
          }
        },
        {
          prop: "submitTime",
          label: "提交时间",
          sortable: true,
          sortProps: {
            prop: "submitTime"
          },
          attrs: {
            minWidth: 120,
            align: "center"
          }
        },
        {
          prop: "status",
          label: "审核状态",
          formatter: row => {
            const statusMap = {
              pending: "待审核",
              approved: "已通过",
              rejected: "已驳回"
            };
            return statusMap[row.status] || row.status;
          },
          attrs: {
            minWidth: 100,
            align: "center"
          }
        },
        {
          prop: "auditTime",
          label: "审核时间",
          attrs: {
            minWidth: 120,
            align: "center"
          }
        },
        {
          prop: "auditor",
          label: "审核人",
          attrs: {
            minWidth: 100
          }
        }
      ];
    }
  },
  methods: {
    // 获取操作按钮配置
    getOperationButtons(row) {
      const buttons = [
        {
          label: "查看",
          type: "text",
          onClick: () => this.handleView(row)
        }
      ];

      if (row.status === "pending") {
        buttons.push(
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
        );

        if (this.isAdmin) {
          buttons.push({
            label: "审核",
            type: "text",
            onClick: () => this.handleAudit(row)
          });
        }
      }

      return buttons;
    },

    // 获取列表数据
    async getList() {
      this.loading = true;
      try {
        // 模拟数据
        const allData = [
          {
            id: 1,
            title: "关于改进安全检查流程的建议",
            type: "流程优化",
            submitter: "张三",
            submitTime: "2024-03-20",
            status: "pending",
            content:
              "目前的安全检查流程比较繁琐，建议简化检查表格，增加移动端操作功能，提高检查效率。",
            attachments: [
              {
                name: "安全检查流程优化方案.pdf",
                url: "https://example.com/file1.pdf"
              }
            ]
          },
          {
            id: 2,
            title: "工具管理系统改进建议",
            type: "系统优化",
            submitter: "李四",
            submitTime: "2024-03-19",
            status: "approved",
            content:
              "建议在工具管理系统中增加二维码扫描功能，方便工具的借用和归还登记。",
            auditTime: "2024-03-20",
            auditor: "王主管",
            auditRemark: "建议可行，已安排相关部门评估实施方案。"
          }
        ];

        // 根据搜索条件过滤数据
        let filteredData = allData.filter(item => {
          // 建议标题匹配
          if (
            this.searchForm.title &&
            !item.title.includes(this.searchForm.title)
          ) {
            return false;
          }

          // 提交时间范围匹配
          if (
            this.searchForm.submitTime &&
            this.searchForm.submitTime.length === 2
          ) {
            const [startDate, endDate] = this.searchForm.submitTime;
            const itemDate = new Date(item.submitTime);
            if (
              itemDate < new Date(startDate) ||
              itemDate > new Date(endDate)
            ) {
              return false;
            }
          }

          // 审核状态匹配
          if (
            this.searchForm.status &&
            item.status !== this.searchForm.status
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
      this.dialogTitle = "提交建议";
      this.editForm = {};
      this.dialogVisible = true;
    },

    // 编辑
    handleEdit(row) {
      this.dialogTitle = "编辑建议";
      this.editForm = { ...row };
      this.dialogVisible = true;
    },

    // 查看
    handleView(row) {
      this.detailForm = { ...row };
      this.detailVisible = true;
    },

    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该建议?", "提示", {
        type: "warning"
      })
        .then(() => {
          // 调用删除接口
          this.$message.success("删除成功");
          this.getList();
        })
        .catch(() => {});
    },

    // 审核
    handleAudit(row) {
      this.auditForm = { ...row };
      this.auditVisible = true;
    },

    // 新增/编辑成功回调
    handleSuccess() {
      this.dialogVisible = false;
      this.editForm = {};
      this.getList();
    },

    // 审核成功回调
    handleAuditSuccess() {
      this.auditVisible = false;
      this.auditForm = {};
      this.getList();
    },

    // 编辑弹窗关闭回调
    handleDialogClose() {
      this.editForm = {};
      this.dialogVisible = false;
    },

    // 查看弹窗关闭回调
    handleDetailClose() {
      this.detailForm = {};
      this.detailVisible = false;
    },

    // 审核弹窗关闭回调
    handleAuditClose() {
      this.auditForm = {};
      this.auditVisible = false;
    },

    // 查询
    handleQuery() {
      this.pageProps.currentPage = 1;
      this.getList();
    },

    // 重置
    handleReset() {
      this.searchForm = {
        title: "",
        submitTime: [],
        status: ""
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
