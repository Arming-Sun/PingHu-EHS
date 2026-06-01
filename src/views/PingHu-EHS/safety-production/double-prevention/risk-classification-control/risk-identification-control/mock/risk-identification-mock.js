/** 风险等级 */
export const RISK_LEVEL_OPTIONS = [
  { label: "重大风险", value: "重大风险", color: "#f56c6c", bg: "#fef0f0" },
  { label: "较大风险", value: "较大风险", color: "#e6a23c", bg: "#fdf6ec" },
  { label: "一般风险", value: "一般风险", color: "#e6c23c", bg: "#fdfce6" },
  { label: "低风险", value: "低风险", color: "#409eff", bg: "#ecf5ff" }
];

/** 风险点类型 */
export const RISK_POINT_TYPE_OPTIONS = [
  { label: "部位场所", value: "部位场所" },
  { label: "设备设施", value: "设备设施" },
  { label: "生产设备", value: "生产设备" },
  { label: "作业活动", value: "作业活动" }
];

/** 风险识别管控 mock 列表 */
export const MOCK_RISK_IDENTIFICATION_LIST = [
  {
    id: "1",
    riskPointCode: "FXD009",
    riskPointType: "部位场所",
    riskPointName: "燃气发电机间",
    illustration: "--",
    evaluationMethod: "LS",
    stepCount: 2,
    hazardCount: 3,
    measureCount: 5,
    identificationText: {
      steps: "步骤/子单位：2",
      hazards: "危险源：3",
      measures: "管理措施：5"
    },
    inherentRisk: "一般风险",
    currentRisk: "一般风险",
    controlStatus: "受控",
    riskIdentifyCount: 2,
    notifyCardCount: 1,
    inspectItemCount: 3
  },
  {
    id: "2",
    riskPointCode: "FXD008",
    riskPointType: "设备设施",
    riskPointName: "配电房",
    illustration: "--",
    evaluationMethod: "LS",
    stepCount: 1,
    hazardCount: 2,
    measureCount: 4,
    identificationText: {
      steps: "步骤/子单位：1",
      hazards: "危险源：2",
      measures: "管理措施：4"
    },
    inherentRisk: "一般风险",
    currentRisk: "一般风险",
    controlStatus: "受控",
    riskIdentifyCount: 1,
    notifyCardCount: 1,
    inspectItemCount: 2
  },
  {
    id: "3",
    riskPointCode: "FXD007",
    riskPointType: "部位场所",
    riskPointName: "甲类仓库",
    illustration: "--",
    evaluationMethod: "LEC",
    stepCount: 3,
    hazardCount: 4,
    measureCount: 6,
    identificationText: {
      steps: "步骤/子单位：3",
      hazards: "危险源：4",
      measures: "管理措施：6"
    },
    inherentRisk: "较大风险",
    currentRisk: "一般风险",
    controlStatus: "受控",
    riskIdentifyCount: 3,
    notifyCardCount: 2,
    inspectItemCount: 4
  },
  {
    id: "4",
    riskPointCode: "FXD006",
    riskPointType: "设备设施",
    riskPointName: "蒸馏釜",
    illustration: "--",
    evaluationMethod: "LS",
    stepCount: 2,
    hazardCount: 2,
    measureCount: 3,
    identificationText: {
      steps: "步骤/子单位：2",
      hazards: "危险源：2",
      measures: "管理措施：3"
    },
    inherentRisk: "一般风险",
    currentRisk: "一般风险",
    controlStatus: "受控",
    riskIdentifyCount: 2,
    notifyCardCount: 1,
    inspectItemCount: 2
  },
  {
    id: "5",
    riskPointCode: "FXD005",
    riskPointType: "作业活动",
    riskPointName: "动火作业区",
    illustration: "--",
    evaluationMethod: "LEC",
    stepCount: 1,
    hazardCount: 3,
    measureCount: 5,
    identificationText: {
      steps: "步骤/子单位：1",
      hazards: "危险源：3",
      measures: "管理措施：5"
    },
    inherentRisk: "较大风险",
    currentRisk: "较大风险",
    controlStatus: "未受控",
    riskIdentifyCount: 1,
    notifyCardCount: 0,
    inspectItemCount: 1
  },
  {
    id: "6",
    riskPointCode: "FXD004",
    riskPointType: "生产设备",
    riskPointName: "锅炉房",
    illustration: "--",
    evaluationMethod: "LEC",
    stepCount: 2,
    hazardCount: 3,
    measureCount: 4,
    identificationText: {
      steps: "步骤/子单位：2",
      hazards: "危险源：3",
      measures: "管理措施：4"
    },
    inherentRisk: "重大风险",
    currentRisk: "较大风险",
    controlStatus: "受控",
    riskIdentifyCount: 2,
    notifyCardCount: 2,
    inspectItemCount: 3
  },
  {
    id: "7",
    riskPointCode: "FXD003",
    riskPointType: "部位场所",
    riskPointName: "厂区道路",
    illustration: "--",
    evaluationMethod: "LS",
    stepCount: 1,
    hazardCount: 1,
    measureCount: 2,
    identificationText: {
      steps: "步骤/子单位：1",
      hazards: "危险源：1",
      measures: "管理措施：2"
    },
    inherentRisk: "低风险",
    currentRisk: "低风险",
    controlStatus: "受控",
    riskIdentifyCount: 1,
    notifyCardCount: 1,
    inspectItemCount: 1
  },
  {
    id: "8",
    riskPointCode: "FXD002",
    riskPointType: "设备设施",
    riskPointName: "离心机",
    illustration: "--",
    evaluationMethod: "LS",
    stepCount: 2,
    hazardCount: 2,
    measureCount: 3,
    identificationText: {
      steps: "步骤/子单位：2",
      hazards: "危险源：2",
      measures: "管理措施：3"
    },
    inherentRisk: "一般风险",
    currentRisk: "一般风险",
    controlStatus: "受控",
    riskIdentifyCount: 2,
    notifyCardCount: 1,
    inspectItemCount: 2
  }
];
