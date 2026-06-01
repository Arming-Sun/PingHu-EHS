/** 整改状态选项 */
export const RECTIFY_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: "待整改", value: "待整改" },
  { label: "整改中", value: "整改中" },
  { label: "待验收", value: "待验收" },
  { label: "已完成", value: "已完成" },
  { label: "已超期", value: "已超期" }
];

/** 整改类型选项 */
export const RECTIFY_TYPE_OPTIONS = [
  { label: "工程整改", value: "工程整改" },
  { label: "管理整改", value: "管理整改" },
  { label: "培训整改", value: "培训整改" }
];

/** 整改状态标签样式 */
export const RECTIFY_STATUS_STYLE = {
  待整改: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  整改中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  待验收: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  已完成: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  已超期: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" }
};

export const RECTIFICATION_STORAGE_KEY = "ph_ehs_rectification_measures_list";

/**
 * 获取整改状态标签样式
 * @param {string} status - 整改状态
 */
export function getRectifyStatusStyle(status) {
  const style = RECTIFY_STATUS_STYLE[status];
  if (!style) {
    return {};
  }
  return {
    color: style.color,
    backgroundColor: style.bg,
    borderColor: style.border
  };
}

/** 整改措施 mock 列表 */
export const MOCK_RECTIFICATION_MEASURES_LIST = [
  {
    id: "rm-001",
    orgName: "平湖园区运营部",
    eventName: "3号车间叉车碰撞轻伤事故",
    measureContent:
      "1. 对园区内全部叉车加装倒车声光报警及限速装置；2. 开展叉车驾驶员专项再培训与考核；3. 装卸区增设人车分流警示标识及物理隔离栏。",
    rectifyType: "工程整改",
    dutyDept: "设备保障部",
    dutyPerson: "张建国",
    acceptDept: "安全生产管理部",
    acceptPerson: "李明华",
    rectifyDeadline: "2026-06-15",
    completeTime: "",
    currentProgress: "已完成叉车声光报警安装，正在组织驾驶员再培训",
    completeStatus: "进行中",
    rectifyStatus: "整改中",
    relatedReportId: "ar-1",
    relatedReportCode: "SG-2026-0001"
  },
  {
    id: "rm-002",
    orgName: "安全生产管理部",
    eventName: "配电室线路短路冒烟事故",
    measureContent:
      "1. 更换配电室老化电缆及破损接线端子；2. 安装温度在线监测与烟雾报警联动装置；3. 修订电气巡检制度，实行双人复核与月度绝缘检测。",
    rectifyType: "管理整改",
    dutyDept: "电力运维组",
    dutyPerson: "王志强",
    acceptDept: "安全生产管理部",
    acceptPerson: "陈卫东",
    rectifyDeadline: "2026-05-20",
    completeTime: "2026-05-18",
    currentProgress: "全部整改措施已完成并通过验收",
    completeStatus: "已完成",
    rectifyStatus: "已完成",
    relatedReportId: "ar-2",
    relatedReportCode: "SG-2026-0002"
  },
  {
    id: "rm-003",
    orgName: "仓储物流部",
    eventName: "仓库货架倾倒未遂事件",
    measureContent:
      "1. 对全区货架进行稳固性排查并加固；2. 划定货物堆放限高线；3. 开展仓储安全操作培训。",
    rectifyType: "培训整改",
    dutyDept: "仓储管理部",
    dutyPerson: "赵磊",
    acceptDept: "安全生产管理部",
    acceptPerson: "李明华",
    rectifyDeadline: "2026-05-25",
    completeTime: "",
    currentProgress: "货架加固及限高标识设置已完成，待安全管理部门验收",
    completeStatus: "待验收",
    rectifyStatus: "待验收",
    relatedReportId: "ar-3",
    relatedReportCode: "WS-2026-0003"
  },
  {
    id: "rm-004",
    orgName: "平湖园区运营部",
    eventName: "高处作业未系安全带未遂事件",
    measureContent:
      "1. 高处作业区域增设安全带挂点；2. 配备全身式安全带并建立领用台账；3. 开展高处作业专项培训。",
    rectifyType: "工程整改",
    dutyDept: "设备保障部",
    dutyPerson: "张建国",
    acceptDept: "安全生产管理部",
    acceptPerson: "王芳",
    rectifyDeadline: "2026-05-10",
    completeTime: "",
    currentProgress: "挂点增设完成50%，培训尚未开展",
    completeStatus: "进行中",
    rectifyStatus: "已超期",
    relatedReportId: "ar-4",
    relatedReportCode: "WS-2026-0004"
  }
];

/**
 * 加载整改措施列表
 */
export function loadRectificationList() {
  try {
    const raw = localStorage.getItem(RECTIFICATION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed;
      }
    }
  } catch (e) {
    // ignore
  }
  return MOCK_RECTIFICATION_MEASURES_LIST.map(item => ({ ...item }));
}

/**
 * 保存整改措施列表
 * @param {Array} list - 列表数据
 */
export function saveRectificationList(list) {
  localStorage.setItem(RECTIFICATION_STORAGE_KEY, JSON.stringify(list));
}

/**
 * 根据 ID 获取列表项
 * @param {string} id - 整改措施 ID
 */
export function getRectificationById(id) {
  const list = loadRectificationList();
  return list.find(item => String(item.id) === String(id)) || null;
}

/**
 * 判断是否超期
 * @param {Object} item - 整改措施
 */
export function checkOverdue(item) {
  if (!item || item.rectifyStatus === "已完成") {
    return false;
  }
  const deadline = item.rectifyDeadline || item.completeTime;
  if (!deadline) {
    return false;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const end = new Date(String(deadline).replace(/-/g, "/"));
  end.setHours(23, 59, 59, 999);
  return today > end;
}

/**
 * 同步超期状态
 * @param {Object} item - 整改措施
 */
export function syncOverdueStatus(item) {
  if (item.rectifyStatus === "已完成" || item.rectifyStatus === "待验收") {
    return item;
  }
  if (checkOverdue(item)) {
    return { ...item, rectifyStatus: "已超期" };
  }
  return item;
}
