/** 适用培训类型 */
export const TRAINING_TYPE_OPTIONS = [
  { label: "法律法规", value: "法律法规" },
  { label: "岗位技术", value: "岗位技术" },
  { label: "安全教育", value: "安全教育" },
  { label: "应急处置", value: "应急处置" }
];

/** 组卷方式 */
export const ASSEMBLY_METHOD_MANUAL = "手动组卷";

export const MY_PAPER_STORAGE_KEY = "ph_ehs_my_paper_list";

/** mock 试卷列表 */
export const MOCK_MY_PAPER_LIST = [
  {
    id: "paper-001",
    paperName: "2026年一季度安全法律法规考试卷",
    createTime: "2026-03-10 14:30:00",
    questionCount: 5,
    totalScore: 100,
    trainingType: "法律法规",
    assemblyMethod: ASSEMBLY_METHOD_MANUAL,
    questions: [
      { questionId: "q-002", score: 20, sortOrder: 1 },
      { questionId: "q-003", score: 20, sortOrder: 2 },
      { questionId: "q-005", score: 20, sortOrder: 3 },
      { questionId: "q-001", score: 20, sortOrder: 4 },
      { questionId: "q-006", score: 20, sortOrder: 5 }
    ]
  },
  {
    id: "paper-002",
    paperName: "采气工岗位技能培训测评卷",
    createTime: "2026-03-05 09:15:00",
    questionCount: 3,
    totalScore: 60,
    trainingType: "岗位技术",
    assemblyMethod: ASSEMBLY_METHOD_MANUAL,
    questions: [
      { questionId: "q-004", score: 20, sortOrder: 1 },
      { questionId: "q-008", score: 20, sortOrder: 2 },
      { questionId: "q-009", score: 20, sortOrder: 3 }
    ]
  }
];

/**
 * 加载试卷列表
 */
export function loadPaperList() {
  try {
    const raw = sessionStorage.getItem(MY_PAPER_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    // ignore
  }
  return MOCK_MY_PAPER_LIST.map(item => ({
    ...item,
    questions: (item.questions || []).map(q => ({ ...q }))
  }));
}

/**
 * 保存试卷列表
 * @param {Array} list - 列表
 */
export function savePaperList(list) {
  sessionStorage.setItem(MY_PAPER_STORAGE_KEY, JSON.stringify(list));
}

/**
 * 根据 ID 获取试卷
 * @param {string} id - 试卷 ID
 */
export function getPaperById(id) {
  const list = loadPaperList();
  const item = list.find(row => String(row.id) === String(id));
  if (!item) {
    return null;
  }
  return {
    ...item,
    questions: (item.questions || []).map(q => ({ ...q }))
  };
}

/**
 * 计算试卷总分
 * @param {Array} questions - 试题列表
 */
export function calcPaperTotalScore(questions) {
  return (questions || []).reduce((sum, q) => sum + (Number(q.score) || 0), 0);
}

/**
 * 格式化当前时间
 */
export function formatNowTime() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  return `${y}-${m}-${day} ${h}:${min}:${s}`;
}
