import { MOCK_CHECK_SHEET_LIST } from "../../mock/check-sheet-mock";

const BASE_CHECK_ITEMS = [
  {
    itemName: "消防安全管理",
    contents: [
      {
        checkContent: "消防通道畅通，无杂物堆放",
        checkStandard: "通道宽度符合消防规范，无堵塞物",
        commonHazard: "消防通道被占用、堵塞"
      },
      {
        checkContent: "灭火器配置齐全且在有效期内",
        checkStandard: "灭火器数量、位置符合配置标准，压力表指针在绿区",
        commonHazard: "灭火器过期、压力不足"
      }
    ]
  },
  {
    itemName: "电气安全",
    contents: [
      {
        checkContent: "配电柜门锁完好，柜门关闭",
        checkStandard: "柜门应关闭并上锁，无破损变形",
        commonHazard: "配电柜门未关闭、裸露带电部位"
      },
      {
        checkContent: "电缆绝缘层无破损、老化",
        checkStandard: "绝缘层完整，无裸露导体",
        commonHazard: "电缆绝缘破损、老化开裂"
      }
    ]
  },
  {
    itemName: "作业环境",
    contents: [
      {
        checkContent: "作业现场照明充足",
        checkStandard: "照度符合作业要求，应急照明正常",
        commonHazard: "照明不足、应急灯失效"
      },
      {
        checkContent: "安全警示标识清晰可见",
        checkStandard: "标识无脱落、褪色，内容清晰可辨",
        commonHazard: "安全标识缺失、模糊不清"
      }
    ]
  },
  {
    itemName: "个体防护",
    contents: [
      {
        checkContent: "作业人员正确佩戴防护用品",
        checkStandard: "按岗位配备并正确佩戴安全帽、防护手套等",
        commonHazard: "未佩戴或未正确佩戴防护用品"
      }
    ]
  },
  {
    itemName: "应急设施",
    contents: [
      {
        checkContent: "应急照明和疏散指示正常",
        checkStandard: "应急设施完好，疏散指示方向正确",
        commonHazard: "应急灯损坏、疏散指示错误"
      },
      {
        checkContent: "应急物资储备充足",
        checkStandard: "应急物资数量、品种符合预案要求",
        commonHazard: "应急物资过期、数量不足"
      }
    ]
  }
];

const RISK_POINT_NAMES = {
  FXD009: "1号仓库",
  FXD010: "2号仓库",
  FXD012: "配电间",
  FXD020: "液氨装卸站"
};

/**
 * 生成检查项列表
 * @param {number} count - 检查项数量
 */
function buildCheckItems(count) {
  const list = [];
  const total = Math.max(count, 1);
  for (let i = 0; i < total; i += 1) {
    const base = BASE_CHECK_ITEMS[i % BASE_CHECK_ITEMS.length];
    list.push({
      id: `item-${i + 1}`,
      index: i + 1,
      itemName: base.itemName,
      contentCount: base.contents.length,
      contents: base.contents.map((c, idx) => ({
        id: `content-${i + 1}-${idx + 1}`,
        ...c
      })),
      hazards: base.contents.map(c => c.commonHazard)
    });
  }
  return list;
}

/**
 * 解析关联风险点
 * @param {string} relatedStr - 关联风险点字符串
 */
function parseRelatedRiskPoints(relatedStr) {
  if (!relatedStr || !String(relatedStr).trim()) {
    return [];
  }
  return String(relatedStr)
    .split(",")
    .map(code => code.trim())
    .filter(Boolean)
    .map(code => ({
      riskPointCode: code,
      riskPointName: RISK_POINT_NAMES[code] || code,
      riskLevel: "一般风险"
    }));
}

/**
 * 根据 ID 获取检查表详情
 * @param {string} id - 检查表 ID
 */
export function getCheckSheetDetailById(id) {
  const sheet = MOCK_CHECK_SHEET_LIST.find(
    item => String(item.id) === String(id)
  );
  if (!sheet) {
    return null;
  }

  const checkItems = buildCheckItems(sheet.itemCount || 5);
  const contentCount = checkItems.reduce(
    (sum, item) => sum + (item.contents ? item.contents.length : 0),
    0
  );
  const relatedRiskPointList = parseRelatedRiskPoints(sheet.relatedRiskPoints);

  return {
    ...sheet,
    sheetDesc:
      sheet.createType === "自动生成"
        ? "本检查表由风险辨识管控措施自动生成，随管控措施变更同步更新。"
        : "本检查表为手动创建，可根据实际需要维护检查项及检查内容。",
    contentCount,
    relatedRiskPointList,
    relatedRiskPointCount: relatedRiskPointList.length,
    checkItems,
    versionHistory: [
      {
        version: sheet.version,
        updateTime: sheet.updateTime,
        operator: sheet.creator,
        remark: "当前版本"
      },
      {
        version: Math.max((sheet.version || 1) - 1, 1),
        updateTime: "2026-05-10 11:00:00",
        operator: sheet.creator,
        remark: "调整检查标准描述"
      }
    ].filter((v, idx, arr) => idx === 0 || v.version !== arr[0].version)
  };
}
