<template>
  <space-dialog
    :title="dialogTitle"
    :visible.sync="dialogVisible"
    width="480px"
    :append-to-body="true"
    :modal-append-to-body="true"
    :destroy-on-close="false"
  >
    <el-form
      ref="recordForm"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      size="small"
    >
      <el-form-item label="最近复审日期" prop="lastReviewDate">
        <el-date-picker
          v-model="formData.lastReviewDate"
          type="date"
          placeholder="请选择最近复审日期"
          value-format="yyyy-MM-dd"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="下次复审日期" prop="nextReviewDate">
        <el-date-picker
          v-model="formData.nextReviewDate"
          type="date"
          placeholder="请选择下次复审日期"
          value-format="yyyy-MM-dd"
          style="width: 100%"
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
  id: null,
  lastReviewDate: "",
  nextReviewDate: ""
});

export default {
  name: "ReviewRecordFormDialog",
  data() {
    const validateNextDate = (rule, value, callback) => {
      if (!value) {
        callback(new Error("请选择下次复审日期"));
        return;
      }
      if (
        this.formData.lastReviewDate &&
        value < this.formData.lastReviewDate
      ) {
        callback(new Error("下次复审日期不能早于最近复审日期"));
        return;
      }
      callback();
    };
    return {
      dialogVisible: false,
      submitLoading: false,
      mode: "add",
      formData: DEFAULT_FORM(),
      formRules: {
        lastReviewDate: [
          { required: true, message: "请选择最近复审日期", trigger: "change" }
        ],
        nextReviewDate: [{ validator: validateNextDate, trigger: "change" }]
      }
    };
  },
  computed: {
    dialogTitle() {
      return this.mode === "add" ? "新增复审记录" : "编辑复审记录";
    }
  },
  methods: {
    /**
     * 打开弹窗
     * @param {string} mode - add | edit
     * @param {Object} row - 编辑时的行数据
     */
    open(mode, row) {
      this.mode = mode;
      this.formData =
        mode === "edit" && row
          ? {
              id: row.id,
              lastReviewDate: row.lastReviewDate,
              nextReviewDate: row.nextReviewDate
            }
          : DEFAULT_FORM();
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.$refs.recordForm && this.$refs.recordForm.clearValidate();
      });
    },
    handleClose() {
      this.dialogVisible = false;
      this.submitLoading = false;
    },
    /**
     * 确认提交
     */
    handleConfirm() {
      this.$refs.recordForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        this.$emit("confirm", {
          mode: this.mode,
          data: { ...this.formData }
        });
        this.submitLoading = false;
        this.handleClose();
      });
    }
  }
};
</script>
