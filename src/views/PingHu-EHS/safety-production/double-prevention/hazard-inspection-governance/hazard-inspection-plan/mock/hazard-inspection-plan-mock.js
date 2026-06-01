/** 二级计划类型 */
export const SECONDARY_TAB_OPTIONS = [
  { value: "risk", label: "风险排查" },
  { value: "custom", label: "自定义点位排查" }
];

/** 计划状态 */
export const PLAN_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: "进行中", value: "进行中" },
  { label: "已停用", value: "已停用" }
];

/** 计划状态标签样式 */
export const PLAN_STATUS_STYLE = {
  进行中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  已停用: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" }
};

const BASE_PLANS = [
  {
    planName: "145巡线组[岗位级]每日风险排查计划",
    controlLevel: "岗位级",
    inspectionObject: "145巡线组",
    frequency: "每日",
    planStatus: "进行中",
    pointCount: 9,
    personInCharge: "张三"
  },
  {
    planName: "配电室[班组级]每日风险排查计划",
    controlLevel: "班组级",
    inspectionObject: "配电室",
    frequency: "每日",
    planStatus: "已停用",
    pointCount: 3,
    personInCharge: "李四"
  },
  {
    planName: "锅炉房[队级]每日风险排查计划",
    controlLevel: "队级",
    inspectionObject: "锅炉房",
    frequency: "每日",
    planStatus: "进行中",
    pointCount: 2,
    personInCharge: "王五"
  },
  {
    planName: "危化品仓库[岗位级]每日风险排查计划",
    controlLevel: "岗位级",
    inspectionObject: "危化品仓库",
    frequency: "每日",
    planStatus: "进行中",
    pointCount: 14,
    personInCharge: "赵六"
  },
  {
    planName: "包装线[班组级]每日风险排查计划",
    controlLevel: "班组级",
    inspectionObject: "包装线",
    frequency: "每日",
    planStatus: "已停用",
    pointCount: 6,
    personInCharge: "孙七"
  },
  {
    planName: "厂区道路[岗位级]每日风险排查计划",
    controlLevel: "岗位级",
    inspectionObject: "厂区道路",
    frequency: "每日",
    planStatus: "进行中",
    pointCount: 8,
    personInCharge: "周八"
  },
  {
    planName: "污水处理站[队级]每日风险排查计划",
    controlLevel: "队级",
    inspectionObject: "污水处理站",
    frequency: "每日",
    planStatus: "进行中",
    pointCount: 5,
    personInCharge: "吴九"
  },
  {
    planName: "原料仓库[班组级]每日风险排查计划",
    controlLevel: "班组级",
    inspectionObject: "原料仓库",
    frequency: "每日",
    planStatus: "进行中",
    pointCount: 11,
    personInCharge: "郑十"
  }
];

/** 每个二级标签下的计划条数（与设计图分页一致） */
const PLANS_PER_TAB = 133;

/** 生成 mock 计划列表 */
export function buildMockPlanList() {
  const list = [];
  let id = 1;

  for (let i = 0; i < PLANS_PER_TAB; i += 1) {
    const item = BASE_PLANS[i % BASE_PLANS.length];
    list.push({
      id: String(id),
      secondaryType: "risk",
      planCode: `PC-2026-${String(id).padStart(4, "0")}`,
      planName: item.planName,
      inspectSubType: "风险排查",
      controlLevel: item.controlLevel,
      inspectionObject: item.inspectionObject,
      inspectMode: id % 2 === 0 ? "顺序" : "无序",
      frequency: item.frequency,
      generateType: "自动生成",
      planStatus: item.planStatus,
      pointCount: item.pointCount,
      personInCharge: item.personInCharge,
      planMaker: "系统",
      createTime: "2026-05-16 08:00:00"
    });
    id += 1;
  }

  return list;
}

export const MOCK_INSPECTION_PLAN_LIST = buildMockPlanList();

/** 自定义点位排查 - 计划状态 */
export const CUSTOM_PLAN_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: "待开始", value: "待开始" },
  { label: "已结束", value: "已结束" }
];

/** 自定义点位排查 - 状态标签样式 */
export const CUSTOM_PLAN_STATUS_STYLE = {
  待开始: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  已结束: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" }
};

const BASE_CUSTOM_PLANS = [
  {
    planName: "每日油管系统巡查",
    startDate: "2026-03-22",
    endDate: "2026-03-22",
    planStatus: "待开始",
    inspectionObject: "1号储罐区",
    frequency: "每日",
    pointCount: 6,
    personInCharge: "张伟",
    issuedTaskCount: 0
  },
  {
    planName: "日巡线计划",
    startDate: "2026-03-20",
    endDate: "2026-03-25",
    planStatus: "已结束",
    inspectionObject: "145巡线组",
    frequency: "每日",
    pointCount: 3,
    personInCharge: "李强",
    issuedTaskCount: 5
  },
  {
    planName: "罐区周界红外对射系统周检",
    startDate: "2026-04-01",
    endDate: "2026-04-07",
    planStatus: "待开始",
    inspectionObject: "1号储罐区",
    frequency: "每周",
    pointCount: 2,
    personInCharge: "王芳",
    issuedTaskCount: 0
  },
  {
    planName: "配电间电气火灾监控系统月度排查",
    startDate: "2026-04-10",
    endDate: "2026-04-30",
    planStatus: "待开始",
    inspectionObject: "总配电房",
    frequency: "每月",
    pointCount: 4,
    personInCharge: "赵敏",
    issuedTaskCount: 1
  },
  {
    planName: "装卸台防静电接地装置专项检查",
    startDate: "2026-03-15",
    endDate: "2026-03-18",
    planStatus: "已结束",
    inspectionObject: "液氨装卸站",
    frequency: "不重复",
    pointCount: 1,
    personInCharge: "刘洋",
    issuedTaskCount: 2
  },
  {
    planName: "实验室通风柜运行状态日巡",
    startDate: "2026-05-01",
    endDate: "2026-05-31",
    planStatus: "待开始",
    inspectionObject: "研发中心实验室",
    frequency: "每日",
    pointCount: 8,
    personInCharge: "陈静",
    issuedTaskCount: 0
  },
  {
    planName: "危化品仓库温湿度监测点巡查",
    startDate: "2026-04-12",
    endDate: "2026-04-12",
    planStatus: "待开始",
    inspectionObject: "危化品仓库",
    frequency: "每日",
    pointCount: 5,
    personInCharge: "周杰",
    issuedTaskCount: 0
  },
  {
    planName: "锅炉房燃烧器熄火保护装置测试",
    startDate: "2026-02-01",
    endDate: "2026-02-28",
    planStatus: "已结束",
    inspectionObject: "锅炉房",
    frequency: "每月",
    pointCount: 2,
    personInCharge: "吴磊",
    issuedTaskCount: 3
  },
  {
    planName: "污水处理站除臭设施运行检查",
    startDate: "2026-04-18",
    endDate: "2026-04-24",
    planStatus: "待开始",
    inspectionObject: "污水处理站",
    frequency: "每周",
    pointCount: 3,
    personInCharge: "孙丽",
    issuedTaskCount: 0
  },
  {
    planName: "厂区主干道交通标识专项巡查",
    startDate: "2026-03-10",
    endDate: "2026-03-10",
    planStatus: "已结束",
    inspectionObject: "厂区道路",
    frequency: "不重复",
    pointCount: 1,
    personInCharge: "郑浩",
    issuedTaskCount: 1
  }
];

/** 自定义点位排查列表条数（与设计图分页一致） */
const CUSTOM_PLANS_TOTAL = 3211;

/** 生成自定义点位排查 mock 列表 */
export function buildMockCustomPlanList() {
  const list = [];
  for (let i = 0; i < CUSTOM_PLANS_TOTAL; i += 1) {
    const item = BASE_CUSTOM_PLANS[i % BASE_CUSTOM_PLANS.length];
    list.push({
      id: `custom-${i + 1}`,
      secondaryType: "custom",
      planName: item.planName,
      startDate: item.startDate,
      endDate: item.endDate,
      planTimeRange: `${item.startDate} ~ ${item.endDate}`,
      planStatus: item.planStatus,
      inspectionObject: item.inspectionObject,
      frequency: item.frequency,
      pointCount: item.pointCount,
      personInCharge: item.personInCharge,
      issuedTaskCount: item.issuedTaskCount
    });
  }
  return list;
}

export const MOCK_CUSTOM_PLAN_LIST = buildMockCustomPlanList();
