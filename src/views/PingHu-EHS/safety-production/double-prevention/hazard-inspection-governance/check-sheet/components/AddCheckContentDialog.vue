<template>
  <space-dialog
    title="添加检查内容"
    :visible.sync="dialogVisible"
    width="520px"
    @cancel="handleClose"
  >
    <el-form
      ref="contentForm"
      :model="formData"
      :rules="formRules"
      label-width="90px"
      size="small"
    >
      <el-form-item label="检查内容" prop="content">
        <el-input
          v-model="formData.content"
          type="textarea"
          :rows="5"
          placeholder="请输入检查内容"
          maxlength="200"
          show-word-limit
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="handleConfirm">确定</el-button>
    </template>
  </space-dialog>
</template>

<script>
export default {
  name: "AddCheckContentDialog",
  data() {
    return {
      dialogVisible: false,
      formData: { content: "" },
      formRules: {
        content: [
          { required: true, message: "请输入检查内容", trigger: "blur" },
          { max: 200, message: "检查内容不超过200个字符", trigger: "blur" }
        ]
      }
    };
  },
  methods: {
    /**
     * 打开弹窗
     */
    open() {
      this.formData = { content: "" };
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.contentForm) {
          this.$refs.contentForm.clearValidate();
        }
      });
    },
    /**
     * 关闭弹窗
     */
    handleClose() {
      this.dialogVisible = false;
    },
    /**
     * 确认添加
     */
    handleConfirm() {
      this.$refs.contentForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.$emit("confirm", this.formData.content.trim());
        this.handleClose();
      });
    }
  }
};
</script>
