const BASE = [
  {
    recordCode: "YHSJ-2026-0001",
    hazardCode: "YH-2025-12-0088",
    hazardLevel: "一般隐患",
    hazardType: "火灾",
    hazardSubType: "消防通道",
    areaName: "物流园区-A库",
    deptName: "仓储部",
    discoverTime: "2025-12-10 09:00:00",
    closeTime: "2025-12-15",
    hazardStatus: "已销项",
    rectifyDays: 5,
    rectifyCost: 1200,
    riskPointCode: "FXD009",
    riskLevel: "黄色",
    hazardSource: "排查发现",
    measureInvalid: false,
    repeatFlag: true,
    repeatCount: 3,
    knowledgeTags: ["消防通道", "仓库安全", "堵塞"],
    typicalCase: true,
    createType: "自动归集"
  },
  {
    recordCode: "YHSJ-2026-0002",
    hazardCode: "YH-2026-04-0088",
    hazardLevel: "重大隐患",
    hazardType: "中毒和窒息",
    hazardSubType: "安全阀",
    areaName: "危化品区-液氨站",
    deptName: "生产部",
    discoverTime: "2026-04-28 10:00:00",
    closeTime: "",
    hazardStatus: "待验收",
    rectifyDays: 0,
    rectifyCost: 8500,
    riskPointCode: "FXD020",
    riskLevel: "红色",
    hazardSource: "安全检查",
    measureInvalid: true,
    repeatFlag: false,
    repeatCount: 0,
    knowledgeTags: ["液氨", "安全阀", "特种设备"],
    typicalCase: true,
    createType: "自动归集"
  },
  {
    recordCode: "YHSJ-2026-0003",
    hazardCode: "YH-2026-03-0156",
    hazardLevel: "一般隐患",
    hazardType: "车辆伤害",
    areaName: "堆场区",
    deptName: "物流部",
    discoverTime: "2026-03-15 08:45:00",
    closeTime: "2026-03-22",
    hazardStatus: "已销项",
    rectifyDays: 7,
    rectifyCost: 500,
    riskPointCode: "FXD005",
    riskLevel: "黄色",
    hazardSource: "排查发现",
    measureInvalid: false,
    repeatFlag: false,
    repeatCount: 0,
    knowledgeTags: ["标识", "叉车"],
    typicalCase: false,
    createType: "自动归集"
  }
];

export const MOCK_HAZARD_DATABASE_LIST = (function build() {
  const list = [];
  for (let i = 0; i < 25; i++) {
    const src = BASE[i % BASE.length];
    list.push({
      id: String(i + 1),
      ...src,
      recordCode: `YHSJ-2026-${String(i + 1).padStart(4, "0")}`
    });
  }
  return list;
})();

export const DATABASE_STAT = {
  total: 856,
  major: 42,
  general: 814,
  typicalCase: 28,
  repeatHazard: 15,
  measureInvalid: 67
};
