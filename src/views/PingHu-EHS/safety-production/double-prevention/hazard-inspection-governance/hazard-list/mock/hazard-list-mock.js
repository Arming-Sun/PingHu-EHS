/** 隐患整改状态 */
export const HAZARD_STATUS = {
  OVERDUE: "overdue",
  PENDING: "pending",
  RECTIFYING: "rectifying",
  PENDING_ACCEPT: "pendingAccept",
  PENDING_REVIEW: "pendingReview",
  COMPLETED: "completed"
};

/** 状态展示文案 */
export const HAZARD_STATUS_LABEL = {
  [HAZARD_STATUS.OVERDUE]: "超期未整改",
  [HAZARD_STATUS.PENDING]: "待整改",
  [HAZARD_STATUS.RECTIFYING]: "整改中",
  [HAZARD_STATUS.PENDING_ACCEPT]: "待验收",
  [HAZARD_STATUS.PENDING_REVIEW]: "待复查",
  [HAZARD_STATUS.COMPLETED]: "已整改"
};

/** 隐患等级 */
export const HAZARD_LEVEL_OPTIONS = [
  { label: "一般隐患", value: "一般隐患" },
  { label: "重大隐患", value: "重大隐患" }
];

const BASE_LIST = [
  {
    id: "1",
    workOrderNo: "YHPC205519001",
    hazardDesc:
      "【用电安全隐患】在靠近配电柜区域发现线路老化、绝缘层破损，存在漏电风险",
    dept: "安全部",
    responsibleDept: "市场部",
    associatedObject: "配电装置",
    associatedUnit: "配电单元",
    hazardLevel: "一般隐患",
    hazardSource: "日常巡检",
    hazardLocation: "万筑集团生产厂区综合楼一层配电间",
    rectificationType: "限期",
    status: HAZARD_STATUS.OVERDUE,
    reportDate: "2026-04-10"
  },
  {
    id: "2",
    workOrderNo: "YHPC205519002",
    hazardDesc: "【消防隐患】整个楼顶消防栓水压不足，灭火器部分过期未更换",
    dept: "安全部",
    responsibleDept: "运营部",
    associatedObject: "消防设施",
    associatedUnit: "消防单元",
    hazardLevel: "一般隐患",
    hazardSource: "专项检查",
    hazardLocation: "万筑集团生产厂区综合楼楼顶",
    rectificationType: "限期",
    status: HAZARD_STATUS.PENDING,
    reportDate: "2026-04-15"
  },
  {
    id: "3",
    workOrderNo: "YHPC205519003",
    hazardDesc: "【机械伤害隐患】传送带防护罩缺失，运转时存在卷入风险",
    dept: "生产部",
    responsibleDept: "生产部",
    associatedObject: "传送设备",
    associatedUnit: "包装线单元",
    hazardLevel: "一般隐患",
    hazardSource: "-",
    hazardLocation: "万筑集团生产厂区二车间包装线",
    rectificationType: "限期",
    status: HAZARD_STATUS.PENDING_ACCEPT,
    reportDate: "2026-04-20"
  },
  {
    id: "4",
    workOrderNo: "YHPC205519004",
    hazardDesc: "【高处坠落隐患】检修平台护栏松动，作业人员通行存在安全隐患",
    dept: "设备部",
    responsibleDept: "设备部",
    associatedObject: "检修平台",
    associatedUnit: "锅炉单元",
    hazardLevel: "一般隐患",
    hazardSource: "隐患排查",
    hazardLocation: "万筑集团动力车间锅炉房",
    rectificationType: "限期",
    status: HAZARD_STATUS.PENDING_REVIEW,
    reportDate: "2026-05-01"
  },
  {
    id: "5",
    workOrderNo: "YHPC205519005",
    hazardDesc: "【化学品泄漏隐患】危化品仓库通风不良，部分容器标识模糊",
    dept: "安全部",
    responsibleDept: "仓储部",
    associatedObject: "危化品仓库",
    associatedUnit: "储存单元",
    hazardLevel: "重大隐患",
    hazardSource: "上级检查",
    hazardLocation: "万筑集团危化品专用仓库",
    rectificationType: "限期",
    status: HAZARD_STATUS.COMPLETED,
    reportDate: "2026-03-28"
  },
  {
    id: "6",
    workOrderNo: "YHPC205519006",
    hazardDesc: "【物体打击隐患】堆垛超高不稳，叉车通道被占用",
    dept: "仓储部",
    responsibleDept: "仓储部",
    associatedObject: "原料堆场",
    associatedUnit: "堆垛单元",
    hazardLevel: "一般隐患",
    hazardSource: "-",
    hazardLocation: "万筑集团原料仓库堆场区",
    rectificationType: "限期",
    status: HAZARD_STATUS.OVERDUE,
    reportDate: "2026-04-05"
  },
  {
    id: "7",
    workOrderNo: "YHPC205519007",
    hazardDesc: "【触电隐患】临时用电未办理审批，电缆拖地敷设",
    dept: "工程部",
    responsibleDept: "工程部",
    associatedObject: "临时用电",
    associatedUnit: "施工单元",
    hazardLevel: "一般隐患",
    hazardSource: "随手拍",
    hazardLocation: "万筑集团厂区三期施工现场",
    rectificationType: "限期",
    status: HAZARD_STATUS.PENDING,
    reportDate: "2026-05-08"
  },
  {
    id: "8",
    workOrderNo: "YHPC205519008",
    hazardDesc: "【灼烫隐患】蒸汽管道保温层脱落，表面温度过高",
    dept: "动力部",
    responsibleDept: "动力部",
    associatedObject: "蒸汽管道",
    associatedUnit: "供热单元",
    hazardLevel: "一般隐患",
    hazardSource: "日常巡检",
    hazardLocation: "万筑集团动力车间蒸汽管网",
    rectificationType: "限期",
    status: HAZARD_STATUS.PENDING_ACCEPT,
    reportDate: "2026-05-10"
  },
  {
    id: "9",
    workOrderNo: "YHPC205519009",
    hazardDesc: "【车辆伤害隐患】厂区道路标线模糊，限速标识缺失",
    dept: "行政部",
    responsibleDept: "后勤部",
    associatedObject: "厂区道路",
    associatedUnit: "交通单元",
    hazardLevel: "一般隐患",
    hazardSource: "-",
    hazardLocation: "万筑集团生产厂区主干道",
    rectificationType: "限期",
    status: HAZARD_STATUS.COMPLETED,
    reportDate: "2026-04-22"
  },
  {
    id: "10",
    workOrderNo: "YHPC205519010",
    hazardDesc: "【中毒窒息隐患】有限空间未设置警示标识，通风设备故障",
    dept: "安全部",
    responsibleDept: "设备部",
    associatedObject: "污水池",
    associatedUnit: "环保单元",
    hazardLevel: "重大隐患",
    hazardSource: "专项检查",
    hazardLocation: "万筑集团污水处理站",
    rectificationType: "限期",
    status: HAZARD_STATUS.PENDING,
    reportDate: "2026-05-12"
  }
];

/** 隐患清单 mock 列表（扩展至分页演示规模） */
export const MOCK_HAZARD_LIST = (function buildList() {
  const list = [];
  let seq = 0;
  while (list.length < 30) {
    const src = BASE_LIST[seq % BASE_LIST.length];
    list.push({
      ...src,
      id: String(list.length + 1),
      workOrderNo: `YHPC205519${String(list.length + 1).padStart(3, "0")}`
    });
    seq += 1;
  }
  return list;
})();

/** 统计卡片展示汇总（与设计图一致，筛选后仍展示全量汇总） */
export const MOCK_HAZARD_STAT_SUMMARY = {
  total: 1017,
  overdue: 213,
  pending: 427,
  rectifying: 0,
  pendingAccept: 327,
  pendingReview: 1,
  completed: 49
};
