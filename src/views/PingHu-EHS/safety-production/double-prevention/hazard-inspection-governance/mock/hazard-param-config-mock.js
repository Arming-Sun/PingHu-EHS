/** 隐患等级配置 */
export const MOCK_HAZARD_LEVEL_CONFIG = [
  {
    id: "1",
    levelCode: "YH-DJ-01",
    levelName: "一般隐患",
    levelKey: "GENERAL",
    levelColor: "#E6A23C",
    judgeStandard: "危害和整改难度较小，发现后能够及时整改",
    relatedRiskLevels: "蓝色,黄色",
    rectifyDays: 7,
    acceptDays: 3,
    approveLevel: "部门级",
    needSpecialPlan: false,
    needReviewer: false,
    sortNo: 1,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "2",
    levelCode: "YH-DJ-02",
    levelName: "重大隐患",
    levelKey: "MAJOR",
    levelColor: "#F56C6C",
    judgeStandard: "危害较大和整改难度较大，需全部或局部停业治理",
    relatedRiskLevels: "橙色,红色",
    rectifyDays: 30,
    acceptDays: 5,
    approveLevel: "公司级",
    needSpecialPlan: true,
    needReviewer: true,
    sortNo: 2,
    status: "启用",
    systemBuiltIn: true
  }
];

/** 隐患类型配置（节选 GB 6441） */
export const MOCK_HAZARD_TYPE_CONFIG = [
  {
    id: "1",
    typeCode: "YH-LX-01",
    typeName: "物体打击",
    typeKey: "STRIKE",
    gb6441: "物体打击",
    sortNo: 1,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "2",
    typeCode: "YH-LX-02",
    typeName: "车辆伤害",
    typeKey: "VEHICLE",
    gb6441: "车辆伤害",
    sortNo: 2,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "3",
    typeCode: "YH-LX-03",
    typeName: "机械伤害",
    typeKey: "MECHANICAL",
    gb6441: "机械伤害",
    sortNo: 3,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "4",
    typeCode: "YH-LX-05",
    typeName: "触电",
    typeKey: "SHOCK",
    gb6441: "触电",
    sortNo: 5,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "5",
    typeCode: "YH-LX-08",
    typeName: "火灾",
    typeKey: "FIRE",
    gb6441: "火灾",
    sortNo: 8,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "6",
    typeCode: "YH-LX-09",
    typeName: "高处坠落",
    typeKey: "FALL",
    gb6441: "高处坠落",
    sortNo: 9,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "7",
    typeCode: "YH-LX-19",
    typeName: "中毒和窒息",
    typeKey: "POISON",
    gb6441: "中毒和窒息",
    sortNo: 19,
    status: "启用",
    systemBuiltIn: true
  }
];

/** 巡检类型配置（检查类型） */
export const MOCK_INSPECTION_TYPE_CONFIG = [
  {
    id: "1",
    typeCode: "XJ-LX-01",
    typeName: "日常巡检",
    typeKey: "DAILY",
    measureTypes: "全部五类",
    defaultFrequency: "每日",
    sortNo: 1,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "2",
    typeCode: "XJ-LX-02",
    typeName: "专项检查",
    typeKey: "SPECIAL",
    measureTypes: "ENG+MGT",
    defaultFrequency: "每周",
    sortNo: 2,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "3",
    typeCode: "XJ-LX-03",
    typeName: "定期排查",
    typeKey: "PERIODIC",
    measureTypes: "全部五类",
    defaultFrequency: "每月",
    sortNo: 3,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "4",
    typeCode: "XJ-LX-07",
    typeName: "设备设施检查",
    typeKey: "EQUIPMENT",
    measureTypes: "ENG+PPE",
    defaultFrequency: "每周",
    sortNo: 7,
    status: "启用",
    systemBuiltIn: true
  },
  {
    id: "5",
    typeCode: "XJ-LX-09",
    typeName: "消防安全检查",
    typeKey: "FIRE",
    measureTypes: "ENG+EMG",
    defaultFrequency: "每月",
    sortNo: 9,
    status: "启用",
    systemBuiltIn: true
  }
];

/** 整改流程配置 */
export const MOCK_RECTIFY_FLOW_CONFIG = [
  {
    id: "1",
    flowCode: "FLOW-01",
    flowName: "一般隐患标准流程",
    hazardLevel: "一般隐患",
    steps: "发现登记→评估定级→整改执行→验收复核→销项归档",
    overdueUpgrade: "整改人→部门负责人→安全管理部门",
    status: "启用"
  },
  {
    id: "2",
    flowCode: "FLOW-02",
    flowName: "重大隐患专项流程",
    hazardLevel: "重大隐患",
    steps: "发现登记→评估定级→专项方案审批→整改执行→验收复核→销项归档",
    overdueUpgrade: "整改人→部门负责人→安全管理部门→安全总监",
    status: "启用"
  }
];
