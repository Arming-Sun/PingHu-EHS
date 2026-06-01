/** 事故报告 - 页签 */
export const ACCIDENT_REPORT_TAB_LIST = [
  { key: "nearMiss", label: "未遂事件管理" },
  { key: "safety", label: "安全生产事故" }
];

/** 审批状态 */
export const APPROVAL_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: "草稿", value: "草稿" },
  { label: "待审批", value: "待审批" },
  { label: "审批中", value: "审批中" },
  { label: "已通过", value: "已通过" },
  { label: "已驳回", value: "已驳回" }
];

/** 审批状态标签样式 */
export const APPROVAL_STATUS_STYLE = {
  草稿: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  待审批: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  审批中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  已通过: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  已驳回: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" }
};

/**
 * 获取审批状态标签样式
 * @param {string} status - 审批状态
 */
export function getApprovalStatusStyle(status) {
  const style = APPROVAL_STATUS_STYLE[status];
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
 * 事故报告 mock 列表
 * reportType: nearMiss-未遂事件 | safety-安全生产事故
 */
export const MOCK_ACCIDENT_REPORT_LIST = [
  {
    id: "ar-001",
    reportType: "safety",
    orgName: "平湖园区运营部",
    eventName: "3号车间叉车碰撞轻伤事故报告",
    occurTime: "2026-05-10 09:35:00",
    eventType: "车辆伤害",
    occurParty: "承租方A公司",
    totalLoss: "12.5万元",
    approvalStatus: "审批中"
  },
  {
    id: "ar-002",
    reportType: "safety",
    orgName: "安全生产管理部",
    eventName: "配电室线路短路冒烟事故报告",
    occurTime: "2026-05-08 14:20:00",
    eventType: "触电",
    occurParty: "园区运营方",
    totalLoss: "3.2万元",
    approvalStatus: "已通过"
  },
  {
    id: "ar-003",
    reportType: "safety",
    orgName: "设备保障部",
    eventName: "起重吊装钢丝绳断股事故报告",
    occurTime: "2026-04-28 08:55:00",
    eventType: "起重伤害",
    occurParty: "园区运营方",
    totalLoss: "0.8万元",
    approvalStatus: "待审批"
  },
  {
    id: "ar-004",
    reportType: "safety",
    orgName: "后勤服务部",
    eventName: "食堂厨房油锅起火事故报告",
    occurTime: "2026-04-25 12:30:00",
    eventType: "火灾",
    occurParty: "餐饮服务商",
    totalLoss: "5.6万元",
    approvalStatus: "已驳回"
  },
  {
    id: "ar-005",
    reportType: "nearMiss",
    orgName: "承租方B公司",
    eventName: "高处作业未系安全带险情报告",
    occurTime: "2026-05-06 11:10:00",
    eventType: "高处坠落",
    occurParty: "承租方B公司",
    totalLoss: "0元",
    approvalStatus: "已通过"
  },
  {
    id: "ar-006",
    reportType: "nearMiss",
    orgName: "危化品管理部",
    eventName: "化学品少量泄漏未遂事件报告",
    occurTime: "2026-05-03 16:45:00",
    eventType: "其他",
    occurParty: "承租方C公司",
    totalLoss: "0.5万元",
    approvalStatus: "草稿"
  },
  {
    id: "ar-007",
    reportType: "nearMiss",
    orgName: "仓储物流部",
    eventName: "叉车超速行驶险情报告",
    occurTime: "2026-04-20 10:15:00",
    eventType: "车辆伤害",
    occurParty: "承租方A公司",
    totalLoss: "0元",
    approvalStatus: "审批中"
  }
];

export const ACCIDENT_REPORT_STORAGE_KEY = "ph_ehs_accident_report_list";

/**
 * 加载事故报告列表
 */
export function loadReportList() {
  try {
    const raw = localStorage.getItem(ACCIDENT_REPORT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("读取事故报告缓存失败", err);
  }
  return MOCK_ACCIDENT_REPORT_LIST.map(item => ({ ...item }));
}

/**
 * 保存事故报告列表
 * @param {Array} list - 列表数据
 */
export function saveReportList(list) {
  localStorage.setItem(ACCIDENT_REPORT_STORAGE_KEY, JSON.stringify(list));
}

/**
 * 根据 ID 获取报告
 * @param {string} id - 报告 ID
 */
export function getReportById(id) {
  return loadReportList().find(item => String(item.id) === String(id)) || null;
}
