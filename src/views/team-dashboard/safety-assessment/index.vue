<template>
  <page-card :title="$route.meta.title" border>
    <space-table-page
      ref="tableRef"
      :columns="columns"
      :table-data="tableData"
      :loading="tableLoading"
      :action="loadData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pagination"
      @filter-method="filterMethod"
      @sort-method="sortMethod"
    >
      <!-- 搜索栏 -->
      <template #search>
        <el-form-item label="所属年度">
          <el-date-picker
            v-model="searchForm.year"
            type="year"
            placeholder="选择年度"
            value-format="yyyy"
            style="width: 120px;"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="所属班组">
          <el-select
            v-model="searchForm.teamId"
            placeholder="请选择班组"
            style="width: 200px;"
            clearable
          >
            <el-option
              v-for="item in teamOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
      </template>

      <!-- 操作列 -->
      <template #columnAfter>
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <button-set
              :btn-data="getOperationButtons(scope.row)"
              :option="{
                isHidden: true,
                showNum: 4,
                trigger: 'click',
                placement: 'top'
              }"
            />
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="800px"
      :close-on-click-modal="false"
      @closed="handleDialogClosed"
    >
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="所属年度" prop="year">
          <el-date-picker
            v-model="form.year"
            type="year"
            placeholder="选择年度"
            value-format="yyyy"
            style="width: 120px;"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="所属班组" prop="teamId">
          <el-select
            v-model="form.teamId"
            placeholder="请选择班组"
            style="width: 200px;"
          >
            <el-option
              v-for="item in teamOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="指标" prop="indicator">
          <el-input
            v-model="form.indicator"
            placeholder="请输入指标"
          ></el-input>
        </el-form-item>
        <el-form-item label="指标值" prop="targetValue">
          <el-input
            v-model="form.targetValue"
            placeholder="请输入指标值"
          ></el-input>
        </el-form-item>
        <el-form-item label="一季度自评" prop="q1Assessment">
          <el-input-number
            v-model="form.q1Assessment"
            :min="0"
            :max="100"
            placeholder="请输入一季度自评分数"
          ></el-input-number>
        </el-form-item>
        <el-form-item label="二季度自评" prop="q2Assessment">
          <el-input-number
            v-model="form.q2Assessment"
            :min="0"
            :max="100"
            placeholder="请输入二季度自评分数"
          ></el-input-number>
        </el-form-item>
        <el-form-item label="三季度自评" prop="q3Assessment">
          <el-input-number
            v-model="form.q3Assessment"
            :min="0"
            :max="100"
            placeholder="请输入三季度自评分数"
          ></el-input-number>
        </el-form-item>
        <el-form-item label="四季度自评" prop="q4Assessment">
          <el-input-number
            v-model="form.q4Assessment"
            :min="0"
            :max="100"
            placeholder="请输入四季度自评分数"
          ></el-input-number>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </page-card>
</template>

<script>
import ButtonSet from "@/components/buttonSet";

export default {
  name: "SafetyAssessment",
  components: {
    ButtonSet
  },
  data() {
    return {
      // 搜索表单
      searchForm: {
        year: new Date().getFullYear().toString(),
        teamId: ""
      },
      // 表格加载状态
      tableLoading: false,
      // 表格数据
      tableData: [],
      // 表格列配置
      columns: [
        { prop: "index", label: "序号", width: 60, type: "index" },
        {
          prop: "indicator",
          label: "指标",
          minWidth: 180,
          sortable: true,
          sortProps: {
            prop: "indicator"
          }
        },
        {
          prop: "targetValue",
          label: "指标值",
          minWidth: 120
        },
        {
          prop: "q1Assessment",
          label: "一季度自评",
          width: 120,
          sortable: true,
          sortProps: {
            prop: "q1Assessment"
          },
          formatter: (row, column, value) => {
            return value ? `${value}分` : "-";
          }
        },
        {
          prop: "q2Assessment",
          label: "二季度自评",
          width: 120,
          sortable: true,
          sortProps: {
            prop: "q2Assessment"
          },
          formatter: (row, column, value) => {
            return value ? `${value}分` : "-";
          }
        },
        {
          prop: "q3Assessment",
          label: "三季度自评",
          width: 120,
          sortable: true,
          sortProps: {
            prop: "q3Assessment"
          },
          formatter: (row, column, value) => {
            return value ? `${value}分` : "-";
          }
        },
        {
          prop: "q4Assessment",
          label: "四季度自评",
          width: 120,
          sortable: true,
          sortProps: {
            prop: "q4Assessment"
          },
          formatter: (row, column, value) => {
            return value ? `${value}分` : "-";
          }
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
        addText: "新增考核",
        filterBtn: true,
        handleReset: this.handleReset,
        handleAdd: this.handleAdd,
        handleQuery: this.handleSearch
      },
      // 班组选项
      teamOptions: [
        { value: "1", label: "生产一班" },
        { value: "2", label: "生产二班" },
        { value: "3", label: "生产三班" },
        { value: "4", label: "生产四班" },
        { value: "5", label: "维修班" },
        { value: "6", label: "安全班" }
      ],
      // 弹窗显示状态
      dialogVisible: false,
      // 弹窗标题
      dialogTitle: "新增考核",
      // 表单数据
      form: {
        year: "",
        teamId: "",
        indicator: "",
        targetValue: "",
        q1Assessment: 0,
        q2Assessment: 0,
        q3Assessment: 0,
        q4Assessment: 0
      },
      // 表单校验规则
      rules: {
        year: [{ required: true, message: "请选择年度", trigger: "change" }],
        teamId: [{ required: true, message: "请选择班组", trigger: "change" }],
        indicator: [{ required: true, message: "请输入指标", trigger: "blur" }],
        targetValue: [
          { required: true, message: "请输入指标值", trigger: "blur" }
        ]
      }
    };
  },
  methods: {
    // 加载表格数据
    async loadData() {
      this.tableLoading = true;
      try {
        // 模拟数据
        this.tableData = [
          {
            id: 1,
            year: "2024",
            teamId: "1",
            indicator: "安全事故发生率",
            targetValue: "0%",
            q1Assessment: 100,
            q2Assessment: 95,
            q3Assessment: 98,
            q4Assessment: 100
          },
          {
            id: 2,
            year: "2024",
            teamId: "1",
            indicator: "安全培训覆盖率",
            targetValue: "100%",
            q1Assessment: 100,
            q2Assessment: 100,
            q3Assessment: 100,
            q4Assessment: 100
          },
          {
            id: 3,
            year: "2024",
            teamId: "2",
            indicator: "安全隐患整改率",
            targetValue: "100%",
            q1Assessment: 95,
            q2Assessment: 98,
            q3Assessment: 100,
            q4Assessment: 100
          },
          {
            id: 4,
            year: "2024",
            teamId: "2",
            indicator: "员工安全考核合格率",
            targetValue: "≥95%",
            q1Assessment: 96,
            q2Assessment: 98,
            q3Assessment: 97,
            q4Assessment: 99
          },
          {
            id: 5,
            year: "2024",
            teamId: "3",
            indicator: "安全生产投入达标率",
            targetValue: "100%",
            q1Assessment: 100,
            q2Assessment: 100,
            q3Assessment: 100,
            q4Assessment: 100
          },
          {
            id: 6,
            year: "2024",
            teamId: "3",
            indicator: "重大危险源监控率",
            targetValue: "100%",
            q1Assessment: 100,
            q2Assessment: 98,
            q3Assessment: 100,
            q4Assessment: 100
          },
          {
            id: 7,
            year: "2024",
            teamId: "4",
            indicator: "应急演练完成率",
            targetValue: "100%",
            q1Assessment: 90,
            q2Assessment: 95,
            q3Assessment: 100,
            q4Assessment: 100
          },
          {
            id: 8,
            year: "2024",
            teamId: "4",
            indicator: "职业病防护设施配备率",
            targetValue: "100%",
            q1Assessment: 95,
            q2Assessment: 100,
            q3Assessment: 100,
            q4Assessment: 100
          },
          {
            id: 9,
            year: "2024",
            teamId: "5",
            indicator: "设备安全检查完成率",
            targetValue: "100%",
            q1Assessment: 98,
            q2Assessment: 100,
            q3Assessment: 100,
            q4Assessment: 100
          },
          {
            id: 10,
            year: "2024",
            teamId: "6",
            indicator: "安全管理制度执行率",
            targetValue: "100%",
            q1Assessment: 95,
            q2Assessment: 98,
            q3Assessment: 100,
            q4Assessment: 100
          }
        ];
        this.pagination.total = this.tableData.length;
      } finally {
        this.tableLoading = false;
      }
    },
    // 搜索
    handleSearch() {
      this.pagination.currentPage = 1;
      this.loadData();
    },
    // 重置搜索
    handleReset() {
      this.searchForm = {
        year: new Date().getFullYear().toString(),
        teamId: ""
      };
      this.handleSearch();
    },
    // 新增
    handleAdd() {
      this.dialogTitle = "新增考核";
      this.form = {
        year: "",
        teamId: "",
        indicator: "",
        targetValue: "",
        q1Assessment: 0,
        q2Assessment: 0,
        q3Assessment: 0,
        q4Assessment: 0
      };
      this.dialogVisible = true;
    },
    // 编辑
    handleEdit(row) {
      this.dialogTitle = "编辑考核";
      this.form = { ...row };
      this.dialogVisible = true;
    },
    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该考核记录吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          // 模拟删除
          const index = this.tableData.findIndex(item => item.id === row.id);
          if (index !== -1) {
            this.tableData.splice(index, 1);
            this.$message.success("删除成功");
          }
        })
        .catch(() => {});
    },
    // 提交表单
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          // 模拟提交
          if (this.form.id) {
            // 编辑
            const index = this.tableData.findIndex(
              item => item.id === this.form.id
            );
            if (index !== -1) {
              this.tableData.splice(index, 1, { ...this.form });
            }
          } else {
            // 新增
            this.tableData.push({
              id: Date.now(),
              ...this.form
            });
          }
          this.dialogVisible = false;
          this.$message.success("保存成功");
        }
      });
    },
    // 弹窗关闭回调
    handleDialogClosed() {
      this.$refs.form?.resetFields();
    },
    // 导出数据
    handleExport() {
      this.$message.success("数据导出成功");
    },
    // 获取操作按钮
    getOperationButtons(row) {
      return [
        {
          name: "编辑",
          type: "text",
          icon: "el-icon-edit",
          handler: () => this.handleEdit(row)
        },
        {
          name: "删除",
          type: "text",
          icon: "el-icon-delete",
          style: "color: #F56C6C;",
          handler: () => this.handleDelete(row)
        }
      ];
    },
    // 表格筛选方法
    filterMethod(val) {
      console.log("filterMethod:", val);
      this.loadData();
    },
    // 表格排序方法
    sortMethod(val) {
      console.log("sortMethod:", val);
      this.loadData();
    }
  }
};
</script>

<style lang="scss" scoped>
.safety-assessment {
  .search-bar {
    margin-bottom: 16px;

    .search-card {
      background-color: #f5f7fa;

      ::v-deep .el-card__body {
        padding: 16px;
      }
    }

    .search-form {
      margin-bottom: 0;

      .el-form-item {
        margin-bottom: 0;
      }
    }
  }

  .operation-bar {
    margin-bottom: 16px;
    display: flex;
    justify-content: flex-start;
    gap: 10px;
  }

  ::v-deep {
    .el-table {
      .el-button {
        padding: 0;
      }
    }

    .el-input-number {
      width: 120px;
    }
  }
}
</style>
