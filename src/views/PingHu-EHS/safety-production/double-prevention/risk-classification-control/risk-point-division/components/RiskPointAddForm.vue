<template>
  <div class="risk-point-add-form">
    <el-form
      ref="addForm"
      :model="formData"
      :rules="formRules"
      label-width="140px"
      size="small"
      class="m-form"
    >
      <el-form-item label="所属风险区域">
        <el-input :value="parentContext.riskAreaName" disabled />
      </el-form-item>

      <el-form-item label="所属风险单元">
        <el-input :value="parentContext.riskUnitName" disabled />
      </el-form-item>

      <el-form-item label="空间位置">
        <el-input :value="parentContext.locationLabel" disabled />
      </el-form-item>

      <el-form-item label="风险点名称" prop="riskPointName">
        <el-input
          v-model="formData.riskPointName"
          placeholder="请输入风险点名称"
          maxlength="100"
          show-word-limit
          clearable
        />
      </el-form-item>

      <el-form-item label="风险点类型" prop="riskPointType">
        <el-select
          v-model="formData.riskPointType"
          placeholder="请选择风险点类型"
          style="width: 100%"
          clearable
        >
          <el-option
            v-for="item in riskPointTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="风险评价方法" prop="evaluationMethod">
        <el-select
          v-model="formData.evaluationMethod"
          placeholder="请选择风险评价方法"
          style="width: 100%"
          clearable
        >
          <el-option
            v-for="item in evaluationMethodOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="风险等级" prop="riskLevel">
        <el-select
          v-model="formData.riskLevel"
          placeholder="请选择风险等级"
          style="width: 100%"
          clearable
        >
          <el-option
            v-for="item in riskLevelOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="责任部门" prop="dutyDept">
        <el-cascader
          v-model="formData.dutyDept"
          :options="deptTreeOptions"
          :props="cascaderProps"
          placeholder="请选择组织部门"
          style="width: 100%"
          clearable
          filterable
        />
      </el-form-item>

      <el-form-item label="责任人" prop="dutyPersonName">
        <div class="m-person-select">
          <el-input
            v-model="formData.dutyPersonName"
            placeholder="请选择人员"
            readonly
          />

          <el-button
            type="text"
            class="f-select-btn"
            @click="handleSelectPerson"
          >
            + 选择人员
          </el-button>
        </div>
      </el-form-item>

      <el-form-item label="风险描述" prop="riskPointDesc">
        <el-input
          v-model="formData.riskPointDesc"
          type="textarea"
          :rows="4"
          placeholder="请输入风险描述"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>
    </el-form>

    <div class="m-form-footer">
      <el-button @click="handleCancel">取消</el-button>

      <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
        确定
      </el-button>
    </div>

    <space-select-person
      ref="selectPerson"
      :category-hide="['position', 'role', 'device']"
      @get-data="handleGetPerson"
    />
  </div>
</template>

<script>
import {
  RISK_POINT_TYPE_OPTIONS,
  EVALUATION_METHOD_OPTIONS,
  RISK_LEVEL_OPTIONS,
  DEPT_TREE_OPTIONS,
  resolveCascaderLabel
} from "../mock/risk-point-mock";

const DEFAULT_FORM = () => ({
  riskUnitId: "",

  riskPointName: "",

  riskPointType: "",

  evaluationMethod: "",

  riskLevel: "",

  dutyDept: [],

  dutyDeptLabel: "",

  dutyPersonId: "",

  dutyPersonName: "",

  riskPointDesc: ""
});

export default {
  name: "RiskPointAddForm",

  props: {
    /** 所属单元上下文 */

    parentContext: {
      type: Object,

      default: () => ({
        riskUnitId: "",

        riskAreaId: "",

        riskAreaName: "",

        riskUnitName: "",

        locationLabel: "--"
      })
    }
  },

  data() {
    return {
      submitLoading: false,

      formData: DEFAULT_FORM(),

      cascaderProps: {
        expandTrigger: "hover",

        value: "value",

        label: "label",

        children: "children"
      },

      riskPointTypeOptions: RISK_POINT_TYPE_OPTIONS,

      evaluationMethodOptions: EVALUATION_METHOD_OPTIONS,

      riskLevelOptions: RISK_LEVEL_OPTIONS,

      deptTreeOptions: DEPT_TREE_OPTIONS,

      formRules: {
        riskPointName: [
          { required: true, message: "请输入风险点名称", trigger: "blur" }
        ],

        riskPointType: [
          { required: true, message: "请选择风险点类型", trigger: "change" }
        ],

        evaluationMethod: [
          { required: true, message: "请选择风险评价方法", trigger: "change" }
        ],

        riskLevel: [
          { required: true, message: "请选择风险等级", trigger: "change" }
        ],

        dutyDept: [
          { required: true, message: "请选择责任部门", trigger: "change" }
        ],

        dutyPersonName: [
          { required: true, message: "请选择责任人", trigger: "change" }
        ]
      }
    };
  },

  methods: {
    /**

     * 重置表单

     * @param {string} riskUnitId - 所属单元 id

     */

    resetForm(riskUnitId) {
      this.formData = {
        ...DEFAULT_FORM(),

        riskUnitId: riskUnitId || this.parentContext.riskUnitId || ""
      };

      this.$nextTick(() => {
        if (this.$refs.addForm) {
          this.$refs.addForm.clearValidate();
        }
      });
    },

    /**

     * 打开选人弹窗

     */

    handleSelectPerson() {
      const users = this.formData.dutyPersonId
        ? [
            {
              type: 0,

              code: this.formData.dutyPersonId,

              name: this.formData.dutyPersonName
            }
          ]
        : [];

      this.$refs.selectPerson.openDialog(users);
    },

    /**

     * 选人回调

     * @param {Array} users - 已选人员

     */

    handleGetPerson(users) {
      if (!users || !users.length) {
        this.formData.dutyPersonId = "";

        this.formData.dutyPersonName = "";

        return;
      }

      const person = users[0];

      this.formData.dutyPersonId = person.code || person.id || "";

      this.formData.dutyPersonName = person.name || "";

      this.$refs.addForm.validateField("dutyPersonName");
    },

    /**

     * 取消

     */

    handleCancel() {
      this.$emit("cancel");
    },

    /**

     * 提交表单

     */

    handleSubmit() {
      if (!this.parentContext.riskUnitId) {
        this.$message.warning("请先在左侧树中选择风险单元后再新增风险点");

        return;
      }

      this.$refs.addForm.validate(valid => {
        if (!valid) {
          return;
        }

        this.submitLoading = true;

        const payload = {
          ...this.formData,

          riskUnitId: this.parentContext.riskUnitId,

          riskAreaId: this.parentContext.riskAreaId,

          dutyDeptLabel: resolveCascaderLabel(
            this.deptTreeOptions,

            this.formData.dutyDept
          )
        };

        this.$emit("submit", payload);

        this.submitLoading = false;
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.risk-point-add-form {
  padding: 8px 0 24px;

  .m-form {
    max-width: 720px;

    margin: 0 auto;
  }

  .m-person-select {
    display: flex;

    align-items: center;

    width: 100%;

    .el-input {
      flex: 1;
    }

    .f-select-btn {
      margin-left: 8px;

      padding: 0;

      white-space: nowrap;
    }
  }

  .m-form-footer {
    max-width: 720px;

    margin: 24px auto 0;

    padding-top: 16px;

    text-align: center;

    border-top: 1px solid #ebeef5;

    .el-button + .el-button {
      margin-left: 12px;
    }
  }
}
</style>
