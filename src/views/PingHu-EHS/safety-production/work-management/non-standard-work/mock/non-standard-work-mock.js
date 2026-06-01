/** 一级标签 */
export const PRIMARY_TAB_LIST = [
  { key: "applied", label: "我申请的作业" },
  { key: "involved", label: "我参与的作业" },
  { key: "all", label: "全部作业" }
];

/** 状态标签 */
export const STATUS_TAB_LIST = [
  { key: "applying", label: "申请中" },
  { key: "inProgress", label: "作业中" },
  { key: "completed", label: "已完成" },
  { key: "voided", label: "作废" }
];

export const WORK_LEVEL_OPTIONS = [
  { label: "一级", value: "一级" },
  { label: "二级", value: "二级" },
  { label: "三级", value: "三级" }
];

export const WORK_PROGRESS_STYLE = {
  申请中: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  审批中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  作业中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  待验收: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  已完成: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  已作废: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" }
};

export const STORAGE_KEY = "ph_ehs_non_standard_work_list";

export function getWorkProgressStyle(status) {
  const s = WORK_PROGRESS_STYLE[status];
  if (!s) return {};
  return { color: s.color, backgroundColor: s.bg, borderColor: s.border };
}

function formatNow() {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
    d.getDate()
  )}`;
  const time = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  return `${date} ${time}`;
}

function buildDetail(base) {
  return {
    ...base,
    workType: "非标作业",
    workLevel: base.workLevel || "二级",
    workBelongUnit: base.workBelongUnit || base.workLocation,
    safetyBriefingPerson: base.safetyBriefingPerson || "李安全",
    supervisor: base.supervisor || "张监护",
    workLocationDetail: base.workLocationDetail || base.workLocation,
    approver: base.approver || "王主任",
    acceptanceApprover: base.acceptanceApprover || "赵经理",
    copyToMembers: base.copyToMembers || "安全环保部、设备部",
    linkedTickets: base.linkedTickets || [],
    workPersonnel: base.workPersonnel || [
      { name: "刘强", post: "维修工", dept: "设备部", unit: "设备维修班" },
      { name: "陈明", post: "焊工", dept: "设备部", unit: "外协单位" }
    ],
    attachments: base.attachments || [{ name: "作业方案.pdf", size: "1.2MB" }],
    workPlan: base.workPlan || "按检修方案执行，作业前完成隔离与交底。",
    applicant: base.applicant || base.chargePerson,
    applyUnit: base.applyUnit || base.workUnit,
    applyTime: base.applyTime || formatNow(),
    actualStartTime: base.actualStartTime || "",
    actualEndTime: base.actualEndTime || "",
    briefing: base.briefing || {
      content: "作业前已进行安全技术交底，明确危险有害因素及应急措施。",
      briefingPerson: base.safetyBriefingPerson || "李安全",
      briefingSignTime: "2026-05-12 07:50",
      attachments: [{ name: "交底记录.docx" }],
      recipients: [
        { name: "王建国", signTime: "2026-05-12 07:55" },
        { name: "刘强", signTime: "2026-05-12 07:56" }
      ]
    },
    approvalList: base.approvalList || [
      {
        nodeName: "部门负责人审批",
        approver: "王主任",
        opinion: "同意按方案实施，注意现场监护。",
        sitePhotos: ["现场照片1.jpg"],
        signTime: "2026-05-11 16:30",
        signed: true
      }
    ],
    monitoringList: base.monitoringList || [
      {
        deviceName: "可燃气体探测器-A3",
        location: "3号车间一层",
        monitorStatus: "正常",
        eventDesc: "浓度监测正常",
        disposeStatus: "—",
        receiveTime: "2026-05-12 09:00"
      }
    ],
    hazardList: base.hazardList || [
      {
        location: "作业平台东侧",
        description: "脚手架踏板松动",
        category: "设备设施",
        level: "一般",
        rectStatus: "已整改",
        reportTime: "2026-05-12 10:20"
      }
    ],
    acceptance: base.acceptance || {
      actualStartTime: "2026-05-12 08:10",
      actualEndTime: "2026-05-12 17:30",
      endCriteria: "管道试压合格，现场工完场清",
      videoRecords: ["完工视频.mp4"],
      completionPhotos: ["完工照片1.jpg", "完工照片2.jpg"],
      attachments: [{ name: "验收单.pdf" }],
      submitSign: "王建国",
      submitDate: "2026-05-12 17:45",
      approvalList: [
        {
          nodeName: "验收审批",
          approver: "赵经理",
          opinion: "现场验收合格，同意关闭作业票。",
          sitePhotos: ["验收现场.jpg"],
          signTime: "2026-05-12 18:00",
          signed: true
        }
      ]
    },
    supervision: base.supervision || {
      unitName: base.workUnit,
      workContent: base.workContent,
      location: base.workLocation,
      startTime: base.planStartTime,
      endTime: base.planEndTime,
      supervisor: base.supervisor || "张监护",
      chargePerson: base.chargePerson,
      personnelSummary: "王建国、刘强、陈明"
    }
  };
}

const DEFAULT_LIST = [
  buildDetail({
    id: "nsw-001",
    primaryTab: "applied",
    statusTab: "completed",
    workProgress: "已完成",
    ticketNo: "FBZY20260512001",
    workName: "车间管道检修",
    workContent: "对3号车间蒸汽管道进行非标检修及法兰更换",
    chargePerson: "王建国",
    workUnit: "设备维修班",
    planStartTime: "2026-05-12 08:00",
    planEndTime: "2026-05-12 18:00",
    workLocation: "3号车间一层",
    applyTime: "2026-05-10 14:20",
    pendingHandler: "—",
    monitorEnabled: true,
    actualStartTime: "2026-05-12 08:10",
    actualEndTime: "2026-05-12 17:30",
    linkedTickets: ["WX-2026-0508-002"]
  }),
  buildDetail({
    id: "nsw-002",
    primaryTab: "involved",
    statusTab: "inProgress",
    workProgress: "作业中",
    ticketNo: "FBZY20260518002",
    workName: "机房UPS电池更换",
    workContent: "数据中心机房UPS电池组更换及临时电缆敷设",
    chargePerson: "赵磊",
    workUnit: "信息技术部",
    planStartTime: "2026-05-21 09:00",
    planEndTime: "2026-05-21 17:00",
    workLocation: "A栋数据中心",
    applyTime: "2026-05-18 10:05",
    pendingHandler: "张监护",
    monitorEnabled: true,
    workLevel: "一级",
    acceptance: {
      actualStartTime: "2026-05-21 09:15",
      actualEndTime: "",
      endCriteria: "",
      videoRecords: [],
      completionPhotos: [],
      attachments: [],
      submitSign: "",
      submitDate: "",
      approvalList: []
    }
  }),
  buildDetail({
    id: "nsw-003",
    primaryTab: "applied",
    statusTab: "applying",
    workProgress: "审批中",
    ticketNo: "FBZY20260520003",
    workName: "雨棚钢结构更换",
    workContent: "物流月台雨棚钢结构局部更换及防腐",
    chargePerson: "张鹏",
    workUnit: "物流建设施工单位",
    planStartTime: "2026-05-24 07:00",
    planEndTime: "2026-05-24 19:00",
    workLocation: "物流月台",
    applyTime: "2026-05-20 11:30",
    pendingHandler: "王主任",
    monitorEnabled: false,
    approvalList: [],
    briefing: {
      content: "",
      briefingPerson: "",
      briefingSignTime: "",
      attachments: [],
      recipients: []
    }
  }),
  buildDetail({
    id: "nsw-004",
    primaryTab: "involved",
    statusTab: "applying",
    workProgress: "申请中",
    ticketNo: "FBZY20260521004",
    workName: "幕墙清洁修补",
    workContent: "展厅玻璃幕墙清洁及密封胶修补",
    chargePerson: "何斌",
    workUnit: "外墙维保单位",
    planStartTime: "2026-05-27 08:00",
    planEndTime: "2026-05-27 12:00",
    workLocation: "展示中心",
    applyTime: "2026-05-20 15:10",
    pendingHandler: "李安全",
    monitorEnabled: false
  }),
  buildDetail({
    id: "nsw-005",
    primaryTab: "applied",
    statusTab: "voided",
    workProgress: "已作废",
    ticketNo: "FBZY20260501005",
    workName: "临时用电拆除",
    workContent: "施工现场临时配电箱拆除（计划变更作废）",
    chargePerson: "冯军",
    workUnit: "电气安装班组",
    planStartTime: "2026-05-15 09:00",
    planEndTime: "2026-05-15 12:00",
    workLocation: "P2停车场",
    applyTime: "2026-05-14 09:00",
    pendingHandler: "—",
    monitorEnabled: false
  })
];

export function loadWorkList() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (e) {
    // ignore
  }
  return DEFAULT_LIST.map(item => ({ ...item }));
}

export function saveWorkList(list) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getWorkById(id) {
  const list = loadWorkList();
  const item = list.find(w => String(w.id) === String(id));
  return item ? buildDetail({ ...item }) : null;
}

export function addWork(record) {
  const list = loadWorkList();
  const item = buildDetail({
    id: `nsw-${Date.now()}`,
    primaryTab: "applied",
    statusTab: "applying",
    workProgress: "申请中",
    applyTime: formatNow(),
    pendingHandler: record.approver || "待分配",
    monitorEnabled: false,
    ...record
  });
  list.unshift(item);
  saveWorkList(list);
  return item;
}

export function updateWork(id, fields) {
  const list = loadWorkList();
  const idx = list.findIndex(w => String(w.id) === String(id));
  if (idx > -1) {
    list[idx] = buildDetail({ ...list[idx], ...fields });
    saveWorkList(list);
    return list[idx];
  }
  return null;
}

export function removeWork(id) {
  const list = loadWorkList().filter(w => String(w.id) !== String(id));
  saveWorkList(list);
}

/** @deprecated */
export const MOCK_NON_STANDARD_WORK_LIST = DEFAULT_LIST;
