/** 课件库类型 */
export const LIBRARY_TAB_LIST = [
  { key: "group", label: "集团公共课件库" },
  { key: "unit", label: "单位课件库" }
];

/** 课件格式 */
export const COURSEWARE_FORMAT_OPTIONS = [
  { label: "全部", value: "" },
  { label: "MP4", value: "MP4" },
  { label: "PDF", value: "PDF" },
  { label: "PPT", value: "PPT" },
  { label: "DOC", value: "DOC" }
];

/** 课件格式（上传） */
export const COURSEWARE_FORMAT_UPLOAD_OPTIONS = [
  { label: "MP4", value: "MP4", accept: ".mp4" },
  { label: "PDF", value: "PDF", accept: ".pdf" },
  { label: "PPT", value: "PPT", accept: ".ppt,.pptx" },
  { label: "DOC", value: "DOC", accept: ".doc,.docx" }
];

/** 是否允许下载 */
export const ALLOW_DOWNLOAD_OPTIONS = [
  { label: "是", value: "是" },
  { label: "否", value: "否" }
];

export const COURSEWARE_STORAGE_KEY = "ph_ehs_courseware_library_list";

const MAX_FILE_SIZE_MB = 500;

/** 课件目录树 */
export const COURSEWARE_CATALOG_TREE = [
  {
    id: "cat-safety",
    label: "安全生产",
    children: [
      { id: "cat-basic", label: "安全基础知识" },
      { id: "cat-health", label: "职业卫生" },
      { id: "cat-fire", label: "消防器材使用" },
      { id: "cat-emergency", label: "应急预案" },
      { id: "cat-case", label: "事故案例分析" },
      { id: "cat-platform", label: "安全智慧站场平台使用" }
    ]
  }
];

/**
 * 课件库 mock 列表
 * libraryType: group-集团 | unit-单位
 * categoryId: 目录节点 id
 */
export const MOCK_COURSEWARE_LIST = [
  {
    id: "cw-001",
    libraryType: "group",
    categoryId: "cat-basic",
    coursewareName: "2025年复工复产安全培训2.mp4",
    format: "MP4",
    fileSize: "143.2M",
    learnDuration: "56分57秒",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-02-20 15:45:32"
  },
  {
    id: "cw-002",
    libraryType: "group",
    categoryId: "cat-basic",
    coursewareName: "习近平总书记关于安全生产重要论述.pdf",
    format: "PDF",
    fileSize: "0.3M",
    learnDuration: "2分钟",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-02-18 10:22:15"
  },
  {
    id: "cw-003",
    libraryType: "group",
    categoryId: "cat-basic",
    coursewareName: "安全生产法2021版解读.mp4",
    format: "MP4",
    fileSize: "256.8M",
    learnDuration: "1小时12分",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-02-15 09:30:00"
  },
  {
    id: "cw-004",
    libraryType: "group",
    categoryId: "cat-health",
    coursewareName: "职业病危害因素识别与防护.pdf",
    format: "PDF",
    fileSize: "2.1M",
    learnDuration: "15分钟",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-02-12 14:18:42"
  },
  {
    id: "cw-005",
    libraryType: "group",
    categoryId: "cat-fire",
    coursewareName: "灭火器使用操作规范.mp4",
    format: "MP4",
    fileSize: "68.5M",
    learnDuration: "18分30秒",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-02-10 11:05:28"
  },
  {
    id: "cw-006",
    libraryType: "group",
    categoryId: "cat-fire",
    coursewareName: "消防栓使用培训课件.pdf",
    format: "PDF",
    fileSize: "1.5M",
    learnDuration: "8分钟",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-02-08 16:40:11"
  },
  {
    id: "cw-007",
    libraryType: "group",
    categoryId: "cat-emergency",
    coursewareName: "生产安全事故应急预案编制导则.pdf",
    format: "PDF",
    fileSize: "0.8M",
    learnDuration: "12分钟",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-02-05 08:55:00"
  },
  {
    id: "cw-008",
    libraryType: "group",
    categoryId: "cat-emergency",
    coursewareName: "应急演练组织实施要点.mp4",
    format: "MP4",
    fileSize: "95.3M",
    learnDuration: "32分15秒",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-01-28 13:22:36"
  },
  {
    id: "cw-009",
    libraryType: "group",
    categoryId: "cat-case",
    coursewareName: "典型危化品泄漏事故案例分析.mp4",
    format: "MP4",
    fileSize: "112.6M",
    learnDuration: "45分20秒",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-01-25 10:18:50"
  },
  {
    id: "cw-010",
    libraryType: "group",
    categoryId: "cat-case",
    coursewareName: "高处坠落事故警示案例.pdf",
    format: "PDF",
    fileSize: "3.2M",
    learnDuration: "20分钟",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-01-20 15:30:22"
  },
  {
    id: "cw-011",
    libraryType: "group",
    categoryId: "cat-platform",
    coursewareName: "安全智慧站场平台操作手册.pdf",
    format: "PDF",
    fileSize: "5.6M",
    learnDuration: "35分钟",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-01-15 09:12:08"
  },
  {
    id: "cw-012",
    libraryType: "group",
    categoryId: "cat-platform",
    coursewareName: "智慧站场视频监控模块使用教程.mp4",
    format: "MP4",
    fileSize: "78.9M",
    learnDuration: "28分40秒",
    allowDownload: "是",
    uploader: "延长石油集团",
    uploadTime: "2025-01-10 14:45:00"
  },
  {
    id: "cw-013",
    libraryType: "unit",
    categoryId: "cat-basic",
    coursewareName: "园区入场安全教育培训.mp4",
    format: "MP4",
    fileSize: "45.2M",
    learnDuration: "25分钟",
    allowDownload: "是",
    uploader: "平湖园区运营部",
    uploadTime: "2025-03-01 10:00:00"
  },
  {
    id: "cw-014",
    libraryType: "unit",
    categoryId: "cat-case",
    coursewareName: "叉车事故内部案例分析.pdf",
    format: "PDF",
    fileSize: "1.2M",
    learnDuration: "10分钟",
    allowDownload: "否",
    uploader: "平湖园区运营部",
    uploadTime: "2025-03-05 16:20:00"
  }
];

/**
 * 获取最大上传大小（MB）
 */
export function getMaxFileSizeMb() {
  return MAX_FILE_SIZE_MB;
}

/**
 * 加载课件列表
 */
export function loadCoursewareList() {
  try {
    const raw = sessionStorage.getItem(COURSEWARE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed;
      }
    }
  } catch (e) {
    // ignore
  }
  return MOCK_COURSEWARE_LIST.map(item => ({ ...item }));
}

/**
 * 保存课件列表
 * @param {Array} list - 列表数据
 */
export function saveCoursewareList(list) {
  sessionStorage.setItem(COURSEWARE_STORAGE_KEY, JSON.stringify(list));
}

/**
 * 扁平化目录树为下拉选项
 * @param {Array} tree - 目录树
 * @param {string} parentLabel - 父级名称
 */
export function flattenCatalogOptions(tree, parentLabel = "") {
  const options = [];
  (tree || []).forEach(node => {
    const label = parentLabel ? `${parentLabel} / ${node.label}` : node.label;
    if (node.children && node.children.length) {
      options.push(...flattenCatalogOptions(node.children, label));
    } else {
      options.push({ label, value: node.id });
    }
  });
  return options;
}

/**
 * 根据扩展名识别课件格式
 * @param {string} fileName - 文件名
 */
export function detectFormatByFileName(fileName) {
  const ext = String(fileName || "")
    .split(".")
    .pop()
    .toLowerCase();
  const map = {
    mp4: "MP4",
    pdf: "PDF",
    ppt: "PPT",
    pptx: "PPT",
    doc: "DOC",
    docx: "DOC"
  };
  return map[ext] || "";
}

/**
 * 格式化文件大小
 * @param {number} size - 字节
 */
export function formatFileSize(size) {
  if (!size && size !== 0) {
    return "--";
  }
  if (size < 1024) {
    return `${size}B`;
  }
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)}KB`;
  }
  return `${(size / 1024 / 1024).toFixed(1)}M`;
}

/**
 * 收集目录及子节点 id
 * @param {string} categoryId - 目录 id
 */
export function collectCategoryIds(categoryId) {
  if (!categoryId || categoryId === "cat-safety") {
    return [
      "cat-safety",
      "cat-basic",
      "cat-health",
      "cat-fire",
      "cat-emergency",
      "cat-case",
      "cat-platform"
    ];
  }
  return [categoryId];
}
