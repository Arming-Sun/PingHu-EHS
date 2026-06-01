/** Tab 标识 */
export const DETAIL_TAB_KEYS = {
  IDENTIFY: "identify",
  NOTIFY: "notify",
  INSPECT: "inspect",
  CHANGE: "change"
};

/** 告知卡状态 */
export const NOTIFY_CARD_STATUS = {
  PUBLISHED: "已发布",
  DRAFT: "草稿",
  DISABLED: "已停用"
};

/** 风险辨识列表模板 */
const BASE_IDENTIFY_LIST = [
  {
    id: "r1",
    stepName: "设备基础及环境",
    hazardSource: "燃气泄漏、电气线路老化",
    accidentTypes: "火灾、其他爆炸、中毒和窒息",
    accidentCauses:
      "1.燃气管道泄漏；2.电气设备故障；3.通风不良导致可燃气体积聚",
    evalFormula: "R(9.0)=L(3) * S(3)",
    evalMethod: "LS",
    lsL: 3,
    lsS: 3,
    lsR: 9,
    riskLevel: "一般风险",
    controlLevel: "队级",
    controlPerson: "刘壮"
  },
  {
    id: "r2",
    stepName: "运行操作",
    hazardSource: "违规操作、未按规程启停设备",
    accidentTypes: "火灾、机械伤害",
    accidentCauses: "1.未持证上岗；2.操作失误；3.未执行双人确认",
    evalFormula: "R(6.0)=L(2) * S(3)",
    evalMethod: "LS",
    lsL: 2,
    lsS: 3,
    lsR: 6,
    riskLevel: "一般风险",
    controlLevel: "队级",
    controlPerson: "刘壮"
  },
  {
    id: "r3",
    stepName: "维护保养",
    hazardSource: "检修时未隔离能量源",
    accidentTypes: "火灾、触电",
    accidentCauses: "1.未执行LOTO；2.检修工具不符合要求",
    evalFormula: "R(4.0)=L(2) * S(2)",
    evalMethod: "LS",
    lsL: 2,
    lsS: 2,
    lsR: 4,
    riskLevel: "低风险",
    controlLevel: "班组级",
    controlPerson: "赵六"
  }
];

/** 检查事项模板 */
const BASE_INSPECT_LIST = [
  {
    id: "i1",
    itemName: "可燃气体报警器功能检查",
    cycle: "每日",
    responsible: "岗位操作人员",
    content: "检查报警器指示灯及蜂鸣器是否正常"
  },
  {
    id: "i2",
    itemName: "通风设施运行检查",
    cycle: "每周",
    responsible: "设备管理员",
    content: "检查通风机运行状态及风量"
  },
  {
    id: "i3",
    itemName: "燃气管道外观检查",
    cycle: "每月",
    responsible: "安全员",
    content: "检查管道腐蚀、泄漏痕迹"
  }
];

/** 变更记录模板 */
const BASE_CHANGE_LIST = [
  {
    id: "c1",
    changeTime: "2025-03-15 10:20:00",
    changeType: "风险等级变更",
    changeContent: "现状风险由较大风险调整为一般风险",
    operator: "张三"
  },
  {
    id: "c2",
    changeTime: "2025-02-01 14:00:00",
    changeType: "辨识数据更新",
    changeContent: "新增步骤「维护保养」辨识记录",
    operator: "李四"
  }
];

/** 告知卡 mock 模板 */
const NOTIFY_CARD_TEMPLATES = [
  {
    cardName: "燃气发电机间风险告知卡",
    status: NOTIFY_CARD_STATUS.PUBLISHED,
    riskLevel: "一般风险",
    hazardFactors: "燃气泄漏、电气线路老化",
    accidentConsequence: "火灾、爆炸、中毒和窒息",
    controlMeasures: "定期巡检、安装可燃气体报警器、强制通风",
    emergencyMeasures: "切断气源、启动通风、疏散人员、报警救援",
    safetySignList: ["禁止烟火", "当心火灾"],
    contactPhone: "13800138001",
    creator: "张三",
    createTime: "2025-03-10 09:30:00",
    lastModifier: "李四",
    lastModifyTime: "2025-03-12 14:20:00"
  },
  {
    cardName: "配电房岗位风险告知卡",
    status: NOTIFY_CARD_STATUS.PUBLISHED,
    riskLevel: "一般风险",
    hazardFactors: "带电设备、误操作触电",
    accidentConsequence: "触电、火灾",
    controlMeasures: "上锁挂牌、绝缘防护、双人作业",
    emergencyMeasures: "切断电源、心肺复苏、送医",
    safetySignList: ["当心触电", "禁止入内"],
    contactPhone: "13800138002",
    creator: "王五",
    createTime: "2025-02-18 11:00:00",
    lastModifier: "王五",
    lastModifyTime: "2025-02-20 16:45:00"
  },
  {
    cardName: "甲类仓库风险告知卡",
    status: NOTIFY_CARD_STATUS.DRAFT,
    riskLevel: "较大风险",
    hazardFactors: "易燃液体储存、静电火花",
    accidentConsequence: "火灾、其他爆炸",
    controlMeasures: "防爆电气、静电接地、限量储存",
    emergencyMeasures: "使用干粉灭火器、疏散上风向",
    safetySignList: ["禁止烟火", "当心爆炸"],
    contactPhone: "13800138003",
    creator: "赵六",
    createTime: "2025-04-01 08:15:00",
    lastModifier: "赵六",
    lastModifyTime: "2025-04-01 08:15:00"
  }
];

/**
 * 截取列表
 * @param {Array} list - 源列表
 * @param {number} count - 数量
 */
function sliceList(list, count) {
  const size = Math.max(0, count || 0);
  return list.slice(0, Math.min(size, list.length)).map(item => ({ ...item }));
}

/**
 * 生成告知卡列表
 * @param {number} count - 数量
 */
function buildNotifyCardList(count) {
  if (!count) {
    return [];
  }
  return NOTIFY_CARD_TEMPLATES.slice(0, count).map((item, index) => ({
    id: `notify-${index + 1}`,
    ...item,
    safetySigns: (item.safetySignList || []).join("、"),
    responsibleDept: "",
    controlPerson: ""
  }));
}

/** 风险辨识详情 mock */
const DETAIL_MAP = {
  "1": {
    id: "1",
    riskPointCode: "FXD009",
    riskPointName: "燃气发电机间",
    riskPointType: "部位场所",
    evaluationMethod: "LS",
    location: "--",
    riskPointDesc: "--",
    identifyLeader: "张三",
    participants: "李四、王五",
    illustration: "--",
    inherentRisk: "一般风险",
    currentRisk: "一般风险",
    controlStatus: "受控",
    controlPerson: "刘壮",
    controlLevel: "集气站级",
    identifyStatus: "已辨识",
    identifyCycle: "1年",
    riskIdentifyList: sliceList(BASE_IDENTIFY_LIST, 3),
    notifyCardList: [],
    inspectItemList: sliceList(BASE_INSPECT_LIST, 3),
    changeRecordList: sliceList(BASE_CHANGE_LIST, 2)
  },
  "2": {
    id: "2",
    riskPointCode: "FXD008",
    riskPointName: "配电房",
    riskPointType: "设备设施",
    evaluationMethod: "LS",
    location: "万筑集团 / 生产车间 / 一车间",
    riskPointDesc: "--",
    identifyLeader: "颜吉军",
    participants: "Kevin、何胜波",
    illustration: "--",
    inherentRisk: "一般风险",
    currentRisk: "一般风险",
    controlStatus: "受控",
    controlPerson: "颜吉军",
    controlLevel: "车间级",
    identifyStatus: "已辨识",
    identifyCycle: "1年",
    riskIdentifyList: sliceList(BASE_IDENTIFY_LIST, 1),
    notifyCardList: [],
    inspectItemList: sliceList(BASE_INSPECT_LIST, 2),
    changeRecordList: sliceList(BASE_CHANGE_LIST, 2)
  },
  "3": {
    id: "3",
    riskPointCode: "FXD007",
    riskPointName: "甲类仓库",
    riskPointType: "部位场所",
    evaluationMethod: "LEC",
    location: "--",
    riskPointDesc: "--",
    identifyLeader: "张三",
    participants: "李四",
    illustration: "--",
    inherentRisk: "较大风险",
    currentRisk: "一般风险",
    controlStatus: "受控",
    controlPerson: "刘壮",
    controlLevel: "集气站级",
    identifyStatus: "已辨识",
    identifyCycle: "1年",
    riskIdentifyList: sliceList(BASE_IDENTIFY_LIST, 3),
    notifyCardList: buildNotifyCardList(1),
    inspectItemList: sliceList(BASE_INSPECT_LIST, 3),
    changeRecordList: sliceList(BASE_CHANGE_LIST, 2)
  }
};

/**
 * 默认详情（其他风险点复用模板）
 * @param {Object} listItem - 列表行
 */
function buildDefaultDetail(listItem) {
  return {
    id: listItem.id,
    riskPointCode: listItem.riskPointCode,
    riskPointName: listItem.riskPointName,
    riskPointType: listItem.riskPointType,
    evaluationMethod: listItem.evaluationMethod,
    location: "--",
    riskPointDesc: "--",
    identifyLeader: "张三",
    participants: "李四、王五",
    illustration: "--",
    inherentRisk: listItem.inherentRisk,
    currentRisk: listItem.currentRisk,
    controlStatus: listItem.controlStatus,
    controlPerson: "刘壮",
    controlLevel: "集气站级",
    identifyStatus: "已辨识",
    identifyCycle: "1年",
    riskIdentifyList: sliceList(
      BASE_IDENTIFY_LIST,
      listItem.riskIdentifyCount || 1
    ),
    notifyCardList: buildNotifyCardList(listItem.notifyCardCount || 0),
    inspectItemList: sliceList(
      BASE_INSPECT_LIST,
      listItem.inspectItemCount || 1
    ),
    changeRecordList: sliceList(BASE_CHANGE_LIST, 2)
  };
}

/**
 * 深拷贝详情数据
 * @param {Object} data - 源数据
 */
function cloneDetail(data) {
  return JSON.parse(JSON.stringify(data));
}

/**
 * 根据 ID 获取风险点详情
 * @param {string} id - 风险点 ID
 * @param {Object} listItem - 列表行数据（可选）
 */
export function getRiskPointDetail(id, listItem) {
  const idStr = id != null ? String(id) : "";
  if (DETAIL_MAP[idStr]) {
    return cloneDetail(DETAIL_MAP[idStr]);
  }
  if (listItem) {
    return cloneDetail(buildDefaultDetail(listItem));
  }
  return null;
}
