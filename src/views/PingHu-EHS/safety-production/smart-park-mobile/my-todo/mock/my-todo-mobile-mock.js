export {
  TODO_TAB_LIST,
  WORK_TYPE_OPTIONS,
  WORK_PROGRESS_STYLE,
  getWorkProgressStyle,
  loadMyTodoList,
  removeMyTodoById,
  getTodoActionLabel
} from "../../../work-management/my-todo/mock/my-todo-mock";

/** 移动端待办处理路由 */
export const MOBILE_TODO_HANDLE_ROUTE_MAP = {
  approval: "PingHuEhsMobileWorkMyTodoApprovalHandle",
  riskAssessment: "PingHuEhsMobileWorkMyTodoRiskHandle",
  safetyMeasure: "PingHuEhsMobileWorkMyTodoSafetyHandle",
  fieldImplementation: "PingHuEhsMobileWorkMyTodoFieldHandle",
  acceptanceApproval: "PingHuEhsMobileWorkMyTodoAcceptanceHandle"
};

/** 移动端 Tab 顺序（按功能点描述） */
export const MOBILE_TODO_TAB_LIST = [
  { key: "riskAssessment", label: "风险评估" },
  { key: "safetyMeasure", label: "安全措施" },
  { key: "approval", label: "作业审批" },
  { key: "fieldImplementation", label: "现场实施" },
  { key: "acceptanceApproval", label: "验收审批" }
];

/**
 * 筛选移动端待办列表
 * @param {Array} allData - 全量待办
 * @param {Object} params - 筛选参数
 */
export function filterMobileTodoList(allData, params = {}) {
  const { tabType = "riskAssessment", workType = "", keyword = "" } = params;
  let list = allData.filter(item => item.tabType === tabType);
  if (workType) {
    list = list.filter(item => item.workType === workType);
  }
  const kw = (keyword || "").trim().toLowerCase();
  if (kw) {
    list = list.filter(
      item =>
        (item.workContent && item.workContent.toLowerCase().includes(kw)) ||
        (item.ticketNo && item.ticketNo.toLowerCase().includes(kw)) ||
        (item.workTypeLevel && item.workTypeLevel.toLowerCase().includes(kw))
    );
  }
  return list;
}

/**
 * 统计各 Tab 待办数量
 * @param {Array} allData - 全量待办
 */
export function countTodoByTab(allData) {
  const counts = {};
  MOBILE_TODO_TAB_LIST.forEach(tab => {
    counts[tab.key] = allData.filter(item => item.tabType === tab.key).length;
  });
  return counts;
}
