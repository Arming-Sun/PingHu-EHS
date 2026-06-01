<template>
  <el-dialog
    :title="dialogTitle"
    :visible.sync="visible"
    width="700px"
    @close="handleClose"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="140px">
      <el-form-item label="储罐编号" prop="code">
        <el-input v-model="form.code" placeholder="请输入储罐编号" />
      </el-form-item>
      <el-form-item label="储罐名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入储罐名称" />
      </el-form-item>
      <el-form-item label="储罐类型" prop="type">
        <el-select v-model="form.type" placeholder="请选择储罐类型">
          <el-option
            v-for="item in typeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="压力类型" prop="pressureType">
        <el-select v-model="form.pressureType" placeholder="请选择压力类型">
          <el-option
            v-for="item in pressureTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="建造日期" prop="buildDate">
        <el-date-picker
          v-model="form.buildDate"
          type="date"
          placeholder="请选择建造日期"
          value-format="yyyy-MM-dd"
        />
      </el-form-item>
      <el-form-item label="最大储量(吨)" prop="maxStorage">
        <el-input-number
          v-model="form.maxStorage"
          :min="0"
          :precision="2"
          :step="100"
        />
      </el-form-item>
      <el-form-item label="最近检维修日期" prop="lastMaintenanceDate">
        <el-date-picker
          v-model="form.lastMaintenanceDate"
          type="date"
          placeholder="请选择最近检维修日期"
          value-format="yyyy-MM-dd"
        />
      </el-form-item>
      <el-form-item label="区域位置" prop="location">
        <el-input v-model="form.location" placeholder="请输入区域位置" />
      </el-form-item>
      <el-form-item label="危险化学品名称" prop="chemicalName">
        <el-input
          v-model="form.chemicalName"
          placeholder="请输入危险化学品名称"
        />
      </el-form-item>
      <el-form-item label="CAS号" prop="casNumber">
        <el-input v-model="form.casNumber" placeholder="请输入CAS号" />
      </el-form-item>
      <el-form-item label="物质状态" prop="materialState">
        <el-select v-model="form.materialState" placeholder="请选择物质状态">
          <el-option
            v-for="item in materialStateOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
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
  name: "TankInfoDialog",
  data() {
    return {
      visible: false,
      loading: false,
      isEdit: false,
      form: {
        code: "",
        name: "",
        type: "",
        pressureType: "",
        buildDate: "",
        maxStorage: 0,
        lastMaintenanceDate: "",
        location: "",
        chemicalName: "",
        casNumber: "",
        materialState: "",
        isHazardous: false,
        hazardousSourceName: "",
        hazardousSourceCode: ""
      },
      rules: {
        code: [{ required: true, message: "请输入储罐编号", trigger: "blur" }],
        name: [{ required: true, message: "请输入储罐名称", trigger: "blur" }],
        type: [
          { required: true, message: "请选择储罐类型", trigger: "change" }
        ],
        pressureType: [
          { required: true, message: "请选择压力类型", trigger: "change" }
        ],
        buildDate: [
          { required: true, message: "请选择建造日期", trigger: "change" }
        ],
        maxStorage: [
          { required: true, message: "请输入最大储量", trigger: "blur" }
        ],
        lastMaintenanceDate: [
          { required: true, message: "请选择最近检维修日期", trigger: "change" }
        ],
        location: [
          { required: true, message: "请输入区域位置", trigger: "blur" }
        ],
        chemicalName: [
          { required: true, message: "请输入危险化学品名称", trigger: "blur" }
        ],
        casNumber: [
          { required: true, message: "请输入CAS号", trigger: "blur" }
        ],
        materialState: [
          { required: true, message: "请选择物质状态", trigger: "change" }
        ],
        hazardousSourceName: [
          { required: true, message: "请输入所属重大危险源", trigger: "blur" }
        ],
        hazardousSourceCode: [
          { required: true, message: "请输入重大危险源编码", trigger: "blur" }
        ]
      },
      typeOptions: [
        { value: "固定顶罐", label: "固定顶罐" },
        { value: "内浮顶罐", label: "内浮顶罐" },
        { value: "外浮顶罐", label: "外浮顶罐" },
        { value: "球形储罐", label: "球形储罐" },
        { value: "卧式储罐", label: "卧式储罐" }
      ],
      pressureTypeOptions: [
        { value: "常压", label: "常压" },
        { value: "低压", label: "低压" },
        { value: "中压", label: "中压" },
        { value: "高压", label: "高压" }
      ],
      materialStateOptions: [
        { value: "气态", label: "气态" },
        { value: "液态", label: "液态" },
        { value: "固态", label: "固态" }
      ]
    };
  },
  computed: {
    dialogTitle() {
      return this.isEdit ? "编辑储罐信息" : "新增储罐信息";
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
          pressureType: "",
          buildDate: "",
          maxStorage: 0,
          lastMaintenanceDate: "",
          location: "",
          chemicalName: "",
          casNumber: "",
          materialState: "",
          isHazardous: false,
          hazardousSourceName: "",
          hazardousSourceCode: ""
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
        pressureType: "",
        buildDate: "",
        maxStorage: 0,
        lastMaintenanceDate: "",
        location: "",
        chemicalName: "",
        casNumber: "",
        materialState: "",
        isHazardous: false,
        hazardousSourceName: "",
        hazardousSourceCode: ""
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
