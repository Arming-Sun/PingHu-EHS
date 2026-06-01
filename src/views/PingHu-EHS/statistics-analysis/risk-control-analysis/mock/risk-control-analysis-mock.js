/** 主 Tab */
export const MAIN_TABS = [
  { key: "level", label: "风险等级情况" },
  { key: "identification", label: "风险辨识情况" },
  { key: "monitoring", label: "风险实时监测情况" }
];

/** 风险类别：现状 / 固有 */
export const RISK_CATEGORY_OPTIONS = [
  { value: "current", label: "现状风险", statusSuffix: "现状" },
  { value: "inherent", label: "固有风险", statusSuffix: "固有" }
];

/** 单位筛选 */
export const UNIT_OPTIONS = [
  { label: "全部", value: "" },
  { label: "平湖市众合产业投资有限公司", value: "unit-1" },
  { label: "平湖市众合物业管理有限公司", value: "unit-2" },
  { label: "平湖市众合市政工程有限公司", value: "unit-3" },
  { label: "平湖市众合仓储物流有限公司", value: "unit-4" },
  { label: "平湖市众合酒店管理有限公司", value: "unit-5" }
];

/**
 * 风险等级情况 - 按风险类别区分的汇总与明细
 * status* 为现状/固有维度，hazard* 为危险源维度
 */
export const RISK_LEVEL_STAT_DATA = {
  current: {
    summary: {
      identifiedTotal: 7025,
      majorStatus: 0,
      significantStatus: 317,
      generalStatus: 3317,
      lowStatus: 3391,
      majorHazard: 0,
      significantHazard: 393,
      generalHazard: 9941,
      lowHazard: 31554
    },
    tableList: [
      {
        id: "1",
        unitId: "unit-1",
        unitName: "平湖市众合产业投资有限公司",
        identifiedTotal: 2856,
        majorStatus: 0,
        significantStatus: 128,
        generalStatus: 1342,
        lowStatus: 1386,
        majorHazard: 0,
        significantHazard: 156,
        generalHazard: 4021,
        lowHazard: 12890
      },
      {
        id: "2",
        unitId: "unit-2",
        unitName: "平湖市众合物业管理有限公司",
        identifiedTotal: 1520,
        majorStatus: 0,
        significantStatus: 72,
        generalStatus: 718,
        lowStatus: 730,
        majorHazard: 0,
        significantHazard: 88,
        generalHazard: 2156,
        lowHazard: 6820
      },
      {
        id: "3",
        unitId: "unit-3",
        unitName: "平湖市众合市政工程有限公司",
        identifiedTotal: 1186,
        majorStatus: 0,
        significantStatus: 56,
        generalStatus: 562,
        lowStatus: 568,
        majorHazard: 0,
        significantHazard: 68,
        generalHazard: 1680,
        lowHazard: 5310
      },
      {
        id: "4",
        unitId: "unit-4",
        unitName: "平湖市众合仓储物流有限公司",
        identifiedTotal: 986,
        majorStatus: 0,
        significantStatus: 38,
        generalStatus: 468,
        lowStatus: 480,
        majorHazard: 0,
        significantHazard: 45,
        generalHazard: 1398,
        lowHazard: 4420
      },
      {
        id: "5",
        unitId: "unit-5",
        unitName: "平湖市众合酒店管理有限公司",
        identifiedTotal: 477,
        majorStatus: 0,
        significantStatus: 23,
        generalStatus: 227,
        lowStatus: 227,
        majorHazard: 0,
        significantHazard: 36,
        generalHazard: 686,
        lowHazard: 2114
      }
    ]
  },
  inherent: {
    summary: {
      identifiedTotal: 6850,
      majorStatus: 2,
      significantStatus: 298,
      generalStatus: 3180,
      lowStatus: 3370,
      majorHazard: 5,
      significantHazard: 410,
      generalHazard: 9720,
      lowHazard: 30820
    },
    tableList: [
      {
        id: "1",
        unitId: "unit-1",
        unitName: "平湖市众合产业投资有限公司",
        identifiedTotal: 2780,
        majorStatus: 1,
        significantStatus: 118,
        generalStatus: 1290,
        lowStatus: 1371,
        majorHazard: 2,
        significantHazard: 148,
        generalHazard: 3920,
        lowHazard: 12560
      },
      {
        id: "2",
        unitId: "unit-2",
        unitName: "平湖市众合物业管理有限公司",
        identifiedTotal: 1490,
        majorStatus: 0,
        significantStatus: 68,
        generalStatus: 702,
        lowStatus: 720,
        majorHazard: 1,
        significantHazard: 82,
        generalHazard: 2100,
        lowHazard: 6680
      },
      {
        id: "3",
        unitId: "unit-3",
        unitName: "平湖市众合市政工程有限公司",
        identifiedTotal: 1150,
        majorStatus: 1,
        significantStatus: 52,
        generalStatus: 548,
        lowStatus: 549,
        majorHazard: 1,
        significantHazard: 62,
        generalHazard: 1640,
        lowHazard: 5180
      },
      {
        id: "4",
        unitId: "unit-4",
        unitName: "平湖市众合仓储物流有限公司",
        identifiedTotal: 960,
        majorStatus: 0,
        significantStatus: 36,
        generalStatus: 452,
        lowStatus: 472,
        majorHazard: 1,
        significantHazard: 42,
        generalHazard: 1360,
        lowHazard: 4320
      },
      {
        id: "5",
        unitId: "unit-5",
        unitName: "平湖市众合酒店管理有限公司",
        identifiedTotal: 470,
        majorStatus: 0,
        significantStatus: 24,
        generalStatus: 188,
        lowStatus: 258,
        majorHazard: 0,
        significantHazard: 78,
        generalHazard: 700,
        lowHazard: 2080
      }
    ]
  }
};

/** 风险辨识情况 - mock */
export const RISK_IDENTIFICATION_STAT = {
  summary: {
    totalPoints: 7025,
    notIdentified: 0,
    identifying: 0,
    identified: 7025,
    overdueNotUpdated: 35
  },
  tableList: [
    {
      id: "1",
      unitId: "unit-1",
      unitName: "平湖市众合产业投资有限公司",
      totalPoints: 7002,
      notIdentified: 0,
      identifying: 0,
      identified: 7002,
      overdueNotUpdated: 32
    },
    {
      id: "2",
      unitId: "unit-2",
      unitName: "平湖市众合物业管理有限公司",
      totalPoints: 23,
      notIdentified: 0,
      identifying: 0,
      identified: 23,
      overdueNotUpdated: 3
    }
  ]
};

/** 风险实时监测情况 - mock */
export const RISK_MONITORING_STAT = {
  summary: {
    totalPoints: 7025,
    controlMeasures: 486,
    riskMaintain: 6860,
    riskEscalation: 165,
    escalationFactor: 92,
    onSiteWork: 38,
    hazardInspection: 72,
    educationTraining: 15,
    iotMonitoring: 42,
    warningHandle: 28
  },
  tableList: [
    {
      id: "1",
      unitId: "unit-1",
      unitName: "平湖市众合产业投资有限公司",
      totalPoints: 7002,
      controlMeasures: 482,
      riskMaintain: 6840,
      riskEscalation: 162,
      escalationFactor: 90,
      onSiteWork: 35,
      hazardInspection: 70,
      educationTraining: 14,
      iotMonitoring: 40,
      warningHandle: 26
    },
    {
      id: "2",
      unitId: "unit-2",
      unitName: "平湖市众合物业管理有限公司",
      totalPoints: 23,
      controlMeasures: 4,
      riskMaintain: 20,
      riskEscalation: 3,
      escalationFactor: 2,
      onSiteWork: 3,
      hazardInspection: 2,
      educationTraining: 1,
      iotMonitoring: 2,
      warningHandle: 2
    }
  ]
};
