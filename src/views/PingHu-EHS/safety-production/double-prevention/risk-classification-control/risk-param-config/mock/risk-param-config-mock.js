/** 风险等级图例 */
export const RISK_MAP_LEGEND = [
  { label: "重大风险", color: "#f56c6c" },
  { label: "较大风险", color: "#e6a23c" },
  { label: "一般风险", color: "#e6c23c" },
  { label: "低风险", color: "#409eff" }
];

/** 地图区域 mock */
export const MOCK_MAP_ZONES = [
  {
    id: "z1",
    name: "综合楼",
    level: "低风险",
    color: "#409eff",
    top: "18%",
    left: "8%",
    width: "14%",
    height: "12%"
  },
  {
    id: "z2",
    name: "成品库（丙类）",
    level: "一般风险",
    color: "#e6c23c",
    top: "12%",
    left: "28%",
    width: "16%",
    height: "14%"
  },
  {
    id: "z3",
    name: "包装单元（丙类）",
    level: "一般风险",
    color: "#e6c23c",
    top: "28%",
    left: "22%",
    width: "14%",
    height: "12%"
  },
  {
    id: "z4",
    name: "聚合单元",
    level: "较大风险",
    color: "#e6a23c",
    top: "35%",
    left: "42%",
    width: "18%",
    height: "16%"
  },
  {
    id: "z5",
    name: "环己烷储罐",
    level: "一般风险",
    color: "#e6c23c",
    top: "22%",
    left: "58%",
    width: "12%",
    height: "18%"
  },
  {
    id: "z6",
    name: "仓库（丙类）",
    level: "一般风险",
    color: "#e6c23c",
    top: "48%",
    left: "52%",
    width: "14%",
    height: "12%"
  },
  {
    id: "z7",
    name: "制冷站",
    level: "低风险",
    color: "#409eff",
    top: "55%",
    left: "12%",
    width: "12%",
    height: "10%"
  },
  {
    id: "z8",
    name: "高危装置区",
    level: "重大风险",
    color: "#f56c6c",
    top: "40%",
    left: "68%",
    width: "10%",
    height: "10%"
  }
];

/** 一、风险辨识及评估方法设定 */
export const MOCK_EVAL_METHOD_CONFIG = [
  {
    id: "1",
    riskPointType: "设备设施",
    evalMethod: "LEC",
    remark: "推荐使用风险矩阵分析法(LS)"
  },
  {
    id: "2",
    riskPointType: "部位场所",
    evalMethod: "LS",
    remark: "该部位场所的作业活动偏多时推荐使用作业条件危险性分析法(LEC)"
  },
  {
    id: "3",
    riskPointType: "作业活动",
    evalMethod: "LS",
    remark: "推荐使用作业条件危险性分析法(LEC)"
  }
];

/** 二、风险辨识信息设定 */
export const MOCK_IDENTIFY_INFO_CONFIG = [
  {
    id: "1",
    attrKey: "stepName",
    attrLabel: "步骤/子单位",
    displayName: "步骤/子单位",
    inputMode: "custom",
    presetContent: "",
    enabled: true
  },
  {
    id: "2",
    attrKey: "hazardSource",
    attrLabel: "危险源",
    displayName: "危险源",
    inputMode: "custom",
    presetContent: "",
    enabled: true
  },
  {
    id: "3",
    attrKey: "accidentType",
    attrLabel: "事故类型",
    displayName: "事故类型",
    inputMode: "custom",
    presetContent: "",
    enabled: true
  },
  {
    id: "4",
    attrKey: "accidentCause",
    attrLabel: "事故原因",
    displayName: "事故原因",
    inputMode: "custom",
    presetContent: "",
    enabled: true
  },
  {
    id: "5",
    attrKey: "remark",
    attrLabel: "备注",
    displayName: "详细描述",
    inputMode: "preset",
    presetContent: "",
    enabled: true
  }
];

/** 三、风险管控措施信息设定 */
export const MOCK_MEASURE_CONFIG = [
  {
    id: "1",
    measureType: "管理措施",
    displayName: "管理措施",
    isChild: false,
    tierControl: false,
    canAdd: false,
    canDelete: false
  },
  {
    id: "2",
    measureType: "安全管理",
    displayName: "安全管理",
    isChild: true,
    tierControl: false,
    canAdd: false,
    canDelete: false
  },
  {
    id: "3",
    measureType: "工程技术",
    displayName: "工程技术措施",
    isChild: true,
    tierControl: false,
    canAdd: false,
    canDelete: false
  },
  {
    id: "4",
    measureType: "人员培训",
    displayName: "教育培训",
    isChild: true,
    tierControl: false,
    canAdd: false,
    canDelete: false
  },
  {
    id: "5",
    measureType: "个体防护",
    displayName: "个体防护",
    isChild: true,
    tierControl: false,
    canAdd: false,
    canDelete: false
  },
  {
    id: "6",
    measureType: "应急措施",
    displayName: "应急措施",
    isChild: true,
    tierControl: false,
    canAdd: true,
    canDelete: true
  }
];

/** 四、风险管控层级信息设定 */
export const MOCK_CONTROL_LEVEL_CONFIG = [
  { id: "1", levelType: "集团级", displayName: "集团级" },
  { id: "2", levelType: "气田公司级", displayName: "气田公司级" },
  { id: "3", levelType: "采气厂级", displayName: "采气厂级" },
  { id: "4", levelType: "队级", displayName: "队级" },
  { id: "5", levelType: "集气站级", displayName: "集气站级" },
  { id: "6", levelType: "岗位级", displayName: "岗位级" }
];

/** 五、风险排查设定 */
export const FREQUENCY_UNIT_OPTIONS = [
  { label: "日", value: "日" },
  { label: "周", value: "周" },
  { label: "月", value: "月" },
  { label: "季度", value: "季度" },
  { label: "年", value: "年" }
];

export const PLAN_TYPE_OPTIONS = [
  { label: "每日风险排查", value: "每日风险排查" },
  { label: "每周风险排查", value: "每周风险排查" },
  { label: "每月风险排查", value: "每月风险排查" },
  { label: "专项风险排查", value: "专项风险排查" }
];

export const MOCK_INSPECTION_CONFIG = [
  {
    id: "1",
    levelType: "集团级",
    frequencyNum: 1,
    frequencyUnit: "日",
    planType: "每日风险排查",
    itemTierControl: false,
    planEnabled: false
  },
  {
    id: "2",
    levelType: "气田公司级",
    frequencyNum: 1,
    frequencyUnit: "年",
    planType: "每日风险排查",
    itemTierControl: false,
    planEnabled: false
  },
  {
    id: "3",
    levelType: "采气厂级",
    frequencyNum: 1,
    frequencyUnit: "季度",
    planType: "每日风险排查",
    itemTierControl: false,
    planEnabled: false
  },
  {
    id: "4",
    levelType: "队级",
    frequencyNum: 1,
    frequencyUnit: "月",
    planType: "每日风险排查",
    itemTierControl: false,
    planEnabled: false
  },
  {
    id: "5",
    levelType: "集气站级",
    frequencyNum: 1,
    frequencyUnit: "周",
    planType: "每日风险排查",
    itemTierControl: false,
    planEnabled: false
  },
  {
    id: "6",
    levelType: "岗位级",
    frequencyNum: 1,
    frequencyUnit: "日",
    planType: "每日风险排查",
    itemTierControl: false,
    planEnabled: false
  }
];
