import {
  MOCK_INSPECTION_PLAN_LIST,
  PLAN_STATUS_STYLE
} from "./hazard-inspection-plan-mock";

/** 风险等级样式 */
export const RISK_LEVEL_STYLE = {
  重大风险: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  较大风险: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  一般风险: { color: "#e6c23c", bg: "#fdfce6", border: "#f5e6a3" },
  低风险: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" }
};

const BASE_INSPECTION_POINTS = [
  {
    pointName: "1号配电柜",
    riskPointName: "配电室低压配电柜",
    riskLevel: "一般风险",
    checkItemCount: 8,
    controlLevel: "岗位级",
    personInCharge: "张三"
  },
  {
    pointName: "2号配电柜",
    riskPointName: "配电室低压配电柜",
    riskLevel: "一般风险",
    checkItemCount: 6,
    controlLevel: "岗位级",
    personInCharge: "张三"
  },
  {
    pointName: "电缆沟",
    riskPointName: "配电室电缆沟",
    riskLevel: "低风险",
    checkItemCount: 5,
    controlLevel: "岗位级",
    personInCharge: "李四"
  },
  {
    pointName: "应急照明",
    riskPointName: "配电室应急照明",
    riskLevel: "低风险",
    checkItemCount: 4,
    controlLevel: "岗位级",
    personInCharge: "李四"
  },
  {
    pointName: "灭火器配置点",
    riskPointName: "配电室消防设施",
    riskLevel: "一般风险",
    checkItemCount: 7,
    controlLevel: "岗位级",
    personInCharge: "王五"
  }
];

const BASE_TASK_RECORDS = [
  {
    taskCode: "PCRW-2026-0001",
    planInspectTime: "2026-05-20 08:00:00",
    taskStatus: "待执行",
    inspector: "张三",
    pointCount: 9,
    checkItemCount: 45,
    foundHazardCount: 0
  },
  {
    taskCode: "PCRW-2026-0002",
    planInspectTime: "2026-05-19 08:00:00",
    taskStatus: "已完成",
    inspector: "张三",
    pointCount: 9,
    checkItemCount: 45,
    foundHazardCount: 1,
    actualEndTime: "2026-05-19 10:30:00"
  },
  {
    taskCode: "PCRW-2026-0003",
    planInspectTime: "2026-05-18 08:00:00",
    taskStatus: "已完成",
    inspector: "李四",
    pointCount: 9,
    checkItemCount: 45,
    foundHazardCount: 0,
    actualEndTime: "2026-05-18 09:45:00"
  }
];

const TASK_STATUS_STYLE = {
  待执行: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  执行中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  已完成: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  已逾期: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" }
};

/**
 * 生成检查点位列表
 * @param {number} count - 点位数量
 */
function buildInspectionPoints(count) {
  const list = [];
  const total = Math.max(count, 1);
  for (let i = 0; i < total; i += 1) {
    const base = BASE_INSPECTION_POINTS[i % BASE_INSPECTION_POINTS.length];
    list.push({
      id: `point-${i + 1}`,
      index: i + 1,
      ...base,
      pointName: `${base.pointName}${
        total > BASE_INSPECTION_POINTS.length ? `-${i + 1}` : ""
      }`
    });
  }
  return list;
}

/**
 * 生成下发任务记录
 * @param {Object} plan - 计划基础数据
 */
function buildTaskRecords(plan) {
  return BASE_TASK_RECORDS.map((item, idx) => ({
    id: `task-${idx + 1}`,
    ...item,
    planCode: plan.planCode,
    planName: plan.planName,
    pointCount: plan.pointCount
  }));
}

/**
 * 根据计划 ID 获取风险排查计划详情
 * @param {string} id - 计划 ID
 */
export function getRiskInspectionPlanDetailById(id) {
  const plan = MOCK_INSPECTION_PLAN_LIST.find(
    item => String(item.id) === String(id)
  );
  if (!plan) {
    return null;
  }

  const inspectionPoints = buildInspectionPoints(plan.pointCount || 5);
  const checkItemCount = inspectionPoints.reduce(
    (sum, p) => sum + (p.checkItemCount || 0),
    0
  );
  const taskRecords = buildTaskRecords(plan);
  const issuedTaskCount = taskRecords.length;
  const completedTaskCount = taskRecords.filter(
    item => item.taskStatus === "已完成"
  ).length;

  return {
    ...plan,
    inspectSubType: plan.inspectSubType || "风险排查",
    planDesc:
      "本计划基于风险辨识清单的管控层级、管控责任人自动生成，系统每日定时生成排查任务，请按期执行。",
    checkItemCount,
    issuedTaskCount,
    completedTaskCount,
    pendingTaskCount: issuedTaskCount - completedTaskCount,
    lastTaskTime: taskRecords[0] ? taskRecords[0].planInspectTime : "--",
    inspectionPoints,
    taskRecords,
    planStatusStyle: PLAN_STATUS_STYLE[plan.planStatus] || {}
  };
}

export { PLAN_STATUS_STYLE, TASK_STATUS_STYLE };
