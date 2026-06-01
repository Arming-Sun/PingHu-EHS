/** 单位筛选 */
export const UNIT_OPTIONS = [
  { label: "全部", value: "" },
  { label: "平湖市宏达外协服务有限公司", value: "unit-1" },
  { label: "平湖市安泰协作工程有限公司", value: "unit-2" },
  { label: "平湖市顺达设备安装有限公司", value: "unit-3" },
  { label: "平湖市华信检修服务有限公司", value: "unit-4" },
  { label: "平湖市瑞祥环保科技有限公司", value: "unit-5" }
];

/** 作业类型 */
export const WORK_TYPE_OPTIONS = [
  { label: "全部", value: "" },
  { label: "常规作业", value: "normal" },
  { label: "高处作业", value: "height" },
  { label: "动火作业", value: "fire" },
  { label: "受限空间", value: "confined" },
  { label: "临时用电", value: "electric" }
];

/** 时间快捷 */
export const DATE_QUICK_OPTIONS = [
  { value: "7", label: "近7天" },
  { value: "30", label: "近30天" },
  { value: "90", label: "近90天" }
];

/** 外委单位统计 */
export const UNIT_STAT = {
  total: 48,
  inManage: 32,
  contractExpired: 8,
  exited: 8,
  byUnitType: [
    { name: "外委单位", value: 28 },
    { name: "协作单位", value: 20 }
  ],
  byWorkType: [
    { name: "常规作业", value: 18 },
    { name: "高处作业", value: 12 },
    { name: "动火作业", value: 9 },
    { name: "受限空间", value: 5 },
    { name: "临时用电", value: 4 }
  ]
};

/** 资质证照 */
export const CERT_STAT = {
  total: 286,
  expiring: 12,
  expired: 5,
  unitList: [
    {
      id: "1",
      unitId: "unit-1",
      unitName: "平湖市宏达外协服务有限公司",
      certTotal: 68,
      expiring: 4,
      expired: 2,
      complianceRate: 91.2,
      isHighRisk: true
    },
    {
      id: "2",
      unitId: "unit-2",
      unitName: "平湖市安泰协作工程有限公司",
      certTotal: 52,
      expiring: 3,
      expired: 1,
      complianceRate: 92.3,
      isHighRisk: false
    },
    {
      id: "3",
      unitId: "unit-3",
      unitName: "平湖市顺达设备安装有限公司",
      certTotal: 45,
      expiring: 2,
      expired: 1,
      complianceRate: 93.3,
      isHighRisk: false
    },
    {
      id: "4",
      unitId: "unit-4",
      unitName: "平湖市华信检修服务有限公司",
      certTotal: 62,
      expiring: 2,
      expired: 1,
      complianceRate: 95.2,
      isHighRisk: false
    },
    {
      id: "5",
      unitId: "unit-5",
      unitName: "平湖市瑞祥环保科技有限公司",
      certTotal: 59,
      expiring: 1,
      expired: 0,
      complianceRate: 98.3,
      isHighRisk: false
    }
  ]
};

/** 人员管理 */
export const PERSONNEL_STAT = {
  total: 1256,
  certRate: 92.5,
  certExpiring: 38,
  certExpired: 12,
  trainingRate: 88.6,
  unitList: [
    {
      id: "1",
      unitName: "平湖市宏达外协服务有限公司",
      personCount: 320,
      certRate: 89.4,
      certExpiring: 12,
      trainingRate: 85.2
    },
    {
      id: "2",
      unitName: "平湖市安泰协作工程有限公司",
      personCount: 256,
      certRate: 93.8,
      certExpiring: 8,
      trainingRate: 90.1
    },
    {
      id: "3",
      unitName: "平湖市顺达设备安装有限公司",
      personCount: 198,
      certRate: 91.9,
      certExpiring: 6,
      trainingRate: 87.5
    },
    {
      id: "4",
      unitName: "平湖市华信检修服务有限公司",
      personCount: 285,
      certRate: 94.7,
      certExpiring: 7,
      trainingRate: 91.2
    },
    {
      id: "5",
      unitName: "平湖市瑞祥环保科技有限公司",
      personCount: 197,
      certRate: 95.4,
      certExpiring: 5,
      trainingRate: 92.8
    }
  ]
};

/** 作业违规 */
export const VIOLATION_STAT = {
  total: 24,
  byType: [
    { name: "无证作业", value: 6 },
    { name: "超范围作业", value: 5 },
    { name: "安全措施未落实", value: 8 },
    { name: "未按方案作业", value: 3 },
    { name: "其他违规", value: 2 }
  ],
  unitList: [
    {
      id: "1",
      unitId: "unit-1",
      unitName: "平湖市宏达外协服务有限公司",
      violationCount: 9,
      noCert: 3,
      outOfScope: 2,
      measureFail: 4,
      isHighRisk: true
    },
    {
      id: "2",
      unitId: "unit-2",
      unitName: "平湖市安泰协作工程有限公司",
      violationCount: 5,
      noCert: 1,
      outOfScope: 1,
      measureFail: 2,
      isHighRisk: false
    },
    {
      id: "3",
      unitId: "unit-3",
      unitName: "平湖市顺达设备安装有限公司",
      violationCount: 4,
      noCert: 1,
      outOfScope: 1,
      measureFail: 1,
      isHighRisk: false
    },
    {
      id: "4",
      unitId: "unit-4",
      unitName: "平湖市华信检修服务有限公司",
      violationCount: 3,
      noCert: 1,
      outOfScope: 0,
      measureFail: 1,
      isHighRisk: false
    },
    {
      id: "5",
      unitId: "unit-5",
      unitName: "平湖市瑞祥环保科技有限公司",
      violationCount: 3,
      noCert: 0,
      outOfScope: 1,
      measureFail: 0,
      isHighRisk: false
    }
  ],
  detailList: [
    {
      id: "v1",
      unitId: "unit-1",
      unitName: "平湖市宏达外协服务有限公司",
      violationType: "无证作业",
      workType: "动火作业",
      occurTime: "2026-02-08 14:20",
      description: "作业人员未持有效特种作业证上岗",
      status: "已处理"
    },
    {
      id: "v2",
      unitId: "unit-1",
      unitName: "平湖市宏达外协服务有限公司",
      violationType: "安全措施未落实",
      workType: "高处作业",
      occurTime: "2026-02-07 09:15",
      description: "高处作业未设置防坠落保护",
      status: "整改中"
    },
    {
      id: "v3",
      unitId: "unit-2",
      unitName: "平湖市安泰协作工程有限公司",
      violationType: "超范围作业",
      workType: "受限空间",
      occurTime: "2026-02-06 16:40",
      description: "超出许可作业区域开展作业",
      status: "已处理"
    }
  ]
};

/** 隐患关联 */
export const HAZARD_STAT = {
  total: 18,
  rectified: 15,
  rectifiedRate: 83.3,
  overdue: 1,
  overdueRate: 5.6,
  unitList: [
    {
      id: "1",
      unitId: "unit-1",
      unitName: "平湖市宏达外协服务有限公司",
      hazardCount: 7,
      rectifiedCount: 5,
      rectifiedRate: 71.4,
      overdueCount: 1,
      overdueRate: 14.3,
      isHighRisk: true
    },
    {
      id: "2",
      unitId: "unit-2",
      unitName: "平湖市安泰协作工程有限公司",
      hazardCount: 4,
      rectifiedCount: 4,
      rectifiedRate: 100,
      overdueCount: 0,
      overdueRate: 0,
      isHighRisk: false
    },
    {
      id: "3",
      unitId: "unit-3",
      unitName: "平湖市顺达设备安装有限公司",
      hazardCount: 3,
      rectifiedCount: 2,
      rectifiedRate: 66.7,
      overdueCount: 0,
      overdueRate: 0,
      isHighRisk: false
    },
    {
      id: "4",
      unitId: "unit-4",
      unitName: "平湖市华信检修服务有限公司",
      hazardCount: 2,
      rectifiedCount: 2,
      rectifiedRate: 100,
      overdueCount: 0,
      overdueRate: 0,
      isHighRisk: false
    },
    {
      id: "5",
      unitId: "unit-5",
      unitName: "平湖市瑞祥环保科技有限公司",
      hazardCount: 2,
      rectifiedCount: 2,
      rectifiedRate: 100,
      overdueCount: 0,
      overdueRate: 0,
      isHighRisk: false
    }
  ],
  detailList: [
    {
      id: "h1",
      unitId: "unit-1",
      unitName: "平湖市宏达外协服务有限公司",
      hazardDesc: "动火作业现场消防器材配备不足",
      hazardLevel: "一般隐患",
      findTime: "2026-02-05",
      rectifyStatus: "整改中",
      overdue: true
    },
    {
      id: "h2",
      unitId: "unit-1",
      unitName: "平湖市宏达外协服务有限公司",
      hazardDesc: "高处作业平台防护栏缺失",
      hazardLevel: "较大隐患",
      findTime: "2026-02-03",
      rectifyStatus: "已整改",
      overdue: false
    },
    {
      id: "h3",
      unitId: "unit-3",
      unitName: "平湖市顺达设备安装有限公司",
      hazardDesc: "临时用电线路敷设不规范",
      hazardLevel: "一般隐患",
      findTime: "2026-02-04",
      rectifyStatus: "待整改",
      overdue: false
    }
  ]
};
