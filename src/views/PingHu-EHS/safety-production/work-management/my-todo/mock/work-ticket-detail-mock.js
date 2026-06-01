/** 作业票详情 mock */

const WORK_TICKET_MAP = {
  "todo-001": {
    id: "todo-001",
    ticketNo: "WX-2026-0512-001",
    workType: "危险作业",
    workTypeLevel: "高处作业 / 三级",
    workContent: "3号仓库东侧外墙防水修缮及脚手架搭设",
    workName: "仓库外墙防水修缮",
    planTime: "2026-05-20 08:00 ~ 2026-05-20 18:00",
    planStartTime: "2026-05-20 08:00",
    planEndTime: "2026-05-20 18:00",
    chargePerson: "李强",
    workUnit: "平湖园区物业维修组",
    applicant: "王明",
    applyUnit: "园区运营部",
    workProgress: "待审批",
    applyTime: "2026-05-19 14:20",
    workLocation: "3号仓库东侧",
    riskLevel: "较大风险"
  },
  "todo-002": {
    id: "todo-002",
    ticketNo: "FB-2026-0510-003",
    workType: "非标作业",
    workTypeLevel: "临时用电",
    workContent: "数据中心机房UPS电池更换及临时电缆敷设",
    workName: "UPS电池更换",
    planTime: "2026-05-21 09:00 ~ 2026-05-21 17:00",
    planStartTime: "2026-05-21 09:00",
    planEndTime: "2026-05-21 17:00",
    chargePerson: "赵磊",
    workUnit: "信息技术部",
    applicant: "陈静",
    applyUnit: "信息技术部",
    workProgress: "审批中",
    applyTime: "2026-05-18 10:05",
    workLocation: "A栋数据中心机房",
    riskLevel: "一般风险"
  },
  "todo-003": {
    id: "todo-003",
    ticketNo: "WX-2026-0508-002",
    workType: "危险作业",
    workTypeLevel: "动火作业 / 二级",
    workContent: "污水处理站管道焊接维修",
    workName: "管道焊接维修",
    planTime: "2026-05-22 13:00 ~ 2026-05-22 17:00",
    planStartTime: "2026-05-22 13:00",
    planEndTime: "2026-05-22 17:00",
    chargePerson: "周伟",
    workUnit: "环保设施运维单位",
    applicant: "孙浩",
    applyUnit: "安全环保部",
    workProgress: "待评估",
    applyTime: "2026-05-17 16:40",
    workLocation: "污水处理站",
    riskLevel: "待辨识"
  },
  "todo-004": {
    id: "todo-004",
    ticketNo: "LX-2026-0515-001",
    workType: "零星小散作业",
    workTypeLevel: "一般",
    workContent: "办公楼B座5层空调室外机支架加固",
    workName: "空调支架加固",
    planTime: "2026-05-23 08:30 ~ 2026-05-23 12:00",
    planStartTime: "2026-05-23 08:30",
    planEndTime: "2026-05-23 12:00",
    chargePerson: "刘洋",
    workUnit: "后勤服务中心",
    applicant: "刘洋",
    applyUnit: "后勤服务中心",
    workProgress: "待确认",
    applyTime: "2026-05-19 09:15",
    workLocation: "B座5层",
    riskLevel: "低风险"
  },
  "todo-005": {
    id: "todo-005",
    ticketNo: "FB-2026-0505-001",
    workType: "非标作业",
    workTypeLevel: "吊装作业",
    workContent: "物流月台雨棚钢结构局部更换",
    workName: "雨棚钢结构更换",
    planTime: "2026-05-24 07:00 ~ 2026-05-24 19:00",
    planStartTime: "2026-05-24 07:00",
    planEndTime: "2026-05-24 19:00",
    chargePerson: "张鹏",
    workUnit: "物流建设施工单位",
    applicant: "黄海",
    applyUnit: "物流管理部",
    workProgress: "实施中",
    applyTime: "2026-05-16 11:30",
    workLocation: "物流月台区域",
    riskLevel: "较大风险"
  },
  "todo-006": {
    id: "todo-006",
    ticketNo: "WX-2026-0501-004",
    workType: "危险作业",
    workTypeLevel: "受限空间 / 一级",
    workContent: "地下消防水池清淤及防腐涂装",
    workName: "消防水池清淤",
    planTime: "2026-05-18 08:00 ~ 2026-05-18 16:00",
    planStartTime: "2026-05-18 08:00",
    planEndTime: "2026-05-18 16:00",
    chargePerson: "吴刚",
    workUnit: "消防维保单位",
    applicant: "郑凯",
    applyUnit: "安全环保部",
    workProgress: "待验收",
    applyTime: "2026-05-14 15:00",
    workLocation: "地下消防水池",
    riskLevel: "重大风险"
  },
  "todo-007": {
    id: "todo-007",
    ticketNo: "LX-2026-0518-002",
    workType: "零星小散作业",
    workTypeLevel: "一般",
    workContent: "园区南门绿化带树木修剪",
    workName: "树木修剪",
    planTime: "2026-05-25 14:00 ~ 2026-05-25 17:00",
    planStartTime: "2026-05-25 14:00",
    planEndTime: "2026-05-25 17:00",
    chargePerson: "钱芳",
    workUnit: "绿化养护班组",
    applicant: "钱芳",
    applyUnit: "后勤服务中心",
    workProgress: "待审批",
    applyTime: "2026-05-20 08:50",
    workLocation: "园区南门",
    riskLevel: "低风险"
  },
  "todo-008": {
    id: "todo-008",
    ticketNo: "WX-2026-0516-005",
    workType: "危险作业",
    workTypeLevel: "临时用电 / 二级",
    workContent: "充电桩区域电缆沟开挖及敷设",
    workName: "电缆沟敷设",
    planTime: "2026-05-26 09:00 ~ 2026-05-26 18:00",
    planStartTime: "2026-05-26 09:00",
    planEndTime: "2026-05-26 18:00",
    chargePerson: "冯军",
    workUnit: "电气安装班组",
    applicant: "林涛",
    applyUnit: "设备能源部",
    workProgress: "评估中",
    applyTime: "2026-05-19 17:20",
    workLocation: "P2停车场充电桩区",
    riskLevel: "一般风险"
  },
  "todo-009": {
    id: "todo-009",
    ticketNo: "FB-2026-0512-002",
    workType: "非标作业",
    workTypeLevel: "高处作业",
    workContent: "展厅玻璃幕墙清洁及密封胶修补",
    workName: "幕墙清洁修补",
    planTime: "2026-05-27 08:00 ~ 2026-05-27 12:00",
    planStartTime: "2026-05-27 08:00",
    planEndTime: "2026-05-27 12:00",
    chargePerson: "何斌",
    workUnit: "外墙维保单位",
    applicant: "宋丽",
    applyUnit: "行政部",
    workProgress: "待确认",
    applyTime: "2026-05-20 10:10",
    workLocation: "展示中心",
    riskLevel: "较大风险"
  },
  "todo-010": {
    id: "todo-010",
    ticketNo: "WX-2026-0510-006",
    workType: "危险作业",
    workTypeLevel: "动土作业 / 三级",
    workContent: "厂区雨水管网改造开挖施工",
    workName: "雨水管网改造",
    planTime: "2026-05-28 07:30 ~ 2026-05-29 18:00",
    planStartTime: "2026-05-28 07:30",
    planEndTime: "2026-05-29 18:00",
    chargePerson: "唐勇",
    workUnit: "市政施工队",
    applicant: "马超",
    applyUnit: "工程管理部",
    workProgress: "待验收",
    applyTime: "2026-05-18 13:45",
    workLocation: "厂区东侧道路",
    riskLevel: "较大风险"
  }
};

/** 风险评估项 */
export const DEFAULT_RISK_ITEMS = [
  {
    id: "r1",
    hazard: "高处坠落",
    level: "较大",
    measure: "系挂安全带，设置安全网",
    confirmed: false
  },
  {
    id: "r2",
    hazard: "物体打击",
    level: "一般",
    measure: "工具防坠，下方设置警戒",
    confirmed: false
  },
  {
    id: "r3",
    hazard: "触电",
    level: "一般",
    measure: "临时用电审批，漏电保护",
    confirmed: false
  }
];

/** 安全措施项 */
export const DEFAULT_SAFETY_MEASURES = [
  {
    id: "s1",
    content: "作业前进行安全技术交底",
    confirmed: false,
    signed: false
  },
  {
    id: "s2",
    content: "配备合格个体防护用品",
    confirmed: false,
    signed: false
  },
  {
    id: "s3",
    content: "现场设置警戒标识与监护人",
    confirmed: false,
    signed: false
  },
  {
    id: "s4",
    content: "消防器材与应急通道畅通",
    confirmed: false,
    signed: false
  }
];

/** 现场实施检查项 */
export const DEFAULT_FIELD_CHECKS = [
  { id: "f1", content: "作业人员持证上岗", done: false },
  { id: "f2", content: "安全交底签字完成", done: false },
  { id: "f3", content: "气体检测合格（如适用）", done: false },
  { id: "f4", content: "监护人到岗履职", done: false }
];

/** 验收检查项 */
export const DEFAULT_ACCEPTANCE_ITEMS = [
  { id: "a1", content: "作业现场已清理恢复", checked: false },
  { id: "a2", content: "无遗留火源及危险能量", checked: false },
  { id: "a3", content: "工器具物料已清点离场", checked: false },
  { id: "a4", content: "相关方签字确认完成", checked: false }
];

/**
 * 获取作业票详情
 */
export function getWorkTicketById(id) {
  const item = WORK_TICKET_MAP[id];
  return item ? { ...item } : null;
}

/**
 * 基本信息展示字段
 */
export const WORK_BASE_INFO_PROPS = [
  { label: "作业票编号", prop: "ticketNo", span: 12 },
  { label: "作业类型", prop: "workType", span: 12 },
  { label: "作业类型/等级", prop: "workTypeLevel", span: 12 },
  { label: "作业进度", prop: "workProgress", span: 12 },
  { label: "作业内容", prop: "workContent", span: 24 },
  { label: "计划时间", prop: "planTime", span: 12 },
  { label: "作业地点", prop: "workLocation", span: 12 },
  { label: "负责人", prop: "chargePerson", span: 12 },
  { label: "作业单位", prop: "workUnit", span: 12 },
  { label: "申请人", prop: "applicant", span: 12 },
  { label: "申请单位", prop: "applyUnit", span: 12 },
  { label: "申请时间", prop: "applyTime", span: 12 }
];
