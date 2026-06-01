<template>
  <el-dialog
    :title="dialogTitle"
    :visible.sync="visible"
    width="700px"
    @close="handleClose"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="140px">
      <el-form-item label="库房编号" prop="code">
        <el-input v-model="form.code" placeholder="请输入库房编号" />
      </el-form-item>
      <el-form-item label="库房名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入库房名称" />
      </el-form-item>
      <el-form-item label="仓库类型" prop="type">
        <el-select v-model="form.type" placeholder="请选择仓库类型">
          <el-option
            v-for="item in typeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="最大贮量(吨)" prop="maxStorage">
        <el-input-number
          v-model="form.maxStorage"
          :min="0"
          :precision="2"
          :step="100"
        />
      </el-form-item>
      <el-form-item label="涉及重大危险源" prop="isHazardous">
        <el-switch
          v-model="form.isHazardous"
          active-text="是"
          inactive-text="否"
        />
      </el-form-item>
      <el-form-item
        v-if="form.isHazardous"
        label="所属重大危险源"
        prop="hazardousSourceName"
      >
        <el-input
          v-model="form.hazardousSourceName"
          placeholder="请输入所属重大危险源"
        />
      </el-form-item>
      <el-form-item
        v-if="form.isHazardous"
        label="重大危险源编码"
        prop="hazardousSourceCode"
      >
        <el-input
          v-model="form.hazardousSourceCode"
          placeholder="请输入重大危险源编码"
        />
      </el-form-item>
      <el-form-item label="贮存面积(㎡)" prop="storageArea">
        <el-input-number
          v-model="form.storageArea"
          :min="0"
          :precision="2"
          :step="10"
        />
      </el-form-item>
      <el-form-item label="运行状态" prop="status">
        <el-select v-model="form.status" placeholder="请选择运行状态">
          <el-option
            v-for="item in statusOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="存储物质" prop="materials">
        <el-input
          v-model="form.materials"
          type="textarea"
          placeholder="请输入存储物质，多个物质用逗号分隔"
        />
      </el-form-item>
      <el-form-item label="CAS号" prop="casNumbers">
        <el-input
          v-model="form.casNumbers"
          type="textarea"
          placeholder="请输入CAS号，多个CAS号用逗号分隔"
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
  name: "WarehouseInfoDialog",
  data() {
    return {
      visible: false,
      loading: false,
      isEdit: false,
      form: {
        code: "",
        name: "",
        type: "",
        maxStorage: 0,
        isHazardous: false,
        hazardousSourceName: "",
        hazardousSourceCode: "",
        storageArea: 0,
        status: "",
        materials: "",
        casNumbers: ""
      },
      rules: {
        code: [{ required: true, message: "请输入库房编号", trigger: "blur" }],
        name: [{ required: true, message: "请输入库房名称", trigger: "blur" }],
        type: [
          { required: true, message: "请选择仓库类型", trigger: "change" }
        ],
        maxStorage: [
          { required: true, message: "请输入最大贮量", trigger: "blur" }
        ],
        storageArea: [
          { required: true, message: "请输入贮存面积", trigger: "blur" }
        ],
        status: [
          { required: true, message: "请选择运行状态", trigger: "change" }
        ],
        materials: [
          { required: true, message: "请输入存储物质", trigger: "blur" }
        ],
        casNumbers: [
          { required: true, message: "请输入CAS号", trigger: "blur" }
        ],
        hazardousSourceName: [
          { required: true, message: "请输入所属重大危险源", trigger: "blur" }
        ],
        hazardousSourceCode: [
          { required: true, message: "请输入重大危险源编码", trigger: "blur" }
        ]
      },
      typeOptions: [
        { value: "普通库", label: "普通库" },
        { value: "危险品库", label: "危险品库" },
        { value: "特种库", label: "特种库" }
      ],
      statusOptions: [
        { value: "运行中", label: "运行中" },
        { value: "停用", label: "停用" },
        { value: "维修中", label: "维修中" }
      ]
    };
  },
  computed: {
    dialogTitle() {
      return this.isEdit ? "编辑库房信息" : "新增库房信息";
    }
  },
  methods: {
    // 打开弹窗
    open(row) {
      this.isEdit = !!row;
      if (row) {
        this.form = { ...row };
      } else {
        this.form = {
          code: "",
          name: "",
          type: "",
          maxStorage: 0,
          isHazardous: false,
          hazardousSourceName: "",
          hazardousSourceCode: "",
          storageArea: 0,
          status: "",
          materials: "",
          casNumbers: ""
        };
      }
      this.visible = true;
    },

    // 关闭弹窗
    handleClose() {
      this.$refs.form.resetFields();
      this.form = {
        code: "",
        name: "",
        type: "",
        maxStorage: 0,
        isHazardous: false,
        hazardousSourceName: "",
        hazardousSourceCode: "",
        storageArea: 0,
        status: "",
        materials: "",
        casNumbers: ""
      };
      this.isEdit = false;
      this.loading = false;
    },

    // 提交表单
    handleSubmit() {
      this.$refs.form.validate(async valid => {
        if (valid) {
          this.loading = true;
          try {
            const service = this.isEdit ? updateService : addService;
            const res = await service(this.form);
            if (res.code === 200) {
              this.$message.success(this.isEdit ? "更新成功" : "新增成功");
              this.visible = false;
              this.$emit("success");
            }
          } catch (error) {
            console.error(this.isEdit ? "更新失败：" : "新增失败：", error);
            this.$message.error(this.isEdit ? "更新失败" : "新增失败");
          } finally {
            this.loading = false;
          }
        }
      });
    }
  }
};
</script>
