import {
  loadReportList,
  saveReportList
} from "../../accident-report/mock/accident-report-mock";

/** 审批页签 */
export const APPROVAL_TAB_LIST = [
  { key: "pending", label: "待我审批" },
  { key: "done", label: "我已审批" },
  { key: "all", label: "全部" }
];

/** 报告类型 */
export const REPORT_TYPE_FILTER_OPTIONS = [
  { label: "全部", value: "" },
  { label: "安全生产事故", value: "safety" },
  { label: "未遂事件", value: "nearMiss" }
];

const REPORT_TYPE_LABEL = {
  safety: "安全生产事故",
  nearMiss: "未遂事件"
};

const CURRENT_NODE_MAP = {
  待审批: "部门负责人审批",
  审批中: "安全管理部门审批",
  已通过: "审批完成",
  已驳回: "已驳回",
  草稿: "--"
};

/**
 * 获取当前审批节点名称
 * @param {string} status - 审批状态
 */
export function getCurrentApprovalNode(status) {
  return CURRENT_NODE_MAP[status] || "--";
}

/**
 * 是否待审批状态
 * @param {string} status - 审批状态
 */
export function isPendingApproval(status) {
  return status === "待审批" || status === "审批中";
}

/**
 * 构建审批列表项
 * @param {Object} item - 原始报告
 */
function enrichApprovalItem(item) {
  const num = String(item.id).replace("ar-", "");
  const reportCode =
    item.reportType === "nearMiss"
      ? `WS-2026-${String(num).padStart(4, "0")}`
      : `SG-2026-${String(num).padStart(4, "0")}`;
  return {
    ...item,
    reportCode,
    reportTypeLabel: REPORT_TYPE_LABEL[item.reportType] || item.reportType,
    reporter: item.reporter || "张三",
    reporterDept: item.reporterDept || item.orgName,
    reportTime: item.reportTime || item.occurTime,
    currentNode: getCurrentApprovalNode(item.approvalStatus)
  };
}

/**
 * 获取审批列表
 */
export function getApprovalList() {
  return loadReportList()
    .filter(item => item.approvalStatus !== "草稿")
    .map(enrichApprovalItem);
}

/**
 * 按页签筛选
 * @param {Array} list - 列表
 * @param {string} tabKey - 页签
 */
export function filterByApprovalTab(list, tabKey) {
  if (tabKey === "pending") {
    return list.filter(item => isPendingApproval(item.approvalStatus));
  }
  if (tabKey === "done") {
    return list.filter(item =>
      ["已通过", "已驳回"].includes(item.approvalStatus)
    );
  }
  return list;
}

/**
 * 审批统计
 * @param {Array} list - 列表
 */
export function calcApprovalStat(list) {
  const pending = list.filter(item => isPendingApproval(item.approvalStatus))
    .length;
  const done = list.filter(item =>
    ["已通过", "已驳回"].includes(item.approvalStatus)
  ).length;
  return {
    pending,
    done,
    total: list.length
  };
}

/**
 * 提交审批结果
 * @param {string} id - 报告 ID
 * @param {Object} payload - 审批结果
 */
export function submitApprovalResult(id, payload) {
  const { result, remark } = payload;
  const list = loadReportList();
  const idx = list.findIndex(item => String(item.id) === String(id));
  if (idx < 0) {
    return false;
  }
  const row = list[idx];
  let nextStatus = row.approvalStatus;
  if (result === "reject") {
    nextStatus = "已驳回";
  } else if (row.approvalStatus === "待审批") {
    nextStatus = "审批中";
  } else if (row.approvalStatus === "审批中") {
    nextStatus = "已通过";
  }
  list[idx] = {
    ...row,
    approvalStatus: nextStatus,
    lastApprovalRemark: remark,
    lastApprovalTime: formatNowTime()
  };
  saveReportList(list);
  return true;
}

/**
 * 格式化当前时间
 */
function formatNowTime() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  return `${y}-${m}-${day} ${h}:${min}:${s}`;
}
