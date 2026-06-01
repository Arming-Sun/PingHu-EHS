/** 员工类别 */
export const EMPLOYEE_CATEGORY_OPTIONS = [
  { label: "全部", value: "" },
  { label: "自有员工", value: "own" },
  { label: "外包员工", value: "outsource" },
  { label: "劳务派遣", value: "dispatch" }
];

/** 数据概览 */
export const TRAINING_OVERVIEW = {
  totalPersonTimes: 72919,
  totalDuration: 4000446,
  passRate: 91
};

/** 培训列表 mock */
export const TRAINING_LIST = [
  {
    id: "1",
    employeeName: "张宁波",
    employeeCategory: "自有员工",
    unitName: "东坑净化厂",
    department: "电仪组",
    position: "电气操作工",
    plannedHours: 35,
    totalDuration: 1558,
    signInCount: 21,
    examPassedCount: 21
  },
  {
    id: "2",
    employeeName: "赵维宁",
    employeeCategory: "自有员工",
    unitName: "延长气田采气六厂",
    department: "外聘监理",
    position: "--",
    plannedHours: 0,
    totalDuration: 0,
    signInCount: 0,
    examPassedCount: 0
  },
  {
    id: "3",
    employeeName: "吕胜伟",
    employeeCategory: "自有员工",
    unitName: "东坑净化厂",
    department: "运行三班",
    position: "班长",
    plannedHours: 5,
    totalDuration: 185,
    signInCount: 6,
    examPassedCount: 6
  },
  {
    id: "4",
    employeeName: "杨海",
    employeeCategory: "自有员工",
    unitName: "延长气田采气四厂",
    department: "勘探科",
    position: "开发主任师",
    plannedHours: 2,
    totalDuration: 79,
    signInCount: 3,
    examPassedCount: 3
  },
  {
    id: "5",
    employeeName: "思锦山",
    employeeCategory: "自有员工",
    unitName: "延长气田采气二厂",
    department: "党委办公室",
    position: "党务管理、副厂长",
    plannedHours: 0,
    totalDuration: 0,
    signInCount: 0,
    examPassedCount: 0
  },
  {
    id: "6",
    employeeName: "何龙",
    employeeCategory: "自有员工",
    unitName: "110应急站",
    department: "110应急站",
    position: "采气班长",
    plannedHours: 2,
    totalDuration: 79,
    signInCount: 3,
    examPassedCount: 3
  },
  {
    id: "7",
    employeeName: "李娜",
    employeeCategory: "自有员工",
    unitName: "延长气田采气三厂",
    department: "人力资源科",
    position: "科员",
    plannedHours: 0,
    totalDuration: 0,
    signInCount: 0,
    examPassedCount: 0
  },
  {
    id: "8",
    employeeName: "王志刚",
    employeeCategory: "自有员工",
    unitName: "延长气田采气三厂",
    department: "采气三厂消气防队",
    position: "消气防员",
    plannedHours: 56,
    totalDuration: 2479,
    signInCount: 14,
    examPassedCount: 14
  }
];

/** 列表总条数（mock 分页用） */
export const TRAINING_LIST_TOTAL = 6233;
