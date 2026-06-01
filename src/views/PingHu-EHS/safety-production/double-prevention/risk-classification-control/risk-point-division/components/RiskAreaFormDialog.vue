<template>
  <space-dialog
    :title="dialogTitle"
    :visible.sync="dialogVisible"
    width="480px"
    @cancel="handleClose"
  >
    <el-form
      ref="areaForm"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="区域名称" prop="areaName">
        <el-input
          v-model="formData.areaName"
          placeholder="请输入风险区域名称"
          maxlength="50"
          show-word-limit
          clearable
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
        确定
      </el-button>
    </template>
  </space-dialog>
</template>

<script>
const DEFAULT_FORM = () => ({
  id: "",
  areaName: ""
});

export default {
  name: "RiskAreaFormDialog",
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      mode: "add",
      formData: DEFAULT_FORM(),
      formRules: {
        areaName: [
          { required: true, message: "请输入风险区域名称", trigger: "blur" },
          {
            validator: (rule, value, callback) => {
              const name = (value || "").trim();
              if (!name) {
                callback(new Error("请输入风险区域名称"));
                return;
              }
              if (name.length > 50) {
                callback(new Error("区域名称不超过50字"));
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
  computed: {
    /**
     * 弹窗标题
     */
    dialogTitle() {
      return this.mode === "edit" ? "编辑风险区域" : "新增风险区域";
    }
  },
  methods: {
    /**
     * 打开新增弹窗
     */
    openAdd() {
      this.mode = "add";
      this.formData = DEFAULT_FORM();
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.areaForm) {
          this.$refs.areaForm.clearValidate();
        }
      });
    },
    /**
     * 打开编辑弹窗
     * @param {Object} row - 区域数据
     */
    openEdit(row) {
      this.mode = "edit";
      this.formData = {
        id: row.id,
        areaName: row.areaName || row.label || ""
      };
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.areaForm) {
          this.$refs.areaForm.clearValidate();
        }
      });
    },
    /**
     * 提交
     */
    handleSubmit() {
      this.$refs.areaForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        const payload = {
          id: this.formData.id,
          areaName: this.formData.areaName.trim(),
          mode: this.mode
        };
        this.$emit("submit", payload);
        this.submitLoading = false;
        this.handleClose();
      });
    },
    /**
     * 关闭弹窗
     */
    handleClose() {
      this.dialogVisible = false;
      this.submitLoading = false;
    }
  }
};
</script>
