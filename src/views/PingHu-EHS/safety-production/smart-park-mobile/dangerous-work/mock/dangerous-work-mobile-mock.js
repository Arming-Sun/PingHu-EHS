import {
  PRIMARY_TAB_LIST,
  STATUS_TAB_LIST
} from "../../../work-management/dangerous-work/mock/dangerous-work-mock";

export {
  PRIMARY_TAB_LIST,
  STATUS_TAB_LIST,
  WORK_TYPE_OPTIONS,
  WORK_LEVEL_OPTIONS,
  WORK_PROGRESS_STYLE,
  getWorkProgressStyle,
  loadWorkList,
  getWorkById,
  addWork,
  removeWork
} from "../../../work-management/dangerous-work/mock/dangerous-work-mock";

/** 作业进度筛选项（作业状态） */
export const WORK_PROGRESS_OPTIONS = [
  { label: "全部状态", value: "" },
  { label: "申请中", value: "申请中" },
  { label: "审批中", value: "审批中" },
  { label: "待评估", value: "待评估" },
  { label: "作业中", value: "作业中" },
  { label: "待验收", value: "待验收" },
  { label: "已完成", value: "已完成" },
  { label: "已作废", value: "已作废" }
];

/** 关联作业票候选项 */
export const LINKED_TICKET_OPTIONS = [
  "FBZY20260512001",
  "WX20260512001",
  "WX20260518002"
];

/**
 * 统计一级 Tab 数量
 * @param {Array} allData - 全量数据
 */
export function countByPrimaryTab(allData) {
  const counts = {};
  PRIMARY_TAB_LIST.forEach(tab => {
    counts[tab.key] =
      tab.key === "all"
        ? allData.length
        : allData.filter(item => item.primaryTab === tab.key).length;
  });
  return counts;
}

/**
 * 统计状态 Tab 数量
 * @param {Array} allData - 全量数据
 * @param {string} primaryTab - 一级 Tab
 */
export function countByStatusTab(allData, primaryTab) {
  const base = allData.filter(
    item => primaryTab === "all" || item.primaryTab === primaryTab
  );
  const counts = {};
  STATUS_TAB_LIST.forEach(tab => {
    counts[tab.key] = base.filter(item => item.statusTab === tab.key).length;
  });
  return counts;
}

/**
 * 筛选移动端危险作业列表
 * @param {Array} allData - 全量数据
 * @param {Object} params - 筛选参数
 */
export function filterMobileWorkList(allData, params = {}) {
  const {
    primaryTab = "involved",
    statusTab = "inProgress",
    keyword = "",
    workProgress = ""
  } = params;
  const kw = (keyword || "").trim().toLowerCase();

  return allData.filter(row => {
    const matchPrimary = primaryTab === "all" || row.primaryTab === primaryTab;
    const matchStatus = row.statusTab === statusTab;
    const matchProgress = !workProgress || row.workProgress === workProgress;
    const fields = [
      row.ticketNo,
      row.workType,
      row.workContent,
      row.chargePerson,
      row.workUnit,
      row.supervisor,
      row.workLocation
    ];
    const matchKw =
      !kw ||
      fields.some(v =>
        String(v || "")
          .toLowerCase()
          .includes(kw)
      );
    return matchPrimary && matchStatus && matchProgress && matchKw;
  });
}
