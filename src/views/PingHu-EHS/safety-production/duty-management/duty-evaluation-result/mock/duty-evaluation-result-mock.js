/** 筛选选项 */
export const DEPT_OPTIONS = [
  { label: "安全生产部", value: "安全生产部" },
  { label: "设备管理部", value: "设备管理部" },
  { label: "工程技术部", value: "工程技术部" },
  { label: "生产车间A", value: "生产车间A" },
  { label: "生产车间B", value: "生产车间B" }
];

export const POSITION_OPTIONS = [
  { label: "安全管理员", value: "安全管理员" },
  { label: "安全员", value: "安全员" },
  { label: "锅炉司炉工", value: "锅炉司炉工" },
  { label: "电工", value: "电工" },
  { label: "班组长", value: "班组长" }
];

export const PERIOD_OPTIONS = [
  { label: "2025年Q1", value: "2025-Q1" },
  { label: "2025年Q2", value: "2025-Q2" },
  { label: "2024年Q4", value: "2024-Q4" },
  { label: "2024年Q3", value: "2024-Q3" }
];

export const GRADE_OPTIONS = [
  { label: "优秀", value: "优秀" },
  { label: "良好", value: "良好" },
  { label: "合格", value: "合格" },
  { label: "待改进", value: "待改进" },
  { label: "不合格", value: "不合格" }
];

/** 等级标签样式 */
export const GRADE_TAG_STYLE = {
  优秀: { color: "#fff", bg: "#67c23a", border: "#67c23a" },
  良好: { color: "#fff", bg: "#409eff", border: "#409eff" },
  合格: { color: "#fff", bg: "#909399", border: "#909399" },
  待改进: { color: "#fff", bg: "#e6a23c", border: "#e6a23c" },
  不合格: { color: "#fff", bg: "#f56c6c", border: "#f56c6c" }
};

export function getGradeTagStyle(grade) {
  const s = GRADE_TAG_STYLE[grade];
  if (!s) {
    return {};
  }
  return {
    color: s.color,
    backgroundColor: s.bg,
    borderColor: s.border
  };
}

/** 评估维度 */
export const EVAL_DIMENSIONS = [
  "法律合规",
  "应急管理",
  "培训提升",
  "技术应用",
  "风险管控"
];

/** 评估结果列表 mock */
export const MOCK_EVAL_RESULT_LIST = [
  {
    id: 1,
    name: "李娜",
    phone: "13805731234",
    dept: "安全生产部",
    position: "安全管理员",
    period: "2025-Q1",
    periodLabel: "2025年Q1",
    totalScore: 92,
    grade: "优秀",
    momRate: 5.2,
    yoyRate: 8.1,
    positionAvg: 85,
    dimensionScores: [
      { dimension: "法律合规", score: 95, maxScore: 100, weak: false },
      { dimension: "应急管理", score: 90, maxScore: 100, weak: false },
      { dimension: "培训提升", score: 88, maxScore: 100, weak: false },
      { dimension: "技术应用", score: 85, maxScore: 100, weak: false },
      { dimension: "风险管控", score: 92, maxScore: 100, weak: false }
    ],
    deductItems: [],
    trendHistory: [
      { period: "2024-Q3", score: 82 },
      { period: "2024-Q4", score: 85 },
      { period: "2025-Q1", score: 92 }
    ],
    applications: ["绩效考核加分", "评优推荐"]
  },
  {
    id: 2,
    name: "李秀英",
    phone: "13957324567",
    dept: "设备管理部",
    position: "锅炉司炉工",
    period: "2025-Q1",
    periodLabel: "2025年Q1",
    totalScore: 78,
    grade: "良好",
    momRate: -2.3,
    yoyRate: 1.5,
    positionAvg: 80,
    dimensionScores: [
      { dimension: "法律合规", score: 72, maxScore: 100, weak: true },
      { dimension: "应急管理", score: 80, maxScore: 100, weak: false },
      { dimension: "培训提升", score: 75, maxScore: 100, weak: true },
      { dimension: "技术应用", score: 82, maxScore: 100, weak: false },
      { dimension: "风险管控", score: 81, maxScore: 100, weak: false }
    ],
    deductItems: [
      { dimension: "法律合规", indicator: "已过期证书数", deduct: -10 },
      { dimension: "培训提升", indicator: "培训完成率", deduct: -5 }
    ],
    trendHistory: [
      { period: "2024-Q3", score: 75 },
      { period: "2024-Q4", score: 80 },
      { period: "2025-Q1", score: 78 }
    ],
    applications: ["绩效正常核算"]
  },
  {
    id: 3,
    name: "陈伟",
    phone: "13705839876",
    dept: "工程技术部",
    position: "电工",
    period: "2025-Q1",
    periodLabel: "2025年Q1",
    totalScore: 65,
    grade: "待改进",
    momRate: -8.5,
    yoyRate: -5.2,
    positionAvg: 78,
    dimensionScores: [
      { dimension: "法律合规", score: 60, maxScore: 100, weak: true },
      { dimension: "应急管理", score: 68, maxScore: 100, weak: true },
      { dimension: "培训提升", score: 62, maxScore: 100, weak: true },
      { dimension: "技术应用", score: 70, maxScore: 100, weak: false },
      { dimension: "风险管控", score: 65, maxScore: 100, weak: true }
    ],
    deductItems: [
      { dimension: "法律合规", indicator: "持证证书数", deduct: -15 },
      { dimension: "风险管控", indicator: "超期未整改隐患", deduct: -12 },
      { dimension: "应急管理", indicator: "演练参与率", deduct: -8 }
    ],
    trendHistory: [
      { period: "2024-Q3", score: 72 },
      { period: "2024-Q4", score: 71 },
      { period: "2025-Q1", score: 65 }
    ],
    applications: ["预警督办", "限期整改"]
  },
  {
    id: 4,
    name: "赵强",
    phone: "13666781290",
    dept: "生产车间A",
    position: "班组长",
    period: "2025-Q1",
    periodLabel: "2025年Q1",
    totalScore: 88,
    grade: "良好",
    momRate: 3.1,
    yoyRate: 6.0,
    positionAvg: 82,
    dimensionScores: [
      { dimension: "法律合规", score: 85, maxScore: 100, weak: false },
      { dimension: "应急管理", score: 90, maxScore: 100, weak: false },
      { dimension: "培训提升", score: 86, maxScore: 100, weak: false },
      { dimension: "技术应用", score: 88, maxScore: 100, weak: false },
      { dimension: "风险管控", score: 91, maxScore: 100, weak: false }
    ],
    deductItems: [],
    trendHistory: [
      { period: "2024-Q3", score: 80 },
      { period: "2024-Q4", score: 85 },
      { period: "2025-Q1", score: 88 }
    ],
    applications: ["绩效考核加分"]
  },
  {
    id: 5,
    name: "刘芳",
    phone: "13587345621",
    dept: "生产车间B",
    position: "安全员",
    period: "2025-Q1",
    periodLabel: "2025年Q1",
    totalScore: 55,
    grade: "不合格",
    momRate: -12.0,
    yoyRate: -15.3,
    positionAvg: 75,
    dimensionScores: [
      { dimension: "法律合规", score: 50, maxScore: 100, weak: true },
      { dimension: "应急管理", score: 55, maxScore: 100, weak: true },
      { dimension: "培训提升", score: 52, maxScore: 100, weak: true },
      { dimension: "技术应用", score: 58, maxScore: 100, weak: true },
      { dimension: "风险管控", score: 60, maxScore: 100, weak: true }
    ],
    deductItems: [
      { dimension: "法律合规", indicator: "已过期证书数", deduct: -20 },
      { dimension: "培训提升", indicator: "培训完成率", deduct: -15 },
      { dimension: "风险管控", indicator: "隐患整改逾期", deduct: -10 }
    ],
    trendHistory: [
      { period: "2024-Q3", score: 68 },
      { period: "2024-Q4", score: 62 },
      { period: "2025-Q1", score: 55 }
    ],
    applications: ["预警督办", "问责约谈", "绩效扣减"]
  },
  {
    id: 6,
    name: "周敏",
    phone: "15824356789",
    dept: "安全生产部",
    position: "安全员",
    period: "2025-Q1",
    periodLabel: "2025年Q1",
    totalScore: 82,
    grade: "良好",
    momRate: 1.8,
    yoyRate: 4.2,
    positionAvg: 80,
    dimensionScores: [
      { dimension: "法律合规", score: 80, maxScore: 100, weak: false },
      { dimension: "应急管理", score: 85, maxScore: 100, weak: false },
      { dimension: "培训提升", score: 78, maxScore: 100, weak: false },
      { dimension: "技术应用", score: 82, maxScore: 100, weak: false },
      { dimension: "风险管控", score: 85, maxScore: 100, weak: false }
    ],
    deductItems: [
      { dimension: "培训提升", indicator: "培训完成率", deduct: -5 }
    ],
    trendHistory: [
      { period: "2024-Q3", score: 76 },
      { period: "2024-Q4", score: 80 },
      { period: "2025-Q1", score: 82 }
    ],
    applications: ["绩效正常核算"]
  },
  {
    id: 7,
    name: "孙磊",
    phone: "13325897654",
    dept: "设备管理部",
    position: "安全员",
    period: "2024-Q4",
    periodLabel: "2024年Q4",
    totalScore: 86,
    grade: "良好",
    momRate: 2.5,
    yoyRate: 3.8,
    positionAvg: 82,
    dimensionScores: [
      { dimension: "法律合规", score: 88, maxScore: 100, weak: false },
      { dimension: "应急管理", score: 84, maxScore: 100, weak: false },
      { dimension: "培训提升", score: 85, maxScore: 100, weak: false },
      { dimension: "技术应用", score: 86, maxScore: 100, weak: false },
      { dimension: "风险管控", score: 87, maxScore: 100, weak: false }
    ],
    deductItems: [],
    trendHistory: [
      { period: "2024-Q2", score: 80 },
      { period: "2024-Q3", score: 84 },
      { period: "2024-Q4", score: 86 }
    ],
    applications: ["绩效正常核算"]
  },
  {
    id: 8,
    name: "吴涛",
    phone: "18657312890",
    dept: "工程技术部",
    position: "安全管理员",
    period: "2025-Q2",
    periodLabel: "2025年Q2",
    totalScore: 90,
    grade: "优秀",
    momRate: 4.0,
    yoyRate: 7.5,
    positionAvg: 85,
    dimensionScores: [
      { dimension: "法律合规", score: 92, maxScore: 100, weak: false },
      { dimension: "应急管理", score: 88, maxScore: 100, weak: false },
      { dimension: "培训提升", score: 90, maxScore: 100, weak: false },
      { dimension: "技术应用", score: 89, maxScore: 100, weak: false },
      { dimension: "风险管控", score: 91, maxScore: 100, weak: false }
    ],
    deductItems: [],
    trendHistory: [
      { period: "2024-Q4", score: 84 },
      { period: "2025-Q1", score: 86 },
      { period: "2025-Q2", score: 90 }
    ],
    applications: ["绩效考核加分", "评优推荐"]
  }
];

/** 维度说明（雷达图顺序：法律合规、风险管控、培训提升、应急管理、技术应用） */
export const DIMENSION_DESC_MAP = {
  法律合规: "定期进行合规性评价，确保证照与制度执行到位",
  风险管控: "持续开展风险辨识与隐患排查治理",
  培训提升: "按计划完成安全培训与考核",
  应急管理: "落实应急演练与物资保障",
  技术应用: "推进数字化工具在安全场景中的应用"
};

/** 雷达图维度顺序（与设计图一致） */
export const RADAR_DIMENSION_ORDER = [
  "法律合规",
  "风险管控",
  "培训提升",
  "应急管理",
  "技术应用"
];

/**
 * 根据 id 获取评估结果详情
 * @param {number|string} id - 人员评估 id
 */
export function getEvalResultById(id) {
  const row = MOCK_EVAL_RESULT_LIST.find(
    item => String(item.id) === String(id)
  );
  if (!row) {
    return null;
  }
  return enrichEvalDetail(row);
}

/**
 * 补充评分明细页字段
 * @param {Object} row - 列表行数据
 */
export function enrichEvalDetail(row) {
  const dimensionDetails = RADAR_DIMENSION_ORDER.map(dimName => {
    const found = (row.dimensionScores || []).find(
      d => d.dimension === dimName
    );
    return {
      dimension: dimName,
      score: found ? found.score : 0,
      maxScore: found ? found.maxScore : 100,
      weak: found ? found.weak : false,
      desc: DIMENSION_DESC_MAP[dimName] || ""
    };
  });
  const weakDims = dimensionDetails
    .filter(d => d.weak || d.score < 70)
    .map(d => d.dimension);
  const summaryText = buildSummaryText(row, weakDims);
  return {
    ...row,
    unit: row.unit || "平湖化工园区",
    role: row.role || "专业（职能）部门",
    dimensionDetails,
    radarValues: dimensionDetails.map(d => d.score),
    summaryText,
    certList: getMockCertList(row.id),
    trainingList: getMockTrainingList(row.id)
  };
}

function buildSummaryText(row, weakDims) {
  const weakStr = weakDims.length ? weakDims.join("、") : "无明显薄弱项";
  return `${row.name}同志本评估周期综合得分 ${row.totalScore} 分，等级为「${row.grade}」。其中${weakStr}等指标得分偏低，建议针对性制定学习计划，加强自我监督与考核；对扣分项建立台账并限期整改，持续提升安全履职能力，推动评价结果与绩效考核、预警督办有效衔接。`;
}

function getMockCertList(personId) {
  const base = [
    { name: "HSE培训合格证", status: "有效", expireDate: "2026-08-15" },
    { name: "特种作业操作证", status: "有效", expireDate: "2027-03-20" }
  ];
  if (personId === 3 || personId === 5) {
    return [
      { name: "HSE培训合格证", status: "已过期", expireDate: "2024-12-01" },
      { name: "低压电工证", status: "待复审", expireDate: "2025-06-30" }
    ];
  }
  return base;
}

function getMockTrainingList(personId) {
  return [
    {
      course: "安全生产法律法规培训",
      date: "2025-01-12",
      hours: 8,
      result: "合格"
    },
    {
      course: "应急演练专项培训",
      date: "2025-02-20",
      hours: 4,
      result: "合格"
    },
    {
      course: "风险辨识与管控",
      date: personId === 3 ? "2024-11-05" : "2025-03-08",
      hours: 6,
      result: personId === 3 ? "待补训" : "合格"
    }
  ];
}

/** 趋势图周期汇总（全员平均） */
export const MOCK_TREND_SUMMARY = [
  { period: "2024-Q2", label: "2024年Q2", avgScore: 78 },
  { period: "2024-Q3", label: "2024年Q3", avgScore: 76 },
  { period: "2024-Q4", label: "2024年Q4", avgScore: 80 },
  { period: "2025-Q1", label: "2025年Q1", avgScore: 78 },
  { period: "2025-Q2", label: "2025年Q2", avgScore: 82 }
];
