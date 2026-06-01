/** 主课程类型 */
export const COURSE_MAIN_TAB_LIST = [
  { key: "party", label: "党建引领" },
  { key: "safety", label: "安全生产" },
  { key: "logistics", label: "物流技术" }
];

/** 二级分类 */
export const COURSE_SUB_CATEGORY_MAP = {
  party: [
    { key: "all", label: "全部" },
    { key: "theory", label: "党的理论学习" },
    { key: "integrity", label: "党风廉政教育" },
    { key: "partySafety", label: "党建与安全生产" }
  ],
  safety: [
    { key: "all", label: "全部" },
    { key: "law", label: "安全法规宣贯" },
    { key: "operation", label: "安全操作规程" },
    { key: "emergency", label: "应急处置技能" },
    { key: "case", label: "事故案例分析" },
    { key: "special", label: "特种作业知识" }
  ],
  logistics: [
    { key: "all", label: "全部" },
    { key: "operationSafe", label: "物流作业安全规范" },
    { key: "warehouse", label: "仓储管理" },
    { key: "loadUnload", label: "装卸操作规程" },
    { key: "transport", label: "运输安全" }
  ]
};

/** 学习状态 */
export const LEARN_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: "未开始", value: "未开始" },
  { label: "学习中", value: "学习中" },
  { label: "已完成", value: "已完成" }
];

/** 适用岗位 */
export const APPLICABLE_POST_OPTIONS = [
  { label: "全部", value: "" },
  { label: "全员", value: "全员" },
  { label: "安全管理人员", value: "安全管理人员" },
  { label: "特种作业人员", value: "特种作业人员" },
  { label: "仓储管理员", value: "仓储管理员" },
  { label: "装卸工", value: "装卸工" },
  { label: "驾驶员", value: "驾驶员" }
];

/** 发布状态 */
export const PUBLISH_STATUS_OPTIONS = [
  { label: "草稿", value: "草稿" },
  { label: "已发布", value: "已发布" },
  { label: "已下架", value: "已下架" }
];

/** 发布状态样式 */
export const PUBLISH_STATUS_STYLE = {
  草稿: { color: "#909399", bg: "#f4f4f5" },
  已发布: { color: "#67c23a", bg: "#f0f9eb" },
  已下架: { color: "#f56c6c", bg: "#fef0f0" }
};

/** 学习状态样式 */
export const LEARN_STATUS_STYLE = {
  未开始: { color: "#909399", bg: "#f4f4f5" },
  学习中: { color: "#409eff", bg: "#ecf5ff" },
  已完成: { color: "#67c23a", bg: "#f0f9eb" }
};

/**
 * 课程中心 mock 数据
 */
export const MOCK_COURSE_LIST = [
  {
    id: "c-001",
    mainType: "party",
    subCategory: "integrity",
    courseName: "党风廉政教育专题学习",
    categoryLabel: "党风廉政教育",
    typeTag: "党建引领",
    duration: "2.5小时",
    instructor: "王建军",
    learnerCount: 326,
    rating: 4.8,
    publishStatus: "已发布",
    learnStatus: "学习中",
    lessonCount: 6,
    passCount: 218,
    viewCount: 512,
    required: false,
    applicablePost: "全员",
    hasExam: true,
    createTime: "2026-01-15",
    coverTheme: "party-red"
  },
  {
    id: "c-002",
    mainType: "party",
    subCategory: "partySafety",
    courseName: "党建与安全生产融合实践",
    categoryLabel: "党建与安全生产",
    typeTag: "党建引领",
    duration: "1.8小时",
    instructor: "李红梅",
    learnerCount: 289,
    rating: 4.6,
    publishStatus: "已发布",
    learnStatus: "已完成",
    lessonCount: 4,
    passCount: 201,
    viewCount: 438,
    required: false,
    applicablePost: "全员",
    hasExam: true,
    createTime: "2026-01-20",
    coverTheme: "party-blue"
  },
  {
    id: "c-003",
    mainType: "party",
    subCategory: "theory",
    courseName: "习近平新时代中国特色社会主义思想学习",
    categoryLabel: "党的理论学习",
    typeTag: "党建引领",
    duration: "3.0小时",
    instructor: "陈卫东",
    learnerCount: 412,
    rating: 4.9,
    publishStatus: "已发布",
    learnStatus: "未开始",
    lessonCount: 8,
    passCount: 305,
    viewCount: 680,
    required: false,
    applicablePost: "全员",
    hasExam: false,
    createTime: "2026-01-10",
    coverTheme: "party-gold"
  },
  {
    id: "c-004",
    mainType: "safety",
    subCategory: "law",
    courseName: "2026年安全生产法宣贯解读",
    categoryLabel: "安全法规宣贯",
    typeTag: "安全生产",
    duration: "2.0小时",
    instructor: "张明华",
    learnerCount: 568,
    rating: 4.7,
    publishStatus: "已发布",
    learnStatus: "学习中",
    lessonCount: 5,
    passCount: 420,
    viewCount: 892,
    required: true,
    applicablePost: "全员",
    hasExam: true,
    createTime: "2026-01-08",
    coverTheme: "safety-blue"
  },
  {
    id: "c-005",
    mainType: "safety",
    subCategory: "operation",
    courseName: "工贸行业安全监管思路汇报",
    categoryLabel: "安全操作规程",
    typeTag: "安全生产",
    duration: "1.5小时",
    instructor: "刘国强",
    learnerCount: 234,
    rating: 4.5,
    publishStatus: "已发布",
    learnStatus: "未开始",
    lessonCount: 3,
    passCount: 156,
    viewCount: 367,
    required: true,
    applicablePost: "安全管理人员",
    hasExam: true,
    createTime: "2026-01-29",
    coverTheme: "safety-purple"
  },
  {
    id: "c-006",
    mainType: "safety",
    subCategory: "case",
    courseName: "典型事故案例分析与安全警示",
    categoryLabel: "事故案例分析",
    typeTag: "安全生产",
    duration: "2.2小时",
    instructor: "赵伟",
    learnerCount: 445,
    rating: 4.8,
    publishStatus: "已发布",
    learnStatus: "已完成",
    lessonCount: 4,
    passCount: 398,
    viewCount: 721,
    required: true,
    applicablePost: "全员",
    hasExam: true,
    createTime: "2026-01-22",
    coverTheme: "safety-orange"
  },
  {
    id: "c-007",
    mainType: "safety",
    subCategory: "special",
    courseName: "特种作业人员安全操作规范",
    categoryLabel: "特种作业知识",
    typeTag: "安全生产",
    duration: "3.5小时",
    instructor: "孙海涛",
    learnerCount: 178,
    rating: 4.6,
    publishStatus: "已发布",
    learnStatus: "学习中",
    lessonCount: 7,
    passCount: 92,
    viewCount: 245,
    required: true,
    applicablePost: "特种作业人员",
    hasExam: true,
    createTime: "2026-01-18",
    coverTheme: "safety-dark"
  },
  {
    id: "c-008",
    mainType: "safety",
    subCategory: "emergency",
    courseName: "应急处置技能实训课程",
    categoryLabel: "应急处置技能",
    typeTag: "安全生产",
    duration: "2.8小时",
    instructor: "周敏",
    learnerCount: 312,
    rating: 4.7,
    publishStatus: "草稿",
    learnStatus: "未开始",
    lessonCount: 6,
    passCount: 0,
    viewCount: 45,
    required: true,
    applicablePost: "全员",
    hasExam: true,
    createTime: "2026-02-01",
    coverTheme: "safety-green"
  },
  {
    id: "c-009",
    mainType: "logistics",
    subCategory: "warehouse",
    courseName: "智能仓储安全管理规范",
    categoryLabel: "仓储管理",
    typeTag: "物流技术",
    duration: "2.0小时",
    instructor: "吴志刚",
    learnerCount: 156,
    rating: 4.5,
    publishStatus: "已发布",
    learnStatus: "未开始",
    lessonCount: 5,
    passCount: 89,
    viewCount: 198,
    required: false,
    applicablePost: "仓储管理员",
    hasExam: true,
    createTime: "2026-01-25",
    coverTheme: "logistics-blue"
  },
  {
    id: "c-010",
    mainType: "logistics",
    subCategory: "transport",
    courseName: "道路运输安全与风险防控",
    categoryLabel: "运输安全",
    typeTag: "物流技术",
    duration: "1.8小时",
    instructor: "郑丽华",
    learnerCount: 203,
    rating: 4.4,
    publishStatus: "已发布",
    learnStatus: "学习中",
    lessonCount: 4,
    passCount: 112,
    viewCount: 276,
    required: false,
    applicablePost: "驾驶员",
    hasExam: true,
    createTime: "2026-01-16",
    coverTheme: "logistics-teal"
  },
  {
    id: "c-011",
    mainType: "logistics",
    subCategory: "loadUnload",
    courseName: "装卸作业安全操作规程",
    categoryLabel: "装卸操作规程",
    typeTag: "物流技术",
    duration: "1.5小时",
    instructor: "马超",
    learnerCount: 134,
    rating: 4.3,
    publishStatus: "已发布",
    learnStatus: "已完成",
    lessonCount: 3,
    passCount: 98,
    viewCount: 167,
    required: true,
    applicablePost: "装卸工",
    hasExam: true,
    createTime: "2026-01-12",
    coverTheme: "logistics-orange"
  },
  {
    id: "c-012",
    mainType: "logistics",
    subCategory: "operationSafe",
    courseName: "基层安全生产网格化监管解决方案",
    categoryLabel: "物流作业安全规范",
    typeTag: "物流技术",
    duration: "2.3小时",
    instructor: "林峰",
    learnerCount: 98,
    rating: 4.6,
    publishStatus: "已下架",
    learnStatus: "未开始",
    lessonCount: 4,
    passCount: 45,
    viewCount: 120,
    required: false,
    applicablePost: "安全管理人员",
    hasExam: false,
    createTime: "2025-12-20",
    coverTheme: "logistics-gray"
  }
];
