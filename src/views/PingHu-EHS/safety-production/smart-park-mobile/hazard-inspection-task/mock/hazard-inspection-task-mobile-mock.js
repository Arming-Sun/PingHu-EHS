import { getStatusTagStyle } from "../../../double-prevention/hazard-inspection-governance/mock/hazard-governance-constants";

export { getStatusTagStyle };

/** 任务状态筛选项 */
export const TASK_STATUS_OPTIONS = [
  { label: "全部状态", value: "" },
  { label: "未开始", value: "未开始" },
  { label: "待执行", value: "待执行" },
  { label: "执行中", value: "执行中" },
  { label: "未完成", value: "未完成" },
  { label: "已完成", value: "已完成" },
  { label: "已超期", value: "已超期" }
];

/** 检查对象筛选项 */
export const INSPECT_OBJECT_OPTIONS = [
  { label: "全部对象", value: "" },
  { label: "3号车间", value: "3号车间" },
  { label: "配电室", value: "配电室" },
  { label: "危化品仓库", value: "危化品仓库" },
  { label: "物流月台", value: "物流月台" },
  { label: "研发中心", value: "研发中心" }
];

export const STORAGE_KEY = "ph_ehs_mobile_hazard_inspection_task_list";

function buildPoints(taskId, configs) {
  return configs.map((cfg, idx) => ({
    id: `${taskId}-point-${idx + 1}`,
    pointCode: cfg.pointCode || `JCD-${String(idx + 1).padStart(3, "0")}`,
    pointName: cfg.pointName,
    location: cfg.location,
    chargePerson: cfg.chargePerson || "—",
    status: cfg.status || "待排查",
    hazardCount: cfg.hazardCount != null ? cfg.hazardCount : 0,
    inspectTime: cfg.inspectTime || "",
    inspector: cfg.inspector || "",
    checkSheet: cfg.checkSheet || "日常安全检查表",
    processPhotos: cfg.processPhotos || []
  }));
}

function buildTask(base) {
  const points =
    base.inspectionPoints && base.inspectionPoints.length
      ? base.inspectionPoints.map(p => ({ ...p }))
      : buildPoints(base.id, base.pointConfigs || []);
  const inspected = points.filter(p => p.status === "已排查").length;
  return {
    ...base,
    taskName: base.taskName || base.planName,
    participants: base.participants || base.inspector,
    planStartTime:
      base.planStartTime || base.planInspectTime?.split(" ")[0] + " 08:00",
    planEndTime:
      base.planEndTime || base.planInspectTime?.split(" ")[0] + " 18:00",
    inspectionPoints: points,
    progress: {
      totalPoints: points.length,
      inspectedPoints: inspected,
      pendingPoints: points.length - inspected
    }
  };
}

const DEFAULT_LIST = [
  buildTask({
    id: "hit-001",
    taskCode: "PCRW-2026-0001",
    taskName: "145巡线组每日风险排查",
    planName: "145巡线组[岗位级]每日风险排查",
    taskType: "计划排查",
    taskStatus: "待执行",
    taskValidity: "每日",
    inspectObject: "3号车间",
    chargePerson: "张三",
    inspector: "张三、李四",
    participants: "张三、李四、王五",
    inspectMode: "顺序",
    planStartTime: "2026-05-20 08:00",
    planEndTime: "2026-05-20 18:00",
    planInspectTime: "2026-05-20 08:00:00",
    pointCount: 4,
    foundHazardCount: 0,
    pointConfigs: [
      { pointName: "1号配电柜", location: "3号车间-配电间", status: "待排查" },
      { pointName: "消防通道", location: "3号车间-东侧", status: "待排查" },
      { pointName: "应急照明", location: "3号车间-走廊", status: "待排查" },
      { pointName: "灭火器配置点", location: "3号车间-出口", status: "待排查" }
    ]
  }),
  buildTask({
    id: "hit-002",
    taskCode: "PCRW-2026-0002",
    taskName: "配电室班组每日风险排查",
    planName: "配电室[班组级]每日风险排查",
    taskType: "计划排查",
    taskStatus: "执行中",
    taskValidity: "每日",
    inspectObject: "配电室",
    chargePerson: "李四",
    inspector: "李四",
    participants: "李四、赵六",
    inspectMode: "无序",
    planStartTime: "2026-05-21 09:00",
    planEndTime: "2026-05-21 17:00",
    actualStartTime: "2026-05-21 09:15:00",
    planInspectTime: "2026-05-21 09:00:00",
    pointCount: 3,
    foundHazardCount: 1,
    pointConfigs: [
      {
        pointName: "1号配电柜",
        location: "配电室-A区",
        status: "已排查",
        hazardCount: 0,
        inspectTime: "2026-05-21 09:30",
        inspector: "李四",
        processPhotos: ["检查照片1.jpg"]
      },
      {
        pointName: "2号配电柜",
        location: "配电室-B区",
        status: "已排查",
        hazardCount: 1,
        inspectTime: "2026-05-21 10:15",
        inspector: "李四",
        processPhotos: ["检查照片2.jpg", "隐患照片1.jpg"]
      },
      { pointName: "电缆沟", location: "配电室-地下", status: "待排查" }
    ]
  }),
  buildTask({
    id: "hit-003",
    taskCode: "PCRW-2026-0003",
    taskName: "危化品仓库专项排查",
    planName: "危化品仓库专项排查",
    taskType: "专项排查",
    taskStatus: "未完成",
    taskValidity: "一次性",
    inspectObject: "危化品仓库",
    chargePerson: "王五",
    inspector: "王五",
    participants: "王五、孙七",
    inspectMode: "顺序",
    planStartTime: "2026-05-19 14:00",
    planEndTime: "2026-05-19 18:00",
    actualStartTime: "2026-05-19 14:10:00",
    planInspectTime: "2026-05-19 14:00:00",
    pointCount: 5,
    foundHazardCount: 2,
    pointConfigs: [
      {
        pointName: "装卸平台",
        location: "危化品仓库-北侧",
        status: "已排查",
        hazardCount: 1,
        inspectTime: "2026-05-19 14:30",
        inspector: "王五"
      },
      {
        pointName: "储存区A",
        location: "危化品仓库-A区",
        status: "已排查",
        hazardCount: 1,
        inspectTime: "2026-05-19 15:20",
        inspector: "王五"
      },
      { pointName: "储存区B", location: "危化品仓库-B区", status: "待排查" },
      { pointName: "通风设施", location: "危化品仓库-屋顶", status: "待排查" },
      { pointName: "应急喷淋", location: "危化品仓库-通道", status: "待排查" }
    ]
  }),
  buildTask({
    id: "hit-004",
    taskCode: "PCRW-2026-0004",
    taskName: "物流月台消防设施检查",
    planName: "物流月台消防设施检查",
    taskType: "专项排查",
    taskStatus: "未开始",
    taskValidity: "每周",
    inspectObject: "物流月台",
    chargePerson: "赵六",
    inspector: "赵六",
    participants: "赵六",
    inspectMode: "无序",
    planStartTime: "2026-05-22 08:00",
    planEndTime: "2026-05-22 12:00",
    planInspectTime: "2026-05-22 08:00:00",
    pointCount: 2,
    foundHazardCount: 0,
    pointConfigs: [
      { pointName: "月台灭火器", location: "物流月台-1号口", status: "待排查" },
      { pointName: "雨棚钢结构", location: "物流月台-雨棚", status: "待排查" }
    ]
  }),
  buildTask({
    id: "hit-005",
    taskCode: "PCRW-2026-0005",
    taskName: "研发中心实验室安全巡查",
    planName: "研发中心实验室安全巡查",
    taskType: "风险排查",
    taskStatus: "已完成",
    taskValidity: "每日",
    inspectObject: "研发中心",
    chargePerson: "孙七",
    inspector: "孙七",
    participants: "孙七、周八",
    inspectMode: "顺序",
    planStartTime: "2026-05-18 09:00",
    planEndTime: "2026-05-18 11:00",
    actualStartTime: "2026-05-18 09:05:00",
    actualEndTime: "2026-05-18 10:45:00",
    planInspectTime: "2026-05-18 09:00:00",
    pointCount: 3,
    foundHazardCount: 0,
    pointConfigs: [
      {
        pointName: "通风柜区",
        location: "研发中心-3楼",
        status: "已排查",
        hazardCount: 0,
        inspectTime: "2026-05-18 09:20",
        inspector: "孙七",
        processPhotos: ["检查照片.jpg"]
      },
      {
        pointName: "试剂柜",
        location: "研发中心-3楼",
        status: "已排查",
        hazardCount: 0,
        inspectTime: "2026-05-18 09:50",
        inspector: "孙七"
      },
      {
        pointName: "废液收集点",
        location: "研发中心-3楼",
        status: "已排查",
        hazardCount: 0,
        inspectTime: "2026-05-18 10:30",
        inspector: "孙七"
      }
    ]
  }),
  buildTask({
    id: "hit-006",
    taskCode: "PCRW-2026-0006",
    taskName: "锅炉房每周巡检",
    planName: "锅炉房每周巡检",
    taskType: "计划排查",
    taskStatus: "已超期",
    taskValidity: "每周",
    inspectObject: "3号车间",
    chargePerson: "周八",
    inspector: "周八",
    participants: "周八",
    inspectMode: "顺序",
    planStartTime: "2026-05-15 08:00",
    planEndTime: "2026-05-15 12:00",
    planInspectTime: "2026-05-15 08:00:00",
    pointCount: 2,
    foundHazardCount: 0,
    pointConfigs: [
      { pointName: "锅炉主机", location: "3号车间-锅炉房", status: "待排查" },
      { pointName: "安全阀", location: "3号车间-锅炉房", status: "待排查" }
    ]
  })
];

/**
 * 加载任务列表
 */
export function loadTaskList() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed.map(item => buildTask(item));
      }
    }
  } catch (e) {
    // ignore
  }
  return DEFAULT_LIST.map(item => buildTask({ ...item }));
}

/**
 * 保存任务列表
 * @param {Array} list - 任务列表
 */
export function saveTaskList(list) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

/**
 * 根据 ID 获取任务详情
 * @param {string} id - 任务 ID
 */
export function getTaskById(id) {
  const item = loadTaskList().find(t => String(t.id) === String(id));
  return item ? buildTask({ ...item }) : null;
}

/**
 * 更新任务
 * @param {string} id - 任务 ID
 * @param {Object} fields - 更新字段
 */
export function updateTaskById(id, fields) {
  const list = loadTaskList();
  const idx = list.findIndex(t => String(t.id) === String(id));
  if (idx > -1) {
    list[idx] = buildTask({ ...list[idx], ...fields });
    saveTaskList(list);
    return list[idx];
  }
  return null;
}

/**
 * 筛选移动端任务列表
 * @param {Array} allData - 全量数据
 * @param {Object} params - 筛选参数
 */
export function filterMobileTaskList(allData, params = {}) {
  const {
    taskStatus = "",
    inspectObject = "",
    keyword = "",
    quickStatus = ""
  } = params;
  const kw = (keyword || "").trim().toLowerCase();
  const statusFilter =
    taskStatus || (quickStatus && quickStatus !== "all" ? quickStatus : "");

  return allData.filter(row => {
    const matchStatus = !statusFilter || row.taskStatus === statusFilter;
    const matchObject = !inspectObject || row.inspectObject === inspectObject;
    const fields = [
      row.taskName,
      row.taskCode,
      row.taskType,
      row.inspectObject,
      row.chargePerson
    ];
    const matchKw =
      !kw ||
      fields.some(v =>
        String(v || "")
          .toLowerCase()
          .includes(kw)
      );
    return matchStatus && matchObject && matchKw;
  });
}

const EXTRA_STATUS_STYLE = {
  未开始: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  未完成: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" }
};

/**
 * 获取任务状态标签样式
 * @param {string} status - 任务状态
 */
export function getTaskStatusStyle(status) {
  const base = getStatusTagStyle(status);
  if (Object.keys(base).length) {
    return base;
  }
  const extra = EXTRA_STATUS_STYLE[status];
  if (!extra) {
    return {};
  }
  return {
    color: extra.color,
    backgroundColor: extra.bg,
    borderColor: extra.border
  };
}

/** 列表快捷状态 Tab */
export const QUICK_STATUS_TABS = [
  { key: "all", label: "全部" },
  { key: "待执行", label: "待执行" },
  { key: "执行中", label: "执行中" },
  { key: "未完成", label: "未完成" },
  { key: "已完成", label: "已完成" }
];

/**
 * 按快捷 Tab 统计数量
 * @param {Array} list - 任务列表
 */
export function countByQuickStatus(list) {
  const counts = { all: list.length };
  QUICK_STATUS_TABS.forEach(tab => {
    if (tab.key !== "all") {
      counts[tab.key] = list.filter(row => row.taskStatus === tab.key).length;
    }
  });
  return counts;
}

/**
 * 是否可扫码检查
 * @param {string} status - 任务状态
 */
export function canScanInspect(status) {
  return ["未开始", "待执行", "执行中", "未完成"].includes(status);
}

/**
 * 是否可结束任务
 * @param {string} status - 任务状态
 */
export function canEndTask(status) {
  return ["执行中", "未完成", "待执行"].includes(status);
}
