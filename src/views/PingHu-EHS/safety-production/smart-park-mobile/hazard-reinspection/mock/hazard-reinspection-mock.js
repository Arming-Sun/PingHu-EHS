/** 复查状态筛选 */
export const REINSPECTION_STATUS_TABS = [
  { key: "all", label: "全部" },
  { key: "todo", label: "待办" },
  { key: "follow", label: "跟进" },
  { key: "draft", label: "草稿箱" }
];

/** 隐患复查列表 mock */
export const MOCK_REINSPECTION_LIST = [
  {
    id: 1,
    title: "安全检查未执行到位",
    status: "跟进中",
    statusKey: "follow",
    registerTime: "2026-05-20 19:53:58",
    registrar: "夏晓亮",
    hazardLevel: "一般隐患",
    rectifier: "夏晓亮",
    reinspector: "张磊",
    acceptor: "思贝贝/王新燕/杜海威/刘燕燕/王安",
    hazardLocation: "装置区",
    hazardSource: "人工上报-批量导入",
    inspector: "王建国",
    inspectionTime: "2026-03-20 16:02:29",
    reportTime: "2026-03-20 16:02:29",
    rectificationPerson: "夏晓亮",
    remarks: "现场安全警示标识缺失，需限期整改后复查。",
    hasHazardImage: true
  },
  {
    id: 2,
    title: "消防通道堆放杂物",
    status: "待复查",
    statusKey: "todo",
    registerTime: "2026-05-18 14:20:10",
    registrar: "李娜",
    hazardLevel: "一般隐患",
    rectifier: "李四",
    reinspector: "周明",
    acceptor: "张磊/王建国",
    hazardLocation: "仓储区B栋",
    hazardSource: "日常巡检",
    inspector: "李娜",
    inspectionTime: "2026-05-18 10:15:00",
    reportTime: "2026-05-18 10:20:30",
    rectificationPerson: "李四",
    remarks: "整改已完成，申请复查验收。",
    hasHazardImage: true
  }
];

/** 检查信息 mock */
const INSPECTION_INFO_MAP = {
  1: {
    inspectionCategory: "设备设施",
    inspectionContent: "安全警示标识应齐全、清晰，设置在醒目位置。",
    regulatoryBasis: "《安全生产法》第三十五条",
    complianceRequirements:
      "存在较大危险因素的生产经营场所应设置明显安全警示标志。",
    legalText:
      "生产经营单位应当在有较大危险因素的生产经营场所和有关设施、设备上，设置明显的安全警示标志。",
    legalLiability: "责令限期改正，可以处五万元以下的罚款。",
    legend: "标识缺失示意图"
  },
  2: {
    inspectionCategory: "消防安全",
    inspectionContent: "消防通道应保持畅通，不得堆放杂物。",
    regulatoryBasis: "《消防法》第二十八条",
    complianceRequirements:
      "任何单位、个人不得占用、堵塞、封闭疏散通道、安全出口。",
    legalText:
      "不得占用、堵塞、封闭疏散通道、安全出口或者有其他妨碍安全疏散的行为。",
    legalLiability: "责令改正，处五千元以上五万元以下罚款。",
    legend: "消防通道占用示意图"
  }
};

/** 整改记录 mock */
const RECTIFICATION_RECORD_MAP = {
  1: [
    {
      id: 1,
      rectifier: "夏晓亮",
      rectificationTime: "2026-05-21 09:30:00",
      rectificationDesc: "已补充安全警示标识，并完成现场拍照留档。",
      status: "已整改"
    }
  ],
  2: [
    {
      id: 1,
      rectifier: "李四",
      rectificationTime: "2026-05-19 16:45:00",
      rectificationDesc: "已清理消防通道杂物，设置禁堆标识。",
      status: "已整改"
    }
  ]
};

/**
 * 获取复查列表（含状态计数）
 * @param {string} statusKey - 状态 key
 * @param {string} keyword - 搜索关键词
 */
export function getReinspectionList(statusKey, keyword) {
  const kw = (keyword || "").trim().toLowerCase();
  let list = MOCK_REINSPECTION_LIST.map(item => ({ ...item }));
  if (statusKey && statusKey !== "all") {
    list = list.filter(item => item.statusKey === statusKey);
  }
  if (kw) {
    list = list.filter(
      item =>
        item.title.toLowerCase().includes(kw) ||
        item.rectifier.toLowerCase().includes(kw) ||
        item.reinspector.toLowerCase().includes(kw)
    );
  }
  return list;
}

/**
 * 获取状态 Tab 计数
 */
export function getStatusTabCounts() {
  const all = MOCK_REINSPECTION_LIST.length;
  const todo = MOCK_REINSPECTION_LIST.filter(i => i.statusKey === "todo")
    .length;
  const follow = MOCK_REINSPECTION_LIST.filter(i => i.statusKey === "follow")
    .length;
  const draft = MOCK_REINSPECTION_LIST.filter(i => i.statusKey === "draft")
    .length;
  return { all, todo, follow, draft };
}

/**
 * 获取隐患复查详情
 * @param {string|number} id - 隐患 ID
 */
export function getReinspectionDetailById(id) {
  const numId = Number(id);
  const base = MOCK_REINSPECTION_LIST.find(item => item.id === numId);
  if (!base) {
    return null;
  }
  return {
    ...base,
    inspectionInfo: INSPECTION_INFO_MAP[numId] || {},
    rectificationRecords: (RECTIFICATION_RECORD_MAP[numId] || []).map(r => ({
      ...r
    }))
  };
}
