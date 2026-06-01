<template>
  <el-dialog
    :title="dialogTitle"
    :visible.sync="visible"
    width="600px"
    @close="handleClose"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="工艺编号" prop="code">
        <el-input v-model="form.code" placeholder="请输入工艺编号" />
      </el-form-item>
      <el-form-item label="工艺名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入工艺名称" />
      </el-form-item>
      <el-form-item label="重点监管工艺" prop="isKeyProcess">
        <el-switch
          v-model="form.isKeyProcess"
          active-text="是"
          inactive-text="否"
        />
      </el-form-item>
      <el-form-item label="区域" prop="area">
        <el-select v-model="form.area" placeholder="请选择区域">
          <el-option
            v-for="item in areaOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="入园项目编号" prop="projectCode">
        <el-input v-model="form.projectCode" placeholder="请输入入园项目编号" />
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
  name: "ProcessInfoDialog",
  data() {
    return {
      visible: false,
      loading: false,
      isEdit: false,
      form: {
        code: "",
        name: "",
        isKeyProcess: false,
        area: "",
        projectCode: ""
      },
      rules: {
        code: [{ required: true, message: "请输入工艺编号", trigger: "blur" }],
        name: [{ required: true, message: "请输入工艺名称", trigger: "blur" }],
        area: [{ required: true, message: "请选择区域", trigger: "change" }],
        projectCode: [
          { required: true, message: "请输入入园项目编号", trigger: "blur" }
        ]
      },
      // 区域选项
      areaOptions: [
        { value: "炼油区", label: "炼油区" },
        { value: "化工区", label: "化工区" },
        { value: "储运区", label: "储运区" },
        { value: "公用工程区", label: "公用工程区" },
        { value: "环保区", label: "环保区" }
      ]
    };
  },
  computed: {
    dialogTitle() {
      return this.isEdit ? "编辑工艺信息" : "新增工艺信息";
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
        code: "",
        name: "",
        isKeyProcess: false,
        area: "",
        projectCode: ""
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

<style lang="scss" scoped>
::v-deep .el-select {
  width: 100%;
}
</style>
