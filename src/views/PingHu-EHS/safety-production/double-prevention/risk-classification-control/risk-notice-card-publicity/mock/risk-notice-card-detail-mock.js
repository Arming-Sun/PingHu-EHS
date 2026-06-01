/** 告知卡状态 */
export const NOTIFY_CARD_STATUS = {
  PUBLISHED: "已发布",
  DRAFT: "草稿",
  DISABLED: "已停用"
};

const STATUS_LIST = [NOTIFY_CARD_STATUS.PUBLISHED, NOTIFY_CARD_STATUS.DRAFT];

const SAFETY_SIGN_OPTIONS = [
  "禁止烟火",
  "禁止入内",
  "当心触电",
  "当心火灾",
  "当心爆炸",
  "必须戴防护帽",
  "必须穿防护服"
];

const HAZARD_FACTORS_POOL = [
  "燃气泄漏、电气线路老化、通风不良",
  "高温高压设备、违章操作、防护缺失",
  "易燃液体储存、静电积聚、明火作业",
  "带电设备误操作、绝缘破损、潮湿环境",
  "高处作业未系安全带、临边无防护",
  "机械转动部位无防护、违章穿越运转区"
];

const ACCIDENT_CONSEQUENCE_POOL = [
  "火灾、爆炸、中毒和窒息",
  "触电、火灾、机械伤害",
  "人身伤害、财产损失",
  "灼烫、高处坠落、物体打击",
  "容器爆炸、其他爆炸、火灾"
];

const CONTROL_MEASURES_POOL = [
  "定期巡检检测；安装报警装置；严格执行操作规程；开展专项培训",
  "上锁挂牌作业；配备防护用品；双人确认制度；设备定期维保",
  "限量储存；防静电接地；防爆电气；禁烟禁火管理",
  "绝缘防护；漏电保护；电工持证上岗；潮湿区域防潮",
  "设置防护栏杆；安全带点检；高处作业审批；下方设置警戒"
];

const EMERGENCY_MEASURES_POOL = [
  "切断气源电源；启动通风；疏散人员；拨打救援电话",
  "立即停机；现场急救；报告负责人；保护事故现场",
  "使用干粉灭火器；向上风向疏散；关闭相关阀门",
  "切断电源；心肺复苏；送医救治；设置警戒区域",
  "停止作业；伤员救护；上报事故；配合调查处置"
];

const CREATOR_POOL = ["张三", "李四", "王五", "赵六", "刘壮", "颜吉军"];

const RISK_POINT_POOL = [
  "燃气发电机间",
  "配电房",
  "甲类仓库",
  "应急车辆停放区",
  "设备仓库",
  "蒸馏釜",
  "锅炉房"
];

const DEPT_POOL = ["队级", "车间级", "集气站级", "班组级", "公司级"];

const RISK_LEVEL_POOL = ["重大风险", "较大风险", "一般风险", "低风险"];

/**
 * 根据种子取模索引
 */
function seedIndex(seed, max) {
  const str = String(seed);
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) % 100000;
  }
  return hash % max;
}

function pickBySeed(arr, seed, offset = 0) {
  return arr[seedIndex(`${seed}-${offset}`, arr.length)];
}

function buildSafetySigns(seed) {
  const count = 2 + seedIndex(`${seed}-sign`, 2);
  const signs = [];
  for (let i = 0; i < count; i += 1) {
    const sign = pickBySeed(SAFETY_SIGN_OPTIONS, seed, i + 10);
    if (!signs.includes(sign)) {
      signs.push(sign);
    }
  }
  return signs.join("、");
}

function buildMockDateTime(seed, dayOffset) {
  const base = new Date(2025, 2, 1);
  const days = seedIndex(`${seed}-day`, 60) + dayOffset;
  base.setDate(base.getDate() + days);
  const h = seedIndex(`${seed}-h`, 12) + 8;
  const m = seedIndex(`${seed}-m`, 60);
  const pad = n => String(n).padStart(2, "0");
  return `${base.getFullYear()}-${pad(base.getMonth() + 1)}-${pad(
    base.getDate()
  )} ${pad(h)}:${pad(m)}:00`;
}

/**
 * 构建风险告知卡详情（列表字段优先，缺失项按 id 种子随机生成）
 * @param {Object} row - 列表行
 */
export function buildNotifyCardDetail(row) {
  if (!row) {
    return null;
  }
  const seed = row.id || row.cardName || "default";
  return {
    cardName: row.cardName || "—",
    riskPointName: row.riskPointName || pickBySeed(RISK_POINT_POOL, seed, 2),
    status: row.status || pickBySeed(STATUS_LIST, seed, 3),
    riskLevel: row.riskLevel || pickBySeed(RISK_LEVEL_POOL, seed, 4),
    hazardFactors:
      row.hazardFactors || pickBySeed(HAZARD_FACTORS_POOL, seed, 5),
    accidentConsequence:
      row.accidentConsequence || pickBySeed(ACCIDENT_CONSEQUENCE_POOL, seed, 6),
    controlMeasures:
      row.controlMeasures || pickBySeed(CONTROL_MEASURES_POOL, seed, 7),
    emergencyMeasures:
      row.emergencyMeasures || pickBySeed(EMERGENCY_MEASURES_POOL, seed, 8),
    safetySigns:
      row.safetySigns ||
      (Array.isArray(row.safetySignList) && row.safetySignList.length
        ? row.safetySignList.join("、")
        : buildSafetySigns(seed)),
    responsibleDept: row.responsibleDept || pickBySeed(DEPT_POOL, seed, 9),
    controlPerson: row.controlPerson || pickBySeed(CREATOR_POOL, seed, 10),
    contactPhone:
      row.contactPhone ||
      `1380013${String(seedIndex(seed, 9000)).padStart(4, "0")}`,
    creator: row.creator || pickBySeed(CREATOR_POOL, seed, 0),
    createTime: row.createTime || buildMockDateTime(seed, 0),
    lastModifier: row.lastModifier || pickBySeed(CREATOR_POOL, seed, 1),
    lastModifyTime: row.lastModifyTime || buildMockDateTime(seed, 5)
  };
}
