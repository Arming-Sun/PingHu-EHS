/** 时间快捷选项 */
export const DATE_QUICK_OPTIONS = [
  { label: "本月", value: "month" },
  { label: "本季", value: "quarter" },
  { label: "本年", value: "year" }
];

/** 预案类型 */
export const PLAN_TYPE_OPTIONS = [
  { label: "全部", value: "" },
  { label: "综合预案", value: "comprehensive" },
  { label: "专项预案", value: "special" },
  { label: "现场处置方案", value: "onsite" }
];

/** 演练类型 */
export const DRILL_TYPE_OPTIONS = [
  { label: "全部", value: "" },
  { label: "综合演练", value: "comprehensive" },
  { label: "专项演练", value: "special" },
  { label: "桌面演练", value: "desktop" },
  { label: "实战演练", value: "actual" }
];

/** 综合概览 */
export const EMERGENCY_OVERVIEW = {
  teamCount: 12,
  materialTotal: 2860,
  warehouseCoverage: 94.2,
  planTotal: 38,
  drillCompletionRate: 88.5,
  drillComplianceRate: 91.7,
  reviewRectifyRate: 86.4,
  materialAbnormal: 126
};

/** 应急资源 */
export const RESOURCE_STAT = {
  teamCount: 12,
  teamTypes: [
    { name: "综合应急救援队", value: 3 },
    { name: "消防志愿队", value: 4 },
    { name: "医疗救护队", value: 2 },
    { name: "危化品处置队", value: 2 },
    { name: "后勤保障队", value: 1 }
  ],
  materialTotal: 2860,
  materialStatus: [
    { name: "正常", value: 2456 },
    { name: "临期", value: 198 },
    { name: "过期", value: 42 },
    { name: "不足", value: 164 }
  ],
  warehouseCoverage: 94.2,
  warehouseList: [
    {
      id: "1",
      name: "主厂区应急物资库",
      materialCount: 680,
      normalRate: 96.2,
      coverage: 100,
      isWeak: false
    },
    {
      id: "2",
      name: "危化品库区物资点",
      materialCount: 420,
      normalRate: 88.5,
      coverage: 95,
      isWeak: true
    },
    {
      id: "3",
      name: "生产车间A物资点",
      materialCount: 356,
      normalRate: 94.1,
      coverage: 92,
      isWeak: false
    },
    {
      id: "4",
      name: "办公楼应急物资点",
      materialCount: 210,
      normalRate: 97.6,
      coverage: 90,
      isWeak: false
    }
  ]
};

/** 预案管理 */
export const PLAN_STAT = {
  total: 38,
  activeCount: 34,
  abolishedCount: 4,
  revisionTimelyRate: 92.3,
  typeDistribution: [
    { name: "综合预案", value: 8 },
    { name: "专项预案", value: 18 },
    { name: "现场处置方案", value: 12 }
  ],
  planList: [
    {
      id: "1",
      planName: "生产安全事故综合应急预案",
      planType: "综合预案",
      status: "现行有效",
      lastReviseDate: "2025-03-15",
      timely: true
    },
    {
      id: "2",
      planName: "危险化学品泄漏专项应急预案",
      planType: "专项预案",
      status: "现行有效",
      lastReviseDate: "2024-11-20",
      timely: false
    },
    {
      id: "3",
      planName: "火灾现场处置方案",
      planType: "现场处置方案",
      status: "现行有效",
      lastReviseDate: "2025-01-08",
      timely: true
    },
    {
      id: "4",
      planName: "特种设备事故专项应急预案",
      planType: "专项预案",
      status: "已废止",
      lastReviseDate: "2023-06-10",
      timely: true
    }
  ]
};

/** 演练开展 */
export const DRILL_STAT = {
  planCount: 26,
  completedCount: 23,
  completionRate: 88.5,
  complianceRate: 91.7,
  typeDistribution: [
    { name: "综合演练", value: 4 },
    { name: "专项演练", value: 8 },
    { name: "桌面演练", value: 7 },
    { name: "实战演练", value: 7 }
  ],
  drillList: [
    {
      id: "1",
      drillName: "2025年一季度综合应急演练",
      drillType: "综合演练",
      planDate: "2025-03-20",
      status: "已完成",
      compliant: true
    },
    {
      id: "2",
      drillName: "危化品泄漏桌面推演",
      drillType: "桌面演练",
      planDate: "2025-02-15",
      status: "已完成",
      compliant: true
    },
    {
      id: "3",
      drillName: "消防疏散专项演练",
      drillType: "专项演练",
      planDate: "2025-04-10",
      status: "未完成",
      compliant: false
    },
    {
      id: "4",
      drillName: "有限空间救援实战演练",
      drillType: "实战演练",
      planDate: "2025-01-25",
      status: "已完成",
      compliant: true
    }
  ],
  nonCompliantList: [
    { deptName: "生产车间B", drillType: "专项演练", required: 2, actual: 1 },
    { deptName: "仓储物流部", drillType: "桌面演练", required: 4, actual: 3 }
  ]
};

/** 复盘评估 */
export const REVIEW_STAT = {
  evaluatedCount: 18,
  issueTotal: 47,
  rectifyRate: 86.4,
  planRevisionCount: 5,
  issueTypeDistribution: [
    { name: "组织协调", value: 12 },
    { name: "物资保障", value: 9 },
    { name: "信息报送", value: 8 },
    { name: "现场处置", value: 11 },
    { name: "预案衔接", value: 7 }
  ],
  reviewList: [
    {
      id: "1",
      drillName: "2025年一季度综合应急演练",
      evaluateDate: "2025-03-25",
      issueCount: 8,
      rectifiedCount: 7,
      rectifyRate: 87.5,
      triggerRevision: true
    },
    {
      id: "2",
      drillName: "危化品泄漏桌面推演",
      evaluateDate: "2025-02-20",
      issueCount: 5,
      rectifiedCount: 4,
      rectifyRate: 80,
      triggerRevision: false
    },
    {
      id: "3",
      drillName: "消防疏散专项演练",
      evaluateDate: "2024-12-18",
      issueCount: 6,
      rectifiedCount: 6,
      rectifyRate: 100,
      triggerRevision: false
    }
  ]
};

/** 趋势 - 月度演练 */
export const DRILL_TREND_MONTHLY = {
  xAxis: ["1月", "2月", "3月", "4月", "5月", "6月"],
  planned: [3, 4, 5, 4, 5, 6],
  completed: [3, 3, 5, 3, 4, 5]
};

/** 趋势 - 季度演练 */
export const DRILL_TREND_QUARTERLY = {
  xAxis: ["2024Q1", "2024Q2", "2024Q3", "2024Q4", "2025Q1"],
  planned: [8, 9, 10, 9, 12],
  completed: [7, 8, 9, 8, 11]
};

/** 趋势 - 物资储备 */
export const MATERIAL_RESERVE_TREND = {
  xAxis: ["1月", "2月", "3月", "4月", "5月", "6月"],
  total: [2680, 2720, 2750, 2780, 2820, 2860],
  normal: [2380, 2420, 2460, 2480, 2520, 2456]
};
