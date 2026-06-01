const RISK_POINTS = [
  {
    pointCode: "XJD-FX-0001",
    sourceRiskCode: "FXD009",
    pointName: "1号仓库叉车作业区",
    pointSource: "风险点同步",
    pointType: "部位场所",
    orgName: "万筑集团",
    areaName: "物流园区-A库-1层",
    location: "1号仓库北侧作业区",
    riskLevel: "黄色",
    measureCount: 8,
    pointLeader: "张三",
    rectifyPerson: "李四",
    reviewPerson: "王五",
    keySite: true,
    checkSheetCount: 2,
    inspectFrequency: "每月",
    syncStatus: "已同步",
    status: "启用"
  },
  {
    pointCode: "XJD-FX-0002",
    sourceRiskCode: "FXD012",
    pointName: "总配电房",
    pointSource: "风险点同步",
    pointType: "设备设施",
    orgName: "万筑集团",
    areaName: "动力中心-配电间",
    location: "总配电房主控室",
    riskLevel: "橙色",
    measureCount: 12,
    pointLeader: "赵六",
    rectifyPerson: "赵六",
    reviewPerson: "孙七",
    keySite: true,
    checkSheetCount: 3,
    inspectFrequency: "每周",
    syncStatus: "已同步",
    status: "启用"
  },
  {
    pointCode: "XJD-FX-0003",
    sourceRiskCode: "FXD020",
    pointName: "液氨装卸站",
    pointSource: "风险点同步",
    pointType: "作业活动",
    orgName: "万筑集团",
    areaName: "危化品区-液氨站",
    location: "液氨装卸作业平台",
    riskLevel: "红色",
    measureCount: 15,
    pointLeader: "吴九",
    rectifyPerson: "吴九",
    reviewPerson: "郑十",
    keySite: true,
    checkSheetCount: 2,
    inspectFrequency: "每日",
    syncStatus: "待同步",
    status: "启用"
  }
];

const CUSTOM_POINTS = [
  {
    pointCode: "XJD-ZD-0001",
    pointName: "园区北门入口区域",
    pointSource: "自定义添加",
    pointType: "部位场所",
    orgName: "万筑集团",
    areaName: "园区-北门",
    location: "园区北门岗亭至主干道",
    pointLeader: "刘洋",
    rectifyPerson: "刘洋",
    reviewPerson: "周八",
    keySite: false,
    checkSheetCount: 1,
    inspectFrequency: "每日",
    status: "启用"
  },
  {
    pointCode: "XJD-ZD-0002",
    pointName: "研发中心实验室通风柜区",
    pointSource: "自定义添加",
    pointType: "作业活动",
    orgName: "万筑集团",
    areaName: "研发中心-实验室",
    location: "3楼通风柜操作区",
    pointLeader: "陈静",
    rectifyPerson: "陈静",
    reviewPerson: "",
    keySite: true,
    checkSheetCount: 2,
    inspectFrequency: "每周",
    status: "启用"
  }
];

export function buildRiskPointList(count = 25) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const src = RISK_POINTS[i % RISK_POINTS.length];
    list.push({
      id: `risk-${i + 1}`,
      pointTypeTab: "risk",
      ...src,
      pointCode: `XJD-FX-${String(i + 1).padStart(4, "0")}`,
      syncTime: "2026-05-16 08:00:00"
    });
  }
  return list;
}

export function buildCustomPointList(count = 15) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const src = CUSTOM_POINTS[i % CUSTOM_POINTS.length];
    list.push({
      id: `custom-${i + 1}`,
      pointTypeTab: "custom",
      ...src,
      pointCode: `XJD-ZD-${String(i + 1).padStart(4, "0")}`,
      createTime: "2026-04-01 10:00:00"
    });
  }
  return list;
}

export const MOCK_RISK_POINT_LIST = buildRiskPointList();
export const MOCK_CUSTOM_POINT_LIST = buildCustomPointList();

export const POINT_TYPE_OPTIONS = [
  { label: "全部", value: "" },
  { label: "设备设施", value: "设备设施" },
  { label: "部位场所", value: "部位场所" },
  { label: "作业活动", value: "作业活动" },
  { label: "其他", value: "其他" }
];

export const RISK_LEVEL_OPTIONS = [
  { label: "全部", value: "" },
  { label: "红色", value: "红色" },
  { label: "橙色", value: "橙色" },
  { label: "黄色", value: "黄色" },
  { label: "蓝色", value: "蓝色" }
];
