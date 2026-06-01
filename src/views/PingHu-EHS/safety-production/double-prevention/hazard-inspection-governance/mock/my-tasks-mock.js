const INSPECTION_BASE = [
  {
    taskCode: "PCRW-2026-0001",
    planCode: "PC-2026-0001",
    planName: "145巡线组[岗位级]每日风险排查",
    inspectMode: "顺序",
    taskStatus: "待执行",
    inspector: "张三",
    planInspectTime: "2026-05-17 08:00:00",
    pointCount: 9,
    checkItemCount: 45,
    foundHazardCount: 0,
    currentPointIndex: 1
  },
  {
    taskCode: "PCRW-2026-0002",
    planCode: "PC-2026-0008",
    planName: "配电室[班组级]每日风险排查",
    inspectMode: "无序",
    taskStatus: "执行中",
    inspector: "李四",
    planInspectTime: "2026-05-17 09:00:00",
    actualStartTime: "2026-05-17 09:15:00",
    pointCount: 3,
    checkItemCount: 18,
    qualifiedCount: 12,
    unqualifiedCount: 1,
    foundHazardCount: 1,
    currentPointIndex: 2
  },
  {
    taskCode: "PCRW-2026-0003",
    planCode: "PC-2026-0012",
    planName: "危化品仓库专项排查",
    inspectMode: "顺序",
    taskStatus: "已完成",
    inspector: "王五",
    planInspectTime: "2026-05-16 14:00:00",
    actualStartTime: "2026-05-16 14:10:00",
    actualEndTime: "2026-05-16 16:30:00",
    pointCount: 5,
    checkItemCount: 32,
    qualifiedCount: 30,
    unqualifiedCount: 2,
    foundHazardCount: 2
  }
];

const RECTIFY_BASE = [
  {
    taskCode: "ZGRW-2026-0001",
    hazardCode: "YH-2026-05-0001",
    hazardName: "1号仓库消防通道堵塞",
    hazardLevel: "一般隐患",
    hazardType: "火灾",
    rectifyStatus: "待整改",
    rectifyPerson: "李四",
    rectifyDeadline: "2026-05-17",
    rectifyMeasures: "清理通道杂物，设置禁放标识",
    overdueFlag: false,
    returnCount: 0
  },
  {
    taskCode: "ZGRW-2026-0002",
    hazardCode: "YH-2026-05-0002",
    hazardName: "配电间电缆桥架绝缘层老化",
    hazardLevel: "一般隐患",
    hazardType: "触电",
    rectifyStatus: "整改中",
    rectifyPerson: "赵六",
    rectifyDeadline: "2026-05-18",
    rectifyMeasures: "更换老化电缆，加装防护套管",
    rectifyStartTime: "2026-05-12 10:00:00",
    overdueFlag: false,
    returnCount: 0
  },
  {
    taskCode: "ZGRW-2026-0003",
    hazardCode: "YH-2026-04-0088",
    hazardName: "液氨装卸站安全阀未定期校验",
    hazardLevel: "重大隐患",
    hazardType: "中毒和窒息",
    rectifyStatus: "已提交验收",
    rectifyPerson: "吴九",
    rectifyDeadline: "2026-05-28",
    rectifyMeasures: "委托有资质单位校验安全阀并出具报告",
    rectifyCompleteTime: "2026-05-11 16:00:00",
    acceptPerson: "郑十",
    overdueFlag: false,
    returnCount: 0
  }
];

import {
  buildHazardCategoryPath,
  buildMockAuditTime
} from "../my-tasks/mock/snapshot-detail-mock";

/** 随手拍样例数据（与设计图字段一致） */
const SNAPSHOT_BASE = [
  {
    reporter: "张三",
    reporterOrg: "万筑集团/安全管理部",
    hazardUnit: "万筑集团-生产部",
    hazardDesc: "测试",
    hazardCategory: "消防安全管理",
    hazardLocation: "井场一号区",
    building: "井场",
    floor: "井场",
    hazardLevel: "一般隐患（C级）",
    reportTime: "2026-02-05 21:56:56",
    auditStatus: "已审核",
    confirmStatus: "已确认",
    auditor: "李四",
    auditTime: "2026-02-05 21:59:35",
    rectifyPerson: "王五"
  },
  {
    reporter: "张明",
    hazardUnit: "万筑集团-物流部",
    hazardDesc: "消泡剂管线阀门开关牌错误",
    hazardCategory: "",
    hazardLocation: "消泡剂管线",
    building: "场站",
    floor: "平面图",
    hazardLevel: "一般隐患（C级）",
    reportTime: "2025-11-26 09:08",
    auditStatus: "已审核",
    confirmStatus: "已确认",
    auditor: "周八"
  },
  {
    reporter: "李华",
    hazardUnit: "万筑集团-仓储部",
    hazardLocation: "堆场区-3号通道",
    hazardDesc: "随手拍",
    hazardCategory: "安全标识类",
    hazardLevel: "一般隐患（C级）",
    reportTime: "2026-05-16 11:20",
    auditStatus: "待审核",
    confirmStatus: "待确认",
    auditor: ""
  },
  {
    reporter: "王芳",
    hazardUnit: "万筑集团-生产部",
    hazardLocation: "危化品区-装卸平台",
    hazardDesc: "缺失必须消除静电",
    hazardCategory: "消防水池/水箱",
    hazardLevel: "一般隐患（C级）",
    reportTime: "2026-05-15 09:45",
    auditStatus: "已审核",
    confirmStatus: "已确认",
    auditor: "赵六"
  },
  {
    reporter: "刘强",
    hazardUnit: "万筑集团-设备部",
    hazardLocation: "动力车间-锅炉房楼梯",
    hazardDesc: "消防设施故障",
    hazardCategory: "标志与标识",
    hazardLevel: "一般隐患（B级）",
    reportTime: "2026-05-14 16:10",
    auditStatus: "待审核",
    confirmStatus: "待确认",
    auditor: ""
  },
  {
    reporter: "陈静",
    hazardUnit: "万筑集团-研发中心",
    hazardLocation: "实验室-3楼通风柜区",
    hazardDesc: "安全出口指示标志脱落",
    hazardCategory: "标志与标识",
    hazardLevel: "一般隐患（C级）",
    reportTime: "2026-05-14 10:00",
    auditStatus: "已审核",
    confirmStatus: "已确认",
    auditor: "孙七"
  },
  {
    reporter: "赵磊",
    hazardUnit: "万筑集团-行政部",
    hazardLocation: "办公楼-地下车库",
    hazardDesc: "灭火器压力不足",
    hazardCategory: "消防安全管理",
    hazardLevel: "",
    reportTime: "2026-05-13 14:25",
    auditStatus: "已审核",
    confirmStatus: "待确认",
    auditor: "周八"
  },
  {
    reporter: "孙丽",
    hazardUnit: "平湖分公司-安保部",
    hazardLocation: "园区北门岗亭",
    hazardDesc: "配电箱门未关闭",
    hazardCategory: "",
    hazardLevel: "",
    reportTime: "2026-05-12 08:30",
    auditStatus: "待审核",
    confirmStatus: "待确认",
    auditor: ""
  },
  {
    reporter: "周杰",
    hazardUnit: "万筑集团-物流部",
    hazardLocation: "A库-装卸区",
    hazardDesc: "叉车通道有积水打滑",
    hazardCategory: "消防安全管理",
    hazardLevel: "一般隐患（C级）",
    reportTime: "2026-05-11 17:50",
    auditStatus: "已审核",
    confirmStatus: "已确认",
    auditor: "吴九"
  }
];

/** 随手拍统计（与设计图一致） */
export const SNAPSHOT_STAT = {
  total: 277,
  audited: 262,
  pending: 15
};

/** 隐患等级筛选 */
export const SNAPSHOT_HAZARD_LEVEL_OPTIONS = [
  { label: "全部", value: "" },
  { label: "一般隐患（C级）", value: "一般隐患（C级）" },
  { label: "一般隐患（B级）", value: "一般隐患（B级）" },
  { label: "一般隐患（A级）", value: "一般隐患（A级）" },
  { label: "重大隐患", value: "重大隐患" }
];

function expand(base, prefix, count = 15) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const src = base[i % base.length];
    list.push({
      id: `${prefix}-${i + 1}`,
      ...src
    });
  }
  return list;
}

/**
 * 构建随手拍列表（277条，约15条待审核）
 */
function buildSnapshotList() {
  const list = [];
  const total = SNAPSHOT_STAT.total;
  for (let i = 0; i < total; i++) {
    const src = SNAPSHOT_BASE[i % SNAPSHOT_BASE.length];
    const auditStatus = i < SNAPSHOT_STAT.pending ? "待审核" : "已审核";
    const confirmStatus =
      auditStatus === "待审核" ? "待确认" : i % 12 === 0 ? "待确认" : "已确认";
    const category = src.hazardCategory || "";
    list.push({
      id: `snap-${i + 1}`,
      recordCode: `SSP-2026-${String(i + 101).padStart(4, "0")}`,
      auditCode: `SPSH-2026-${String(i + 1).padStart(4, "0")}`,
      reporter: src.reporter,
      reporterOrg:
        src.reporterOrg ||
        (src.hazardUnit ? src.hazardUnit.replace("-", "/") : "万筑集团"),
      hazardUnit: src.hazardUnit,
      hazardLocation: src.hazardLocation,
      hazardDesc: src.hazardDesc,
      hazardCategory: category,
      hazardCategoryPath:
        src.hazardCategoryPath || buildHazardCategoryPath(category),
      hazardLevel: src.hazardLevel || "",
      reportTime: src.reportTime,
      building: src.building || "场站",
      floor: src.floor || "平面图",
      hazardImages: src.hazardImages || [],
      auditStatus,
      confirmStatus,
      auditor: auditStatus === "已审核" ? src.auditor || "周八" : "",
      auditTime:
        auditStatus === "已审核"
          ? src.auditTime || buildMockAuditTime(src.reportTime)
          : "",
      rectifyPerson:
        auditStatus === "已审核" && confirmStatus === "已确认"
          ? src.rectifyPerson || src.reporter || ""
          : "",
      formalHazardLocation: src.building || src.hazardLocation || "",
      legalBasis: "--",
      complianceRequirement: "--",
      legalText: "--",
      photoCount: (i % 4) + 1
    });
  }
  return list;
}

export const MOCK_INSPECTION_TASKS = expand(INSPECTION_BASE, "insp").map(
  (item, i) => ({
    ...item,
    taskCode: `PCRW-2026-${String(i + 1).padStart(4, "0")}`
  })
);

export const MOCK_RECTIFY_TASKS = expand(RECTIFY_BASE, "rect").map(
  (item, i) => ({
    ...item,
    taskCode: `ZGRW-2026-${String(i + 1).padStart(4, "0")}`
  })
);

export const MOCK_SNAPSHOT_AUDITS = buildSnapshotList();

export const INSPECTION_TASK_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: "待执行", value: "待执行" },
  { label: "执行中", value: "执行中" },
  { label: "已完成", value: "已完成" },
  { label: "已超期", value: "已超期" }
];

export const RECTIFY_TASK_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: "待整改", value: "待整改" },
  { label: "整改中", value: "整改中" },
  { label: "已提交验收", value: "已提交验收" },
  { label: "验收不通过", value: "验收不通过" },
  { label: "已销项", value: "已销项" }
];

export const SNAPSHOT_AUDIT_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: "待审核", value: "待审核" },
  { label: "已审核", value: "已审核" }
];
