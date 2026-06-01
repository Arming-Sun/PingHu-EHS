<template>
  <space-dialog
    :title="rowData ? '编辑安全目标' : '新增安全目标'"
    :visible.sync="dialogVisible"
    width="600px"
    :close-on-click-modal="false"
    :before-close="handleClose"
  >
    <el-form
      ref="form"
      :model="form"
      :rules="rules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="所属年度" prop="year">
        <el-date-picker
          v-model="form.year"
          type="year"
          placeholder="请选择年度"
          value-format="yyyy"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="序号" prop="serialNumber">
        <el-input
          v-model="form.serialNumber"
          placeholder="请输入序号"
          maxlength="10"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="指标" prop="indicator">
        <el-input
          v-model="form.indicator"
          placeholder="请输入指标"
          maxlength="50"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="指标值" prop="targetValue">
        <el-input
          v-model="form.targetValue"
          placeholder="请输入指标值"
          maxlength="20"
          show-word-limit
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="handleCancel">取 消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit"
        >确 定</el-button
      >
    </template>
  </space-dialog>
</template>

<script>
export default {
  name: "SafetyTargetDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    rowData: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      dialogVisible: false,
      loading: false,
      form: {
        year: "",
        serialNumber: "",
        indicator: "",
        targetValue: ""
      },
      rules: {
        year: [
          { required: true, message: "请选择所属年度", trigger: "change" }
        ],
        serialNumber: [
          { required: true, message: "请输入序号", trigger: "blur" },
          {
            pattern: /^[0-9]{1,10}$/,
            message: "序号必须为数字",
            trigger: "blur"
          }
        ],
        indicator: [
          { required: true, message: "请输入指标", trigger: "blur" },
          {
            min: 2,
            max: 50,
            message: "指标长度在2-50个字符之间",
            trigger: "blur"
          }
        ],
        targetValue: [
          { required: true, message: "请输入指标值", trigger: "blur" },
          { max: 20, message: "指标值长度不能超过20个字符", trigger: "blur" }
        ]
      }
    };
  },
  watch: {
    visible: {
      handler(val) {
        this.dialogVisible = val;
        if (val) {
          this.$nextTick(() => {
            this.$refs.form && this.$refs.form.clearValidate();
          });
        }
      },
      immediate: true
    },
    rowData: {
      handler(val) {
        if (val) {
          this.form = { ...val };
        } else {
          this.resetForm();
        }
      },
      immediate: true
    }
  },
  methods: {
    resetForm() {
      this.form = {
        year: new Date().getFullYear().toString(),
        serialNumber: "",
        indicator: "",
        targetValue: ""
      };
      this.$nextTick(() => {
        this.$refs.form && this.$refs.form.clearValidate();
      });
    },
    handleCancel() {
      this.$confirm("确认关闭？未保存的数据将会丢失", "提示", {
        type: "warning"
      })
        .then(() => {
          this.handleClose();
        })
        .catch(() => {});
    },
    handleClose() {
      this.resetForm();
      this.$emit("update:visible", false);
    },
    async handleSubmit() {
      try {
        await this.$refs.form.validate();
        this.loading = true;

        // 模拟提交操作
        await new Promise(resolve => setTimeout(resolve, 500));

        // 构造提交的数据
        const submitData = {
          ...this.form,
          id: this.rowData?.id || Date.now()
        };

        this.$message.success(this.rowData ? "编辑成功" : "新增成功");
        this.$emit("success", submitData);
        this.handleClose();
      } catch (error) {
        console.error("表单校验失败:", error);
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>
