<template>
  <space-dialog
    :title="dialogTitle"
    :visible.sync="dialogVisible"
    width="780px"
    @cancel="handleClose"
  >
    <el-form
      ref="hazardForm"
      :model="formData"
      :rules="formRules"
      label-width="130px"
      size="small"
      class="hazard-source-form"
    >
      <div class="m-form-section">
        <div class="m-form-section__title">基本信息</div>
        <el-form-item label="步骤/子单位" prop="stepName">
          <el-input
            v-model="formData.stepName"
            placeholder="请输入步骤/子单位"
            maxlength="100"
            show-word-limit
            clearable
          />
        </el-form-item>
        <el-form-item label="危险源名称" prop="hazardSource">
          <el-input
            v-model="formData.hazardSource"
            placeholder="请输入危险源名称"
            maxlength="200"
            show-word-limit
            clearable
          />
        </el-form-item>
        <el-form-item label="事故类型" prop="accidentTypeList">
          <el-select
            v-model="formData.accidentTypeList"
            multiple
            collapse-tags
            filterable
            placeholder="请选择事故类型（GB 6441，20类）"
            style="width: 100%"
          >
            <el-option
              v-for="item in accidentTypeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="事故原因" prop="accidentCauses">
          <el-input
            v-model="formData.accidentCauses"
            type="textarea"
            :rows="4"
            placeholder="请从人、机器、环、管4个维度+具体原因说明"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">安全风险评估</div>
        <el-form-item label="评估方法" prop="evaluationMethod">
          <el-radio-group
            v-model="formData.evaluationMethod"
            @change="handleEvalMethodChange"
          >
            <el-radio
              v-for="item in evalMethodOptions"
              :key="item.value"
              :label="item.value"
            >
              {{ item.label }}
            </el-radio>
          </el-radio-group>
          <div v-if="cpCurrentEvalFormula" class="u-form-tip">
            计算公式：{{ cpCurrentEvalFormula }}
          </div>
        </el-form-item>

        <template v-if="formData.evaluationMethod === 'LEC'">
          <el-row :gutter="16">
            <el-col :span="8">
              <el-form-item label="L（可能性）" prop="lecL">
                <el-select
                  v-model="formData.lecL"
                  placeholder="请选择 L"
                  style="width: 100%"
                  @change="recalcEval"
                >
                  <el-option
                    v-for="item in lecLOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="E（暴露频率）" prop="lecE">
                <el-select
                  v-model="formData.lecE"
                  placeholder="请选择 E"
                  style="width: 100%"
                  @change="recalcEval"
                >
                  <el-option
                    v-for="item in lecEOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="C（后果）" prop="lecC">
                <el-select
                  v-model="formData.lecC"
                  placeholder="请选择 C"
                  style="width: 100%"
                  @change="recalcEval"
                >
                  <el-option
                    v-for="item in lecCOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="16">
            <el-col :span="12">
              <el-form-item label="D（风险度）">
                <el-input
                  :value="cpEvalValueText"
                  disabled
                  placeholder="自动计算"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="风险等级">
                <el-tag
                  v-if="formData.riskLevel"
                  :style="riskLevelStyle"
                  size="small"
                  effect="plain"
                >
                  {{ formData.riskLevel }}
                </el-tag>
                <span v-else class="u-placeholder">根据 D 值自动计算</span>
              </el-form-item>
            </el-col>
          </el-row>
          <div class="m-level-tip">
            D≥320 重大风险；160~319 较大风险；70~159 一般风险；20~69
            低风险；D&lt;20 可接受风险
          </div>
        </template>

        <template v-else-if="formData.evaluationMethod === 'LS'">
          <el-row :gutter="16">
            <el-col :span="8">
              <el-form-item label="L（可能性）" prop="lsL">
                <el-select
                  v-model="formData.lsL"
                  placeholder="请选择 1~5"
                  style="width: 100%"
                  @change="recalcEval"
                >
                  <el-option
                    v-for="item in lsValueOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="S（后果）" prop="lsS">
                <el-select
                  v-model="formData.lsS"
                  placeholder="请选择 1~5"
                  style="width: 100%"
                  @change="recalcEval"
                >
                  <el-option
                    v-for="item in lsValueOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="R（风险度）">
                <el-input
                  :value="cpEvalValueText"
                  disabled
                  placeholder="自动计算"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="风险等级">
            <el-tag
              v-if="formData.riskLevel"
              :style="riskLevelStyle"
              size="small"
              effect="plain"
            >
              {{ formData.riskLevel }}
            </el-tag>
            <span v-else class="u-placeholder">根据 R 值自动计算</span>
          </el-form-item>
          <div class="m-level-tip">
            R=20~25 重大风险；15~18 较大风险；9~12 一般风险；4~8 低风险；1~3
            可接受风险
          </div>
        </template>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">风险管控</div>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="风险管控层级">
              <el-input
                v-model="formData.controlLevel"
                disabled
                placeholder="自动带入"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="管控责任人">
              <el-input
                v-model="formData.controlPerson"
                disabled
                placeholder="自动带入"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <div class="u-auto-fill-tip">
          风险管控层级、管控责任人已自动带入当前风险点信息，不可修改
        </div>
      </div>
    </el-form>

    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleConfirm">
        确定
      </el-button>
    </template>
  </space-dialog>
</template>

<script>
import {
  ACCIDENT_TYPE_OPTIONS,
  HAZARD_EVAL_METHOD_OPTIONS,
  LEC_L_OPTIONS,
  LEC_E_OPTIONS,
  LEC_C_OPTIONS,
  LS_VALUE_OPTIONS,
  calcLecD,
  calcLsR,
  getLecRiskLevel,
  getLsRiskLevel,
  buildEvalFormula,
  formatAccidentTypes,
  parseAccidentTypes
} from "../mock/hazard-source-eval-mock";
import { RISK_LEVEL_OPTIONS } from "../mock/risk-identification-mock";

const DEFAULT_FORM = () => ({
  id: "",
  stepName: "",
  hazardSource: "",
  accidentTypeList: [],
  accidentCauses: "",
  evaluationMethod: "LS",
  lecL: null,
  lecE: null,
  lecC: null,
  lecD: null,
  lsL: null,
  lsS: null,
  lsR: null,
  riskLevel: "",
  evalFormula: "",
  controlLevel: "",
  controlPerson: ""
});

export default {
  name: "HazardSourceFormDialog",
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      mode: "add",
      riskPointControl: {
        controlLevel: "",
        controlPerson: ""
      },
      formData: DEFAULT_FORM(),
      accidentTypeOptions: ACCIDENT_TYPE_OPTIONS,
      evalMethodOptions: HAZARD_EVAL_METHOD_OPTIONS,
      lecLOptions: LEC_L_OPTIONS,
      lecEOptions: LEC_E_OPTIONS,
      lecCOptions: LEC_C_OPTIONS,
      lsValueOptions: LS_VALUE_OPTIONS,
      riskLevelOptions: RISK_LEVEL_OPTIONS,
      formRules: {}
    };
  },
  computed: {
    dialogTitle() {
      return this.mode === "edit" ? "编辑危险源" : "添加危险源";
    },
    cpCurrentEvalFormula() {
      const item = this.evalMethodOptions.find(
        opt => opt.value === this.formData.evaluationMethod
      );
      return item ? item.formula : "";
    },
    cpEvalValueText() {
      if (this.formData.evaluationMethod === "LEC") {
        return this.formData.lecD != null ? String(this.formData.lecD) : "";
      }
      return this.formData.lsR != null ? String(this.formData.lsR) : "";
    },
    riskLevelStyle() {
      const item = this.riskLevelOptions.find(
        opt => opt.value === this.formData.riskLevel
      );
      if (!item) {
        return {
          color: "#909399",
          borderColor: "#dcdfe6",
          backgroundColor: "#f4f4f5"
        };
      }
      return {
        color: item.color,
        borderColor: item.color,
        backgroundColor: item.bg
      };
    }
  },
  methods: {
    /**
     * 打开弹窗
     * @param {Object} options - 配置项
     */
    open(options = {}) {
      this.mode = options.mode || "add";
      this.riskPointControl = {
        controlLevel: options.controlLevel || "",
        controlPerson: options.controlPerson || ""
      };
      this.submitLoading = false;

      const defaultEvalMethod =
        options.evaluationMethod === "LEC" ? "LEC" : "LS";

      if (this.mode === "edit" && options.row) {
        this.formData = this.rowToForm(options.row);
        this.formData.controlLevel = this.riskPointControl.controlLevel;
        this.formData.controlPerson = this.riskPointControl.controlPerson;
      } else {
        this.formData = {
          ...DEFAULT_FORM(),
          evaluationMethod: defaultEvalMethod,
          controlLevel: this.riskPointControl.controlLevel,
          controlPerson: this.riskPointControl.controlPerson
        };
      }

      this.setEvalRules();
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.hazardForm) {
          this.$refs.hazardForm.clearValidate();
        }
        this.recalcEval();
      });
    },
    /**
     * 评估方法切换
     */
    handleEvalMethodChange() {
      this.formData.lecL = null;
      this.formData.lecE = null;
      this.formData.lecC = null;
      this.formData.lecD = null;
      this.formData.lsL = null;
      this.formData.lsS = null;
      this.formData.lsR = null;
      this.formData.riskLevel = "";
      this.formData.evalFormula = "";
      this.setEvalRules();
      this.$nextTick(() => {
        if (this.$refs.hazardForm) {
          this.$refs.hazardForm.clearValidate();
        }
        this.recalcEval();
      });
    },
    /**
     * 设置表单校验规则
     */
    setEvalRules() {
      const baseRules = {
        stepName: [
          { required: true, message: "请输入步骤/子单位", trigger: "blur" }
        ],
        hazardSource: [
          { required: true, message: "请输入危险源名称", trigger: "blur" }
        ],
        accidentTypeList: [
          {
            type: "array",
            required: true,
            message: "请选择事故类型",
            trigger: "change"
          }
        ],
        accidentCauses: [
          { required: true, message: "请输入事故原因", trigger: "blur" }
        ],
        evaluationMethod: [
          { required: true, message: "请选择评估方法", trigger: "change" }
        ]
      };
      if (this.formData.evaluationMethod === "LEC") {
        this.formRules = {
          ...baseRules,
          lecL: [{ required: true, message: "请选择 L", trigger: "change" }],
          lecE: [{ required: true, message: "请选择 E", trigger: "change" }],
          lecC: [{ required: true, message: "请选择 C", trigger: "change" }]
        };
        return;
      }
      this.formRules = {
        ...baseRules,
        lsL: [{ required: true, message: "请选择 L", trigger: "change" }],
        lsS: [{ required: true, message: "请选择 S", trigger: "change" }]
      };
    },
    /**
     * 列表行转表单
     * @param {Object} row - 行数据
     */
    rowToForm(row) {
      const form = {
        ...DEFAULT_FORM(),
        id: row.id,
        stepName: row.stepName || "",
        hazardSource: row.hazardSource || "",
        accidentTypeList: parseAccidentTypes(row.accidentTypes),
        accidentCauses: row.accidentCauses || "",
        evaluationMethod: row.evalMethod === "LEC" ? "LEC" : "LS",
        lecL: row.lecL != null ? row.lecL : null,
        lecE: row.lecE != null ? row.lecE : null,
        lecC: row.lecC != null ? row.lecC : null,
        lecD: row.lecD != null ? row.lecD : null,
        lsL: row.lsL != null ? row.lsL : null,
        lsS: row.lsS != null ? row.lsS : null,
        lsR: row.lsR != null ? row.lsR : null,
        riskLevel: row.riskLevel || "",
        evalFormula: row.evalFormula || "",
        controlLevel: row.controlLevel || "",
        controlPerson: row.controlPerson || ""
      };
      if (
        !form.lsL &&
        !form.lsS &&
        row.evalFormula &&
        row.evalMethod === "LS"
      ) {
        const match = String(row.evalFormula).match(
          /R\(([\d.]+)\)=L\(([\d.]+)\)\s*\*\s*S\(([\d.]+)\)/
        );
        if (match) {
          form.lsR = Number(match[1]);
          form.lsL = Number(match[2]);
          form.lsS = Number(match[3]);
        }
      }
      if (!form.lecL && row.evalFormula && row.evalMethod === "LEC") {
        const match = String(row.evalFormula).match(
          /D\(([\d.]+)\)=L\(([\d.]+)\)\s*\*\s*E\(([\d.]+)\)\s*\*\s*C\(([\d.]+)\)/
        );
        if (match) {
          form.lecD = Number(match[1]);
          form.lecL = Number(match[2]);
          form.lecE = Number(match[3]);
          form.lecC = Number(match[4]);
        }
      }
      return form;
    },
    /**
     * 重新计算风险度与等级
     */
    recalcEval() {
      if (this.formData.evaluationMethod === "LEC") {
        const lecD = calcLecD(
          this.formData.lecL,
          this.formData.lecE,
          this.formData.lecC
        );
        this.formData.lecD = lecD;
        this.formData.riskLevel = lecD != null ? getLecRiskLevel(lecD) : "";
        this.formData.evalFormula = buildEvalFormula("LEC", this.formData);
        return;
      }
      const lsR = calcLsR(this.formData.lsL, this.formData.lsS);
      this.formData.lsR = lsR;
      this.formData.riskLevel = lsR != null ? getLsRiskLevel(lsR) : "";
      this.formData.evalFormula = buildEvalFormula("LS", this.formData);
    },
    /**
     * 表单转列表行
     */
    formToRow() {
      const evalMethod = this.formData.evaluationMethod;
      return {
        id: this.formData.id || `r-${Date.now()}`,
        stepName: this.formData.stepName,
        hazardSource: this.formData.hazardSource,
        accidentTypes: formatAccidentTypes(this.formData.accidentTypeList),
        accidentCauses: this.formData.accidentCauses,
        evalFormula: this.formData.evalFormula,
        evalMethod,
        riskLevel: this.formData.riskLevel,
        controlLevel: this.formData.controlLevel,
        controlPerson: this.formData.controlPerson,
        lecL: evalMethod === "LEC" ? this.formData.lecL : null,
        lecE: evalMethod === "LEC" ? this.formData.lecE : null,
        lecC: evalMethod === "LEC" ? this.formData.lecC : null,
        lecD: evalMethod === "LEC" ? this.formData.lecD : null,
        lsL: evalMethod === "LS" ? this.formData.lsL : null,
        lsS: evalMethod === "LS" ? this.formData.lsS : null,
        lsR: evalMethod === "LS" ? this.formData.lsR : null
      };
    },
    /**
     * 确认提交
     */
    handleConfirm() {
      if (!this.formData.controlLevel || !this.formData.controlPerson) {
        this.$message.warning(
          "缺少风险点管控层级或管控责任人，请返回检查风险点信息"
        );
        return;
      }
      this.recalcEval();
      if (!this.formData.riskLevel) {
        this.$message.warning("请完善评估参数，系统将自动计算风险等级");
        return;
      }
      this.$refs.hazardForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          this.submitLoading = false;
          this.$emit("submit", {
            mode: this.mode,
            row: this.formToRow()
          });
          this.handleClose();
        }, 300);
      });
    },
    /**
     * 关闭弹窗
     */
    handleClose() {
      this.dialogVisible = false;
      this.formData = DEFAULT_FORM();
      this.$nextTick(() => {
        if (this.$refs.hazardForm) {
          this.$refs.hazardForm.clearValidate();
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.hazard-source-form {
  max-height: 65vh;
  overflow-y: auto;
  padding-right: 8px;

  .m-form-section {
    margin-bottom: 12px;

    &__title {
      margin-bottom: 12px;
      padding-left: 8px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      border-left: 3px solid #409eff;
    }
  }

  .u-form-tip {
    margin-top: 6px;
    font-size: 12px;
    color: #909399;
    line-height: 1.5;
  }

  .u-auto-fill-tip {
    margin: -8px 0 4px 130px;
    font-size: 12px;
    color: #909399;
    line-height: 1.5;
  }

  .m-level-tip {
    margin: -4px 0 12px 130px;
    font-size: 12px;
    color: #909399;
    line-height: 1.6;
  }

  .u-placeholder {
    font-size: 13px;
    color: #c0c4cc;
  }

  ::v-deep .el-radio {
    margin-right: 24px;
    line-height: 28px;
  }
}
</style>
