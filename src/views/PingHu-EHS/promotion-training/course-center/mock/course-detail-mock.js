import {
  MOCK_COURSE_LIST,
  COURSE_SUB_CATEGORY_MAP,
  COURSE_MAIN_TAB_LIST
} from "./course-center-mock";
import { loadPaperList } from "../../question-center/mock/my-paper-mock";

export const COURSE_STORAGE_KEY = "ph_ehs_course_center_list";

/** 评估方法 */
export const EVALUATE_METHOD_OPTIONS = [
  { label: "最高分", value: "最高分" },
  { label: "最后一次", value: "最后一次" },
  { label: "及格即通过", value: "及格即通过" }
];

/** 默认章节结构 */
const DEFAULT_CHAPTERS = [
  {
    id: "ch-1",
    title: "第一章 课程导学",
    lessons: [
      {
        id: "ls-1",
        title: "课程介绍与学习要求",
        type: "video",
        format: "MP4",
        duration: "15分钟",
        coursewareName: "课程导学视频.mp4"
      },
      {
        id: "ls-2",
        title: "学习资料导读",
        type: "pdf",
        format: "PDF",
        duration: "10分钟",
        coursewareName: "学习资料.pdf"
      }
    ],
    exam: null
  },
  {
    id: "ch-2",
    title: "第二章 核心内容",
    lessons: [
      {
        id: "ls-3",
        title: "核心知识点讲解",
        type: "video",
        format: "MP4",
        duration: "25分钟",
        coursewareName: "核心讲解.mp4"
      }
    ],
    exam: {
      id: "exam-ch2",
      paperId: "paper-001",
      paperName: "2026年一季度安全法律法规考试卷",
      duration: 60,
      maxAttempts: 3,
      evaluateMethod: "最高分"
    }
  }
];

const CHAPTER_MAP = {
  "c-001": DEFAULT_CHAPTERS,
  "c-004": [
    {
      id: "ch-1",
      title: "第一章 安全生产法概述",
      lessons: [
        {
          id: "ls-1",
          title: "安全生产法修订要点",
          type: "video",
          format: "MP4",
          duration: "20分钟",
          coursewareName: "安全生产法2021版解读.mp4"
        }
      ],
      exam: null
    },
    {
      id: "ch-2",
      title: "第二章 法规考核",
      lessons: [],
      exam: {
        id: "exam-final",
        paperId: "paper-001",
        paperName: "2026年一季度安全法律法规考试卷",
        duration: 45,
        maxAttempts: 2,
        evaluateMethod: "及格即通过"
      }
    }
  ]
};

/**
 * 加载课程列表
 */
export function loadCourseList() {
  try {
    const raw = sessionStorage.getItem(COURSE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed;
      }
    }
  } catch (e) {
    // ignore
  }
  return MOCK_COURSE_LIST.map(item => enrichCourse({ ...item }));
}

/**
 * 保存课程列表
 */
export function saveCourseList(list) {
  sessionStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(list));
}

/**
 * 丰富课程详情字段
 */
function enrichCourse(item) {
  const chapters =
    item.chapters ||
    CHAPTER_MAP[item.id] ||
    JSON.parse(JSON.stringify(DEFAULT_CHAPTERS));
  const examConfig = item.examConfig || {
    enabled: item.hasExam !== false,
    paperId: chapters.find(ch => ch.exam)?.exam?.paperId || "paper-001",
    paperName: chapters.find(ch => ch.exam)?.exam?.paperName || "课程结业考试",
    duration: 60,
    maxAttempts: 3,
    evaluateMethod: "最高分"
  };
  return {
    ...item,
    courseCover: item.courseCover || "",
    chapters,
    examConfig,
    description:
      item.description ||
      `${item.courseName}系统培训课程，含视频、文档及阶段测验。`
  };
}

/**
 * 根据 ID 获取课程
 */
export function getCourseById(id) {
  const list = loadCourseList();
  const item = list.find(c => String(c.id) === String(id));
  return item ? enrichCourse({ ...item }) : null;
}

/**
 * 获取主分类选项
 */
export function getMainTypeOptions() {
  return COURSE_MAIN_TAB_LIST;
}

/**
 * 获取二级分类选项
 */
export function getSubCategoryOptions(mainType) {
  return (COURSE_SUB_CATEGORY_MAP[mainType] || []).filter(s => s.key !== "all");
}

/**
 * 获取试卷选项
 */
export function getPaperOptions() {
  return loadPaperList().map(p => ({
    label: p.paperName,
    value: p.id
  }));
}

/**
 * 格式化时间
 */
export function formatNowDate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
