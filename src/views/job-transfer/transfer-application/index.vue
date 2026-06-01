<template>
  <page-card :title="$route.meta.title" border>
    <space-table-page
      v-loading="tableLoading"
      :action="search"
      :columns="tableProps"
      :table-data="tableData"
      :search-props="searchProps"
      :page-props="pageProps"
      @filter-method="filterMethod"
    >
      <template #search>
        <div class="flex align-center" style="margin-right: 5px;">
          <el-input
            v-model="searchForm.searchKey"
            class="search-input"
            placeholder="申请编号/申请人"
            @keyup.enter.native="searchRes"
          >
            <em slot="suffix" class="el-icon-search" @click="searchRes"></em>
          </el-input>
          <el-select
            v-model="searchForm.status"
            placeholder="状态"
            clearable
            @change="searchRes"
          >
            <el-option
              v-for="item in statusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
      </template>
      <template #searchBtns>
        <el-button-group>
          <el-button type="primary" icon="el-icon-plus" @click="handleAdd">
            新增申请
          </el-button>
        </el-button-group>
      </template>

      <template #code="{ row }">
        <el-link type="primary" @click="viewDetail(row)">{{
          row.code
        }}</el-link>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="280" fixed="right">
          <template slot-scope="scope">
            <button-set
              :btn-data="getOperationButtons(scope.row)"
              :option="{
                isHidden: true,
                showNum: 4,
                trigger: 'click',
                placement: 'top'
              }"
            ></button-set>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <!-- 新增/编辑申请弹窗 -->
    <space-dialog
      :visible.sync="dialogVisible"
      :title="dialogType === 'add' ? '新增申请' : '编辑申请'"
      width="850px"
      @close="handleDialogClose"
    >
      <el-form
        ref="form"
        :model="form"
        :rules="rules"
        label-width="100px"
        size="small"
      >
        <el-form-item label="申请编号" prop="code">
          <el-input
            v-model="form.code"
            disabled
            placeholder="系统自动生成"
          ></el-input>
        </el-form-item>
        <el-form-item label="申请人" prop="applicant">
          <el-input
            v-model="form.applicant"
            disabled
            :value="currentUser"
          ></el-input>
        </el-form-item>
        <el-form-item label="申请时间" prop="applyTime">
          <el-input
            v-model="form.applyTime"
            disabled
            :value="currentTime"
          ></el-input>
        </el-form-item>

        <!-- 转岗人员信息表格 -->
        <el-form-item label="转岗信息" prop="transferList">
          <div class="transfer-list-actions">
            <el-button type="text" icon="el-icon-plus" @click="addTransferItem">
              添加转岗人员
            </el-button>
          </div>
          <el-table :data="form.transferList" border style="width: 100%">
            <el-table-column label="转岗人姓名" prop="name" width="150">
              <template slot-scope="scope">
                <el-input
                  v-model="scope.row.name"
                  placeholder="请输入姓名"
                ></el-input>
              </template>
            </el-table-column>
            <el-table-column
              label="转岗原岗位"
              prop="originalPosition"
              width="180"
            >
              <template slot-scope="scope">
                <el-input
                  v-model="scope.row.originalPosition"
                  placeholder="请输入原岗位"
                ></el-input>
              </template>
            </el-table-column>
            <el-table-column label="目标岗位" prop="targetPosition" width="180">
              <template slot-scope="scope">
                <el-input
                  v-model="scope.row.targetPosition"
                  placeholder="请输入目标岗位"
                ></el-input>
              </template>
            </el-table-column>
            <el-table-column label="计划转岗时间" prop="planTime" width="180">
              <template slot-scope="scope">
                <el-date-picker
                  v-model="scope.row.planTime"
                  type="date"
                  placeholder="选择日期"
                  value-format="yyyy-MM-dd"
                  style="width: 100%"
                ></el-date-picker>
              </template>
            </el-table-column>
            <el-table-column label="备注信息" prop="remark">
              <template slot-scope="scope">
                <el-input
                  v-model="scope.row.remark"
                  placeholder="请输入备注信息"
                ></el-input>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="60" fixed="right">
              <template slot-scope="scope">
                <el-button
                  type="text"
                  icon="el-icon-delete"
                  @click="removeTransferItem(scope.$index)"
                ></el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >确 定</el-button
        >
      </div>
    </space-dialog>

    <!-- 查看详情弹窗 -->
    <space-dialog
      :visible.sync="detailVisible"
      title="查看详情"
      width="1000px"
      class="transfer-detail-dialog"
    >
      <el-form label-width="100px" size="small">
        <el-form-item label="申请编号">
          <span>{{ detailData.code }}</span>
        </el-form-item>
        <el-form-item label="申请人">
          <span>{{ detailData.applicant }}</span>
        </el-form-item>
        <el-form-item label="申请时间">
          <span>{{ detailData.applyTime }}</span>
        </el-form-item>
        <el-form-item label="转岗信息">
          <space-table-page
            :columns="transferListColumns"
            :table-data="detailData.transferList || []"
            :search-props="{
              resetBtn: false,
              queryBtn: false,
              addBtn: false,
              filterBtn: false
            }"
            :page-props="{
              pageSize: 10,
              currentPage: 1,
              total: detailData.transferList
                ? detailData.transferList.length
                : 0
            }"
          ></space-table-page>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="detailVisible = false">关 闭</el-button>
      </div>
    </space-dialog>
  </page-card>
</template>

<script>
import ButtonSet from "@/components/buttonSet";
export default {
  name: "TransferApplication",
  components: {
    ButtonSet
  },
  data() {
    return {
      // 表格加载状态
      tableLoading: false,
      // 搜索表单
      searchForm: {
        searchKey: "",
        status: ""
      },
      // 状态选项
      statusOptions: [
        { value: "pending", label: "待审批" },
        { value: "approved", label: "已审批" },
        { value: "rejected", label: "已驳回" }
      ],
      // 搜索栏配置
      searchProps: {
        resetBtn: true,
        resetText: "重置",
        queryBtn: true,
        queryText: "查询",
        addBtn: false,
        filterBtn: true,
        handleReset: this.handleReset,
        handleQuery: this.searchRes
      },
      // 表格属性
      tableProps: [
        { label: "申请编号", prop: "code", minWidth: 150, slotName: "code" },
        { label: "申请人", prop: "applicant", width: 120 },
        { label: "申请时间", prop: "applyTime", minWidth: 160 },
        {
          label: "状态",
          prop: "status",
          width: 100,
          formatter: row => {
            const statusMap = {
              pending: "待审批",
              approved: "已审批",
              rejected: "已驳回"
            };
            return statusMap[row.status] || row.status;
          }
        }
      ],
      // 表格数据
      tableData: [],
      // 分页属性
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      },
      // 弹窗相关
      dialogVisible: false,
      dialogType: "add",
      submitLoading: false,
      // 详情弹窗
      detailVisible: false,
      detailData: {},
      // 转岗信息表格列配置
      transferListColumns: [
        {
          label: "转岗人姓名",
          prop: "name",
          attrs: { width: 150 }
        },
        {
          label: "转岗原岗位",
          prop: "originalPosition",
          attrs: { width: 180 }
        },
        {
          label: "目标岗位",
          prop: "targetPosition",
          attrs: { width: 180 }
        },
        {
          label: "计划转岗时间",
          prop: "planTime",
          attrs: { width: 180 }
        },
        {
          label: "备注信息",
          prop: "remark",
          attrs: { minWidth: 200 }
        }
      ],
      // 表单对象
      form: {
        code: "",
        applicant: "",
        applyTime: "",
        transferList: []
      },
      // 表单校验规则
      rules: {
        transferList: [
          {
            type: "array",
            required: true,
            message: "请至少添加一条转岗信息",
            trigger: "change"
          }
        ]
      },
      // 当前用户
      currentUser: "系统管理员", // 这里应该从用户系统获取
      currentTime: ""
    };
  },
  created() {
    this.currentTime = this.formatDate(new Date());
    this.search();
  },
  methods: {
    // 搜索
    search() {
      this.tableLoading = true;
      // 模拟接口请求
      setTimeout(() => {
        this.tableData = [
          {
            id: 1,
            code: "ZG202401001",
            applicant: "张三",
            applyTime: "2024-01-10 10:00:00",
            status: "pending",
            transferList: [
              {
                name: "李四",
                originalPosition: "开发工程师",
                targetPosition: "产品经理",
                planTime: "2024-02-01",
                remark: "个人发展需要"
              },
              {
                name: "王五",
                originalPosition: "测试工程师",
                targetPosition: "开发工程师",
                planTime: "2024-02-15",
                remark: "部门人员调整"
              }
            ]
          },
          {
            id: 2,
            code: "ZG202401002",
            applicant: "赵六",
            applyTime: "2024-01-11 14:30:00",
            status: "pending",
            transferList: [
              {
                name: "钱七",
                originalPosition: "人事专员",
                targetPosition: "人事主管",
                planTime: "2024-03-01",
                remark: "岗位晋升"
              }
            ]
          }
        ];
        this.pageProps.total = 2;
        this.tableLoading = false;
      }, 500);
    },
    // 搜索结果
    searchRes() {
      this.pageProps.currentPage = 1;
      this.search();
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        searchKey: "",
        status: ""
      };
      this.pageProps.currentPage = 1;
      this.search();
    },
    // 过滤方法
    filterMethod() {
      this.search();
    },
    // 获取操作按钮
    getOperationButtons(row) {
      const vm = this;
      return [
        {
          name: "编辑",
          icon: "el-icon-edit",
          handler: function() {
            vm.handleEdit(row);
          },
          v_if: function() {
            return row.status === "pending";
          }
        },
        {
          name: "删除",
          icon: "el-icon-delete",
          type: "danger",
          handler: function() {
            vm.handleDelete(row);
          },
          v_if: function() {
            return row.status === "pending";
          }
        },
        {
          name: "查看",
          icon: "el-icon-view",
          handler: function() {
            vm.viewDetail(row);
          },
          v_if: function() {
            return true;
          }
        }
      ];
    },
    // 新增申请
    handleAdd() {
      this.dialogType = "add";
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.resetForm();
      });
    },
    // 编辑申请
    handleEdit(row) {
      this.dialogType = "edit";
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.form = {
          ...row,
          attachments: [],
          transferList: row.transferList.map(item => ({ ...item }))
        };
      });
    },
    // 查看详情
    viewDetail(row) {
      this.detailData = row;
      this.detailVisible = true;
    },
    // 删除申请
    handleDelete(row) {
      this.$confirm("确认删除该转岗申请?", "提示", {
        type: "warning"
      })
        .then(() => {
          this.tableLoading = true;
          setTimeout(() => {
            this.$message.success("删除成功");
            this.search();
          }, 500);
        })
        .catch(() => {});
    },
    // 提交表单
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          // 这里添加提交逻辑
          console.log("提交的表单数据：", this.form);
          this.dialogVisible = false;
        }
      });
    },
    // 关闭弹窗
    handleDialogClose() {
      this.$refs.form.resetFields();
      this.resetForm();
    },
    formatDate(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours}:${minutes}`;
    },
    // 添加转岗人员
    addTransferItem() {
      this.form.transferList.push({
        name: "",
        originalPosition: "",
        targetPosition: "",
        planTime: "",
        remark: ""
      });
    },
    // 删除转岗人员
    removeTransferItem(index) {
      this.form.transferList.splice(index, 1);
    },
    // 重置表单
    resetForm() {
      this.form = {
        code: "",
        applicant: this.currentUser,
        applyTime: this.formatDate(new Date()),
        transferList: []
      };
    }
  }
};
</script>

<style lang="scss" scoped>
.flex {
  display: flex;
}

.align-center {
  align-items: center;
}

.search-input {
  width: 200px;
  margin-right: 10px;
}

::v-deep {
  .el-select {
    width: 120px;
    margin-right: 10px;
  }

  .el-table {
    .el-table__header th {
      background-color: #f5f7fa;
      color: #606266;
    }
  }
}

.transfer-list-actions {
  margin-bottom: 10px;
  text-align: right;
}

.el-table {
  margin-bottom: 10px;
}

::v-deep .el-table .el-input {
  width: 100%;
}

::v-deep .el-form-item__content {
  line-height: 1;
}

.transfer-detail-dialog {
  ::v-deep .el-form-item {
    margin-bottom: 15px;

    .el-form-item__label {
      font-weight: bold;
      color: #606266;
    }

    .el-form-item__content {
      line-height: 32px;
    }
  }

  .space-table-page {
    margin: -10px;
  }
}
</style>
