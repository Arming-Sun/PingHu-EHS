import { getCourseById } from "./course-detail-mock";

/** 当前登录学员（mock） */
export const CURRENT_LEARNER = {
  id: "learner-001",
  name: "张三",
  dept: "安全环保部",
  post: "安全管理人员"
};

const LEARN_RECORD_KEY = "ph_ehs_my_course_learn_records";
const EXAM_RECORD_KEY = "ph_ehs_my_exam_records";

/** 考试结果样式 */
export const EXAM_RESULT_STYLE = {
  通过: { color: "#67c23a", bg: "#f0f9eb" },
  未及格: { color: "#f56c6c", bg: "#fef0f0" }
};

const DEFAULT_LEARN_RECORDS = [
  {
    id: "lr-001",
    learnerId: CURRENT_LEARNER.id,
    courseId: "c-001",
    courseName: "党风廉政教育专题学习",
    typeTag: "党建引领",
    categoryLabel: "党风廉政教育",
    required: false,
    learnStatus: "学习中",
    learnProgress: 45,
    learnDuration: "1小时12分",
    firstLearnTime: "2026-05-10 09:15",
    lastLearnTime: "2026-05-18 14:30"
  },
  {
    id: "lr-002",
    learnerId: CURRENT_LEARNER.id,
    courseId: "c-004",
    courseName: "安全生产法律法规解读",
    typeTag: "安全生产",
    categoryLabel: "安全法规宣贯",
    required: true,
    learnStatus: "已完成",
    learnProgress: 100,
    learnDuration: "2小时05分",
    firstLearnTime: "2026-05-08 10:00",
    lastLearnTime: "2026-05-15 17:20"
  },
  {
    id: "lr-003",
    learnerId: CURRENT_LEARNER.id,
    courseId: "c-005",
    courseName: "叉车安全操作规程培训",
    typeTag: "安全生产",
    categoryLabel: "安全操作规程",
    required: true,
    learnStatus: "未开始",
    learnProgress: 0,
    learnDuration: "0分钟",
    firstLearnTime: "--",
    lastLearnTime: "--"
  }
];

const DEFAULT_EXAM_RECORDS = [
  {
    id: "er-001",
    learnerId: CURRENT_LEARNER.id,
    courseId: "c-004",
    courseName: "安全生产法律法规解读",
    examId: "exam-final",
    paperId: "paper-001",
    paperName: "2026年一季度安全法律法规考试卷",
    submitTime: "2026-05-15 17:25",
    usedDuration: 42,
    score: 86,
    totalScore: 100,
    passed: true,
    resultText: "通过",
    attemptNo: 1,
    questions: []
  },
  {
    id: "er-002",
    learnerId: CURRENT_LEARNER.id,
    courseId: "c-001",
    courseName: "党风廉政教育专题学习",
    examId: "exam-ch2",
    paperId: "paper-001",
    paperName: "2026年一季度安全法律法规考试卷",
    submitTime: "2026-05-12 11:10",
    usedDuration: 55,
    score: 52,
    totalScore: 100,
    passed: false,
    resultText: "未及格",
    attemptNo: 1,
    questions: []
  }
];

function formatNowDateTime() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${y}-${m}-${day} ${h}:${min}`;
}

function loadStorage(key, defaults) {
  try {
    const raw = sessionStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    // ignore
  }
  return defaults.map(item => ({ ...item }));
}

function saveStorage(key, list) {
  sessionStorage.setItem(key, JSON.stringify(list));
}

/**
 * 加载学员课程学习记录
 */
export function loadLearnRecords(learnerId = CURRENT_LEARNER.id) {
  const list = loadStorage(LEARN_RECORD_KEY, DEFAULT_LEARN_RECORDS);
  return list.filter(r => r.learnerId === learnerId);
}

/**
 * 保存课程学习记录
 */
export function saveLearnRecords(list) {
  saveStorage(LEARN_RECORD_KEY, list);
}

/**
 * 新增或更新学习记录
 */
export function upsertLearnRecord(payload) {
  const learnerId = payload.learnerId || CURRENT_LEARNER.id;
  const course = getCourseById(payload.courseId);
  const list = loadStorage(LEARN_RECORD_KEY, DEFAULT_LEARN_RECORDS);
  const now = formatNowDateTime();
  let idx = list.findIndex(
    r => r.learnerId === learnerId && r.courseId === payload.courseId
  );
  const base = {
    learnerId,
    courseId: payload.courseId,
    courseName: payload.courseName || course?.courseName || "",
    typeTag: payload.typeTag || course?.typeTag || "",
    categoryLabel: payload.categoryLabel || course?.categoryLabel || "",
    required: payload.required != null ? payload.required : !!course?.required,
    learnStatus: payload.learnStatus || "学习中",
    learnProgress: payload.learnProgress != null ? payload.learnProgress : 0,
    learnDuration: payload.learnDuration || "0分钟",
    lastLearnTime: now
  };
  if (idx > -1) {
    list[idx] = {
      ...list[idx],
      ...base,
      firstLearnTime:
        list[idx].firstLearnTime === "--" ? now : list[idx].firstLearnTime
    };
  } else {
    list.unshift({
      id: `lr-${Date.now()}`,
      ...base,
      firstLearnTime: now
    });
  }
  saveLearnRecords(list);
}

/**
 * 加载考试记录
 */
export function loadExamRecords(learnerId = CURRENT_LEARNER.id) {
  return loadStorage(EXAM_RECORD_KEY, DEFAULT_EXAM_RECORDS).filter(
    r => r.learnerId === learnerId
  );
}

/**
 * 保存考试记录列表
 */
export function saveExamRecords(list) {
  saveStorage(EXAM_RECORD_KEY, list);
}

/**
 * 根据 ID 获取考试记录
 */
export function getExamRecordById(id) {
  const list = loadStorage(EXAM_RECORD_KEY, DEFAULT_EXAM_RECORDS);
  return list.find(r => String(r.id) === String(id)) || null;
}

/**
 * 新增考试记录
 */
export function addExamRecord(record) {
  const list = loadStorage(EXAM_RECORD_KEY, DEFAULT_EXAM_RECORDS);
  const attemptNo =
    list.filter(
      r =>
        r.learnerId === record.learnerId &&
        r.paperId === record.paperId &&
        r.courseId === record.courseId
    ).length + 1;
  const item = {
    id: `er-${Date.now()}`,
    learnerId: CURRENT_LEARNER.id,
    attemptNo,
    submitTime: formatNowDateTime(),
    ...record
  };
  list.unshift(item);
  saveExamRecords(list);
  return item;
}

/**
 * 构建答题快照（含对错）
 */
export function buildQuestionSnapshots(questions) {
  return (questions || []).map((q, index) => {
    const user =
      q.questionType === "多选题"
        ? [...(q.userAnswer || [])].sort().join("")
        : String(q.userAnswer || "").trim();
    const correct =
      q.questionType === "多选题"
        ? String(q.correctAnswer || "")
            .split(/[,，、]/)
            .map(s => s.trim())
            .sort()
            .join("")
        : String(q.correctAnswer || "").trim();
    const isCorrect = !!user && user === correct;
    return {
      sortOrder: index + 1,
      questionId: q.questionId,
      questionType: q.questionType,
      questionContent: q.questionContent,
      options: q.options || [],
      score: q.score,
      userAnswer:
        q.questionType === "多选题" ? [...(q.userAnswer || [])] : user,
      correctAnswer: q.correctAnswer,
      isCorrect,
      earnedScore: isCorrect ? Number(q.score) || 0 : 0
    };
  });
}
