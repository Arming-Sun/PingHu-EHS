/** 本地缓存 key */
export const ACCIDENT_ARCHIVE_STORAGE_KEY = "ph_ehs_accident_archive_list";

/** 事故等级 */
export const ACCIDENT_LEVEL_OPTIONS = [
  { label: "全部", value: "" },
  { label: "一般事故", value: "一般事故" },
  { label: "较大事故", value: "较大事故" },
  { label: "重大事故", value: "重大事故" },
  { label: "特别重大事故", value: "特别重大事故" }
];

/** 事故等级（表单单选） */
export const ACCIDENT_LEVEL_RADIO_OPTIONS = [
  { label: "一般事故", value: "一般事故" },
  { label: "较大事故", value: "较大事故" },
  { label: "重大事故", value: "重大事故" },
  { label: "特别重大事故", value: "特别重大事故" }
];

/** 事发单位 */
export const INCIDENT_UNIT_OPTIONS = [
  { label: "平湖园区运营部", value: "平湖园区运营部" },
  { label: "安全生产管理部", value: "安全生产管理部" },
  { label: "设备保障部", value: "设备保障部" },
  { label: "承租方A公司", value: "承租方A公司" },
  { label: "承租方B公司", value: "承租方B公司" },
  { label: "电力运维组", value: "电力运维组" }
];

/** 事故位置 */
export const ACCIDENT_LOCATION_OPTIONS = [
  { label: "平湖园区3号车间装卸区", value: "平湖园区3号车间装卸区" },
  { label: "2号厂房配电室", value: "2号厂房配电室" },
  { label: "5号仓库屋顶维修区", value: "5号仓库屋顶维修区" },
  { label: "危化品暂存间", value: "危化品暂存间" },
  { label: "1号码头吊装作业面", value: "1号码头吊装作业面" },
  { label: "员工食堂厨房", value: "员工食堂厨房" }
];

/** 事故事件类型（多选） */
export const ACCIDENT_EVENT_TYPE_CHECKBOX_OPTIONS = [
  "机械伤害",
  "其他伤害",
  "灼烫",
  "淹溺",
  "火灾",
  "物体打击",
  "容器爆炸",
  "坍塌",
  "起重伤害",
  "冒顶片帮",
  "触电",
  "火药爆炸",
  "瓦斯爆炸",
  "透水",
  "放炮",
  "中毒和窒息",
  "其他爆炸",
  "高处坠落",
  "锅炉爆炸",
  "车辆伤害"
];

/** 可关联的事故名称（快捷选择） */
export const LINKABLE_ACCIDENT_NAME_OPTIONS = [
  "3号车间叉车碰撞轻伤事故",
  "配电室线路短路冒烟事故",
  "起重吊装钢丝绳断股事件",
  "食堂厨房油锅起火事件"
];

/** 事故等级标签样式 */
export const ACCIDENT_LEVEL_STYLE = {
  一般事故: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  较大事故: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  重大事故: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  特别重大事故: { color: "#c45656", bg: "#fde2e2", border: "#f89898" }
};

/**
 * 获取事故等级标签样式
 * @param {string} level - 事故等级
 */
export function getAccidentLevelStyle(level) {
  const style = ACCIDENT_LEVEL_STYLE[level];
  if (!style) {
    return {};
  }
  return {
    color: style.color,
    backgroundColor: style.bg,
    borderColor: style.border
  };
}

/**
 * 从缓存读取列表
 */
export function loadArchiveListFromStorage() {
  try {
    const raw = sessionStorage.getItem(ACCIDENT_ARCHIVE_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    // ignore
  }
  return null;
}

/**
 * 写入缓存
 * @param {Array} list - 列表数据
 */
export function saveArchiveListToStorage(list) {
  sessionStorage.setItem(ACCIDENT_ARCHIVE_STORAGE_KEY, JSON.stringify(list));
}

/**
 * 事故档案 mock 初始列表
 */
export const MOCK_ACCIDENT_ARCHIVE_LIST = [
  {
    id: "aa-001",
    incidentUnit: "平湖园区运营部",
    accidentName: "3号车间叉车碰撞轻伤事故档案",
    accidentLocation: "平湖园区3号车间装卸区",
    occurTime: "2026-05-10 09:35:00",
    accidentLevel: "一般事故",
    eventTypes: ["车辆伤害", "物体打击"],
    safetyReportFile: {
      name: "3号车间叉车碰撞事故调查报告.pdf",
      sizeText: "2.35MB"
    },
    archiveFiles: [
      { name: "事故现场照片.zip", sizeText: "15.20MB" },
      { name: "伤员诊断证明.pdf", sizeText: "0.85MB" },
      { name: "叉车检验记录.pdf", sizeText: "1.12MB" },
      { name: "事故调查组会议纪要.docx", sizeText: "0.56MB" }
    ],
    updateBy: "张明",
    updateTime: "2026-05-12 16:20:00"
  },
  {
    id: "aa-002",
    incidentUnit: "安全生产管理部",
    accidentName: "配电室线路短路冒烟事故档案",
    accidentLocation: "2号厂房配电室",
    occurTime: "2026-05-08 14:20:00",
    accidentLevel: "一般事故",
    eventTypes: ["触电", "火灾"],
    safetyReportFile: {
      name: "配电室线路短路冒烟事故调查报告.pdf",
      sizeText: "1.88MB"
    },
    archiveFiles: [
      { name: "配电室现场照片.jpg", sizeText: "4.50MB" },
      { name: "电缆更换验收单.pdf", sizeText: "0.72MB" },
      { name: "电气巡检记录.xlsx", sizeText: "0.38MB" }
    ],
    updateBy: "李华",
    updateTime: "2026-05-09 10:15:00"
  }
];
