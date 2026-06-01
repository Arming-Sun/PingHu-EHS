<template>
  <space-dialog
    title="添加巡查点位"
    :visible.sync="dialogVisible"
    width="520px"
    @cancel="handleClose"
  >
    <el-form
      ref="pointForm"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="巡查点位" prop="pointId">
        <el-select
          v-model="formData.pointId"
          placeholder="请选择巡查点位"
          style="width: 100%"
          filterable
          @change="handlePointChange"
        >
          <el-option
            v-for="item in patrolPointOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="检查表" prop="checkSheetId">
        <el-select
          v-model="formData.checkSheetId"
          placeholder="请选择检查表"
          style="width: 100%"
          filterable
          @change="handleSheetChange"
        >
          <el-option
            v-for="item in checkSheetOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="handleConfirm">确定</el-button>
    </template>
  </space-dialog>
</template>

<script>
import {
  PATROL_POINT_OPTIONS,
  CHECK_SHEET_OPTIONS
} from "../mock/custom-plan-add-mock";

const DEFAULT_FORM = () => ({
  pointId: "",
  pointName: "",
  checkSheetId: "",
  checkSheetName: ""
});

export default {
  name: "AddPatrolPointDialog",
  props: {
    /** 已添加的点位 id 列表，用于去重 */
    existPointIds: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      dialogVisible: false,
      formData: DEFAULT_FORM(),
      patrolPointOptions: PATROL_POINT_OPTIONS,
      checkSheetOptions: CHECK_SHEET_OPTIONS,
      formRules: {
        pointId: [
          { required: true, message: "请选择巡查点位", trigger: "change" }
        ],
        checkSheetId: [
          { required: true, message: "请选择检查表", trigger: "change" }
        ]
      }
    };
  },
  methods: {
    /**
     * 打开弹窗
     */
    open() {
      this.formData = DEFAULT_FORM();
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.pointForm) {
          this.$refs.pointForm.clearValidate();
        }
      });
    },
    /**
     * 关闭弹窗
     */
    handleClose() {
      this.dialogVisible = false;
    },
    /**
     * 巡查点位变更
     * @param {string} val - 点位值
     */
    handlePointChange(val) {
      const item = this.patrolPointOptions.find(opt => opt.value === val);
      this.formData.pointName = item ? item.label : "";
    },
    /**
     * 检查表变更
     * @param {string} val - 检查表值
     */
    handleSheetChange(val) {
      const item = this.checkSheetOptions.find(opt => opt.value === val);
      this.formData.checkSheetName = item ? item.label : "";
    },
    /**
     * 确认添加
     */
    handleConfirm() {
      this.$refs.pointForm.validate(valid => {
        if (!valid) {
          return;
        }
        if (this.existPointIds.includes(this.formData.pointId)) {
          this.$message.warning("该巡查点位已添加，请勿重复选择");
          return;
        }
        this.$emit("confirm", { ...this.formData });
        this.handleClose();
      });
    }
  }
};
</script>
