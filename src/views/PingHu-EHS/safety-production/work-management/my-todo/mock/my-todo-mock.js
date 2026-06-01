/** 我的待办 - 标签页配置 */
export const TODO_TAB_LIST = [
  { key: "approval", label: "作业审批" },
  { key: "riskAssessment", label: "风险评估" },
  { key: "safetyMeasure", label: "安全措施" },
  { key: "fieldImplementation", label: "现场实施" },
  { key: "acceptanceApproval", label: "验收审批" }
];

/** 待办类型对应处理路由 */
export const TODO_HANDLE_ROUTE_MAP = {
  approval: "PingHuEhsWorkMyTodoApprovalHandle",
  riskAssessment: "PingHuEhsWorkMyTodoRiskHandle",
  safetyMeasure: "PingHuEhsWorkMyTodoSafetyHandle",
  fieldImplementation: "PingHuEhsWorkMyTodoFieldHandle",
  acceptanceApproval: "PingHuEhsWorkMyTodoAcceptanceHandle"
};

/** 操作按钮文案 */
export function getTodoActionLabel(tabType) {
  return tabType === "approval" || tabType === "acceptanceApproval"
    ? "审批"
    : "处理";
}

/** 作业类型筛选项 */
export const WORK_TYPE_OPTIONS = [
  { label: "危险作业", value: "危险作业" },
  { label: "非标作业", value: "非标作业" },
  { label: "零星小散作业", value: "零星小散作业" }
];

/** 作业进度状态标签样式 */
export const WORK_PROGRESS_STYLE = {
  待审批: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  审批中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  待评估: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  评估中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  待确认: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  实施中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  待验收: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  已完成: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" }
};

export const MY_TODO_STORAGE_KEY = "ph_ehs_work_my_todo_list";

/**
 * 获取作业进度标签样式
 */
export function getWorkProgressStyle(status) {
  const style = WORK_PROGRESS_STYLE[status];
  if (!style) return {};
  return {
    color: style.color,
    backgroundColor: style.bg,
    borderColor: style.border
  };
}

const DEFAULT_MY_TODO_LIST = [
  {
    id: "todo-001",
    tabType: "approval",
    ticketNo: "WX-2026-0512-001",
    workType: "危险作业",
    workTypeLevel: "高处作业 / 三级",
    workContent: "3号仓库东侧外墙防水修缮及脚手架搭设",
    planTime: "2026-05-20 08:00 ~ 18:00",
    chargePerson: "李强",
    workUnit: "平湖园区物业维修组",
    applicant: "王明",
    applyUnit: "园区运营部",
    workProgress: "待审批",
    applyTime: "2026-05-19 14:20"
  },
  {
    id: "todo-002",
    tabType: "approval",
    ticketNo: "FB-2026-0510-003",
    workType: "非标作业",
    workTypeLevel: "临时用电",
    workContent: "数据中心机房UPS电池更换及临时电缆敷设",
    planTime: "2026-05-21 09:00 ~ 17:00",
    chargePerson: "赵磊",
    workUnit: "信息技术部",
    applicant: "陈静",
    applyUnit: "信息技术部",
    workProgress: "审批中",
    applyTime: "2026-05-18 10:05"
  },
  {
    id: "todo-007",
    tabType: "approval",
    ticketNo: "LX-2026-0518-002",
    workType: "零星小散作业",
    workTypeLevel: "一般",
    workContent: "园区南门绿化带树木修剪",
    planTime: "2026-05-25 14:00 ~ 17:00",
    chargePerson: "钱芳",
    workUnit: "绿化养护班组",
    applicant: "钱芳",
    applyUnit: "后勤服务中心",
    workProgress: "待审批",
    applyTime: "2026-05-20 08:50"
  },
  {
    id: "todo-003",
    tabType: "riskAssessment",
    ticketNo: "WX-2026-0508-002",
    workType: "危险作业",
    workTypeLevel: "动火作业 / 二级",
    workContent: "污水处理站管道焊接维修",
    planTime: "2026-05-22 13:00 ~ 17:00",
    chargePerson: "周伟",
    workUnit: "环保设施运维单位",
    applicant: "孙浩",
    applyUnit: "安全环保部",
    workProgress: "待评估",
    applyTime: "2026-05-17 16:40"
  },
  {
    id: "todo-008",
    tabType: "riskAssessment",
    ticketNo: "WX-2026-0516-005",
    workType: "危险作业",
    workTypeLevel: "临时用电 / 二级",
    workContent: "充电桩区域电缆沟开挖及敷设",
    planTime: "2026-05-26 09:00 ~ 18:00",
    chargePerson: "冯军",
    workUnit: "电气安装班组",
    applicant: "林涛",
    applyUnit: "设备能源部",
    workProgress: "评估中",
    applyTime: "2026-05-19 17:20"
  },
  {
    id: "todo-004",
    tabType: "safetyMeasure",
    ticketNo: "LX-2026-0515-001",
    workType: "零星小散作业",
    workTypeLevel: "一般",
    workContent: "办公楼B座5层空调室外机支架加固",
    planTime: "2026-05-23 08:30 ~ 12:00",
    chargePerson: "刘洋",
    workUnit: "后勤服务中心",
    applicant: "刘洋",
    applyUnit: "后勤服务中心",
    workProgress: "待确认",
    applyTime: "2026-05-19 09:15"
  },
  {
    id: "todo-009",
    tabType: "safetyMeasure",
    ticketNo: "FB-2026-0512-002",
    workType: "非标作业",
    workTypeLevel: "高处作业",
    workContent: "展厅玻璃幕墙清洁及密封胶修补",
    planTime: "2026-05-27 08:00 ~ 12:00",
    chargePerson: "何斌",
    workUnit: "外墙维保单位",
    applicant: "宋丽",
    applyUnit: "行政部",
    workProgress: "待确认",
    applyTime: "2026-05-20 10:10"
  },
  {
    id: "todo-005",
    tabType: "fieldImplementation",
    ticketNo: "FB-2026-0505-001",
    workType: "非标作业",
    workTypeLevel: "吊装作业",
    workContent: "物流月台雨棚钢结构局部更换",
    planTime: "2026-05-24 07:00 ~ 19:00",
    chargePerson: "张鹏",
    workUnit: "物流建设施工单位",
    applicant: "黄海",
    applyUnit: "物流管理部",
    workProgress: "实施中",
    applyTime: "2026-05-16 11:30"
  },
  {
    id: "todo-006",
    tabType: "acceptanceApproval",
    ticketNo: "WX-2026-0501-004",
    workType: "危险作业",
    workTypeLevel: "受限空间 / 一级",
    workContent: "地下消防水池清淤及防腐涂装",
    planTime: "2026-05-18 08:00 ~ 16:00",
    chargePerson: "吴刚",
    workUnit: "消防维保单位",
    applicant: "郑凯",
    applyUnit: "安全环保部",
    workProgress: "待验收",
    applyTime: "2026-05-14 15:00"
  },
  {
    id: "todo-010",
    tabType: "acceptanceApproval",
    ticketNo: "WX-2026-0510-006",
    workType: "危险作业",
    workTypeLevel: "动土作业 / 三级",
    workContent: "厂区雨水管网改造开挖施工",
    planTime: "2026-05-28 07:30 ~ 2026-05-29 18:00",
    chargePerson: "唐勇",
    workUnit: "市政施工队",
    applicant: "马超",
    applyUnit: "工程管理部",
    workProgress: "待验收",
    applyTime: "2026-05-18 13:45"
  }
];

/**
 * 加载待办列表
 */
export function loadMyTodoList() {
  try {
    const raw = sessionStorage.getItem(MY_TODO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (e) {
    // ignore
  }
  return DEFAULT_MY_TODO_LIST.map(item => ({ ...item }));
}

/**
 * 保存待办列表
 */
export function saveMyTodoList(list) {
  sessionStorage.setItem(MY_TODO_STORAGE_KEY, JSON.stringify(list));
}

/**
 * 完成待办后移除
 */
export function removeMyTodoById(id) {
  const list = loadMyTodoList().filter(item => item.id !== id);
  saveMyTodoList(list);
  return list;
}

/** @deprecated 使用 loadMyTodoList */
export const MOCK_MY_TODO_LIST = DEFAULT_MY_TODO_LIST;
