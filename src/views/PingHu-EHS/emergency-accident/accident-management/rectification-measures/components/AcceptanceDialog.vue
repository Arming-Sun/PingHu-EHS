<template>
  <space-dialog
    title="整改验收"
    :visible.sync="dialogVisible"
    width="520px"
    @cancel="handleCancel"
  >
    <el-form
      ref="form"
      :model="form"
      :rules="rules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="验收结果" prop="result">
        <el-radio-group v-model="form.result">
          <el-radio label="pass">通过</el-radio>
          <el-radio label="reject">不通过</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        :label="form.result === 'reject' ? '退回意见' : '验收意见'"
        prop="remark"
      >
        <el-input
          v-model="form.remark"
          type="textarea"
          :rows="4"
          :placeholder="
            form.result === 'reject'
              ? '验收不通过时请填写退回意见'
              : '请填写验收意见（选填）'
          "
          maxlength="300"
          show-word-limit
        />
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
  name: "AcceptanceDialog",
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
        result: "pass",
        remark: ""
      },
      rules: {
        result: [
          { required: true, message: "请选择验收结果", trigger: "change" }
        ],
        remark: [
          {
            validator: (rule, value, callback) => {
              if (this.form.result === "reject" && !(value || "").trim()) {
                callback(new Error("验收不通过时请填写退回意见"));
                return;
              }
              callback();
            },
            trigger: "blur"
          }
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
    },
    "form.result"() {
      this.$nextTick(() => {
        if (this.$refs.form) {
          this.$refs.form.clearValidate("remark");
        }
      });
    }
  },
  methods: {
    /**
     * 重置表单
     */
    resetForm() {
      this.form = { result: "pass", remark: "" };
      this.submitLoading = false;
      this.$nextTick(() => {
        if (this.$refs.form) {
          this.$refs.form.clearValidate();
        }
      });
    },
    /**
     * 提交
     */
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (!valid) {
          return;
        }
        const actionText = this.form.result === "pass" ? "通过" : "不通过";
        this.$confirm(`确认验收${actionText}？`, "提示", { type: "warning" })
          .then(() => {
            this.submitLoading = true;
            this.$emit("submit", { ...this.form });
            this.submitLoading = false;
            this.dialogVisible = false;
          })
          .catch(() => {});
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
