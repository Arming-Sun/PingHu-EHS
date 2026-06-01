import { MOCK_INSPECTION_TASKS } from "../../mock/my-tasks-mock";

/** 管控措施类型 */
const MEASURE_TYPES = [
  "管理措施",
  "工程技术措施",
  "教育培训",
  "个体防护",
  "应急措施"
];

const BASE_CHECK_ITEMS = [
  {
    checkContent: "配电柜门锁完好，柜门关闭",
    checkStandard: "柜门应关闭并上锁，无破损变形"
  },
  {
    checkContent: "电缆绝缘层无破损、老化",
    checkStandard: "绝缘层完整，无裸露导体"
  },
  {
    checkContent: "接地线连接可靠",
    checkStandard: "接地线连接牢固，接地电阻符合要求"
  },
  {
    checkContent: "灭火器配置齐全且在有效期内",
    checkStandard: "灭火器数量、位置符合配置标准，压力表指针在绿区"
  },
  {
    checkContent: "安全警示标识清晰可见",
    checkStandard: "标识无脱落、褪色，内容清晰可辨"
  },
  {
    checkContent: "应急照明设施正常",
    checkStandard: "应急灯能正常点亮，持续照明时间符合要求"
  }
];

const BASE_HAZARD_SOURCES = [
  { hazardSourceName: "触电", accidentType: "触电" },
  { hazardSourceName: "火灾", accidentType: "火灾" },
  { hazardSourceName: "机械伤害", accidentType: "机械伤害" }
];

const BASE_POINTS = [
  {
    pointName: "1号配电柜",
    riskPointName: "配电室低压配电柜",
    riskLevel: "一般风险"
  },
  {
    pointName: "2号配电柜",
    riskPointName: "配电室低压配电柜",
    riskLevel: "一般风险"
  },
  { pointName: "电缆沟", riskPointName: "配电室电缆沟", riskLevel: "低风险" },
  {
    pointName: "应急照明",
    riskPointName: "配电室应急照明",
    riskLevel: "低风险"
  },
  {
    pointName: "灭火器配置点",
    riskPointName: "配电室消防设施",
    riskLevel: "一般风险"
  }
];

let checkItemIdSeq = 1;

/**
 * 生成检查项列表
 * @param {number} count - 数量
 */
function buildCheckItems(count) {
  const list = [];
  for (let i = 0; i < count; i += 1) {
    const base = BASE_CHECK_ITEMS[i % BASE_CHECK_ITEMS.length];
    list.push({
      id: `check-${checkItemIdSeq++}`,
      checkContent: base.checkContent,
      checkStandard: base.checkStandard,
      result: "",
      reported: false,
      hazardCode: ""
    });
  }
  return list;
}

/**
 * 生成危险源及管控措施检查数据
 */
function buildHazardSources() {
  return BASE_HAZARD_SOURCES.map((src, srcIdx) => {
    const measures = MEASURE_TYPES.slice(0, srcIdx === 0 ? 3 : 2).map(
      (type, mIdx) => ({
        id: `measure-${srcIdx}-${mIdx}`,
        measureType: type,
        measureContent: `${type}：针对${src.hazardSourceName}的管控要求落实检查`,
        checkItems: buildCheckItems(2)
      })
    );
    return {
      id: `hazard-${srcIdx}`,
      ...src,
      measures
    };
  });
}

/**
 * 生成巡检点列表
 * @param {number} count - 点位数量
 */
function buildInspectionPoints(count) {
  const total = Math.max(count, 1);
  const list = [];
  for (let i = 0; i < total; i += 1) {
    const base = BASE_POINTS[i % BASE_POINTS.length];
    list.push({
      id: `point-${i + 1}`,
      index: i + 1,
      pointName: base.pointName,
      riskPointName: base.riskPointName,
      riskLevel: base.riskLevel,
      status: "待排查",
      hazardSources: buildHazardSources()
    });
  }
  return list;
}

/**
 * 统计任务检查进度
 * @param {Array} points - 巡检点列表
 */
export function calcTaskProgress(points) {
  let totalItems = 0;
  let checkedItems = 0;
  let unqualifiedItems = 0;
  let reportedCount = 0;

  points.forEach(point => {
    (point.hazardSources || []).forEach(hs => {
      (hs.measures || []).forEach(m => {
        (m.checkItems || []).forEach(item => {
          totalItems += 1;
          if (item.result === "yes" || item.result === "no") {
            checkedItems += 1;
          }
          if (item.result === "no") {
            unqualifiedItems += 1;
          }
          if (item.reported) {
            reportedCount += 1;
          }
        });
      });
    });
    const pointDone = isPointCompleted(point);
    if (pointDone) {
      point.status = "已排查";
    }
  });

  return { totalItems, checkedItems, unqualifiedItems, reportedCount };
}

/**
 * 判断巡检点是否已完成检查
 * @param {Object} point - 巡检点
 */
export function isPointCompleted(point) {
  let hasItems = false;
  let allDone = true;
  (point.hazardSources || []).forEach(hs => {
    (hs.measures || []).forEach(m => {
      (m.checkItems || []).forEach(item => {
        hasItems = true;
        if (!item.result) {
          allDone = false;
        }
        if (item.result === "no" && !item.reported) {
          allDone = false;
        }
      });
    });
  });
  return hasItems && allDone;
}

/**
 * 根据任务 ID 获取执行排查数据
 * @param {string} id - 任务 ID
 */
export function getExecuteInspectionTaskById(id) {
  const task = MOCK_INSPECTION_TASKS.find(
    item => String(item.id) === String(id)
  );
  if (!task) {
    return null;
  }

  const points = buildInspectionPoints(task.pointCount || 3);
  const currentPointIndex = Math.min(
    Math.max((task.currentPointIndex || 1) - 1, 0),
    points.length - 1
  );

  if (task.taskStatus === "执行中" && points[currentPointIndex]) {
    points.slice(0, currentPointIndex).forEach(p => {
      p.status = "已排查";
    });
  }

  const progress = calcTaskProgress(points);

  return {
    ...task,
    inspectionPoints: points,
    currentPointIndex,
    progress
  };
}
