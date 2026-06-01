<template>
  <space-dialog
    :title="dialogTitle"
    :visible.sync="dialogVisible"
    width="720px"
    @cancel="handleClose"
  >
    <el-form
      ref="notifyForm"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      size="small"
      class="risk-notify-card-form"
    >
      <div class="m-form-section">
        <div class="m-form-section__title">基本信息</div>
        <el-form-item label="告知卡名称" prop="cardName">
          <el-input
            v-model="formData.cardName"
            placeholder="请输入告知卡名称"
            maxlength="100"
            show-word-limit
            clearable
          />
        </el-form-item>
        <el-form-item label="关联风险点">
          <el-input v-model="formData.riskPointName" disabled />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio
              v-for="item in statusOptions"
              :key="item.value"
              :label="item.value"
            >
              {{ item.label }}
            </el-radio>
          </el-radio-group>
        </el-form-item>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">风险信息</div>
        <el-form-item label="风险等级" prop="riskLevel">
          <el-select
            v-model="formData.riskLevel"
            placeholder="请选择风险等级"
            style="width: 100%"
          >
            <el-option
              v-for="item in riskLevelOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <div class="u-form-tip">默认带入风险点现状风险等级，可调整</div>
        </el-form-item>
        <el-form-item label="危险因素" prop="hazardFactors">
          <el-input
            v-model="formData.hazardFactors"
            type="textarea"
            :rows="3"
            placeholder="请输入主要危险因素"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="事故后果" prop="accidentConsequence">
          <el-input
            v-model="formData.accidentConsequence"
            type="textarea"
            :rows="2"
            placeholder="请输入可能发生的事故后果"
            maxlength="300"
            show-word-limit
          />
        </el-form-item>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">管控与应急</div>
        <el-form-item label="管控措施" prop="controlMeasures">
          <el-input
            v-model="formData.controlMeasures"
            type="textarea"
            :rows="3"
            placeholder="请输入工程技术、管理、培训等管控措施"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="应急措施" prop="emergencyMeasures">
          <el-input
            v-model="formData.emergencyMeasures"
            type="textarea"
            :rows="2"
            placeholder="请输入现场应急处置措施"
            maxlength="300"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="安全警示标志" prop="safetySignList">
          <el-select
            v-model="formData.safetySignList"
            multiple
            collapse-tags
            placeholder="请选择安全警示标志"
            style="width: 100%"
          >
            <el-option
              v-for="item in safetySignOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">责任信息</div>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="责任部门">
              <el-input v-model="formData.responsibleDept" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="管控责任人">
              <el-input v-model="formData.controlPerson" disabled />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="联系电话" prop="contactPhone">
          <el-input
            v-model="formData.contactPhone"
            placeholder="请输入联系电话"
            maxlength="20"
            clearable
          />
        </el-form-item>
        <div class="u-auto-fill-tip">
          责任部门、管控责任人已自动带入当前风险点信息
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
import { NOTIFY_CARD_STATUS } from "../mock/risk-identification-detail-mock";
import {
  NOTIFY_CARD_STATUS_OPTIONS,
  NOTIFY_CARD_RISK_LEVEL_OPTIONS,
  SAFETY_SIGN_OPTIONS,
  formatNowDateTime
} from "../mock/risk-notify-card-mock";

const DEFAULT_FORM = () => ({
  id: "",
  cardName: "",
  riskPointName: "",
  status: NOTIFY_CARD_STATUS.DRAFT,
  riskLevel: "",
  hazardFactors: "",
  accidentConsequence: "",
  controlMeasures: "",
  emergencyMeasures: "",
  safetySignList: [],
  responsibleDept: "",
  controlPerson: "",
  contactPhone: "",
  creator: "",
  createTime: "",
  lastModifier: "",
  lastModifyTime: ""
});

export default {
  name: "RiskNotifyCardFormDialog",
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      mode: "add",
      riskPointContext: {
        riskPointName: "",
        currentRisk: "",
        controlLevel: "",
        controlPerson: ""
      },
      formData: DEFAULT_FORM(),
      statusOptions: NOTIFY_CARD_STATUS_OPTIONS.filter(
        item => item.value !== NOTIFY_CARD_STATUS.DISABLED
      ),
      riskLevelOptions: NOTIFY_CARD_RISK_LEVEL_OPTIONS,
      safetySignOptions: SAFETY_SIGN_OPTIONS,
      formRules: {
        cardName: [
          { required: true, message: "请输入告知卡名称", trigger: "blur" }
        ],
        status: [{ required: true, message: "请选择状态", trigger: "change" }],
        riskLevel: [
          { required: true, message: "请选择风险等级", trigger: "change" }
        ],
        hazardFactors: [
          { required: true, message: "请输入危险因素", trigger: "blur" }
        ],
        accidentConsequence: [
          { required: true, message: "请输入事故后果", trigger: "blur" }
        ],
        controlMeasures: [
          { required: true, message: "请输入管控措施", trigger: "blur" }
        ],
        emergencyMeasures: [
          { required: true, message: "请输入应急措施", trigger: "blur" }
        ],
        contactPhone: [
          { required: true, message: "请输入联系电话", trigger: "blur" },
          {
            pattern: /^1\d{10}$|^0\d{2,3}-?\d{7,8}$/,
            message: "请输入正确的联系电话",
            trigger: "blur"
          }
        ]
      }
    };
  },
  computed: {
    dialogTitle() {
      return this.mode === "edit" ? "编辑风险告知卡" : "新增风险告知卡";
    }
  },
  methods: {
    /**
     * 打开弹窗
     * @param {Object} options - 配置
     */
    open(options = {}) {
      this.mode = options.mode || "add";
      this.riskPointContext = {
        riskPointName: options.riskPointName || "",
        currentRisk: options.currentRisk || "",
        controlLevel: options.controlLevel || "",
        controlPerson: options.controlPerson || ""
      };
      this.submitLoading = false;

      if (this.mode === "edit" && options.row) {
        this.formData = this.rowToForm(options.row);
      } else {
        const defaultName = this.riskPointContext.riskPointName
          ? `${this.riskPointContext.riskPointName}风险告知卡`
          : "";
        this.formData = {
          ...DEFAULT_FORM(),
          cardName: defaultName,
          riskPointName: this.riskPointContext.riskPointName,
          riskLevel: this.riskPointContext.currentRisk || "",
          responsibleDept: this.riskPointContext.controlLevel || "",
          controlPerson: this.riskPointContext.controlPerson || "",
          status: NOTIFY_CARD_STATUS.DRAFT
        };
      }

      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.notifyForm) {
          this.$refs.notifyForm.clearValidate();
        }
      });
    },
    /**
     * 行数据转表单
     * @param {Object} row - 列表行
     */
    rowToForm(row) {
      return {
        ...DEFAULT_FORM(),
        id: row.id,
        cardName: row.cardName || "",
        riskPointName: row.riskPointName || this.riskPointContext.riskPointName,
        status: row.status || NOTIFY_CARD_STATUS.DRAFT,
        riskLevel: row.riskLevel || "",
        hazardFactors: row.hazardFactors || "",
        accidentConsequence: row.accidentConsequence || "",
        controlMeasures: row.controlMeasures || "",
        emergencyMeasures: row.emergencyMeasures || "",
        safetySignList: row.safetySignList
          ? [...row.safetySignList]
          : row.safetySigns
          ? String(row.safetySigns)
              .split("、")
              .filter(Boolean)
          : [],
        responsibleDept:
          row.responsibleDept || this.riskPointContext.controlLevel,
        controlPerson: row.controlPerson || this.riskPointContext.controlPerson,
        contactPhone: row.contactPhone || "",
        creator: row.creator || "",
        createTime: row.createTime || "",
        lastModifier: row.lastModifier || "",
        lastModifyTime: row.lastModifyTime || ""
      };
    },
    /**
     * 表单转列表行
     */
    formToRow() {
      const now = formatNowDateTime();
      const operator = "当前用户";
      const safetySigns = (this.formData.safetySignList || []).join("、");
      return {
        id: this.formData.id || `notify-${Date.now()}`,
        cardName: this.formData.cardName,
        riskPointName: this.formData.riskPointName,
        status: this.formData.status,
        riskLevel: this.formData.riskLevel,
        hazardFactors: this.formData.hazardFactors,
        accidentConsequence: this.formData.accidentConsequence,
        controlMeasures: this.formData.controlMeasures,
        emergencyMeasures: this.formData.emergencyMeasures,
        safetySignList: [...(this.formData.safetySignList || [])],
        safetySigns,
        responsibleDept: this.formData.responsibleDept,
        controlPerson: this.formData.controlPerson,
        contactPhone: this.formData.contactPhone,
        creator:
          this.mode === "edit" && this.formData.creator
            ? this.formData.creator
            : operator,
        createTime:
          this.mode === "edit" && this.formData.createTime
            ? this.formData.createTime
            : now,
        lastModifier: operator,
        lastModifyTime: now
      };
    },
    /**
     * 确认提交
     */
    handleConfirm() {
      this.$refs.notifyForm.validate(valid => {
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
        if (this.$refs.notifyForm) {
          this.$refs.notifyForm.clearValidate();
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.risk-notify-card-form {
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
    margin-top: 4px;
    font-size: 12px;
    color: #909399;
    line-height: 1.5;
  }

  .u-auto-fill-tip {
    margin: -8px 0 4px 120px;
    font-size: 12px;
    color: #909399;
  }

  ::v-deep .el-radio {
    margin-right: 20px;
  }
}
</style>
