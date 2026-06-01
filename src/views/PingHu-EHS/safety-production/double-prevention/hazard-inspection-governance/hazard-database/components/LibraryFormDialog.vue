<template>
  <space-dialog
    :title="dialogTitle"
    :visible.sync="dialogVisible"
    width="520px"
    @cancel="handleClose"
  >
    <el-form
      ref="libraryForm"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="隐患库名称" prop="libraryName">
        <el-input
          v-model="formData.libraryName"
          placeholder="请输入隐患库名称"
          maxlength="50"
          show-word-limit
          clearable
        />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input
          v-model="formData.remark"
          type="textarea"
          :rows="3"
          placeholder="可填写隐患库用途说明"
          maxlength="200"
          show-word-limit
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
const DEFAULT_FORM = () => ({
  libraryName: "",
  remark: ""
});

export default {
  name: "LibraryFormDialog",
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      mode: "add",
      currentRow: null,
      formData: DEFAULT_FORM(),
      formRules: {
        libraryName: [
          { required: true, message: "请输入隐患库名称", trigger: "blur" }
        ]
      }
    };
  },
  computed: {
    dialogTitle() {
      return this.mode === "add" ? "新建隐患库" : "编辑隐患库";
    }
  },
  methods: {
    /**
     * 打开弹窗
     */
    open(mode, row) {
      this.mode = mode;
      this.currentRow = row || null;
      this.formData =
        mode === "edit" && row
          ? { libraryName: row.libraryName, remark: row.remark || "" }
          : DEFAULT_FORM();
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.libraryForm) {
          this.$refs.libraryForm.clearValidate();
        }
      });
    },
    handleClose() {
      this.dialogVisible = false;
      this.submitLoading = false;
    },
    handleConfirm() {
      this.$refs.libraryForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.$emit("confirm", {
          mode: this.mode,
          row: this.currentRow,
          form: { ...this.formData }
        });
        this.handleClose();
      });
    }
  }
};
</script>
