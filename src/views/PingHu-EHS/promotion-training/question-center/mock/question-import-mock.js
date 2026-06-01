/** 试题导入模板文件名 */
export const QUESTION_IMPORT_TEMPLATE_FILE_NAME = "试题导入模板.csv";

/** 试题导入模板字段说明 */
export const QUESTION_IMPORT_TEMPLATE_COLUMNS = [
  { field: "题型", required: true, remark: "单选题/多选题/判断题/填空题" },
  { field: "题面", required: true, remark: "题目内容，不超过500字" },
  {
    field: "选项A",
    required: false,
    remark: "单选/多选/判断题必填；填空题留空"
  },
  {
    field: "选项B",
    required: false,
    remark: "单选/多选/判断题必填；填空题留空"
  },
  { field: "选项C", required: false, remark: "多选题选填" },
  { field: "选项D", required: false, remark: "多选题选填" },
  {
    field: "正确答案",
    required: true,
    remark: "单选/判断填A或B；多选填ABCD组合；填空填参考答案"
  },
  { field: "难度", required: false, remark: "简单/中等/困难，默认中等" },
  { field: "答案解析", required: false, remark: "选填" }
];

/**
 * 构建导入模板内容
 */
export function buildQuestionImportTemplateContent() {
  const headers = QUESTION_IMPORT_TEMPLATE_COLUMNS.map(col => col.field);
  const exampleRow = [
    "单选题",
    "进入受限空间作业前必须进行何种检测？",
    "可燃气体、有毒有害气体和氧气含量",
    "仅氧气含量",
    "仅可燃气体",
    "温度湿度",
    "A",
    "中等",
    "受限空间作业前须检测气体浓度，确认安全后方可进入。"
  ];
  return `\uFEFF${headers.join(",")}\n${exampleRow.join(",")}`;
}

/** mock 导入解析结果 */
export const MOCK_IMPORT_QUESTION_ROWS = [
  {
    questionType: "单选题",
    questionContent:
      "《安全生产法》规定，生产经营单位的主要负责人对本单位安全生产工作负有什么责任？",
    options: [
      { key: "A", text: "全面责任" },
      { key: "B", text: "部分责任" },
      { key: "C", text: "无责任" },
      { key: "D", text: "由安全部门负责" }
    ],
    correctAnswer: "A",
    difficulty: "简单",
    analysis: "主要负责人对本单位安全生产工作全面负责。"
  },
  {
    questionType: "多选题",
    questionContent: "下列属于特种作业的有（）。",
    options: [
      { key: "A", text: "电工作业" },
      { key: "B", text: "焊接与热切割作业" },
      { key: "C", text: "高处作业" },
      { key: "D", text: "办公室文员" }
    ],
    correctAnswer: "ABC",
    difficulty: "中等",
    analysis: "办公室文员不属于特种作业范畴。"
  },
  {
    questionType: "判断题",
    questionContent: "从业人员有权拒绝违章指挥和强令冒险作业。",
    options: [
      { key: "A", text: "正确" },
      { key: "B", text: "错误" }
    ],
    correctAnswer: "A",
    difficulty: "简单",
    analysis: ""
  }
];

/**
 * 将导入行转为试题记录
 * @param {Array} rows - 导入行
 * @param {Object} context - 上下文
 */
export function buildImportedQuestions(rows, context) {
  const { bankType, categoryId } = context;
  const now = Date.now();
  return rows.map((row, index) => ({
    id: `q-import-${now}-${index}`,
    bankType,
    categoryId,
    questionType: row.questionType,
    questionContent: row.questionContent,
    options: (row.options || []).map(o => ({ ...o })),
    correctAnswer: row.correctAnswer,
    difficulty: row.difficulty || "中等",
    analysis: row.analysis || "",
    createTime: formatImportTime()
  }));
}

/**
 * 格式化导入时间
 */
function formatImportTime() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  return `${y}-${m}-${day} ${h}:${min}:${s}`;
}
