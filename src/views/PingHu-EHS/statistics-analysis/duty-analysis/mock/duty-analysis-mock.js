/** 部门 */
export const DEPT_OPTIONS = [
  { label: "全部", value: "" },
  { label: "安全生产部", value: "dept-1" },
  { label: "设备管理部", value: "dept-2" },
  { label: "工程技术部", value: "dept-3" },
  { label: "生产车间A", value: "dept-4" },
  { label: "生产车间B", value: "dept-5" }
];

/** 岗位 */
export const POSITION_OPTIONS = [
  { label: "全部", value: "" },
  { label: "安全管理员", value: "pos-1" },
  { label: "安全员", value: "pos-2" },
  { label: "班组长", value: "pos-3" },
  { label: "部门负责人", value: "pos-4" }
];

/** 评估周期 */
export const PERIOD_OPTIONS = [
  { label: "全部", value: "" },
  { label: "2025年Q1", value: "2025-Q1" },
  { label: "2024年Q4", value: "2024-Q4" },
  { label: "2024年Q3", value: "2024-Q3" }
];

/** 评估等级 */
export const GRADE_OPTIONS = [
  { label: "全部", value: "" },
  { label: "优秀", value: "优秀" },
  { label: "良好", value: "良好" },
  { label: "合格", value: "合格" },
  { label: "不合格", value: "不合格" }
];

/** 综合概览 */
export const DUTY_OVERVIEW = {
  totalItems: 486,
  completedItems: 438,
  completionRate: 90.1,
  onTimeRate: 87.6,
  materialCompleteRate: 92.3,
  avgScore: 84.6,
  failCount: 8
};

/** 职责落实 - 按岗位 */
export const DUTY_IMPLEMENT_LIST = [
  {
    id: "1",
    deptId: "dept-1",
    position: "安全管理员",
    totalItems: 48,
    completed: 46,
    completionRate: 95.8,
    uncompleted: 2,
    isWeak: false
  },
  {
    id: "2",
    deptId: "dept-4",
    position: "班组长",
    totalItems: 36,
    completed: 28,
    completionRate: 77.8,
    uncompleted: 8,
    isWeak: true
  },
  {
    id: "3",
    deptId: "dept-2",
    position: "安全员",
    totalItems: 32,
    completed: 30,
    completionRate: 93.8,
    uncompleted: 2,
    isWeak: false
  },
  {
    id: "4",
    deptId: "dept-3",
    position: "部门负责人",
    totalItems: 28,
    completed: 26,
    completionRate: 92.9,
    uncompleted: 2,
    isWeak: false
  }
];

/** 未履职事项明细 */
export const UNFULFILLED_DETAIL_LIST = [
  {
    id: "u1",
    position: "班组长",
    personName: "王强",
    itemName: "班组周安全检查记录",
    reasonType: "时间冲突",
    planDate: "2026-02-05",
    deptName: "生产车间A"
  },
  {
    id: "u2",
    position: "班组长",
    personName: "王强",
    itemName: "隐患整改复查确认",
    reasonType: "遗漏",
    planDate: "2026-02-03",
    deptName: "生产车间A"
  },
  {
    id: "u3",
    position: "安全管理员",
    personName: "李娜",
    itemName: "月度安全例会组织",
    reasonType: "人员变动",
    planDate: "2026-01-28",
    deptName: "安全生产部"
  }
];

/** 履职频次 */
export const FREQUENCY_STAT = {
  onTimeRate: 87.6,
  insufficientCount: 12,
  positionList: [
    {
      id: "1",
      position: "安全管理员",
      requiredFreq: 12,
      actualFreq: 11,
      onTimeRate: 91.7,
      insufficientItems: 1,
      isWeak: false
    },
    {
      id: "2",
      position: "班组长",
      requiredFreq: 24,
      actualFreq: 18,
      onTimeRate: 75.0,
      insufficientItems: 6,
      isWeak: true
    },
    {
      id: "3",
      position: "安全员",
      requiredFreq: 16,
      actualFreq: 15,
      onTimeRate: 93.8,
      insufficientItems: 1,
      isWeak: false
    }
  ]
};

/** 履职材料 */
export const MATERIAL_STAT = {
  shouldSubmit: 320,
  submitted: 296,
  completeRate: 92.5,
  passRate: 88.2,
  rejectReasons: [
    { name: "材料不完整", value: 18 },
    { name: "格式不符", value: 8 },
    { name: "内容不实", value: 5 },
    { name: "超期提交", value: 4 }
  ],
  positionList: [
    {
      id: "1",
      position: "安全管理员",
      shouldSubmit: 48,
      submitted: 46,
      completeRate: 95.8,
      passRate: 93.5
    },
    {
      id: "2",
      position: "班组长",
      shouldSubmit: 72,
      submitted: 62,
      completeRate: 86.1,
      passRate: 82.3,
      isWeak: true
    }
  ]
};

/** 履职结果 */
export const RESULT_STAT = {
  completed: 438,
  partial: 32,
  uncompleted: 16,
  positionList: [
    {
      id: "1",
      deptName: "安全生产部",
      position: "安全管理员",
      completed: 46,
      partial: 1,
      uncompleted: 1,
      qualityScore: 92
    },
    {
      id: "2",
      deptName: "生产车间A",
      position: "班组长",
      completed: 28,
      partial: 5,
      uncompleted: 3,
      qualityScore: 76,
      isWeak: true
    }
  ]
};

/** 评估等级分布 */
export const GRADE_DISTRIBUTION = [
  { name: "优秀", value: 42 },
  { name: "良好", value: 68 },
  { name: "合格", value: 35 },
  { name: "不合格", value: 8 }
];

/** 评分趋势（月度） */
export const SCORE_TREND = {
  months: ["2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02"],
  avgScores: [81.2, 82.5, 83.1, 83.8, 84.2, 84.6]
};

/** 维度得分 */
export const DIMENSION_SCORES = [
  { name: "完成率", score: 90.1, max: 100 },
  { name: "按时率", score: 87.6, max: 100 },
  { name: "材料质量", score: 85.4, max: 100 },
  { name: "履职效果", score: 83.2, max: 100 }
];

/** 薄弱环节 */
export const WEAK_SPOT_LIST = {
  continuousFail: [
    {
      id: "w1",
      personName: "王强",
      deptName: "生产车间A",
      position: "班组长",
      failPeriods: "2024-Q3、2024-Q4、2025-Q1",
      latestScore: 58,
      isAlert: true
    },
    {
      id: "w2",
      personName: "赵明",
      deptName: "生产车间B",
      position: "安全员",
      failPeriods: "2024-Q4、2025-Q1",
      latestScore: 62,
      isAlert: true
    }
  ],
  decliningPositions: [
    {
      id: "p1",
      position: "班组长",
      deptName: "生产车间A",
      scoreChange: "-12.5",
      periods: "连续2个周期下降",
      isAlert: true
    }
  ]
};

/** 部门对比 */
export const DEPT_COMPARE_LIST = [
  { deptName: "安全生产部", avgScore: 89.2, personCount: 28, failCount: 0 },
  { deptName: "设备管理部", avgScore: 86.5, personCount: 22, failCount: 1 },
  { deptName: "工程技术部", avgScore: 85.8, personCount: 18, failCount: 1 },
  {
    deptName: "生产车间A",
    avgScore: 78.4,
    personCount: 35,
    failCount: 4,
    isWeak: true
  },
  { deptName: "生产车间B", avgScore: 82.1, personCount: 32, failCount: 2 }
];

/** 评估不合格人员明细 */
export const FAIL_PERSON_DETAIL = [
  {
    id: "f1",
    personName: "王强",
    deptName: "生产车间A",
    position: "班组长",
    period: "2025-Q1",
    totalScore: 58,
    grade: "不合格",
    weakDimensions: "按时率、材料质量"
  },
  {
    id: "f2",
    personName: "赵明",
    deptName: "生产车间B",
    position: "安全员",
    period: "2025-Q1",
    totalScore: 62,
    grade: "不合格",
    weakDimensions: "完成率、履职效果"
  }
];
