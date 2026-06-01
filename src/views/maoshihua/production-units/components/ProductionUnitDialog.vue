<template>
  <el-dialog
    :title="dialogTitle"
    :visible.sync="visible"
    width="700px"
    @close="handleClose"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="160px">
      <el-form-item label="装置编码" prop="code">
        <el-input v-model="form.code" placeholder="请输入装置编码" />
      </el-form-item>
      <el-form-item label="装置名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入装置名称" />
      </el-form-item>
      <el-form-item label="涉及重点监管工艺" prop="hasKeyProcess">
        <el-switch
          v-model="form.hasKeyProcess"
          active-text="是"
          inactive-text="否"
        />
      </el-form-item>
      <el-form-item
        label="涉及重点监管化工工艺"
        prop="keyProcessTypes"
        :rules="[
          {
            required: form.hasKeyProcess,
            message: '请选择重点监管化工工艺',
            trigger: 'change'
          }
        ]"
      >
        <el-select
          v-model="form.keyProcessTypes"
          multiple
          collapse-tags
          :disabled="!form.hasKeyProcess"
          placeholder="请选择重点监管化工工艺"
        >
          <el-option
            v-for="item in keyProcessOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="涉及重大危险源" prop="hasMajorHazard">
        <el-switch
          v-model="form.hasMajorHazard"
          active-text="是"
          inactive-text="否"
        />
      </el-form-item>
      <el-form-item
        label="重大危险源名称"
        prop="hazardName"
        :rules="[
          {
            required: form.hasMajorHazard,
            message: '请输入重大危险源名称',
            trigger: 'blur'
          }
        ]"
      >
        <el-input
          v-model="form.hazardName"
          :disabled="!form.hasMajorHazard"
          placeholder="请输入重大危险源名称"
        />
      </el-form-item>
      <el-form-item
        label="重大危险源编码"
        prop="hazardCode"
        :rules="[
          {
            required: form.hasMajorHazard,
            message: '请输入重大危险源编码',
            trigger: 'blur'
          }
        ]"
      >
        <el-input
          v-model="form.hazardCode"
          :disabled="!form.hasMajorHazard"
          placeholder="请输入重大危险源编码"
        />
      </el-form-item>
      <el-form-item label="涉及危化品" prop="hazardousChemical">
        <el-input
          v-model="form.hazardousChemical"
          placeholder="请输入涉及危化品"
        />
      </el-form-item>
      <el-form-item label="CAS号" prop="casNo">
        <el-input v-model="form.casNo" placeholder="请输入CAS号" />
      </el-form-item>
      <el-form-item label="介质状态" prop="mediumState">
        <el-select v-model="form.mediumState" placeholder="请选择介质状态">
          <el-option
            v-for="item in mediumStateOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="运行状态" prop="operationStatus">
        <el-select v-model="form.operationStatus" placeholder="请选择运行状态">
          <el-option
            v-for="item in operationStatusOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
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
  name: "ProductionUnitDialog",
  data() {
    return {
      visible: false,
      loading: false,
      isEdit: false,
      form: {
        code: "",
        name: "",
        hasKeyProcess: false,
        keyProcessTypes: [],
        hasMajorHazard: false,
        hazardName: "",
        hazardCode: "",
        hazardousChemical: "",
        casNo: "",
        mediumState: "",
        operationStatus: ""
      },
      rules: {
        code: [{ required: true, message: "请输入装置编码", trigger: "blur" }],
        name: [{ required: true, message: "请输入装置名称", trigger: "blur" }],
        hazardousChemical: [
          { required: true, message: "请输入涉及危化品", trigger: "blur" }
        ],
        casNo: [{ required: true, message: "请输入CAS号", trigger: "blur" }],
        mediumState: [
          { required: true, message: "请选择介质状态", trigger: "change" }
        ],
        operationStatus: [
          { required: true, message: "请选择运行状态", trigger: "change" }
        ]
      },
      // 重点监管化工工艺选项
      keyProcessOptions: [
        { value: "光气及光气化", label: "光气及光气化" },
        { value: "电解工艺", label: "电解工艺" },
        { value: "氯化工艺", label: "氯化工艺" },
        { value: "硝化工艺", label: "硝化工艺" },
        { value: "合成氨工艺", label: "合成氨工艺" },
        { value: "裂解（裂化）工艺", label: "裂解（裂化）工艺" },
        { value: "氟化工艺", label: "氟化工艺" },
        { value: "加氢工艺", label: "加氢工艺" }
      ],
      // 介质状态选项
      mediumStateOptions: [
        { value: "气态", label: "气态" },
        { value: "液态", label: "液态" },
        { value: "固态", label: "固态" }
      ],
      // 运行状态选项
      operationStatusOptions: [
        { value: "运行", label: "运行" },
        { value: "停用", label: "停用" },
        { value: "检修", label: "检修" }
      ]
    };
  },
  computed: {
    dialogTitle() {
      return this.isEdit ? "编辑生产装置" : "新增生产装置";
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
        hasKeyProcess: false,
        keyProcessTypes: [],
        hasMajorHazard: false,
        hazardName: "",
        hazardCode: "",
        hazardousChemical: "",
        casNo: "",
        mediumState: "",
        operationStatus: ""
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
