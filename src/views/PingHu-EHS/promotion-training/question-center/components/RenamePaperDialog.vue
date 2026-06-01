<template>
  <space-dialog
    title="重命名试卷"
    :visible.sync="dialogVisible"
    width="480px"
    @cancel="handleClose"
  >
    <el-form
      ref="form"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="试卷名称" prop="paperName">
        <el-input
          v-model="formData.paperName"
          placeholder="请输入试卷名称"
          maxlength="100"
          show-word-limit
          clearable
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleConfirm"
        >确定</el-button
      >
    </template>
  </space-dialog>
</template>

<script>
export default {
  name: "RenamePaperDialog",
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      paperId: "",
      formData: { paperName: "" },
      formRules: {
        paperName: [
          { required: true, message: "请输入试卷名称", trigger: "blur" }
        ]
      }
    };
  },
  methods: {
    /**
     * 打开弹窗
     * @param {Object} row - 试卷行
     */
    open(row) {
      this.paperId = row.id;
      this.formData.paperName = row.paperName || "";
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.form) {
          this.$refs.form.clearValidate();
        }
      });
    },
    /**
     * 确认重命名
     */
    handleConfirm() {
      this.$refs.form.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        this.$emit("confirm", {
          id: this.paperId,
          paperName: this.formData.paperName.trim()
        });
        this.submitLoading = false;
        this.dialogVisible = false;
      });
    },
    /**
     * 关闭
     */
    handleClose() {
      this.dialogVisible = false;
    }
  }
};
</script>
