import {
  MOCK_COURSE_LIST,
  COURSE_MAIN_TAB_LIST,
  LEARN_STATUS_OPTIONS,
  LEARN_STATUS_STYLE
} from "../../../../promotion-training/course-center/mock/course-center-mock";
import { getCourseById } from "../../../../promotion-training/course-center/mock/course-detail-mock";

/** 课程封面主题样式（参考课程中心移动端卡片） */
export const COVER_THEME_MAP = {
  "party-red": {
    gradient: "linear-gradient(180deg, #b37feb 0%, #9254de 100%)",
    icon: "el-icon-star-on",
    shortText: "理论"
  },
  "party-blue": {
    gradient: "linear-gradient(180deg, #409eff 0%, #096dd9 100%)",
    icon: "el-icon-connection",
    shortText: "融合"
  },
  "party-gold": {
    gradient: "linear-gradient(180deg, #ffc53d 0%, #fa8c16 100%)",
    icon: "el-icon-medal",
    shortText: "理论"
  },
  "safety-blue": {
    gradient: "linear-gradient(180deg, #69c0ff 0%, #1890ff 100%)",
    icon: "el-icon-warning-outline",
    shortText: "安全"
  },
  "safety-purple": {
    gradient: "linear-gradient(180deg, #b37feb 0%, #722ed1 100%)",
    icon: "el-icon-document",
    shortText: "规程"
  },
  "safety-orange": {
    gradient: "linear-gradient(180deg, #ffa940 0%, #fa541c 100%)",
    icon: "el-icon-view",
    shortText: "案例"
  },
  "safety-dark": {
    gradient: "linear-gradient(180deg, #597ef7 0%, #2f54eb 100%)",
    icon: "el-icon-setting",
    shortText: "特种"
  },
  "safety-green": {
    gradient: "linear-gradient(180deg, #73d13d 0%, #389e0d 100%)",
    icon: "el-icon-first-aid-kit",
    shortText: "应急"
  },
  "logistics-blue": {
    gradient: "linear-gradient(180deg, #36cfc9 0%, #08979c 100%)",
    icon: "el-icon-box",
    shortText: "仓储"
  },
  "logistics-teal": {
    gradient: "linear-gradient(180deg, #5cdbd3 0%, #13c2c2 100%)",
    icon: "el-icon-truck",
    shortText: "运输"
  },
  "logistics-orange": {
    gradient: "linear-gradient(180deg, #ffbb96 0%, #fa541c 100%)",
    icon: "el-icon-upload2",
    shortText: "装卸"
  },
  "logistics-gray": {
    gradient: "linear-gradient(180deg, #bfbfbf 0%, #8c8c8c 100%)",
    icon: "el-icon-s-grid",
    shortText: "规范"
  },
  "integrity-red": {
    gradient: "linear-gradient(180deg, #ff7875 0%, #f5222d 100%)",
    icon: "el-icon-s-check",
    shortText: "廉政"
  }
};

/** 移动端我的课程 mock（已发布且用户已选学） */
export const MOBILE_MY_COURSE_LIST = [
  {
    id: "mc-001",
    mainType: "party",
    courseName: "新时代理论体系学习",
    categoryLabel: "党的理论学习",
    typeTag: "党建引领",
    learnStatus: "学习中",
    lessonCount: 3,
    passCount: 56,
    learningCount: 128,
    materialCount: 3,
    enrolled: true,
    learnProgress: 45,
    coverTheme: "party-red",
    duration: "2.0小时",
    instructor: "陈卫东",
    description: "系统学习新时代理论体系核心内容，提升政治素养与理论水平。"
  },
  {
    id: "mc-002",
    mainType: "party",
    courseName: "廉洁从业与作风建设",
    categoryLabel: "党风廉政教育",
    typeTag: "党建引领",
    learnStatus: "未开始",
    lessonCount: 2,
    passCount: 42,
    learningCount: 95,
    materialCount: 2,
    enrolled: true,
    learnProgress: 0,
    coverTheme: "integrity-red",
    duration: "1.5小时",
    instructor: "王建军",
    description: "强化廉洁从业意识，推进作风建设常态化长效化。"
  },
  {
    id: "mc-003",
    mainType: "party",
    courseName: "党建与安全生产融合实践",
    categoryLabel: "党建与安全生产",
    typeTag: "党建引领",
    learnStatus: "未开始",
    lessonCount: 4,
    passCount: 38,
    learningCount: 76,
    materialCount: 4,
    enrolled: true,
    learnProgress: 0,
    coverTheme: "party-blue",
    duration: "1.8小时",
    instructor: "李红梅",
    description: "探索党建引领与安全生产的深度融合路径与实践案例。"
  },
  {
    id: "mc-004",
    mainType: "safety",
    courseName: "2026年安全生产法宣贯解读",
    categoryLabel: "安全法规宣贯",
    typeTag: "安全生产",
    learnStatus: "学习中",
    lessonCount: 5,
    passCount: 420,
    learningCount: 568,
    materialCount: 5,
    enrolled: true,
    learnProgress: 68,
    coverTheme: "safety-blue",
    duration: "2.0小时",
    instructor: "张明华",
    description: "解读2026年安全生产法修订要点及企业合规要求。"
  },
  {
    id: "mc-005",
    mainType: "safety",
    courseName: "典型事故案例分析与安全警示",
    categoryLabel: "事故案例分析",
    typeTag: "安全生产",
    learnStatus: "已完成",
    lessonCount: 4,
    passCount: 398,
    learningCount: 445,
    materialCount: 4,
    enrolled: true,
    learnProgress: 100,
    coverTheme: "safety-orange",
    duration: "2.2小时",
    instructor: "赵伟",
    description: "通过典型事故案例开展安全警示教育，提升风险防范意识。"
  },
  {
    id: "mc-006",
    mainType: "logistics",
    courseName: "道路运输安全与风险防控",
    categoryLabel: "运输安全",
    typeTag: "物流技术",
    learnStatus: "学习中",
    lessonCount: 4,
    passCount: 112,
    learningCount: 203,
    materialCount: 4,
    enrolled: true,
    learnProgress: 25,
    coverTheme: "logistics-teal",
    duration: "1.8小时",
    instructor: "郑丽华",
    description: "掌握道路运输环节主要风险点及防控措施。"
  }
];

/** 页面顶部 Tab */
export const PAGE_TAB_LIST = [
  { key: "my", label: "我的课程" },
  { key: "center", label: "课程中心" }
];

/** 课程分类筛选 */
export const CATEGORY_FILTER_OPTIONS = [
  { label: "全部分类", value: "" },
  ...COURSE_MAIN_TAB_LIST.map(item => ({ label: item.label, value: item.key }))
];

/** 学习状态筛选（含待开始文案） */
export const MOBILE_STATUS_OPTIONS = [
  { label: "全部状态", value: "" },
  { label: "待开始", value: "未开始" },
  { label: "学习中", value: "学习中" },
  { label: "已完成", value: "已完成" }
];

/**
 * 获取封面主题配置
 * @param {string} theme - 主题 key
 */
export function getCoverTheme(theme) {
  return (
    COVER_THEME_MAP[theme] || {
      gradient: "linear-gradient(180deg, #69c0ff 0%, #1890ff 100%)",
      icon: "el-icon-reading",
      shortText: "课程"
    }
  );
}

/**
 * 获取状态展示文案
 * @param {string} status - 学习状态
 */
export function getStatusLabel(status) {
  if (status === "未开始") {
    return "待开始";
  }
  return status || "—";
}

/**
 * 获取状态按钮样式
 * @param {string} status - 学习状态
 */
export function getStatusBtnStyle(status) {
  if (status === "学习中") {
    return {
      background: "linear-gradient(135deg, #409eff 0%, #66b1ff 100%)",
      color: "#fff"
    };
  }
  if (status === "未开始") {
    return {
      background: "linear-gradient(135deg, #ffa940 0%, #fa8c16 100%)",
      color: "#fff"
    };
  }
  if (status === "已完成") {
    return {
      background: "linear-gradient(135deg, #73d13d 0%, #52c41a 100%)",
      color: "#fff"
    };
  }
  return { background: "#f4f4f5", color: "#909399" };
}

/**
 * 将课程中心数据转为移动端卡片格式
 * @param {Object} item - 课程中心原始数据
 */
function mapCenterCourseToCard(item) {
  const enrolled = MOBILE_MY_COURSE_LIST.find(
    m => m.courseName === item.courseName || m.sourceId === item.id
  );
  return {
    id: item.id,
    sourceId: item.id,
    mainType: item.mainType,
    courseName: item.courseName,
    categoryLabel: item.categoryLabel,
    typeTag: item.typeTag,
    learnStatus: enrolled ? enrolled.learnStatus : "",
    lessonCount: item.lessonCount,
    passCount: item.passCount,
    learningCount: item.learnerCount || 0,
    materialCount: item.lessonCount,
    learnProgress: enrolled ? enrolled.learnProgress : 0,
    coverTheme: item.coverTheme,
    duration: item.duration,
    instructor: item.instructor,
    description: `${item.courseName}系统培训课程，含视频、文档及阶段测验。`,
    enrolled: !!enrolled,
    enrolledId: enrolled ? enrolled.id : ""
  };
}

/**
 * 筛选我的课程列表（已加入学习）
 * @param {Object} params - 筛选参数
 */
export function filterMyCourseList(params = {}) {
  const { mainType = "", keyword = "", learnStatus = "" } = params;
  let list = MOBILE_MY_COURSE_LIST.map(item => ({ ...item, enrolled: true }));
  if (mainType) {
    list = list.filter(item => item.mainType === mainType);
  }
  const kw = (keyword || "").trim().toLowerCase();
  if (kw) {
    list = list.filter(
      item =>
        item.courseName.toLowerCase().includes(kw) ||
        item.categoryLabel.toLowerCase().includes(kw)
    );
  }
  if (learnStatus) {
    list = list.filter(item => item.learnStatus === learnStatus);
  }
  return list;
}

/**
 * 筛选课程中心列表（浏览更多课程）
 * @param {Object} params - 筛选参数
 */
export function filterCourseCenterList(params = {}) {
  const { mainType = "", keyword = "" } = params;
  let list = MOCK_COURSE_LIST.filter(
    item => item.publishStatus === "已发布"
  ).map(mapCenterCourseToCard);
  if (mainType) {
    list = list.filter(item => item.mainType === mainType);
  }
  const kw = (keyword || "").trim().toLowerCase();
  if (kw) {
    list = list.filter(
      item =>
        item.courseName.toLowerCase().includes(kw) ||
        item.categoryLabel.toLowerCase().includes(kw)
    );
  }
  return list;
}

/**
 * 判断课程是否已加入学习
 * @param {string} courseName - 课程名称
 */
export function isCourseEnrolled(courseName) {
  return MOBILE_MY_COURSE_LIST.some(item => item.courseName === courseName);
}

/**
 * 加入学习（演示）
 * @param {string} centerCourseId - 课程中心课程 ID
 */
export function joinCourse(centerCourseId) {
  const center = MOCK_COURSE_LIST.find(
    c => String(c.id) === String(centerCourseId)
  );
  if (!center) {
    return null;
  }
  const exists = MOBILE_MY_COURSE_LIST.find(
    m => m.sourceId === center.id || m.courseName === center.courseName
  );
  if (exists) {
    return exists;
  }
  let joinIdSeed = MOBILE_MY_COURSE_LIST.length + 1;
  const newItem = {
    id: `mc-${String(joinIdSeed).padStart(3, "0")}`,
    sourceId: center.id,
    mainType: center.mainType,
    courseName: center.courseName,
    categoryLabel: center.categoryLabel,
    typeTag: center.typeTag,
    learnStatus: "未开始",
    lessonCount: center.lessonCount,
    passCount: center.passCount,
    learningCount: center.learnerCount || 0,
    materialCount: center.lessonCount,
    learnProgress: 0,
    coverTheme: center.coverTheme,
    duration: center.duration,
    instructor: center.instructor,
    description: `${center.courseName}系统培训课程，含视频、文档及阶段测验。`,
    enrolled: true
  };
  MOBILE_MY_COURSE_LIST.unshift(newItem);
  return newItem;
}

/**
 * 根据 ID 获取我的课程详情
 * @param {string|number} id - 课程 ID
 */
export function getMyCourseById(id) {
  let mobile = MOBILE_MY_COURSE_LIST.find(
    item => String(item.id) === String(id)
  );
  if (!mobile) {
    const center = MOCK_COURSE_LIST.find(c => String(c.id) === String(id));
    if (center) {
      mobile = mapCenterCourseToCard(center);
    }
  }
  if (mobile) {
    const pcCourse = MOCK_COURSE_LIST.find(
      c => c.courseName === mobile.courseName
    );
    const chapters = pcCourse
      ? getCourseById(pcCourse.id)?.chapters || []
      : buildDefaultChapters(mobile);
    return {
      ...mobile,
      chapters,
      materials: buildMaterials(mobile),
      videoUrl: "",
      videoTitle: `${mobile.courseName} - 第一课时`
    };
  }
  return null;
}

/**
 * 构建默认章节
 * @param {Object} course - 课程数据
 */
function buildDefaultChapters(course) {
  return [
    {
      id: "ch-1",
      title: "第一章 课程导学",
      lessons: [
        {
          id: "ls-1",
          title: `${course.courseName}导学`,
          type: "video",
          duration: "15分钟",
          coursewareName: "课程导学视频.mp4"
        }
      ]
    }
  ];
}

/**
 * 构建课程资料列表
 * @param {Object} course - 课程数据
 */
function buildMaterials(course) {
  return Array.from({ length: course.materialCount || 1 }, (_, i) => ({
    id: i + 1,
    name: `${course.courseName}学习资料${i + 1}.pdf`,
    size: `${(1.2 + i * 0.3).toFixed(1)}MB`,
    type: "pdf"
  }));
}

/**
 * 更新学习状态（演示）
 * @param {string|number} id - 课程 ID
 * @param {string} status - 学习状态
 * @param {number} progress - 学习进度
 */
export function updateCourseLearnStatus(id, status, progress) {
  const item = MOBILE_MY_COURSE_LIST.find(c => String(c.id) === String(id));
  if (item) {
    item.learnStatus = status;
    if (typeof progress === "number") {
      item.learnProgress = progress;
    }
  }
  return item;
}

export { COURSE_MAIN_TAB_LIST, LEARN_STATUS_OPTIONS, LEARN_STATUS_STYLE };
