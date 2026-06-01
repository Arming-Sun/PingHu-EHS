/** 主标签页 */
export const MAIN_TAB_LIST = [
  { key: "comprehensive", label: "综合配置" },
  { key: "workType", label: "作业类型配置" },
  { key: "riskContent", label: "风险内容配置" },
  { key: "safetyBriefing", label: "安全交底配置" },
  { key: "endConfirm", label: "结束确认标准" }
];

/** 综合配置 - 开关项 */
export const MOCK_COMPREHENSIVE_SWITCHES = [
  {
    key: "measureRemarkRequired",
    label: "管控措施不涉及时备注必填",
    enabled: false,
    desc: "开启该功能，在安全措施确认界面，点击「不涉及」时，必须填写备注说明。"
  },
  {
    key: "trainingAssessment",
    label: "培训考核",
    enabled: true,
    desc: "作业票初审通过后，作业人员须参加培训并完成考核，方可继续交底任务。"
  },
  {
    key: "faceRecognition",
    label: "人脸识别",
    enabled: false,
    desc: "选择作业票核验时是否需要启用人脸识别比对功能。"
  },
  {
    key: "workInitialReview",
    label: "作业初审",
    enabled: false,
    desc: "选择作业票进入下一阶段前是否需要进行初审。"
  }
];

/** 检测气体 */
export const MOCK_DETECTION_GAS_LIST = [
  { id: 1, gasName: "可燃气体", gasUnit: "%LEL", qualifyStandard: "<10" },
  { id: 2, gasName: "一氧化碳", gasUnit: "PPM", qualifyStandard: "≤20" },
  { id: 3, gasName: "硫化氢", gasUnit: "PPM", qualifyStandard: "≤10" },
  { id: 4, gasName: "氧气", gasUnit: "%VOL", qualifyStandard: "19.5≤X≤23.5" }
];

/** 取消原因 */
export const MOCK_CANCEL_REASON_LIST = [
  { id: 1, reason: "作业内容变更" },
  { id: 2, reason: "作业范围扩大" },
  { id: 3, reason: "作业地点转移" },
  { id: 4, reason: "超过作业票有效期" },
  { id: 5, reason: "工艺条件改变" },
  { id: 6, reason: "作业条件改变" },
  { id: 7, reason: "作业方式改变" },
  { id: 8, reason: "作业环境改变" }
];

/** 暂停原因 */
export const MOCK_SUSPEND_REASON_LIST = [
  { id: 1, reason: "天气原因暂停" },
  { id: 2, reason: "设备故障暂停" },
  { id: 3, reason: "人员调整暂停" },
  { id: 4, reason: "现场条件不满足" }
];
