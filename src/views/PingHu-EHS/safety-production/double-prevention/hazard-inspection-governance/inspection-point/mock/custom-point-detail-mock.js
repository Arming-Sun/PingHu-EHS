import { MOCK_CUSTOM_POINT_LIST } from "../../mock/inspection-point-mock";

const BASE_CHECK_SHEETS = [
  {
    sheetCode: "JCB-2026-0001",
    sheetName: "储罐区日常安全检查表",
    sheetType: "日常检查",
    itemCount: 12
  },
  {
    sheetCode: "JCB-2026-0004",
    sheetName: "消防设施设备检查表",
    sheetType: "季节性检查",
    itemCount: 22
  },
  {
    sheetCode: "JCB-2026-0002",
    sheetName: "配电间电气专项检查表",
    sheetType: "专项检查",
    itemCount: 18
  }
];

const BASE_CHECK_ITEMS = [
  {
    itemName: "消防安全管理",
    contents: [
      {
        checkContent: "消防通道畅通，无杂物堆放",
        checkStandard: "通道宽度符合消防规范，无堵塞物"
      },
      {
        checkContent: "灭火器配置齐全且在有效期内",
        checkStandard: "灭火器数量、位置符合配置标准，压力表指针在绿区"
      }
    ]
  },
  {
    itemName: "作业环境",
    contents: [
      {
        checkContent: "安全警示标识清晰可见",
        checkStandard: "标识无脱落、褪色，内容清晰可辨"
      }
    ]
  }
];

const BASE_INSPECT_RECORDS = [
  {
    taskCode: "ZDRW-2026-0101",
    planName: "每日油管系统巡查",
    inspector: "张伟",
    inspectTime: "2026-05-19 09:00:00",
    taskStatus: "已完成",
    foundHazardCount: 0
  },
  {
    taskCode: "ZDRW-2026-0098",
    planName: "每日油管系统巡查",
    inspector: "张伟",
    inspectTime: "2026-05-18 09:00:00",
    taskStatus: "已完成",
    foundHazardCount: 1
  }
];

const RELATED_RISK_MAP = {
  FXD009: "1号仓库叉车作业区",
  FXD012: "总配电房",
  FXD020: "液氨装卸站"
};

/**
 * 生成关联检查表（含检查项预览）
 * @param {number} count - 数量
 */
function buildCheckSheets(count) {
  const total = Math.max(count || 1, 1);
  const list = [];
  for (let i = 0; i < total; i += 1) {
    const base = BASE_CHECK_SHEETS[i % BASE_CHECK_SHEETS.length];
    const checkItems = BASE_CHECK_ITEMS.map((item, idx) => ({
      id: `item-${i}-${idx}`,
      itemName: item.itemName,
      contentCount: item.contents.length,
      contents: item.contents.map((c, cIdx) => ({
        id: `content-${i}-${idx}-${cIdx}`,
        ...c
      }))
    }));
    list.push({
      id: `sheet-${i + 1}`,
      ...base,
      checkItems,
      contentCount: checkItems.reduce((sum, it) => sum + it.contentCount, 0)
    });
  }
  return list;
}

/**
 * 根据 ID 获取自定义巡检点详情
 * @param {string} id - 巡检点 ID
 */
export function getCustomPointDetailById(id) {
  const point = MOCK_CUSTOM_POINT_LIST.find(
    item => String(item.id) === String(id)
  );
  if (!point) {
    return null;
  }

  const checkSheets = buildCheckSheets(point.checkSheetCount);
  const totalCheckItems = checkSheets.reduce(
    (sum, s) => sum + (s.itemCount || 0),
    0
  );
  const relatedRiskCode = point.pointName.includes("实验室") ? "FXD020" : "";
  const relatedRiskName = relatedRiskCode
    ? RELATED_RISK_MAP[relatedRiskCode] || ""
    : "";

  return {
    ...point,
    pointSource: point.pointSource || "自定义添加",
    keySiteLabel: point.keySite ? "是" : "否",
    relatedRiskCode: relatedRiskCode || "--",
    relatedRiskName: relatedRiskName || "--",
    createBy: point.pointLeader,
    updateTime: "2026-05-18 16:00:00",
    pointDesc:
      point.pointDesc ||
      `自定义巡检点，用于${point.inspectFrequency ||
        "定期"}现场巡查，已关联 ${point.checkSheetCount || 0} 份检查表。`,
    checkSheets,
    totalCheckItems,
    inspectRecords: BASE_INSPECT_RECORDS.map((r, idx) => ({
      id: `record-${idx + 1}`,
      ...r,
      pointName: point.pointName
    }))
  };
}
