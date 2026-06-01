/** 风险等级配色 */
export const RISK_LEVEL_COLORS = {
  major: { label: "重大风险", color: "#ff4d4f", bg: "rgba(255,77,79,0.15)" },
  significant: {
    label: "较大风险",
    color: "#ff7a45",
    bg: "rgba(255,122,69,0.15)"
  },
  general: {
    label: "一般风险",
    color: "#ffd666",
    bg: "rgba(255,214,102,0.15)"
  },
  low: { label: "低风险", color: "#40a9ff", bg: "rgba(64,169,255,0.15)" }
};

/** 风险分级管控统计 */
export const RISK_CONTROL_STAT = {
  summary: {
    identifiedCount: 62,
    controlledCount: 58,
    upgradedCount: 6
  },
  levels: [
    { key: "major", count: 2, percent: 3.2 },
    { key: "significant", count: 10, percent: 16.1 },
    { key: "general", count: 20, percent: 32.3 },
    { key: "low", count: 30, percent: 48.4 }
  ],
  measures: {
    total: 486,
    effectiveRate: 94.6,
    planCount: 128
  }
};

/** 隐患排查与治理统计 */
export const HAZARD_GOVERNANCE_STAT = {
  total: 150,
  rectifying: 10,
  pending: 5,
  overdue: 2,
  rectified: 123,
  inspectRate: 96.8,
  closeRate: 82.0,
  measureFailWarnings: [
    {
      id: "w1",
      riskPoint: "1号仓库叉车作业区",
      failedMeasure: "每日班前设备点检",
      inspector: "张三",
      responsiblePerson: "李四"
    },
    {
      id: "w2",
      riskPoint: "总配电房",
      failedMeasure: "电气绝缘定期检测",
      inspector: "王五",
      responsiblePerson: "赵六"
    },
    {
      id: "w3",
      riskPoint: "液氨装卸站",
      failedMeasure: "泄漏报警装置测试",
      inspector: "吴九",
      responsiblePerson: "吴九"
    },
    {
      id: "w4",
      riskPoint: "危化品暂存间",
      failedMeasure: "通风系统运行记录",
      inspector: "陈静",
      responsiblePerson: "刘洋"
    }
  ]
};

/** 应急准备统计 */
export const EMERGENCY_PREP_STAT = {
  planTotal: 28,
  planEffective: 26,
  materialWarehouses: 6,
  materialTypes: 1286,
  materialReadyRate: 98.2,
  teamCount: 8,
  teamMembers: 156,
  shelterCount: 12,
  shelterCapacity: 3200,
  drillThisYear: 14,
  items: [
    { label: "综合应急预案", value: 4, unit: "套" },
    { label: "专项应急预案", value: 18, unit: "套" },
    { label: "现场处置方案", value: 6, unit: "套" }
  ]
};

/** 作业统计 */
export const OPERATION_STAT = {
  /** 非标作业正在作业数 */
  nonStandardCount: 8,
  /** 危险作业正在作业数 */
  dangerousCount: 10,
  /** 零星小散作业正在作业数 */
  scatteredCount: 5,
  permitToday: 38,
  completedToday: 15,
  riskWarnings: [
    {
      id: "o1",
      workType: "动火作业",
      location: "A库维修平台",
      hazardDesc: "作业区域可燃物未清理",
      status: "预警中"
    },
    {
      id: "o2",
      workType: "高处作业",
      location: "研发中心3楼",
      hazardDesc: "安全带挂点不符合要求",
      status: "已处置"
    },
    {
      id: "o3",
      workType: "有限空间",
      location: "污水处理站",
      hazardDesc: "气体检测数据异常",
      status: "预警中"
    }
  ]
};

/** 地图标注点 */
export const MAP_MARKERS = [
  { id: "m1", type: "hazard", label: "隐患整改", left: "42%", top: "38%" },
  { id: "m2", type: "material", label: "应急物资库", left: "58%", top: "52%" },
  { id: "m3", type: "shelter", label: "避难场所", left: "35%", top: "55%" },
  { id: "m4", type: "operation", label: "作业点", left: "50%", top: "45%" },
  { id: "m5", type: "hazard", label: "隐患整改", left: "62%", top: "40%" }
];

/** 地图风险区域 */
export const MAP_RISK_AREAS = [
  {
    id: "r1",
    label: "重大风险区",
    level: "major",
    left: "38%",
    top: "48%",
    width: "14%",
    height: "10%"
  },
  {
    id: "r2",
    label: "较大风险区",
    level: "significant",
    left: "52%",
    top: "35%",
    width: "12%",
    height: "9%"
  },
  {
    id: "r3",
    label: "一般风险区",
    level: "general",
    left: "30%",
    top: "42%",
    width: "10%",
    height: "8%"
  }
];

/** 地图图层筛选（默认全部显示） */
export const MAP_LAYER_OPTIONS = [
  { key: "hazard", label: "隐患信息", types: ["hazard"] },
  { key: "operation", label: "作业信息", types: ["operation"] },
  { key: "emergency", label: "应急资源", types: ["material", "shelter"] },
  { key: "risk", label: "风险区域", types: ["risk"] }
];
