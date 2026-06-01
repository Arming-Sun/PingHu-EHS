<template>
  <space-dialog
    :title="dialogTitle"
    :visible.sync="dialogVisible"
    width="560px"
    @cancel="handleClose"
  >
    <el-form
      ref="unitForm"
      :model="formData"
      :rules="formRules"
      label-width="110px"
      size="small"
    >
      <el-form-item label="所属风险区域">
        <el-input :value="areaName" disabled />
      </el-form-item>
      <el-form-item label="单元名称" prop="unitName">
        <el-input
          v-model="formData.unitName"
          placeholder="请输入风险单元名称"
          maxlength="50"
          show-word-limit
          clearable
        />
      </el-form-item>
      <el-form-item label="单元类型" prop="unitType">
        <el-select
          v-model="formData.unitType"
          placeholder="请选择单元类型"
          style="width: 100%"
          clearable
        >
          <el-option
            v-for="item in unitTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="空间位置" prop="location">
        <el-cascader
          v-model="formData.location"
          :options="locationTreeOptions"
          :props="cascaderProps"
          placeholder="请选择空间位置"
          style="width: 100%"
          clearable
          filterable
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
import {
  RISK_POINT_TYPE_OPTIONS,
  LOCATION_TREE_OPTIONS,
  resolveCascaderLabel
} from "../mock/risk-point-mock";

const DEFAULT_FORM = () => ({
  id: "",
  areaId: "",
  unitName: "",
  unitType: "",
  location: []
});

export default {
  name: "RiskUnitFormDialog",
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      mode: "add",
      areaName: "",
      formData: DEFAULT_FORM(),
      unitTypeOptions: RISK_POINT_TYPE_OPTIONS,
      locationTreeOptions: LOCATION_TREE_OPTIONS,
      cascaderProps: {
        expandTrigger: "hover",
        value: "value",
        label: "label",
        children: "children"
      },
      formRules: {
        unitName: [
          { required: true, message: "请输入风险单元名称", trigger: "blur" }
        ],
        unitType: [
          { required: true, message: "请选择单元类型", trigger: "change" }
        ],
        location: [
          { required: true, message: "请选择空间位置", trigger: "change" }
        ]
      }
    };
  },
  computed: {
    /**
     * 弹窗标题
     */
    dialogTitle() {
      return this.mode === "edit" ? "编辑风险单元" : "新增风险单元";
    }
  },
  methods: {
    /**
     * 打开新增弹窗
     * @param {Object} area - 所属区域 { id, areaName }
     */
    openAdd(area) {
      this.mode = "add";
      this.areaName = area.areaName || "";
      this.formData = {
        ...DEFAULT_FORM(),
        areaId: area.id
      };
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.unitForm) {
          this.$refs.unitForm.clearValidate();
        }
      });
    },
    /**
     * 打开编辑弹窗
     * @param {Object} unit - 单元数据
     * @param {string} areaName - 区域名称
     */
    openEdit(unit, areaName) {
      this.mode = "edit";
      this.areaName = areaName || "";
      this.formData = {
        id: unit.id,
        areaId: unit.areaId,
        unitName: unit.unitName || unit.label || "",
        unitType: unit.unitType || "",
        location: unit.location ? [...unit.location] : []
      };
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.unitForm) {
          this.$refs.unitForm.clearValidate();
        }
      });
    },
    /**
     * 提交
     */
    handleSubmit() {
      this.$refs.unitForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        const payload = {
          id: this.formData.id,
          areaId: this.formData.areaId,
          unitName: this.formData.unitName.trim(),
          unitType: this.formData.unitType,
          location: [...this.formData.location],
          locationLabel: resolveCascaderLabel(
            this.locationTreeOptions,
            this.formData.location
          ),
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
