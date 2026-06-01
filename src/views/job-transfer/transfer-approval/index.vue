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

    <!-- 审批弹窗 -->
    <space-dialog
      :visible.sync="dialogVisible"
      title="转岗审批"
      width="850px"
      class="approval-dialog"
      @close="handleDialogClose"
    >
      <!-- 申请信息 -->
      <div v-if="currentRow" class="info-form">
        <div class="info-title">申请信息</div>
        <el-form label-width="100px" size="small">
          <el-form-item label="申请编号">
            <span>{{ currentRow.code }}</span>
          </el-form-item>
          <el-form-item label="申请人">
            <span>{{ currentRow.applicant }}</span>
          </el-form-item>
          <el-form-item label="申请时间">
            <span>{{ currentRow.applyTime }}</span>
          </el-form-item>
          <el-form-item label="转岗信息">
            <space-table-page
              :columns="transferListColumns"
              :table-data="currentRow.transferList || []"
              :search-props="{
                resetBtn: false,
                queryBtn: false,
                addBtn: false,
                filterBtn: false
              }"
              :page-props="{
                pageSize: 10,
                currentPage: 1,
                total: currentRow.transferList
                  ? currentRow.transferList.length
                  : 0
              }"
            ></space-table-page>
          </el-form-item>
        </el-form>

        <el-divider></el-divider>

        <div class="info-title">审批信息</div>
        <!-- 审批表单 -->
        <el-form
          ref="form"
          :model="form"
          :rules="rules"
          label-width="100px"
          size="small"
        >
          <el-form-item label="审批结果" prop="approvalResult">
            <el-radio-group v-model="form.approvalResult">
              <el-radio label="approved">同意</el-radio>
              <el-radio label="rejected">驳回</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="审批意见" prop="approvalComment">
            <el-input
              v-model="form.approvalComment"
              type="textarea"
              :rows="3"
              placeholder="请输入审批意见"
            ></el-input>
          </el-form-item>
          <el-form-item label="附件" prop="attachments">
            <div class="upload-area">
              <div class="upload-actions">
                <el-button
                  type="primary"
                  size="small"
                  icon="el-icon-upload2"
                  @click="handleUploadClick"
                >
                  上传附件
                </el-button>
                <span class="upload-tip"
                  >支持格式：PDF、Word、JPG、PNG，单个文件不超过10M</span
                >
              </div>
              <space-comm-uploadfile
                v-model="form.attachments"
                :file-list="form.attachments"
                :limit="5"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                tip="请上传相关材料"
              />
            </div>
          </el-form-item>
        </el-form>
      </div>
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
      width="850px"
      class="approval-dialog"
    >
      <div v-if="currentRow" class="info-form">
        <div class="info-title">申请信息</div>
        <el-form label-width="100px" size="small">
          <el-form-item label="申请编号">
            <span>{{ currentRow.code }}</span>
          </el-form-item>
          <el-form-item label="申请人">
            <span>{{ currentRow.applicant }}</span>
          </el-form-item>
          <el-form-item label="申请时间">
            <span>{{ currentRow.applyTime }}</span>
          </el-form-item>
          <el-form-item label="转岗信息">
            <space-table-page
              :columns="transferListColumns"
              :table-data="currentRow.transferList || []"
              :search-props="{
                resetBtn: false,
                queryBtn: false,
                addBtn: false,
                filterBtn: false
              }"
              :page-props="{
                pageSize: 10,
                currentPage: 1,
                total: currentRow.transferList
                  ? currentRow.transferList.length
                  : 0
              }"
            ></space-table-page>
          </el-form-item>
        </el-form>

        <template v-if="currentRow.status !== 'pending'">
          <el-divider></el-divider>
          <div class="info-title">审批信息</div>
          <el-form label-width="100px" size="small">
            <el-form-item label="审批人">
              <span>{{ currentRow.approver }}</span>
            </el-form-item>
            <el-form-item label="审批时间">
              <span>{{ currentRow.approvalTime }}</span>
            </el-form-item>
            <el-form-item label="审批结果">
              <el-tag
                :type="
                  currentRow.approvalResult === 'approved'
                    ? 'success'
                    : 'danger'
                "
              >
                {{ currentRow.approvalResult === "approved" ? "同意" : "驳回" }}
              </el-tag>
            </el-form-item>
            <el-form-item label="审批意见">
              <span>{{ currentRow.approvalComment }}</span>
            </el-form-item>
            <el-form-item
              v-if="currentRow.attachments && currentRow.attachments.length"
              label="附件"
            >
              <div
                v-for="(file, index) in currentRow.attachments"
                :key="index"
                class="file-item"
              >
                <el-link
                  type="primary"
                  :underline="false"
                  icon="el-icon-document"
                >
                  {{ file.name }}
                </el-link>
              </div>
            </el-form-item>
          </el-form>
        </template>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="detailVisible = false">关 闭</el-button>
      </div>
    </space-dialog>
  </page-card>
</template>

<script>
import ButtonSet from "@/components/buttonSet";
export default {
  name: "TransferApproval",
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
      searchProps: {
        resetBtn: true,
        resetText: "重置",
        queryBtn: false,
        addBtn: false,
        filterBtn: true,
        handleReset: this.handleReset,
        handleQuery: this.searchRes
      },
      // 状态选项
      statusOptions: [
        { value: "pending", label: "待审批" },
        { value: "approved", label: "已通过" },
        { value: "rejected", label: "已驳回" }
      ],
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
              approved: "已通过",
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
      submitLoading: false,
      // 表单数据
      form: {
        approvalResult: "",
        approvalComment: "",
        attachments: []
      },
      // 表单校验规则
      rules: {
        approvalResult: [
          { required: true, message: "请选择审批结果", trigger: "change" }
        ],
        approvalComment: [
          { required: true, message: "请输入审批意见", trigger: "blur" }
        ]
      },
      // 当前操作的记录
      currentRow: null,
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
      // 查看详情弹窗
      detailVisible: false
    };
  },
  created() {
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
            status: "approved",
            transferList: [
              {
                name: "钱七",
                originalPosition: "人事专员",
                targetPosition: "人事主管",
                planTime: "2024-03-01",
                remark: "岗位晋升"
              }
            ],
            approver: "王经理",
            approvalTime: "2024-01-12 09:30:00",
            approvalResult: "approved",
            approvalComment: "同意晋升，请做好工作交接",
            attachments: [
              { name: "晋升审批表.pdf" },
              { name: "工作交接清单.xlsx" }
            ]
          },
          {
            id: 3,
            code: "ZG202401003",
            applicant: "孙八",
            applyTime: "2024-01-12 16:00:00",
            status: "rejected",
            transferList: [
              {
                name: "周九",
                originalPosition: "销售专员",
                targetPosition: "市场专员",
                planTime: "2024-02-01",
                remark: "个人意愿"
              }
            ],
            approver: "李经理",
            approvalTime: "2024-01-13 10:20:00",
            approvalResult: "rejected",
            approvalComment: "当前销售任务重，建议完成后再考虑",
            attachments: [{ name: "销售任务统计.xlsx" }]
          }
        ];
        this.pageProps.total = 3;
        this.tableLoading = false;
      }, 500);
    },
    // 搜索结果
    searchRes() {
      this.pageProps.currentPage = 1;
      this.search();
    },
    // 过滤方法
    filterMethod() {
      this.search();
    },
    // 获取操作按钮
    getOperationButtons(row) {
      const buttons = [];
      if (row.status === "pending") {
        buttons.push({
          name: "审批",
          icon: "el-icon-check",
          handler: () => this.handleApprove(row)
        });
      }
      buttons.push({
        name: "查看",
        icon: "el-icon-view",
        handler: () => this.viewDetail(row)
      });
      return buttons;
    },
    // 审批
    handleApprove(row) {
      this.currentRow = JSON.parse(JSON.stringify(row)); // 深拷贝数据
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.$refs.form && this.$refs.form.resetFields();
      });
    },
    // 查看详情
    viewDetail(row) {
      this.currentRow = row;
      this.detailVisible = true;
    },
    // 提交审批
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          this.submitLoading = true;
          setTimeout(() => {
            this.$message.success("审批成功");
            this.submitLoading = false;
            this.dialogVisible = false;
            this.search();
          }, 500);
        }
      });
    },
    // 关闭弹窗
    handleDialogClose() {
      this.$refs.form && this.$refs.form.resetFields();
      this.form = {
        approvalResult: "",
        approvalComment: "",
        attachments: []
      };
      this.currentRow = null;
    },
    // 处理上传附件
    handleUploadClick() {
      // 实现上传附件的逻辑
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

.approval-dialog {
  ::v-deep .el-dialog__body {
    padding: 20px 20px 10px;
  }
}

.info-form {
  .info-title {
    font-size: 16px;
    font-weight: bold;
    color: #303133;
    margin-bottom: 20px;
    padding-left: 10px;
    border-left: 4px solid #409eff;
  }

  .el-form-item {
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

.el-divider {
  margin: 25px 0;
}

.file-item {
  margin-bottom: 8px;
  &:last-child {
    margin-bottom: 0;
  }
}

.el-tag {
  font-size: 13px;
}

.info-form {
  ::v-deep .el-form-item__content {
    line-height: 32px;
    color: #606266;
  }
}

.upload-area {
  .upload-actions {
    margin-bottom: 10px;

    .upload-tip {
      margin-left: 10px;
      font-size: 12px;
      color: #909399;
    }
  }
}
</style>
