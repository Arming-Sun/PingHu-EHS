import { MOCK_RISK_POINT_LIST } from "../../mock/inspection-point-mock";

const MEASURE_TYPES = [
  "管理措施",
  "工程技术措施",
  "教育培训",
  "个体防护",
  "应急措施"
];

const BASE_HAZARD_SOURCES = [
  {
    hazardSourceName: "触电",
    accidentType: "触电",
    riskLevel: "一般风险",
    measures: [
      {
        measureType: "管理措施",
        measureContent: "严格执行停送电作业票制度，作业前验电"
      },
      {
        measureType: "工程技术措施",
        measureContent: "配电柜设置漏电保护，电缆穿管保护"
      },
      {
        measureType: "个体防护",
        measureContent: "电工持证上岗，穿戴绝缘防护用品"
      }
    ]
  },
  {
    hazardSourceName: "火灾",
    accidentType: "火灾",
    riskLevel: "较大风险",
    measures: [
      { measureType: "管理措施", measureContent: "严禁在配电区域堆放易燃物品" },
      { measureType: "工程技术措施", measureContent: "配置符合要求的灭火器材" },
      { measureType: "应急措施", measureContent: "制定火灾应急预案并定期演练" }
    ]
  },
  {
    hazardSourceName: "机械伤害",
    accidentType: "机械伤害",
    riskLevel: "一般风险",
    measures: [
      {
        measureType: "工程技术措施",
        measureContent: "传动部位安装防护罩并固定牢靠"
      },
      { measureType: "教育培训", measureContent: "操作人员安全培训并考核合格" }
    ]
  }
];

const BASE_CHECK_SHEETS = [
  {
    sheetCode: "JCB-2026-0001",
    sheetName: "配电间电气专项检查表",
    sheetType: "专项检查",
    itemCount: 18
  },
  {
    sheetCode: "JCB-2026-0005",
    sheetName: "消防设施检查表",
    sheetType: "日常检查",
    itemCount: 12
  }
];

/**
 * 生成危险源及管控措施
 * @param {number} measureCount - 管控措施总数参考
 */
function buildHazardSources(measureCount) {
  const list = [];
  const sourceCount = Math.min(Math.ceil((measureCount || 8) / 3), 3);
  for (let i = 0; i < sourceCount; i += 1) {
    const base = BASE_HAZARD_SOURCES[i % BASE_HAZARD_SOURCES.length];
    list.push({
      id: `hs-${i + 1}`,
      index: i + 1,
      hazardSourceName: base.hazardSourceName,
      accidentType: base.accidentType,
      riskLevel: base.riskLevel,
      measureCount: base.measures.length,
      measures: base.measures.map((m, idx) => ({
        id: `m-${i + 1}-${idx + 1}`,
        ...m
      }))
    });
  }
  return list;
}

/**
 * 生成关联检查表
 * @param {number} count - 数量
 */
function buildCheckSheets(count) {
  const total = Math.max(count || 1, 1);
  const list = [];
  for (let i = 0; i < total; i += 1) {
    const base = BASE_CHECK_SHEETS[i % BASE_CHECK_SHEETS.length];
    list.push({
      id: `sheet-${i + 1}`,
      ...base
    });
  }
  return list;
}

/**
 * 根据 ID 获取风险点位详情
 * @param {string} id - 巡检点 ID
 */
export function getRiskPointDetailById(id) {
  const point = MOCK_RISK_POINT_LIST.find(
    item => String(item.id) === String(id)
  );
  if (!point) {
    return null;
  }

  const hazardSources = buildHazardSources(point.measureCount);
  const hazardCount = hazardSources.length;
  const actualMeasureCount = hazardSources.reduce(
    (sum, hs) => sum + (hs.measures ? hs.measures.length : 0),
    0
  );
  const checkSheets = buildCheckSheets(point.checkSheetCount);

  return {
    ...point,
    pointTypeLabel: point.pointType,
    keySiteLabel: point.keySite ? "是" : "否",
    hazardCount,
    actualMeasureCount,
    syncTime: point.syncTime || "2026-05-16 08:00:00",
    createTime: point.syncTime || "2026-05-16 08:00:00",
    updateTime: "2026-05-18 14:30:00",
    pointDesc: `本巡检点由风险点「${point.sourceRiskCode}」同步生成，用于${point.inspectFrequency}风险排查。`,
    hazardSources,
    checkSheets
  };
}
