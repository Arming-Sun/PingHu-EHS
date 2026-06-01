<template>
  <space-dialog
    :visible.sync="visible"
    title="审核建议"
    width="700px"
    @confirm="handleConfirm"
  >
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="建议标题">
        <span>{{ form.title }}</span>
      </el-form-item>
      <el-form-item label="建议类型">
        <span>{{ form.type }}</span>
      </el-form-item>
      <el-form-item label="提交人">
        <span>{{ form.submitter }}</span>
      </el-form-item>
      <el-form-item label="提交时间">
        <span>{{ form.submitTime }}</span>
      </el-form-item>
      <el-form-item label="建议内容">
        <div class="content-box">{{ form.content }}</div>
      </el-form-item>
      <el-form-item label="附件">
        <div
          v-if="form.attachments && form.attachments.length"
          class="file-list"
        >
          <el-link
            v-for="(file, index) in form.attachments"
            :key="index"
            type="primary"
            :href="file.url"
            target="_blank"
            class="file-item"
          >
            <i class="el-icon-document"></i>
            {{ file.name }}
          </el-link>
        </div>
        <span v-else>--</span>
      </el-form-item>
      <el-divider content-position="left">审核信息</el-divider>
      <el-form-item label="审核结果" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio label="approved">通过</el-radio>
          <el-radio label="rejected">驳回</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="审核意见" prop="auditRemark">
        <el-input
          v-model="formData.auditRemark"
          type="textarea"
          :rows="3"
          placeholder="请输入审核意见"
          maxlength="200"
          show-word-limit
        />
      </el-form-item>
    </el-form>
  </space-dialog>
</template>

<script>
export default {
  name: "SuggestionAuditDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    form: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      formData: {
        status: "",
        auditRemark: ""
      },
      rules: {
        status: [
          { required: true, message: "请选择审核结果", trigger: "change" }
        ],
        auditRemark: [
          { required: true, message: "请输入审核意见", trigger: "blur" },
          {
            min: 5,
            max: 200,
            message: "长度在 5 到 200 个字符",
            trigger: "blur"
          }
        ]
      }
    };
  },
  watch: {
    visible(val) {
      if (!val) {
        this.$refs.form?.resetFields();
        this.formData = {
          status: "",
          auditRemark: ""
        };
      }
    }
  },
  methods: {
    // 确认提交
    handleConfirm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          // 调用审核接口
          console.log("提交数据:", {
            id: this.form.id,
            ...this.formData
          });
          this.$message.success("审核成功");
          this.$emit("success");
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.content-box {
  padding: 8px 12px;
  background-color: #f5f7fa;
  border-radius: 4px;
  line-height: 1.5;
  min-height: 60px;
  white-space: pre-wrap;
  word-break: break-all;
}

.file-list {
  display: flex;
  flex-wrap: wrap;
  margin: -4px;
  .file-item {
    margin: 4px 12px 4px 4px;
    .el-icon-document {
      margin-right: 4px;
    }
  }
}

::v-deep {
  .el-form-item__content {
    line-height: 32px;
  }
  .el-divider__text {
    font-size: 14px;
    color: #606266;
  }
  .el-textarea__inner {
    font-family: inherit;
  }
}
</style>
