/** 风险点类型 */
export const RISK_POINT_TYPE_OPTIONS = [
  { label: "部位场所", value: "部位场所" },
  { label: "设备设施", value: "设备设施" },
  { label: "生产设备", value: "生产设备" },
  { label: "作业活动", value: "作业活动" }
];

/** 风险等级样式 */
export const RISK_LEVEL_STYLE = {
  重大风险: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  较大风险: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  一般风险: { color: "#e6c23c", bg: "#fdfce6", border: "#f3e58d" },
  低风险: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" }
};

/** 风险辨识信息列表 mock（按步骤/子单位展开） */
export const MOCK_RISK_IDENTIFICATION_INFO_LIST = [
  {
    id: "1",
    riskPointCode: "FXD009",
    riskPointType: "部位场所",
    riskPointName: "燃气发电机间",
    stepName: "设备基础及环境",
    hazardSource: "燃气泄漏、电气线路老化",
    accidentTypes: "火灾、其他爆炸、中毒和窒息",
    accidentCauses: "1.燃气管道泄漏；2.电气设备故障",
    evalFormula: "R(9.0)=L(3) * S(3)",
    evalMethod: "LS",
    riskLevel: "一般风险",
    controlLevel: "队级",
    controlPerson: "刘壮",
    safetyManagement: "建立巡检制度，定期检测燃气浓度"
  },
  {
    id: "2",
    riskPointCode: "FXD009",
    riskPointType: "部位场所",
    riskPointName: "燃气发电机间",
    stepName: "运行操作",
    hazardSource: "违规操作、未按规程启停设备",
    accidentTypes: "火灾、机械伤害",
    accidentCauses: "1.未持证上岗；2.操作失误",
    evalFormula: "R(6.0)=L(2) * S(3)",
    evalMethod: "LS",
    riskLevel: "一般风险",
    controlLevel: "队级",
    controlPerson: "刘壮",
    safetyManagement: "严格执行操作规程，落实作业许可制度"
  },
  {
    id: "3",
    riskPointCode: "FXD008",
    riskPointType: "设备设施",
    riskPointName: "配电房",
    stepName: "配电运行",
    hazardSource: "电气短路、设备过热",
    accidentTypes: "火灾、触电",
    accidentCauses: "1.线路老化；2.超负荷运行",
    evalFormula: "R(6.0)=L(2) * S(3)",
    evalMethod: "LS",
    riskLevel: "一般风险",
    controlLevel: "车间级",
    controlPerson: "颜吉军",
    safetyManagement: "定期电气检测，配备灭火器材"
  },
  {
    id: "4",
    riskPointCode: "FXD007",
    riskPointType: "部位场所",
    riskPointName: "甲类仓库",
    stepName: "物料存储",
    hazardSource: "易燃物料违规存放",
    accidentTypes: "火灾、爆炸",
    accidentCauses: "1.通风不良；2.火源管控不到位",
    evalFormula: "R(12.0)=L(4) * S(3)",
    evalMethod: "LEC",
    riskLevel: "一般风险",
    controlLevel: "队级",
    controlPerson: "刘壮",
    safetyManagement: "严格执行危化品存储规范"
  },
  {
    id: "5",
    riskPointCode: "FXD007",
    riskPointType: "部位场所",
    riskPointName: "甲类仓库",
    stepName: "装卸作业",
    hazardSource: "静电火花、操作不当",
    accidentTypes: "火灾、爆炸",
    accidentCauses: "1.未接地；2.违规动火",
    evalFormula: "R(9.0)=L(3) * S(3)",
    evalMethod: "LEC",
    riskLevel: "一般风险",
    controlLevel: "班组级",
    controlPerson: "赵六",
    safetyManagement: "装卸作业办理作业票"
  },
  {
    id: "6",
    riskPointCode: "FXD006",
    riskPointType: "设备设施",
    riskPointName: "蒸馏釜",
    stepName: "蒸馏操作",
    hazardSource: "超温超压、物料泄漏",
    accidentTypes: "火灾、灼烫",
    accidentCauses: "1.温控失效；2.密封不良",
    evalFormula: "R(6.0)=L(2) * S(3)",
    evalMethod: "LS",
    riskLevel: "一般风险",
    controlLevel: "队级",
    controlPerson: "王五",
    safetyManagement: "安装温度压力联锁保护"
  },
  {
    id: "7",
    riskPointCode: "FXD005",
    riskPointType: "作业活动",
    riskPointName: "动火作业区",
    stepName: "动火作业",
    hazardSource: "明火、可燃物",
    accidentTypes: "火灾、爆炸",
    accidentCauses: "1.未清理可燃物；2.监护不到位",
    evalFormula: "R(12.0)=L(4) * S(3)",
    evalMethod: "LEC",
    riskLevel: "较大风险",
    controlLevel: "车间级",
    controlPerson: "何胜波",
    safetyManagement: "动火作业票制度，配备消防器材"
  },
  {
    id: "8",
    riskPointCode: "FXD004",
    riskPointType: "生产设备",
    riskPointName: "锅炉房",
    stepName: "锅炉运行",
    hazardSource: "燃气泄漏、缺水干烧",
    accidentTypes: "火灾、爆炸",
    accidentCauses: "1.燃烧器故障；2.水位监测失效",
    evalFormula: "R(16.0)=L(4) * S(4)",
    evalMethod: "LEC",
    riskLevel: "一般风险",
    controlLevel: "队级",
    controlPerson: "Kevin",
    safetyManagement: "定期校验安全阀及水位报警"
  },
  {
    id: "9",
    riskPointCode: "FXD003",
    riskPointType: "部位场所",
    riskPointName: "厂区道路",
    stepName: "车辆通行",
    hazardSource: "车辆伤害、占道",
    accidentTypes: "车辆伤害",
    accidentCauses: "1.超速行驶；2.视线盲区",
    evalFormula: "R(3.0)=L(1) * S(3)",
    evalMethod: "LS",
    riskLevel: "低风险",
    controlLevel: "班组级",
    controlPerson: "张三",
    safetyManagement: "设置限速标识及警示标志"
  },
  {
    id: "10",
    riskPointCode: "FXD002",
    riskPointType: "设备设施",
    riskPointName: "离心机",
    stepName: "离心分离",
    hazardSource: "机械旋转、物料飞溅",
    accidentTypes: "机械伤害",
    accidentCauses: "1.防护罩缺失；2.违规清料",
    evalFormula: "R(6.0)=L(2) * S(3)",
    evalMethod: "LS",
    riskLevel: "一般风险",
    controlLevel: "队级",
    controlPerson: "李四",
    safetyManagement: "运转时严禁打开防护罩"
  }
];

/** 补充数据至 24 条 */
(function fillMockList() {
  const base = MOCK_RISK_IDENTIFICATION_INFO_LIST.slice();
  let seq = base.length;
  while (MOCK_RISK_IDENTIFICATION_INFO_LIST.length < 24) {
    const src = base[seq % base.length];
    MOCK_RISK_IDENTIFICATION_INFO_LIST.push({
      ...src,
      id: String(MOCK_RISK_IDENTIFICATION_INFO_LIST.length + 1)
    });
    seq += 1;
  }
})();
