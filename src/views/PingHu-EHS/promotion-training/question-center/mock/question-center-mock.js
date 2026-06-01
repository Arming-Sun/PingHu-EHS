/** 题库类型页签 */
export const QUESTION_BANK_TAB_LIST = [
  { key: "group", label: "集团公共题库" },
  { key: "unit", label: "单位题库" },
  { key: "paper", label: "我的试卷" }
];

/** 题型 */
export const QUESTION_TYPE_OPTIONS = [
  { label: "全部", value: "" },
  { label: "单选题", value: "单选题" },
  { label: "多选题", value: "多选题" },
  { label: "判断题", value: "判断题" },
  { label: "填空题", value: "填空题" }
];

/** 题型（表单） */
export const QUESTION_TYPE_FORM_OPTIONS = [
  { label: "单选题", value: "单选题" },
  { label: "多选题", value: "多选题" },
  { label: "判断题", value: "判断题" },
  { label: "填空题", value: "填空题" }
];

/** 难度 */
export const QUESTION_DIFFICULTY_OPTIONS = [
  { label: "简单", value: "简单" },
  { label: "中等", value: "中等" },
  { label: "困难", value: "困难" }
];

/** 判断题固定选项 */
export const JUDGE_OPTIONS = [
  { key: "A", text: "正确" },
  { key: "B", text: "错误" }
];

export const QUESTION_STORAGE_KEY = "ph_ehs_question_center_list";

const OPTION_KEYS = ["A", "B", "C", "D", "E", "F"];

/** 试题目录树 */
export const QUESTION_CATALOG_TREE = [
  {
    id: "dir-safety-env",
    label: "安全环保知识（气田公司）",
    children: [
      { id: "dir-gas-worker", label: "采气工" },
      { id: "dir-safety-edu", label: "安全教育试题" },
      { id: "dir-intermediate", label: "中级理论知识" }
    ]
  },
  { id: "dir-drill-pre", label: "钻井岗前培训试题" },
  { id: "dir-gas-pre", label: "气田岗前培训试题" },
  { id: "dir-refinery-pre", label: "炼化岗前培训试题" }
];

/**
 * 试题 mock 列表
 * bankType: group | unit
 */
export const MOCK_QUESTION_LIST = [
  {
    id: "q-001",
    bankType: "group",
    categoryId: "dir-safety-env",
    questionType: "多选题",
    questionContent:
      "根据《安全生产法》，生产经营单位的主要负责人对本单位安全生产工作负有哪些职责？",
    options: [
      { key: "A", text: "建立健全并落实本单位全员安全生产责任制" },
      { key: "B", text: "组织制定并实施本单位安全生产规章制度和操作规程" },
      { key: "C", text: "保证本单位安全生产投入的有效实施" },
      { key: "D", text: "组织制定并实施本单位的生产安全事故应急救援预案" }
    ],
    correctAnswer: "ABCD",
    createTime: "2024-11-13 10:33:00"
  },
  {
    id: "q-002",
    bankType: "group",
    categoryId: "dir-safety-env",
    questionType: "单选题",
    questionContent:
      "生产经营单位应当具备的安全生产条件所必需的资金投入，由（）予以保证。",
    options: [
      { key: "A", text: "决策机构、主要负责人或者个人经营的投资人" },
      { key: "B", text: "安全生产管理部门" },
      { key: "C", text: "政府财政部门" },
      { key: "D", text: "工会组织" }
    ],
    correctAnswer: "A",
    createTime: "2024-11-12 15:20:00"
  },
  {
    id: "q-003",
    bankType: "group",
    categoryId: "dir-safety-env",
    questionType: "判断题",
    questionContent:
      "从业人员发现直接危及人身安全的紧急情况时，有权停止作业或者在采取可能的应急措施后撤离作业场所。",
    options: [
      { key: "A", text: "正确" },
      { key: "B", text: "错误" }
    ],
    correctAnswer: "A",
    createTime: "2024-11-10 09:15:00"
  },
  {
    id: "q-004",
    bankType: "group",
    categoryId: "dir-gas-worker",
    questionType: "多选题",
    questionContent: "采气作业过程中，以下哪些属于常见安全风险？",
    options: [
      { key: "A", text: "硫化氢中毒" },
      { key: "B", text: "火灾爆炸" },
      { key: "C", text: "机械伤害" },
      { key: "D", text: "高处坠落" }
    ],
    correctAnswer: "ABCD",
    createTime: "2024-11-08 14:42:00"
  },
  {
    id: "q-005",
    bankType: "group",
    categoryId: "dir-safety-edu",
    questionType: "单选题",
    questionContent: "我国消防工作贯彻的方针是（）。",
    options: [
      { key: "A", text: "预防为主、防消结合" },
      { key: "B", text: "安全第一、预防为主" },
      { key: "C", text: "综合治理、标本兼治" },
      { key: "D", text: "以人为本、安全发展" }
    ],
    correctAnswer: "A",
    createTime: "2024-11-05 11:30:00"
  },
  {
    id: "q-006",
    bankType: "group",
    categoryId: "dir-intermediate",
    questionType: "多选题",
    questionContent: "下列属于重大隐患判定标准中「人的因素」的有（）。",
    options: [
      { key: "A", text: "无证从事特种作业" },
      { key: "B", text: "违章指挥、强令冒险作业" },
      { key: "C", text: "安全培训不到位" },
      { key: "D", text: "设备设施缺陷" }
    ],
    correctAnswer: "ABC",
    createTime: "2024-11-01 16:55:00"
  },
  {
    id: "q-007",
    bankType: "group",
    categoryId: "dir-drill-pre",
    questionType: "判断题",
    questionContent:
      "钻井作业现场动火作业必须办理动火作业票，经审批后方可实施。",
    options: [
      { key: "A", text: "正确" },
      { key: "B", text: "错误" }
    ],
    correctAnswer: "A",
    createTime: "2024-10-28 08:40:00"
  },
  {
    id: "q-008",
    bankType: "unit",
    categoryId: "dir-safety-env",
    questionType: "单选题",
    questionContent:
      "进入受限空间作业前，必须进行（）检测，确认安全后方可进入。",
    options: [
      { key: "A", text: "可燃气体、有毒有害气体和氧气含量" },
      { key: "B", text: "仅氧气含量" },
      { key: "C", text: "仅可燃气体" },
      { key: "D", text: "温度湿度" }
    ],
    correctAnswer: "A",
    createTime: "2025-01-15 10:00:00"
  },
  {
    id: "q-009",
    bankType: "unit",
    categoryId: "dir-gas-pre",
    questionType: "多选题",
    questionContent: "气田岗前培训应包含以下哪些内容？",
    options: [
      { key: "A", text: "安全生产法律法规" },
      { key: "B", text: "岗位操作规程" },
      { key: "C", text: "应急处置知识" },
      { key: "D", text: "职业病防护" }
    ],
    correctAnswer: "ABCD",
    createTime: "2025-01-10 14:20:00"
  }
];

/**
 * 加载试题列表
 */
export function loadQuestionList() {
  try {
    const raw = sessionStorage.getItem(QUESTION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed;
      }
    }
  } catch (e) {
    // ignore
  }
  return MOCK_QUESTION_LIST.map(item => ({ ...item }));
}

/**
 * 保存试题列表
 * @param {Array} list - 列表数据
 */
export function saveQuestionList(list) {
  sessionStorage.setItem(QUESTION_STORAGE_KEY, JSON.stringify(list));
}

/**
 * 扁平化目录为下拉选项
 * @param {Array} tree - 目录树
 * @param {string} parentLabel - 父级名称
 */
export function flattenCatalogOptions(tree, parentLabel = "") {
  const options = [];
  const walk = (nodes, prefix) => {
    (nodes || []).forEach(node => {
      const label = prefix ? `${prefix} / ${node.label}` : node.label;
      options.push({ label, value: node.id });
      if (node.children && node.children.length) {
        walk(node.children, label);
      }
    });
  };
  walk(tree, parentLabel);
  return options;
}

/**
 * 获取默认选项列表
 * @param {number} count - 选项数量
 */
export function createDefaultOptions(count = 4) {
  return OPTION_KEYS.slice(0, count).map(key => ({ key, text: "" }));
}

/**
 * 根据目录 id 获取目录名称
 * @param {string} categoryId - 目录 id
 * @param {Array} tree - 目录树
 */
export function findCategoryLabel(categoryId, tree = QUESTION_CATALOG_TREE) {
  for (const node of tree) {
    if (node.id === categoryId) {
      return node.label;
    }
    if (node.children) {
      const child = node.children.find(c => c.id === categoryId);
      if (child) {
        return child.label;
      }
    }
  }
  return "";
}

/**
 * 收集目录 id（含子节点）
 * @param {string} categoryId - 目录 id
 * @param {Array} tree - 目录树
 */
export function collectCategoryIds(categoryId, tree = QUESTION_CATALOG_TREE) {
  for (const node of tree) {
    if (node.id === categoryId) {
      const ids = [node.id];
      if (node.children) {
        node.children.forEach(c => ids.push(c.id));
      }
      return ids;
    }
    if (node.children) {
      const child = node.children.find(c => c.id === categoryId);
      if (child) {
        return [child.id];
      }
    }
  }
  return categoryId ? [categoryId] : [];
}
