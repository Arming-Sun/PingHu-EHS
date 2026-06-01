/** 风险评价方法 */
export const EVALUATION_METHOD_OPTIONS = [
  {
    label: "作业条件危险性分析方法-LEC",
    value: "LEC"
  },
  {
    label: "风险矩阵分析方法-LS",
    value: "LS"
  }
];

/** 风险等级 */
export const RISK_LEVEL_OPTIONS = [
  { label: "重大风险", value: "重大风险", color: "#f56c6c", bg: "#fef0f0" },
  { label: "较大风险", value: "较大风险", color: "#e6a23c", bg: "#fdf6ec" },
  { label: "一般风险", value: "一般风险", color: "#e6c23c", bg: "#fdfce6" },
  { label: "低风险", value: "低风险", color: "#409eff", bg: "#ecf5ff" }
];

/** 辨识状态 */
export const IDENTIFICATION_STATUS_OPTIONS = [
  { label: "已辨识", value: "已辨识" },
  { label: "未辨识", value: "未辨识" }
];

/** 风险点类型（枚举字典） */
export const RISK_POINT_TYPE_OPTIONS = [
  { label: "岗位/场所", value: "岗位/场所" },
  { label: "设备设施", value: "设备设施" },
  { label: "作业活动", value: "作业活动" }
];

/** 节点类型 */
export const NODE_TYPE = {
  AREA: "area",
  UNIT: "unit"
};

/** 所属位置 mock（空间位置树） */
export const LOCATION_TREE_OPTIONS = [
  {
    value: "group",
    label: "万筑集团",
    children: [
      {
        value: "park",
        label: "停车场",
        children: [
          { value: "park-b", label: "停车场B区" },
          { value: "park-a", label: "停车场A区" }
        ]
      },
      {
        value: "workshop",
        label: "生产车间",
        children: [
          { value: "workshop-1", label: "一车间" },
          { value: "workshop-2", label: "二车间" }
        ]
      }
    ]
  }
];

/** 责任部门 mock（组织树） */
export const DEPT_TREE_OPTIONS = [
  {
    value: "ehs",
    label: "EHS管理部",
    children: [
      { value: "ehs-safe", label: "安全管理组" },
      { value: "ehs-env", label: "环保管理组" }
    ]
  },
  {
    value: "prod",
    label: "生产部",
    children: [
      { value: "prod-1", label: "生产一车间" },
      { value: "prod-2", label: "生产二车间" }
    ]
  },
  {
    value: "device",
    label: "设备部",
    children: [{ value: "device-maint", label: "设备维护组" }]
  }
];

/** 区域名称拼音首字母（mock） */
const AREA_NAME_INITIAL_MAP = {
  生产车间: "S",
  仓储区域: "C",
  厂区公共区域: "Q"
};

/**
 * 获取风险区域名称首字母（大写）
 * @param {string} areaName - 区域名称
 */
export function getAreaNameInitial(areaName) {
  const name = (areaName || "").trim();
  if (!name) {
    return "X";
  }
  if (AREA_NAME_INITIAL_MAP[name]) {
    return AREA_NAME_INITIAL_MAP[name];
  }
  return name.charAt(0).toUpperCase();
}

/**
 * 生成风险点编号：区域名首字母 + FXDBH + 3位自然数
 * @param {string} areaName - 风险区域名称
 * @param {number} seq - 序号
 */
export function genRiskPointCode(areaName, seq) {
  const prefix = getAreaNameInitial(areaName);
  return `${prefix}FXDBH${String(seq).padStart(3, "0")}`;
}

/**
 * 解析级联路径为展示文本
 * @param {Array} options - 树数据
 * @param {Array} values - 选中值
 */
export function resolveCascaderLabel(options, values) {
  if (!values || !values.length) {
    return "";
  }
  const labels = [];
  let currentOptions = options;
  values.forEach(val => {
    const node = (currentOptions || []).find(item => item.value === val);
    if (node) {
      labels.push(node.label);
      currentOptions = node.children;
    }
  });
  return labels.join(" / ");
}

/** 风险区域 mock */
export const MOCK_RISK_AREAS = [
  { id: "area-1", areaName: "生产车间", sort: 1 },
  { id: "area-2", areaName: "仓储区域", sort: 2 },
  { id: "area-3", areaName: "厂区公共区域", sort: 3 }
];

/** 风险单元 mock */
export const MOCK_RISK_UNITS = [
  {
    id: "unit-1",
    areaId: "area-1",
    unitName: "一车间生产设备",
    unitType: "设备设施",
    location: ["group", "workshop", "workshop-1"],
    locationLabel: "万筑集团 / 生产车间 / 一车间"
  },
  {
    id: "unit-2",
    areaId: "area-1",
    unitName: "公辅设施单元",
    unitType: "设备设施",
    location: ["group", "workshop", "workshop-2"],
    locationLabel: "万筑集团 / 生产车间 / 二车间"
  },
  {
    id: "unit-3",
    areaId: "area-2",
    unitName: "甲类储存单元",
    unitType: "设备设施",
    location: ["group", "park", "park-b"],
    locationLabel: "万筑集团 / 停车场 / 停车场B区"
  },
  {
    id: "unit-4",
    areaId: "area-3",
    unitName: "特殊作业单元",
    unitType: "作业活动",
    location: ["group", "park", "park-a"],
    locationLabel: "万筑集团 / 停车场 / 停车场A区"
  },
  {
    id: "unit-5",
    areaId: "area-3",
    unitName: "厂区道路单元",
    unitType: "岗位/场所",
    location: ["group", "park"],
    locationLabel: "万筑集团 / 停车场"
  }
];

/**
 * 获取评价方法展示名称
 * @param {string} method - 评价方法编码
 */
export function getEvaluationMethodLabel(method) {
  const item = EVALUATION_METHOD_OPTIONS.find(opt => opt.value === method);
  return item ? item.label : method || "--";
}

/** 风险点详情扩展字段（按 id） */
const RISK_POINT_DETAIL_EXTRA = {
  "1": {
    riskLevel: "较大风险",
    dutyDeptLabel: "生产部 / 生产一车间",
    dutyPersonName: "张明",
    dutyPersonPhone: "13800001001",
    identificationStatus: "已辨识",
    stepCount: 2,
    hazardCount: 3,
    measureCount: 5,
    createBy: "李安全",
    createTime: "2025-08-12 09:30:00",
    updateTime: "2026-03-15 14:20:00"
  },
  "2": {
    riskLevel: "重大风险",
    dutyDeptLabel: "生产部 / 生产一车间",
    dutyPersonName: "王强",
    dutyPersonPhone: "13800001002",
    identificationStatus: "已辨识",
    stepCount: 3,
    hazardCount: 5,
    measureCount: 8,
    createBy: "李安全",
    createTime: "2025-09-01 10:15:00",
    updateTime: "2026-04-02 11:05:00"
  },
  "3": {
    riskLevel: "重大风险",
    dutyDeptLabel: "EHS管理部 / 安全管理组",
    dutyPersonName: "赵磊",
    dutyPersonPhone: "13800001003",
    identificationStatus: "已辨识",
    stepCount: 1,
    hazardCount: 4,
    measureCount: 6,
    createBy: "陈管理",
    createTime: "2025-10-20 08:40:00",
    updateTime: "2026-02-18 16:30:00"
  },
  "4": {
    riskLevel: "较大风险",
    dutyDeptLabel: "设备部 / 设备维护组",
    dutyPersonName: "刘洋",
    dutyPersonPhone: "13800001004",
    identificationStatus: "已辨识",
    stepCount: 2,
    hazardCount: 2,
    measureCount: 4,
    createBy: "陈管理",
    createTime: "2025-11-05 13:20:00",
    updateTime: "2026-01-10 09:45:00"
  },
  "5": {
    riskLevel: "一般风险",
    dutyDeptLabel: "EHS管理部 / 安全管理组",
    dutyPersonName: "周敏",
    dutyPersonPhone: "13800001005",
    identificationStatus: "未辨识",
    stepCount: 0,
    hazardCount: 0,
    measureCount: 0,
    createBy: "李安全",
    createTime: "2026-01-08 15:00:00",
    updateTime: "2026-01-08 15:00:00"
  },
  "6": {
    riskLevel: "一般风险",
    dutyDeptLabel: "生产部 / 生产二车间",
    dutyPersonName: "孙浩",
    dutyPersonPhone: "13800001006",
    identificationStatus: "已辨识",
    stepCount: 1,
    hazardCount: 2,
    measureCount: 3,
    createBy: "李安全",
    createTime: "2025-12-01 11:30:00",
    updateTime: "2026-03-28 10:00:00"
  },
  "7": {
    riskLevel: "低风险",
    dutyDeptLabel: "EHS管理部",
    dutyPersonName: "吴芳",
    dutyPersonPhone: "13800001007",
    identificationStatus: "未辨识",
    stepCount: 0,
    hazardCount: 0,
    measureCount: 0,
    createBy: "陈管理",
    createTime: "2026-02-10 09:00:00",
    updateTime: "2026-02-10 09:00:00"
  },
  "8": {
    riskLevel: "重大风险",
    dutyDeptLabel: "设备部 / 设备维护组",
    dutyPersonName: "郑伟",
    dutyPersonPhone: "13800001008",
    identificationStatus: "已辨识",
    stepCount: 2,
    hazardCount: 4,
    measureCount: 7,
    createBy: "李安全",
    createTime: "2025-07-18 14:50:00",
    updateTime: "2026-04-10 08:30:00"
  }
};

/** 默认变更记录 */
const DEFAULT_CHANGE_RECORDS = [
  {
    id: "c1",
    changeTime: "2026-03-15 14:20:00",
    changeType: "信息更新",
    operator: "李安全",
    changeContent: "更新风险描述及责任人信息"
  },
  {
    id: "c2",
    changeTime: "2025-12-20 10:00:00",
    changeType: "新增",
    operator: "李安全",
    changeContent: "创建风险点"
  }
];

/** 风险点划分 mock 列表（第三层级） */
export const MOCK_RISK_POINTS = [
  {
    id: "1",
    riskUnitId: "unit-1",
    riskPointCode: "SFXDBH001",
    riskPointType: "设备设施",
    riskPointName: "蒸馏釜",
    illustration: "--",
    evaluationMethod: "LS",
    riskPointDesc: "蒸馏工艺主设备，涉及高温、易燃介质",
    updateFrequency: "1年"
  },
  {
    id: "2",
    riskUnitId: "unit-1",
    riskPointCode: "SFXDBH002",
    riskPointType: "设备设施",
    riskPointName: "反应釜A",
    illustration: "--",
    evaluationMethod: "LS",
    riskPointDesc: "高温高压反应设备",
    updateFrequency: "1年"
  },
  {
    id: "3",
    riskUnitId: "unit-3",
    riskPointCode: "CFXDBH001",
    riskPointType: "设备设施",
    riskPointName: "甲类仓库",
    illustration: "--",
    evaluationMethod: "LEC",
    riskPointDesc: "存放甲类易燃液体，需严格防火防爆",
    updateFrequency: "半年"
  },
  {
    id: "4",
    riskUnitId: "unit-2",
    riskPointCode: "SFXDBH003",
    riskPointType: "设备设施",
    riskPointName: "配电房",
    illustration: "--",
    evaluationMethod: "LS",
    riskPointDesc: "10kV 配电系统",
    updateFrequency: "1年"
  },
  {
    id: "5",
    riskUnitId: "unit-4",
    riskPointCode: "QFXDBH001",
    riskPointType: "作业活动",
    riskPointName: "动火作业区",
    illustration: "--",
    evaluationMethod: "LEC",
    riskPointDesc: "临时动火作业区域，需办理动火票",
    updateFrequency: "季度"
  },
  {
    id: "6",
    riskUnitId: "unit-1",
    riskPointCode: "SFXDBH004",
    riskPointType: "设备设施",
    riskPointName: "离心机",
    illustration: "--",
    evaluationMethod: "LS",
    riskPointDesc: "高速旋转分离设备",
    updateFrequency: "1年"
  },
  {
    id: "7",
    riskUnitId: "unit-5",
    riskPointCode: "QFXDBH002",
    riskPointType: "岗位/场所",
    riskPointName: "厂区道路",
    illustration: "--",
    evaluationMethod: "LS",
    riskPointDesc: "厂区内机动车及行人通行道路",
    updateFrequency: "1年"
  },
  {
    id: "8",
    riskUnitId: "unit-1",
    riskPointCode: "SFXDBH005",
    riskPointType: "设备设施",
    riskPointName: "锅炉房",
    illustration: "--",
    evaluationMethod: "LEC",
    riskPointDesc: "燃气蒸汽锅炉",
    updateFrequency: "半年"
  }
];

/**
 * 根据单元 id 获取区域
 * @param {string} unitId - 单元 id
 * @param {Array} areas - 区域列表
 * @param {Array} units - 单元列表
 */
export function getAreaByUnitId(
  unitId,
  areas = MOCK_RISK_AREAS,
  units = MOCK_RISK_UNITS
) {
  const unit = units.find(item => item.id === unitId);
  if (!unit) {
    return null;
  }
  return areas.find(item => item.id === unit.areaId) || null;
}

/**
 * 为风险点补充层级展示字段
 * @param {Object} point - 风险点
 * @param {Array} areas - 区域列表
 * @param {Array} units - 单元列表
 */
export function enrichRiskPointRow(
  point,
  areas = MOCK_RISK_AREAS,
  units = MOCK_RISK_UNITS
) {
  const unit = units.find(item => item.id === point.riskUnitId);
  const area = unit ? areas.find(item => item.id === unit.areaId) : null;
  return {
    ...point,
    riskAreaId: area ? area.id : "",
    riskAreaName: area ? area.areaName : "--",
    riskUnitName: unit ? unit.unitName : "--",
    unitType: unit ? unit.unitType : "--",
    locationLabel: unit ? unit.locationLabel : "--"
  };
}

/**
 * 构建左侧层级树数据
 * @param {Array} areas - 区域列表
 * @param {Array} units - 单元列表
 */
export function buildRiskHierarchyTree(
  areas = MOCK_RISK_AREAS,
  units = MOCK_RISK_UNITS
) {
  const sortedAreas = [...areas].sort((a, b) => (a.sort || 0) - (b.sort || 0));
  return sortedAreas.map(area => ({
    id: area.id,
    label: area.areaName,
    nodeType: NODE_TYPE.AREA,
    areaName: area.areaName,
    children: units
      .filter(unit => unit.areaId === area.id)
      .map(unit => ({
        id: unit.id,
        label: unit.unitName,
        nodeType: NODE_TYPE.UNIT,
        areaId: area.id,
        areaName: area.areaName,
        unitName: unit.unitName,
        unitType: unit.unitType,
        locationLabel: unit.locationLabel
      }))
  }));
}

/**
 * 统计某区域下风险点数量
 * @param {string} areaId - 区域 id
 * @param {Array} points - 风险点列表
 * @param {Array} units - 单元列表
 */
export function countPointsByAreaId(areaId, points, units) {
  const unitIds = units.filter(u => u.areaId === areaId).map(u => u.id);
  return points.filter(p => unitIds.includes(p.riskUnitId)).length;
}

/**
 * 统计某单元下风险点数量
 * @param {string} unitId - 单元 id
 * @param {Array} points - 风险点列表
 */
export function countPointsByUnitId(unitId, points) {
  return points.filter(p => p.riskUnitId === unitId).length;
}

/**
 * 获取区域内下一风险点序号
 * @param {string} areaName - 区域名称
 * @param {Array} points - 风险点列表
 * @param {Array} units - 单元列表
 * @param {Array} areas - 区域列表
 */
export function getNextRiskPointSeqInArea(areaName, points, units, areas) {
  const area = areas.find(a => a.areaName === areaName);
  if (!area) {
    return points.length + 1;
  }
  const unitIds = units.filter(u => u.areaId === area.id).map(u => u.id);
  const prefix = getAreaNameInitial(areaName);
  const codes = points
    .filter(p => unitIds.includes(p.riskUnitId))
    .map(p => p.riskPointCode || "");
  let max = 0;
  codes.forEach(code => {
    const match = code.match(new RegExp(`^${prefix}FXDBH(\\d{3})$`));
    if (match) {
      max = Math.max(max, parseInt(match[1], 10));
    }
  });
  return max + 1;
}

/**
 * 根据 id 获取风险点详情（mock）
 * @param {string|number} id - 风险点 id
 * @param {Array} areas - 区域列表
 * @param {Array} units - 单元列表
 * @param {Array} points - 风险点列表
 */
export function getRiskPointDetailById(
  id,
  areas = MOCK_RISK_AREAS,
  units = MOCK_RISK_UNITS,
  points = MOCK_RISK_POINTS
) {
  const idStr = id != null ? String(id) : "";
  if (!idStr) {
    return null;
  }
  const base = points.find(item => String(item.id) === idStr);
  if (!base) {
    return null;
  }
  const enriched = enrichRiskPointRow(base, areas, units);
  const extra = RISK_POINT_DETAIL_EXTRA[idStr] || {
    riskLevel: "一般风险",
    dutyDeptLabel: "--",
    dutyPersonName: "--",
    dutyPersonPhone: "--",
    identificationStatus: "未辨识",
    stepCount: 0,
    hazardCount: 0,
    measureCount: 0,
    createBy: "--",
    createTime: "--",
    updateTime: "--"
  };
  return {
    ...enriched,
    ...extra,
    evaluationMethodLabel: getEvaluationMethodLabel(base.evaluationMethod),
    changeRecords: DEFAULT_CHANGE_RECORDS.map(item => ({ ...item }))
  };
}

/** 风险点导入模板文件名 */
export const RISK_POINT_IMPORT_TEMPLATE_FILE_NAME = "风险点导入模板.xlsx";

/** 导入模板字段说明 */
export const RISK_POINT_IMPORT_TEMPLATE_COLUMNS = [
  {
    field: "风险区域",
    required: true,
    remark: "须与系统中已配置的风险区域名称完全一致"
  },
  {
    field: "风险单元",
    required: true,
    remark: "须为对应风险区域下已配置的风险单元名称"
  },
  { field: "风险点名称", required: true, remark: "不超过100字" },
  {
    field: "风险点类型",
    required: true,
    remark: "岗位/场所、设备设施、作业活动"
  },
  { field: "风险评价方法", required: true, remark: "LS 或 LEC" },
  {
    field: "风险等级",
    required: true,
    remark: "重大风险/较大风险/一般风险/低风险"
  },
  { field: "责任部门", required: true, remark: "组织部门路径，使用 / 分隔" },
  { field: "责任人", required: true, remark: "责任人姓名" },
  { field: "风险描述", required: false, remark: "不超过500字" }
];

/**
 * 生成风险点导入模板 CSV 内容（mock 下载）
 */
export function buildRiskPointImportTemplateContent() {
  const headers = RISK_POINT_IMPORT_TEMPLATE_COLUMNS.map(col => col.field);
  const exampleRow = [
    "生产车间",
    "一车间生产设备",
    "示例-冷却塔",
    "设备设施",
    "LS",
    "一般风险",
    "生产部/生产一车间",
    "张三",
    "循环冷却水塔设备"
  ];
  return `\uFEFF${headers.join(",")}\n${exampleRow.join(",")}`;
}

/**
 * 校验导入行层级名称
 * @param {Object} row - 导入行
 * @param {Array} areas - 区域列表
 * @param {Array} units - 单元列表
 */
export function validateImportRowHierarchy(row, areas, units) {
  const areaName = (row.riskAreaName || "").trim();
  const unitName = (row.riskUnitName || "").trim();
  if (!areaName) {
    return { valid: false, message: "风险区域不能为空" };
  }
  if (!unitName) {
    return { valid: false, message: "风险单元不能为空" };
  }
  const area = areas.find(item => item.areaName === areaName);
  if (!area) {
    return {
      valid: false,
      message: `风险区域「${areaName}」不存在，请先在左侧树中配置`
    };
  }
  const unit = units.find(
    item => item.areaId === area.id && item.unitName === unitName
  );
  if (!unit) {
    return {
      valid: false,
      message: `风险单元「${unitName}」在区域「${areaName}」下不存在，请核对层级关系`
    };
  }
  return { valid: true, area, unit };
}

/** mock 导入解析结果 */
export const MOCK_IMPORT_RISK_POINT_ROWS = [
  {
    riskAreaName: "生产车间",
    riskUnitName: "公辅设施单元",
    riskPointType: "设备设施",
    riskPointName: "导入-空压机房",
    evaluationMethod: "LS",
    riskLevel: "较大风险",
    dutyDeptLabel: "设备部 / 设备维护组",
    dutyPersonName: "陈工",
    riskPointDesc: "通过 Excel 批量导入",
    illustration: "--",
    updateFrequency: "1年"
  },
  {
    riskAreaName: "厂区公共区域",
    riskUnitName: "特殊作业单元",
    riskPointType: "作业活动",
    riskPointName: "导入-高处作业",
    evaluationMethod: "LEC",
    riskLevel: "一般风险",
    dutyDeptLabel: "EHS管理部 / 安全管理组",
    dutyPersonName: "李安全",
    riskPointDesc: "通过 Excel 批量导入",
    illustration: "--",
    updateFrequency: "1年"
  }
];
