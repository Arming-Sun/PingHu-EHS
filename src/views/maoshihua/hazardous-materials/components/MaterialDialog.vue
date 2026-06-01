<template>
  <el-dialog
    :title="dialogTitle"
    :visible.sync="visible"
    width="600px"
    @close="handleClose"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="150px">
      <el-form-item label="危险化学品名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入危险化学品名称" />
      </el-form-item>
      <el-form-item label="CAS号" prop="casNo">
        <el-input v-model="form.casNo" placeholder="请输入CAS号" />
      </el-form-item>
      <el-form-item label="重点监管危险化学品" prop="isKeyMonitoring">
        <el-switch
          v-model="form.isKeyMonitoring"
          active-text="是"
          inactive-text="否"
        />
      </el-form-item>
      <el-form-item label="是否为气体" prop="isGas">
        <el-switch v-model="form.isGas" active-text="是" inactive-text="否" />
      </el-form-item>
      <el-form-item
        label="产品生产能力（吨）"
        prop="productionCapacity"
        :rules="[
          {
            required: !form.isGas,
            message: '请输入产品生产能力',
            trigger: 'blur'
          },
          { type: 'number', message: '请输入数字', trigger: 'blur' }
        ]"
      >
        <el-input-number
          v-model="form.productionCapacity"
          :disabled="form.isGas"
          :min="0"
          :precision="2"
          :step="0.1"
          placeholder="请输入产品生产能力"
        />
      </el-form-item>
      <el-form-item
        label="产品生产能力气体（方）"
        prop="gasProductionCapacity"
        :rules="[
          {
            required: form.isGas,
            message: '请输入产品生产能力',
            trigger: 'blur'
          },
          { type: 'number', message: '请输入数字', trigger: 'blur' }
        ]"
      >
        <el-input-number
          v-model="form.gasProductionCapacity"
          :disabled="!form.isGas"
          :min="0"
          :precision="2"
          :step="0.1"
          placeholder="请输入产品生产能力"
        />
      </el-form-item>
      <el-form-item
        label="产品最大储量气体（方）"
        prop="maxGasStorage"
        :rules="[
          {
            required: form.isGas,
            message: '请输入产品最大储量',
            trigger: 'blur'
          },
          { type: 'number', message: '请输入数字', trigger: 'blur' }
        ]"
      >
        <el-input-number
          v-model="form.maxGasStorage"
          :disabled="!form.isGas"
          :min="0"
          :precision="2"
          :step="0.1"
          placeholder="请输入产品最大储量"
        />
      </el-form-item>
      <el-form-item label="生产用途" prop="purpose">
        <el-input
          v-model="form.purpose"
          type="textarea"
          :rows="3"
          placeholder="请输入生产用途"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="visible = false">取 消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit"
        >确 定</el-button
      >
    </template>
  </el-dialog>
</template>

<script>
import { addService, updateService } from "../api";

export default {
  name: "MaterialDialog",
  data() {
    return {
      visible: false,
      loading: false,
      isEdit: false,
      form: {
        name: "",
        casNo: "",
        isKeyMonitoring: false,
        isGas: false,
        productionCapacity: null,
        gasProductionCapacity: null,
        maxGasStorage: null,
        purpose: ""
      },
      rules: {
        name: [
          { required: true, message: "请输入危险化学品名称", trigger: "blur" }
        ],
        casNo: [{ required: true, message: "请输入CAS号", trigger: "blur" }],
        purpose: [
          { required: true, message: "请输入生产用途", trigger: "blur" }
        ]
      }
    };
  },
  computed: {
    dialogTitle() {
      return this.isEdit ? "编辑危险物质" : "新增危险物质";
    }
  },
  methods: {
    // 打开弹窗
    open(row) {
      this.isEdit = !!row;
      if (row) {
        this.form = { ...row };
      }
      this.visible = true;
    },

    // 关闭弹窗
    handleClose() {
      this.$refs.form.resetFields();
      this.form = {
        name: "",
        casNo: "",
        isKeyMonitoring: false,
        isGas: false,
        productionCapacity: null,
        gasProductionCapacity: null,
        maxGasStorage: null,
        purpose: ""
      };
      this.isEdit = false;
      this.loading = false;
    },

    // 提交表单
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (!valid) return;

        this.loading = true;
        const service = this.isEdit ? updateService : addService;
        const params = { ...this.form };

        service(params)
          .then(() => {
            this.$message.success(`${this.isEdit ? "编辑" : "新增"}成功`);
            this.visible = false;
            this.$emit("success");
          })
          .finally(() => {
            this.loading = false;
          });
      });
    }
  }
};
</script>
