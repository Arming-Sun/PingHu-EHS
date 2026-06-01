export const PRIMARY_TAB_LIST = [
  { key: "applied", label: "我申请的作业" },
  { key: "involved", label: "我参与的作业" },
  { key: "all", label: "全部作业" }
];

export const STATUS_TAB_LIST = [
  { key: "applying", label: "申请中" },
  { key: "inProgress", label: "作业中" },
  { key: "completed", label: "已完成" },
  { key: "voided", label: "作废" }
];

export const WORK_TYPE_OPTIONS = [
  { label: "零星维修", value: "零星维修" },
  { label: "小散装修", value: "小散装修" },
  { label: "临时保洁", value: "临时保洁" },
  { label: "绿化养护", value: "绿化养护" },
  { label: "其他", value: "其他" }
];

export const WORK_LEVEL_OPTIONS = [
  { label: "一般", value: "一般" },
  { label: "较复杂", value: "较复杂" }
];

export const WORK_PROGRESS_STYLE = {
  申请中: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  审批中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  待评估: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  作业中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  待验收: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  已完成: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  已作废: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" }
};

export const STORAGE_KEY = "ph_ehs_scattered_small_work_list";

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
    workCategory: "零星小散作业",
    workMethod: base.workMethod || "按现场管理要求及安全须知实施",
    workBelongUnit: base.workBelongUnit || base.workLocation,
    safetyBriefingPerson: base.safetyBriefingPerson || "李安全",
    supervisor: base.supervisor || "张监护",
    workLocationDetail: base.workLocationDetail || base.workLocation,
    approver: base.approver || "王主任",
    acceptanceApprover: base.acceptanceApprover || "赵经理",
    copyToMembers: base.copyToMembers || "后勤服务中心",
    linkedTickets: base.linkedTickets || [],
    workPersonnel: base.workPersonnel || [
      { name: "刘洋", post: "维修工", dept: "后勤部", unit: "后勤服务中心" }
    ],
    specialPersonnel: base.specialPersonnel || [],
    attachments: base.attachments || [
      { name: "作业安全须知.pdf", size: "0.8MB" }
    ],
    workPlan: base.workPlan || "作业前完成现场交底，作业后工完场清。",
    applicant: base.applicant || base.chargePerson,
    applyUnit: base.applyUnit || base.workUnit,
    applyTime: base.applyTime || formatNow(),
    riskAssessment: base.riskAssessment || {
      result: "低风险，已告知注意事项",
      remark: "不涉及动火、高处等特种作业",
      attachments: [],
      gasDetectionRequired: false,
      gasFrequency: "",
      gasList: []
    },
    safetyMeasureList: base.safetyMeasureList || [
      {
        content: "作业区域设置警示标识",
        sitePhotos: ["标识照片.jpg"],
        confirmer: "张监护",
        confirmTime: "2026-05-23 08:30",
        confirmResult: "已落实"
      }
    ],
    briefing: base.briefing || {
      briefingPerson: base.safetyBriefingPerson || "李安全",
      briefingSignTime: "2026-05-23 08:25",
      attachments: [],
      recipients: [{ name: "刘洋", signTime: "2026-05-23 08:28" }]
    },
    approvalList: base.approvalList || [
      {
        nodeName: "部门负责人审批",
        approver: "王主任",
        opinion: "同意，注意现场监护",
        sitePhotos: [],
        signTime: "2026-05-22 16:00",
        signed: true
      }
    ],
    monitoringList: base.monitoringList || [],
    hazardList: base.hazardList || [],
    acceptance: base.acceptance || {
      actualStartTime: "2026-05-23 08:35",
      actualEndTime: "2026-05-23 11:50",
      endCriteria: "支架加固完成，现场无遗留物",
      videoRecords: [],
      completionPhotos: ["完工照片.jpg"],
      attachments: [],
      submitSign: "刘洋",
      submitDate: "2026-05-23 12:00",
      approvalList: [
        {
          nodeName: "验收审批",
          approver: "赵经理",
          opinion: "验收合格",
          sitePhotos: [],
          attachments: [],
          signTime: "2026-05-23 12:10",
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
      personnelSummary: "刘洋"
    }
  };
}

const DEFAULT_LIST = [
  buildDetail({
    id: "ssw-001",
    primaryTab: "applied",
    statusTab: "completed",
    workProgress: "已完成",
    ticketNo: "LX20260523001",
    workType: "零星维修",
    workLevel: "一般",
    workContent: "办公楼B座5层空调室外机支架加固",
    chargePerson: "刘洋",
    workUnit: "后勤服务中心",
    planStartTime: "2026-05-23 08:30",
    planEndTime: "2026-05-23 12:00",
    workLocation: "B座5层",
    applyTime: "2026-05-22 09:15",
    pendingHandler: "—",
    monitorEnabled: false
  }),
  buildDetail({
    id: "ssw-002",
    primaryTab: "involved",
    statusTab: "inProgress",
    workProgress: "作业中",
    ticketNo: "LX20260525002",
    workType: "绿化养护",
    workLevel: "一般",
    workContent: "园区南门绿化带树木修剪",
    chargePerson: "钱芳",
    workUnit: "绿化养护班组",
    planStartTime: "2026-05-25 14:00",
    planEndTime: "2026-05-25 17:00",
    workLocation: "园区南门",
    applyTime: "2026-05-24 10:00",
    pendingHandler: "张监护",
    monitorEnabled: true,
    acceptance: {
      actualStartTime: "2026-05-25 14:10",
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
    id: "ssw-003",
    primaryTab: "applied",
    statusTab: "applying",
    workProgress: "审批中",
    ticketNo: "LX20260526003",
    workType: "小散装修",
    workLevel: "较复杂",
    workContent: "会议室墙面局部修补及粉刷",
    chargePerson: "孙伟",
    workUnit: "装修班组",
    planStartTime: "2026-05-28 09:00",
    planEndTime: "2026-05-28 18:00",
    workLocation: "行政楼3层",
    applyTime: "2026-05-26 14:20",
    pendingHandler: "王主任",
    monitorEnabled: false,
    approvalList: []
  }),
  buildDetail({
    id: "ssw-004",
    primaryTab: "involved",
    statusTab: "applying",
    workProgress: "待评估",
    ticketNo: "LX20260527004",
    workType: "临时保洁",
    workLevel: "一般",
    workContent: "地下车库油污清洗",
    chargePerson: "周敏",
    workUnit: "保洁公司",
    planStartTime: "2026-05-29 07:00",
    planEndTime: "2026-05-29 11:00",
    workLocation: "地下车库B区",
    applyTime: "2026-05-27 08:30",
    pendingHandler: "李安全",
    monitorEnabled: false,
    riskAssessment: {
      result: "",
      remark: "",
      attachments: [],
      gasDetectionRequired: false,
      gasFrequency: "",
      gasList: []
    }
  }),
  buildDetail({
    id: "ssw-005",
    primaryTab: "applied",
    statusTab: "voided",
    workProgress: "已作废",
    ticketNo: "LX20260510005",
    workType: "其他",
    workLevel: "一般",
    workContent: "临时广告牌拆除（计划取消）",
    chargePerson: "黄海",
    workUnit: "广告公司",
    planStartTime: "2026-05-16 10:00",
    planEndTime: "2026-05-16 12:00",
    workLocation: "园区主干道",
    applyTime: "2026-05-15 16:00",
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
  const item = loadWorkList().find(w => String(w.id) === String(id));
  return item ? buildDetail({ ...item }) : null;
}

export function addWork(record) {
  const list = loadWorkList();
  const item = buildDetail({
    id: `ssw-${Date.now()}`,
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

export function removeWork(id) {
  saveWorkList(loadWorkList().filter(w => String(w.id) !== String(id)));
}

export const MOCK_SCATTERED_SMALL_WORK_LIST = DEFAULT_LIST;
