import {
  MOCK_CUSTOM_PLAN_LIST,
  CUSTOM_PLAN_STATUS_STYLE
} from "./hazard-inspection-plan-mock";
import {
  CHECK_SHEET_OPTIONS,
  PATROL_POINT_OPTIONS
} from "./custom-plan-add-mock";

/** 任务状态样式 */
export const TASK_STATUS_STYLE = {
  待执行: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  执行中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  已完成: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  已逾期: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" }
};

const FREQUENCY_TYPE_MAP = {
  不重复: "none",
  每日: "repeat",
  每周: "repeat",
  每月: "repeat"
};

const BASE_PATROL_POINTS = [
  {
    pointName: "储罐区东门入口",
    checkSheetName: "储罐区日常安全检查表",
    checkItemCount: 12
  },
  {
    pointName: "配电柜A区",
    checkSheetName: "电气设备专项检查表",
    checkItemCount: 8
  },
  {
    pointName: "装卸台1号位",
    checkSheetName: "危化品储存检查表",
    checkItemCount: 10
  },
  {
    pointName: "通风柜操作区",
    checkSheetName: "实验室安全巡查表",
    checkItemCount: 6
  },
  {
    pointName: "消防泵房",
    checkSheetName: "消防设施检查表",
    checkItemCount: 9
  },
  {
    pointName: "锅炉燃烧器平台",
    checkSheetName: "特种设备运行检查表",
    checkItemCount: 7
  }
];

const BASE_TASK_RECORDS = [
  {
    taskCode: "ZDRW-2026-0001",
    planInspectTime: "2026-05-20 09:00:00",
    taskStatus: "待执行",
    inspector: "张伟",
    pointCount: 6,
    checkItemCount: 52,
    foundHazardCount: 0
  },
  {
    taskCode: "ZDRW-2026-0002",
    planInspectTime: "2026-05-19 09:00:00",
    taskStatus: "已完成",
    inspector: "张伟",
    pointCount: 6,
    checkItemCount: 52,
    foundHazardCount: 2,
    actualEndTime: "2026-05-19 11:20:00"
  },
  {
    taskCode: "ZDRW-2026-0003",
    planInspectTime: "2026-05-18 09:00:00",
    taskStatus: "已完成",
    inspector: "李强",
    pointCount: 6,
    checkItemCount: 52,
    foundHazardCount: 0,
    actualEndTime: "2026-05-18 10:05:00"
  }
];

/**
 * 生成巡查点位列表
 * @param {number} count - 点位数量
 */
function buildPatrolPoints(count) {
  const list = [];
  const total = Math.max(count, 1);
  for (let i = 0; i < total; i += 1) {
    const base = BASE_PATROL_POINTS[i % BASE_PATROL_POINTS.length];
    const pointOpt = PATROL_POINT_OPTIONS[i % PATROL_POINT_OPTIONS.length];
    const sheetOpt = CHECK_SHEET_OPTIONS[i % CHECK_SHEET_OPTIONS.length];
    list.push({
      id: `patrol-${i + 1}`,
      index: i + 1,
      pointId: pointOpt.value,
      pointName: base.pointName || pointOpt.label,
      checkSheetId: sheetOpt.value,
      checkSheetName: base.checkSheetName || sheetOpt.label,
      checkItemCount: base.checkItemCount,
      location: `${pointOpt.label}区域`
    });
  }
  return list;
}

/**
 * 生成下发任务记录
 * @param {Object} plan - 计划数据
 */
function buildTaskRecords(plan) {
  const count = plan.issuedTaskCount || 0;
  if (count <= 0) {
    return [];
  }
  return BASE_TASK_RECORDS.slice(
    0,
    Math.min(count, BASE_TASK_RECORDS.length)
  ).map((item, idx) => ({
    id: `task-${idx + 1}`,
    ...item,
    planName: plan.planName,
    pointCount: plan.pointCount,
    inspector: plan.personInCharge || item.inspector
  }));
}

/**
 * 根据计划 ID 获取自定义点位排查详情
 * @param {string} id - 计划 ID
 */
export function getCustomPlanDetailById(id) {
  const plan = MOCK_CUSTOM_PLAN_LIST.find(
    item => String(item.id) === String(id)
  );
  if (!plan) {
    return null;
  }

  const numId = String(plan.id).replace("custom-", "");
  const patrolPoints = buildPatrolPoints(plan.pointCount || 1);
  const checkItemCount = patrolPoints.reduce(
    (sum, p) => sum + (p.checkItemCount || 0),
    0
  );
  const taskRecords = buildTaskRecords(plan);
  const completedTaskCount = taskRecords.filter(
    item => item.taskStatus === "已完成"
  ).length;
  const frequencyType = FREQUENCY_TYPE_MAP[plan.frequency] || "repeat";
  const groupType = plan.pointCount > 3 ? "group" : "none";

  return {
    ...plan,
    planCode: `ZDJH-2026-${String(numId).padStart(4, "0")}`,
    inspectSubType: "自定义点位排查",
    planTimeRange: plan.planTimeRange || `${plan.startDate} ~ ${plan.endDate}`,
    frequencyType,
    frequencyTypeLabel: frequencyType === "none" ? "不重复" : "重复",
    groupType,
    groupTypeLabel: groupType === "group" ? "分组" : "不分组",
    requirements:
      "按照检查表逐项排查，发现隐患及时上报并记录；重点检查设备运行状态、消防设施及应急通道畅通情况。",
    planMaker: plan.personInCharge,
    createBy: plan.personInCharge,
    createTime: `${plan.startDate} 08:30:00`,
    checkItemCount,
    completedTaskCount,
    pendingTaskCount: (plan.issuedTaskCount || 0) - completedTaskCount,
    lastTaskTime: taskRecords[0] ? taskRecords[0].planInspectTime : "--",
    patrolPoints,
    taskRecords
  };
}

export { CUSTOM_PLAN_STATUS_STYLE };
