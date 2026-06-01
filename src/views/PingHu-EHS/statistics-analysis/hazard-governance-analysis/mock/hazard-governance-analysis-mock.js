/** 主 Tab */
export const MAIN_TABS = [
  { key: "inspection", label: "检查任务完成情况" },
  { key: "rectification", label: "隐患整改情况" },
  { key: "overdue", label: "隐患整改超期情况" }
];

/** 时间快捷选项 */
export const DATE_QUICK_OPTIONS = [
  { value: "today", label: "今天" },
  { value: "yesterday", label: "昨天" },
  { value: "week", label: "近一周" },
  { value: "month", label: "近一个月" },
  { value: "quarter", label: "近三个月" }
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

/** 检查任务完成情况 - mock */
export const INSPECTION_TASK_STAT = {
  summary: {
    total: 187,
    unfinished: 2,
    completed: 185,
    onTimeCompleted: 185,
    overdueCompleted: 0,
    completionRate: 98.93,
    onTimeRate: 98.93
  },
  tableList: [
    {
      id: "1",
      unitId: "unit-1",
      unitName: "平湖市众合产业投资有限公司",
      total: 120,
      unfinished: 1,
      completed: 119,
      onTimeCompleted: 119,
      overdueCompleted: 0,
      completionRate: 99.17,
      onTimeRate: 99.17
    },
    {
      id: "2",
      unitId: "unit-2",
      unitName: "平湖市众合物业管理有限公司",
      total: 45,
      unfinished: 1,
      completed: 44,
      onTimeCompleted: 44,
      overdueCompleted: 0,
      completionRate: 97.78,
      onTimeRate: 97.78
    },
    {
      id: "3",
      unitId: "unit-3",
      unitName: "平湖市众合市政工程有限公司",
      total: 22,
      unfinished: 0,
      completed: 22,
      onTimeCompleted: 22,
      overdueCompleted: 0,
      completionRate: 100,
      onTimeRate: 100
    }
  ]
};

/** 隐患整改 - 子 Tab */
export const RECTIFICATION_SUB_TABS = [
  { key: "unit", label: "单位发现隐患情况" },
  { key: "category", label: "隐患分类情况" }
];

/** 隐患整改情况 - 单位发现隐患 mock */
export const RECTIFICATION_UNIT_STAT = {
  summary: {
    total: 15,
    major: 0,
    gradeA: 11,
    gradeB: 0,
    gradeC: 4,
    unrectified: 4,
    rectified: 11,
    completionRate: 73.33,
    overdueUnrectified: 0,
    overdueRectified: 0,
    overdueRate: 0
  },
  tableList: [
    {
      id: "0",
      unitId: "self",
      unitName: "本单位",
      major: 0,
      gradeA: 0,
      gradeB: 0,
      gradeC: 0,
      total: 0,
      unrectified: 0,
      rectified: 0
    },
    {
      id: "1",
      unitId: "unit-1",
      unitName: "平湖市众合产业投资有限公司",
      major: 0,
      gradeA: 11,
      gradeB: 0,
      gradeC: 4,
      total: 15,
      unrectified: 4,
      rectified: 11
    },
    {
      id: "2",
      unitId: "unit-2",
      unitName: "平湖市众合物业管理有限公司",
      major: 0,
      gradeA: 0,
      gradeB: 0,
      gradeC: 0,
      total: 0,
      unrectified: 0,
      rectified: 0
    }
  ]
};

/** 隐患整改情况 - 隐患分类 mock */
export const RECTIFICATION_CATEGORY_STAT = {
  summary: {
    total: 15,
    major: 0,
    gradeA: 11,
    gradeB: 0,
    gradeC: 4,
    unrectified: 4,
    rectified: 11,
    completionRate: 73.33,
    overdueUnrectified: 0,
    overdueRectified: 0,
    overdueRate: 0
  },
  tableList: [
    {
      id: "1",
      categoryName: "消防安全",
      major: 0,
      gradeA: 4,
      gradeB: 0,
      gradeC: 2,
      total: 6,
      unrectified: 2,
      rectified: 4
    },
    {
      id: "2",
      categoryName: "电气安全",
      major: 0,
      gradeA: 3,
      gradeB: 0,
      gradeC: 1,
      total: 4,
      unrectified: 1,
      rectified: 3
    },
    {
      id: "3",
      categoryName: "机械伤害",
      major: 0,
      gradeA: 2,
      gradeB: 0,
      gradeC: 1,
      total: 3,
      unrectified: 1,
      rectified: 2
    },
    {
      id: "4",
      categoryName: "其他隐患",
      major: 0,
      gradeA: 2,
      gradeB: 0,
      gradeC: 0,
      total: 2,
      unrectified: 0,
      rectified: 2
    }
  ]
};

/** 隐患整改超期情况 - mock */
export const OVERDUE_RECTIFICATION_STAT = {
  summary: {
    overdue1Unrectified: 0,
    overdue3Unrectified: 0,
    overdue7Unrectified: 0,
    overdue1Rectified: 0,
    overdue3Rectified: 0,
    overdue7Rectified: 0
  },
  tableList: [
    {
      id: "0",
      unitId: "self",
      unitName: "本单位",
      overdue1Unrectified: 0,
      overdue3Unrectified: 0,
      overdue7Unrectified: 0,
      totalOverdueUnrectified: 0,
      overdue1Rectified: 0,
      overdue3Rectified: 0,
      overdue7Rectified: 0,
      totalOverdueRectified: 0
    },
    {
      id: "1",
      unitId: "unit-1",
      unitName: "平湖市众合产业投资有限公司",
      overdue1Unrectified: 0,
      overdue3Unrectified: 0,
      overdue7Unrectified: 0,
      totalOverdueUnrectified: 0,
      overdue1Rectified: 0,
      overdue3Rectified: 0,
      overdue7Rectified: 0,
      totalOverdueRectified: 0
    },
    {
      id: "2",
      unitId: "unit-2",
      unitName: "平湖市众合物业管理有限公司",
      overdue1Unrectified: 0,
      overdue3Unrectified: 0,
      overdue7Unrectified: 0,
      totalOverdueUnrectified: 0,
      overdue1Rectified: 0,
      overdue3Rectified: 0,
      overdue7Rectified: 0,
      totalOverdueRectified: 0
    }
  ]
};
