<template>
  <space-dialog
    title="更新整改进度"
    :visible.sync="dialogVisible"
    width="560px"
    @cancel="handleCancel"
  >
    <el-form
      ref="form"
      :model="form"
      :rules="rules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="当前进展" prop="progressDesc">
        <el-input
          v-model="form.progressDesc"
          type="textarea"
          :rows="4"
          placeholder="请描述本次整改进展情况"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="佐证材料">
        <el-upload
          action="#"
          :auto-upload="false"
          :file-list="fileList"
          :on-change="handleFileChange"
          :on-remove="handleFileRemove"
          multiple
        >
          <el-button size="small" type="primary">上传照片/附件</el-button>
          <div slot="tip" class="el-upload__tip">
            支持上传整改现场照片等佐证材料
          </div>
        </el-upload>
      </el-form-item>
      <el-form-item label="">
        <el-checkbox v-model="form.submitAccept"
          >整改进度已完成，提交验收</el-checkbox
        >
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >确定</el-button
      >
    </template>
  </space-dialog>
</template>

<script>
export default {
  name: "ProgressUpdateDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      form: {
        progressDesc: "",
        submitAccept: false
      },
      fileList: [],
      rules: {
        progressDesc: [
          { required: true, message: "请填写当前进展", trigger: "blur" }
        ]
      }
    };
  },
  watch: {
    visible(val) {
      this.dialogVisible = val;
      if (val) {
        this.resetForm();
      }
    },
    dialogVisible(val) {
      this.$emit("update:visible", val);
    }
  },
  methods: {
    /**
     * 重置表单
     */
    resetForm() {
      this.form = { progressDesc: "", submitAccept: false };
      this.fileList = [];
      this.submitLoading = false;
      this.$nextTick(() => {
        if (this.$refs.form) {
          this.$refs.form.clearValidate();
        }
      });
    },
    /**
     * 文件变更
     */
    handleFileChange(file, fileList) {
      this.fileList = fileList;
    },
    /**
     * 文件移除
     */
    handleFileRemove(file, fileList) {
      this.fileList = fileList;
    },
    /**
     * 提交
     */
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (!valid) {
          return;
        }
        const attachments = this.fileList.map(f => f.name);
        this.submitLoading = true;
        this.$emit("submit", {
          progressDesc: this.form.progressDesc,
          submitAccept: this.form.submitAccept,
          attachments
        });
        this.submitLoading = false;
        this.dialogVisible = false;
      });
    },
    /**
     * 取消
     */
    handleCancel() {
      this.dialogVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
::v-deep .el-upload__tip {
  font-size: 12px;
  color: #909399;
  line-height: 1.5;
}
</style>
