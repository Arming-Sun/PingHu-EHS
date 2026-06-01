/** 作业类型 */
export const WORK_TYPE_OPTIONS = [
  { label: "全部", value: "" },
  { label: "常规作业", value: "normal" },
  { label: "高处作业", value: "height" },
  { label: "动火作业", value: "fire" },
  { label: "受限空间作业", value: "confined" },
  { label: "临时用电作业", value: "electric" }
];

/** 时间快捷 */
export const DATE_QUICK_OPTIONS = [
  { value: "7", label: "近7天" },
  { value: "30", label: "近30天" },
  { value: "90", label: "近90天" }
];

/** 作业状态汇总 */
export const WORK_STATUS_SUMMARY = {
  total: 180,
  applying: { count: 15, percent: 8.33 },
  inProgress: { count: 31, percent: 17.22 },
  completed: { count: 134, percent: 74.44 }
};

/** 作业风险分布 */
export const WORK_RISK_DISTRIBUTION = [
  { name: "重大风险", value: 0 },
  { name: "较大风险", value: 0 },
  { name: "一般风险", value: 0 },
  { name: "低风险", value: 0 },
  { name: "无风险", value: 180 }
];

/** 作业趋势 */
export const WORK_TREND = {
  dates: [
    "2026-02-03",
    "2026-02-04",
    "2026-02-05",
    "2026-02-06",
    "2026-02-07",
    "2026-02-08",
    "2026-02-09"
  ],
  applying: [3, 4, 2, 5, 3, 4, 2],
  completed: [26, 22, 10, 22, 18, 16, 20]
};

/** 作业人员统计 */
export const WORK_PERSONNEL_STAT = {
  operatorCount: 99,
  personTimes: 282,
  trainingRate: 100,
  rankingList: [
    {
      id: "1",
      operatorName: "张三",
      workUnit: "平湖市众合产业投资有限公司",
      count: 10
    },
    {
      id: "2",
      operatorName: "李四",
      workUnit: "平湖市众合物业管理有限公司",
      count: 9
    },
    {
      id: "3",
      operatorName: "王五",
      workUnit: "平湖市众合市政工程有限公司",
      count: 9
    },
    {
      id: "4",
      operatorName: "赵六",
      workUnit: "平湖市众合仓储物流有限公司",
      count: 8
    },
    {
      id: "5",
      operatorName: "钱七",
      workUnit: "平湖市众合酒店管理有限公司",
      count: 7
    },
    {
      id: "6",
      operatorName: "孙八",
      workUnit: "平湖市众合产业投资有限公司",
      count: 7
    }
  ]
};

/** 隐患分类统计 */
export const WORK_HAZARD_STAT = {
  pending: 0,
  rectified: 0,
  categoryData: []
};

/** 作业单位明细 */
export const WORK_UNIT_TABLE = [
  {
    id: "1",
    unitName: "平湖市众合产业投资有限公司",
    workCount: 10,
    topWorkType: "常规作业",
    topWorkTypeRate: 70,
    hazardCount: 0,
    hazardRectifyRate: 0,
    operatorCount: 20,
    trainingRate: 100,
    lastWorkTime: "2026-02-09 13:54"
  },
  {
    id: "2",
    unitName: "平湖市众合物业管理有限公司",
    workCount: 9,
    topWorkType: "高处作业",
    topWorkTypeRate: 89,
    hazardCount: 0,
    hazardRectifyRate: 0,
    operatorCount: 17,
    trainingRate: 100,
    lastWorkTime: "2026-02-09 10:07"
  },
  {
    id: "3",
    unitName: "平湖市众合市政工程有限公司",
    workCount: 9,
    topWorkType: "动火作业",
    topWorkTypeRate: 67,
    hazardCount: 0,
    hazardRectifyRate: 0,
    operatorCount: 9,
    trainingRate: 100,
    lastWorkTime: "2026-02-08 10:30"
  },
  {
    id: "4",
    unitName: "平湖市众合仓储物流有限公司",
    workCount: 8,
    topWorkType: "常规作业",
    topWorkTypeRate: 100,
    hazardCount: 0,
    hazardRectifyRate: 0,
    operatorCount: 9,
    trainingRate: 100,
    lastWorkTime: "2026-02-09 18:22"
  },
  {
    id: "5",
    unitName: "平湖市众合酒店管理有限公司",
    workCount: 7,
    topWorkType: "常规作业",
    topWorkTypeRate: 100,
    hazardCount: 0,
    hazardRectifyRate: 0,
    operatorCount: 14,
    trainingRate: 100,
    lastWorkTime: "2026-02-09 19:40"
  },
  {
    id: "6",
    unitName: "平湖市众合物业服务分公司",
    workCount: 7,
    topWorkType: "常规作业",
    topWorkTypeRate: 100,
    hazardCount: 0,
    hazardRectifyRate: 0,
    operatorCount: 14,
    trainingRate: 100,
    lastWorkTime: "2026-02-09 14:30"
  }
];
