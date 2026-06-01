/** 时间快捷 */
export const DATE_QUICK_OPTIONS = [
  { label: "本月", value: "month" },
  { label: "本季", value: "quarter" },
  { label: "本年", value: "year" }
];

/** 事故等级 */
export const ACCIDENT_LEVEL_OPTIONS = [
  { label: "全部", value: "" },
  { label: "特别重大", value: "特别重大" },
  { label: "重大", value: "重大" },
  { label: "较大", value: "较大" },
  { label: "一般", value: "一般" }
];

/** 事故类型（20类） */
export const ACCIDENT_TYPE_OPTIONS = [
  { label: "全部", value: "" },
  { label: "物体打击", value: "物体打击" },
  { label: "车辆伤害", value: "车辆伤害" },
  { label: "机械伤害", value: "机械伤害" },
  { label: "起重伤害", value: "起重伤害" },
  { label: "触电", value: "触电" },
  { label: "淹溺", value: "淹溺" },
  { label: "灼烫", value: "灼烫" },
  { label: "火灾", value: "火灾" },
  { label: "高处坠落", value: "高处坠落" },
  { label: "坍塌", value: "坍塌" },
  { label: "冒顶片帮", value: "冒顶片帮" },
  { label: "透水", value: "透水" },
  { label: "放炮", value: "放炮" },
  { label: "火药爆炸", value: "火药爆炸" },
  { label: "瓦斯爆炸", value: "瓦斯爆炸" },
  { label: "锅炉爆炸", value: "锅炉爆炸" },
  { label: "容器爆炸", value: "容器爆炸" },
  { label: "其他爆炸", value: "其他爆炸" },
  { label: "中毒和窒息", value: "中毒和窒息" },
  { label: "其他伤害", value: "其他伤害" }
];

/** 部门 */
export const DEPT_OPTIONS = [
  { label: "全部", value: "" },
  { label: "安全生产部", value: "dept-1" },
  { label: "设备管理部", value: "dept-2" },
  { label: "生产车间A", value: "dept-3" },
  { label: "生产车间B", value: "dept-4" },
  { label: "仓储物流部", value: "dept-5" }
];

/** 综合概览 */
export const ACCIDENT_OVERVIEW = {
  total: 18,
  yoyChange: -12.5,
  momChange: 5.9,
  rectifyRate: 88.9,
  onTimeRate: 83.3,
  overdueCount: 3,
  deathCount: 0,
  seriousCount: 2,
  minorCount: 8,
  economicLoss: 126.8
};

/** 事故发生 - 等级分布 */
export const LEVEL_DISTRIBUTION = [
  { name: "一般", value: 14 },
  { name: "较大", value: 3 },
  { name: "重大", value: 1 },
  { name: "特别重大", value: 0 }
];

/** 事故发生 - 同比环比 */
export const COMPARE_STAT = {
  current: 18,
  lastYear: 21,
  lastPeriod: 17,
  yoyRate: -14.3,
  momRate: 5.9
};

/** 事故列表 */
export const ACCIDENT_LIST = [
  {
    id: "1",
    accidentName: "车间A高处坠落事故",
    accidentType: "高处坠落",
    level: "一般",
    deptId: "dept-3",
    deptName: "生产车间A",
    occurTime: "2025-03-12 09:30",
    workType: "高处作业",
    riskPoint: "脚手架作业区"
  },
  {
    id: "2",
    accidentName: "仓储区车辆碰撞事故",
    accidentType: "车辆伤害",
    level: "一般",
    deptId: "dept-5",
    deptName: "仓储物流部",
    occurTime: "2025-02-20 14:15",
    workType: "厂内运输",
    riskPoint: "物流通道"
  },
  {
    id: "3",
    accidentName: "配电室触电事故",
    accidentType: "触电",
    level: "较大",
    deptId: "dept-2",
    deptName: "设备管理部",
    occurTime: "2025-01-08 10:20",
    workType: "电气检修",
    riskPoint: "10kV配电室"
  },
  {
    id: "4",
    accidentName: "危化品泄漏中毒事件",
    accidentType: "中毒和窒息",
    level: "重大",
    deptId: "dept-1",
    deptName: "安全生产部",
    occurTime: "2024-11-25 16:40",
    workType: "危化品操作",
    riskPoint: "危化品储罐区"
  }
];

/** 20类事故分布（Top展示全部） */
export const TYPE_DISTRIBUTION = [
  { name: "高处坠落", value: 4 },
  { name: "机械伤害", value: 3 },
  { name: "物体打击", value: 2 },
  { name: "触电", value: 2 },
  { name: "车辆伤害", value: 2 },
  { name: "灼烫", value: 1 },
  { name: "火灾", value: 1 },
  { name: "坍塌", value: 1 },
  { name: "中毒和窒息", value: 1 },
  { name: "起重伤害", value: 1 }
];

/** 高发类型 Top5 */
export const HIGH_FREQUENCY_TYPES = [
  { type: "高处坠落", count: 4, rate: 22.2 },
  { type: "机械伤害", count: 3, rate: 16.7 },
  { type: "物体打击", count: 2, rate: 11.1 },
  { type: "触电", count: 2, rate: 11.1 },
  { type: "车辆伤害", count: 2, rate: 11.1 }
];

/** 事故与作业类型关联 */
export const WORK_TYPE_RELATION = [
  { workType: "高处作业", count: 5 },
  { workType: "动火作业", count: 3 },
  { workType: "电气检修", count: 3 },
  { workType: "厂内运输", count: 2 },
  { workType: "危化品操作", count: 2 },
  { workType: "起重吊装", count: 2 },
  { workType: "有限空间", count: 1 }
];

/** 事故与风险点关联 */
export const RISK_POINT_RELATION = [
  { riskPoint: "脚手架作业区", count: 4 },
  { riskPoint: "物流通道", count: 3 },
  { riskPoint: "10kV配电室", count: 2 },
  { riskPoint: "危化品储罐区", count: 2 },
  { riskPoint: "锅炉房", count: 1 }
];

/** 整改落实 */
export const RECTIFY_STAT = {
  measureTotal: 54,
  completedCount: 48,
  completionRate: 88.9,
  onTimeRate: 83.3,
  overdueCount: 3,
  rectifyList: [
    {
      id: "1",
      accidentName: "车间A高处坠落事故",
      measureCount: 6,
      completed: 6,
      onTime: 5,
      overdue: 1,
      completionRate: 100
    },
    {
      id: "2",
      accidentName: "配电室触电事故",
      measureCount: 8,
      completed: 7,
      onTime: 6,
      overdue: 1,
      completionRate: 87.5
    },
    {
      id: "3",
      accidentName: "危化品泄漏中毒事件",
      measureCount: 12,
      completed: 10,
      onTime: 8,
      overdue: 2,
      completionRate: 83.3
    }
  ]
};

/** 趋势 - 月度 */
export const TREND_MONTHLY = {
  xAxis: ["1月", "2月", "3月", "4月", "5月", "6月"],
  count: [2, 3, 4, 2, 3, 4],
  severity: [1.2, 1.5, 1.8, 1.3, 1.6, 1.9]
};

/** 趋势 - 季度 */
export const TREND_QUARTERLY = {
  xAxis: ["2024Q1", "2024Q2", "2024Q3", "2024Q4", "2025Q1"],
  count: [5, 6, 7, 5, 9],
  severity: [1.4, 1.6, 1.7, 1.5, 1.8]
};

/** 趋势 - 年度 */
export const TREND_YEARLY = {
  xAxis: ["2021", "2022", "2023", "2024", "2025"],
  count: [28, 24, 22, 23, 18],
  severity: [2.1, 1.9, 1.7, 1.6, 1.5]
};

/** 事故规律 - 高发时段 */
export const PATTERN_TIME = [
  { period: "08:00-10:00", count: 5 },
  { period: "14:00-16:00", count: 4 },
  { period: "10:00-12:00", count: 3 },
  { period: "16:00-18:00", count: 3 },
  { period: "其他时段", count: 3 }
];

/** 高发区域 */
export const PATTERN_AREA = [
  { area: "生产车间A", count: 6 },
  { area: "仓储物流区", count: 4 },
  { area: "危化品库区", count: 3 },
  { area: "动力车间", count: 3 },
  { area: "办公区", count: 2 }
];

/** 高发岗位 */
export const PATTERN_POSITION = [
  { position: "操作工", count: 7 },
  { position: "维修工", count: 5 },
  { position: "班组长", count: 3 },
  { position: "叉车司机", count: 2 },
  { position: "安全员", count: 1 }
];

/** 高发作业类型 */
export const PATTERN_WORK_TYPE = [
  { workType: "高处作业", count: 5 },
  { workType: "电气检修", count: 4 },
  { workType: "动火作业", count: 3 },
  { workType: "厂内运输", count: 3 },
  { workType: "起重吊装", count: 2 }
];

/** 交叉分析矩阵 */
export const CROSS_ANALYSIS = [
  { area: "生产车间A", workType: "高处作业", count: 3 },
  { area: "生产车间A", workType: "机械检修", count: 2 },
  { area: "仓储物流区", workType: "厂内运输", count: 2 },
  { area: "动力车间", workType: "电气检修", count: 2 },
  { area: "危化品库区", workType: "危化品操作", count: 2 }
];

/** 损失统计 */
export const LOSS_STAT = {
  death: 0,
  serious: 2,
  minor: 8,
  economicLoss: 126.8,
  lossByLevel: [
    { level: "一般", death: 0, serious: 1, minor: 6, loss: 28.5 },
    { level: "较大", death: 0, serious: 1, minor: 2, loss: 45.2 },
    { level: "重大", death: 0, serious: 0, minor: 0, loss: 53.1 }
  ],
  lossTrend: {
    xAxis: ["2024Q1", "2024Q2", "2024Q3", "2024Q4", "2025Q1"],
    casualty: [3, 4, 5, 3, 4],
    economic: [18.5, 22.3, 28.6, 24.1, 33.3]
  }
};
