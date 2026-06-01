export {
  MOCK_UNIT_TREE,
  getUnitIdScope
} from "../../safety-compliance-inspection/mock/safety-compliance-inspection-mock";

export const HAZARD_LEVEL_OPTIONS = [
  { label: "一般隐患", value: "一般隐患" },
  { label: "重大隐患", value: "重大隐患" }
];

export const RECTIFY_STATUS_OPTIONS = [
  { label: "待整改", value: "待整改" },
  { label: "整改中", value: "整改中" },
  { label: "已整改", value: "已整改" }
];

export const OVERDUE_OPTIONS = [
  { label: "是", value: "yes" },
  { label: "否", value: "no" }
];

export const HAZARD_UNIT_OPTIONS = [
  { label: "华兴化工有限公司", value: "华兴化工有限公司" },
  { label: "鑫源物流经营部", value: "鑫源物流经营部" },
  { label: "新材料科技公司", value: "新材料科技有限公司" },
  { label: "港务仓储有限公司", value: "港务仓储有限公司" }
];

/** 整改状态标签样式 */
export const RECTIFY_STATUS_STYLE = {
  待整改: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  整改中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  已整改: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" }
};

export function getRectifyStatusStyle(status) {
  const style = RECTIFY_STATUS_STYLE[status];
  if (!style) {
    return {};
  }
  return {
    color: style.color,
    backgroundColor: style.bg,
    borderColor: style.border
  };
}

/** 隐患督办整改列表 mock */
export const MOCK_HAZARD_SUPERVISION_LIST = [
  {
    id: 1,
    unitId: "u1-1",
    operatingUnit: "化工产业园区",
    hazardUnit: "华兴化工有限公司",
    hazardSource: "随机检查",
    hazardLocation: "1号厂房内",
    hazardDesc: "现场灭火器储存位置不符合规范要求",
    hazardCategory: "消防安全",
    hazardLevel: "一般隐患",
    reportTime: "2026-03-06 11:45:18",
    rectifyStatus: "待整改",
    isOverdue: false,
    overdueText: "否"
  },
  {
    id: 2,
    unitId: "u1-1",
    operatingUnit: "--",
    hazardUnit: "--",
    hazardSource: "计划检查",
    hazardLocation: "配电箱下方",
    hazardDesc: "配电箱周边堆放杂物，存在消防隐患",
    hazardCategory: "消防安全",
    hazardLevel: "一般隐患",
    reportTime: "2026-03-05 16:22:40",
    rectifyStatus: "已整改",
    isOverdue: false,
    overdueText: "否"
  },
  {
    id: 3,
    unitId: "u2-2",
    operatingUnit: "新材料产业片区",
    hazardUnit: "新材料科技有限公司",
    hazardSource: "随机检查",
    hazardLocation: "消防泵房",
    hazardDesc: "水压下限报警，管网压力不足",
    hazardCategory: "消防管网",
    hazardLevel: "一般隐患",
    reportTime: "2026-03-04 09:18:05",
    rectifyStatus: "整改中",
    isOverdue: false,
    overdueText: "否"
  },
  {
    id: 4,
    unitId: "u2-1",
    operatingUnit: "港口物流片区",
    hazardUnit: "港务仓储有限公司",
    hazardSource: "计划检查",
    hazardLocation: "消防水池",
    hazardDesc: "水位上限报警，液位计显示异常",
    hazardCategory: "消防水池/水箱",
    hazardLevel: "一般隐患",
    reportTime: "2026-03-03 14:30:52",
    rectifyStatus: "待整改",
    isOverdue: true,
    overdueText: "超期7天"
  },
  {
    id: 5,
    unitId: "u2-1",
    operatingUnit: "--",
    hazardUnit: "鑫源物流经营部",
    hazardSource: "随机检查",
    hazardLocation: "消控室",
    hazardDesc: "消控室离岗，值班人员未到岗",
    hazardCategory: "人员离岗",
    hazardLevel: "一般隐患",
    reportTime: "2026-03-02 08:55:33",
    rectifyStatus: "待整改",
    isOverdue: true,
    overdueText: "超期7天"
  },
  {
    id: 6,
    unitId: "u3-1",
    operatingUnit: "商贸服务片区",
    hazardUnit: "味美餐饮管理服务部",
    hazardSource: "计划检查",
    hazardLocation: "厨房操作区",
    hazardDesc: "燃气软管老化，存在泄漏风险",
    hazardCategory: "消防安全",
    hazardLevel: "一般隐患",
    reportTime: "2026-03-01 17:40:12",
    rectifyStatus: "已整改",
    isOverdue: false,
    overdueText: "否"
  },
  {
    id: 7,
    unitId: "u1-2",
    operatingUnit: "装备制造园区",
    hazardUnit: "安泰消防器材有限公司",
    hazardSource: "随机检查",
    hazardLocation: "仓储区通道",
    hazardDesc: "安全出口指示标识损坏",
    hazardCategory: "消防安全",
    hazardLevel: "一般隐患",
    reportTime: "2026-02-28 10:12:08",
    rectifyStatus: "整改中",
    isOverdue: false,
    overdueText: "否"
  },
  {
    id: 8,
    unitId: "u4-1",
    operatingUnit: "--",
    hazardUnit: "--",
    hazardSource: "计划检查",
    hazardLocation: "生产车间",
    hazardDesc: "临时用电线路敷设不规范",
    hazardCategory: "电气安全",
    hazardLevel: "一般隐患",
    reportTime: "2026-02-25 15:28:44",
    rectifyStatus: "已整改",
    isOverdue: false,
    overdueText: "否"
  },
  {
    id: 9,
    unitId: "u1-1",
    operatingUnit: "化工产业园区",
    hazardUnit: "绿能环保科技有限公司",
    hazardSource: "随机检查",
    hazardLocation: "危废暂存间",
    hazardDesc: "危废标识牌缺失",
    hazardCategory: "环保安全",
    hazardLevel: "重大隐患",
    reportTime: "2026-02-20 11:05:19",
    rectifyStatus: "待整改",
    isOverdue: true,
    overdueText: "超期7天"
  },
  {
    id: 10,
    unitId: "u3-1",
    operatingUnit: "商贸服务片区",
    hazardUnit: "嘉诚包装材料经营部",
    hazardSource: "计划检查",
    hazardLocation: "装卸平台",
    hazardDesc: "防护栏杆部分缺失",
    hazardCategory: "机械安全",
    hazardLevel: "一般隐患",
    reportTime: "2026-02-15 09:33:27",
    rectifyStatus: "已整改",
    isOverdue: false,
    overdueText: "否"
  }
];
