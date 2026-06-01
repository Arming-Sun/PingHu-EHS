<template>
  <page-card :title="$route.meta.title" border :go-back="goBack">
    <space-table-page
      :columns="columns"
      :table-data="[detailData]"
      :search-props="searchProps"
      :page-props="pageProps"
    >
      <!-- 自定义列 -->
      <template #attachments="{row}">
        <template v-if="row.attachments && row.attachments.length">
          <div
            v-for="(file, index) in row.attachments"
            :key="index"
            class="file-item"
          >
            <el-link type="primary" :underline="false" icon="el-icon-document">
              {{ file.name }}
            </el-link>
          </div>
        </template>
        <span v-else class="text-muted">暂无附件</span>
      </template>
      <template #approvalAttachments="{row}">
        <template
          v-if="row.approvalAttachments && row.approvalAttachments.length"
        >
          <div
            v-for="(file, index) in row.approvalAttachments"
            :key="index"
            class="file-item"
          >
            <el-link type="primary" :underline="false" icon="el-icon-document">
              {{ file.name }}
            </el-link>
          </div>
        </template>
        <span v-else class="text-muted">暂无附件</span>
      </template>
    </space-table-page>

    <!-- 审批操作区域 -->
    <div v-if="detailData.status === 'pending'" class="operation-area">
      <el-button type="primary" @click="handleApprove">审批</el-button>
    </div>

    <!-- 审批弹窗 -->
    <space-dialog
      :visible.sync="dialogVisible"
      title="转岗审批"
      width="650px"
      @close="handleDialogClose"
    >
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
          <space-comm-uploadfile
            v-model="form.attachments"
            :file-list="form.attachments"
            :limit="5"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            tip="请上传相关材料"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >确 定</el-button
        >
      </div>
    </space-dialog>
  </page-card>
</template>

<script>
export default {
  name: "TransferApprovalDetail",
  data() {
    return {
      detailData: {
        code: "ZG202401001",
        applicant: "张三",
        originalPosition: "开发工程师",
        targetPosition: "产品经理",
        applyTime: "2024-01-10 10:00:00",
        status: "pending",
        reason: "个人发展需要",
        attachments: [{ name: "个人简历.pdf" }],
        approver: "李四",
        approvalTime: "2024-01-11 14:30:00",
        approvalResult: "approved",
        approvalComment: "同意申请",
        approvalAttachments: [{ name: "审批材料.pdf" }]
      },
      // 搜索栏配置
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: false
      },
      // 分页参数
      pageProps: {
        pageSize: 1,
        currentPage: 1,
        total: 1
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
      }
    };
  },
  computed: {
    columns() {
      return [
        {
          prop: "code",
          label: "申请编号",
          attrs: {
            minWidth: 140,
            fixed: "left"
          }
        },
        {
          prop: "applicant",
          label: "申请人",
          attrs: { width: 100 }
        },
        {
          prop: "originalPosition",
          label: "原岗位",
          attrs: { width: 140 }
        },
        {
          prop: "targetPosition",
          label: "目标岗位",
          attrs: { width: 140 }
        },
        {
          prop: "applyTime",
          label: "申请时间",
          attrs: { width: 160 }
        },
        {
          prop: "status",
          label: "状态",
          type: "enum",
          dict: [
            { label: "待提交", value: "draft" },
            { label: "审批中", value: "pending" },
            { label: "已通过", value: "approved" },
            { label: "已驳回", value: "rejected" }
          ],
          attrs: { width: 100 }
        },
        {
          prop: "reason",
          label: "转岗原因",
          attrs: { minWidth: 180 }
        },
        {
          prop: "attachments",
          label: "申请附件",
          slot: true,
          attrs: { minWidth: 160 }
        },
        {
          prop: "approver",
          label: "审批人",
          attrs: { width: 100 }
        },
        {
          prop: "approvalTime",
          label: "审批时间",
          attrs: { width: 160 }
        },
        {
          prop: "approvalResult",
          label: "审批结果",
          type: "enum",
          dict: [
            { label: "同意", value: "approved" },
            { label: "驳回", value: "rejected" }
          ],
          attrs: { width: 100 }
        },
        {
          prop: "approvalComment",
          label: "审批意见",
          attrs: { minWidth: 180 }
        },
        {
          prop: "approvalAttachments",
          label: "审批附件",
          slot: true,
          attrs: {
            minWidth: 160,
            fixed: "right"
          }
        }
      ];
    }
  },
  created() {
    this.getDetail();
  },
  methods: {
    // 返回上一页
    goBack() {
      this.$router.push({ name: "TransferApproval" });
    },
    // 获取详情数据
    getDetail() {
      const id = this.$route.query.id;
      // 这里应该调用接口获取详情数据
      console.log("获取详情数据，ID:", id);
    },
    // 打开审批弹窗
    handleApprove() {
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.$refs.form && this.$refs.form.resetFields();
      });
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
            this.getDetail();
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
    }
  }
};
</script>

<style lang="scss" scoped>
.text-muted {
  color: #909399;
}

.file-item {
  margin-bottom: 8px;
  &:last-child {
    margin-bottom: 0;
  }
}

.operation-area {
  margin-top: 20px;
  text-align: center;
}
</style>
