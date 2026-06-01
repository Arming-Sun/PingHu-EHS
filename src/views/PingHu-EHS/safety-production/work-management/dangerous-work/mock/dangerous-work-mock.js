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
  { label: "高处作业", value: "高处作业" },
  { label: "动火作业", value: "动火作业" },
  { label: "受限空间", value: "受限空间" },
  { label: "临时用电", value: "临时用电" },
  { label: "吊装作业", value: "吊装作业" },
  { label: "动土作业", value: "动土作业" }
];

export const WORK_LEVEL_OPTIONS = [
  { label: "一级", value: "一级" },
  { label: "二级", value: "二级" },
  { label: "三级", value: "三级" }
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

export const STORAGE_KEY = "ph_ehs_dangerous_work_list";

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
    workCategory: "危险作业",
    workMethod: base.workMethod || "按作业方案及安全操作规程实施",
    workBelongUnit: base.workBelongUnit || base.workLocation,
    safetyBriefingPerson: base.safetyBriefingPerson || "李安全",
    supervisor: base.supervisor || "张监护",
    workLocationDetail: base.workLocationDetail || base.workLocation,
    approver: base.approver || "王主任",
    acceptanceApprover: base.acceptanceApprover || "赵经理",
    copyToMembers: base.copyToMembers || "安全环保部",
    linkedTickets: base.linkedTickets || [],
    workPersonnel: base.workPersonnel || [
      { name: "刘强", post: "焊工", dept: "设备部", unit: "外协单位" }
    ],
    specialPersonnel: base.specialPersonnel || [
      {
        name: "陈明",
        post: "焊工",
        dept: "设备部",
        unit: "外协单位",
        certName: "特种作业操作证（焊接）",
        certNo: "T320XXXXXXXX",
        certPhoto: ""
      }
    ],
    attachments: base.attachments || [
      { name: "作业方案及JSA.pdf", size: "2.1MB" }
    ],
    workPlan:
      base.workPlan || "按方案实施，作业前完成能量隔离、气体检测及交底。",
    applicant: base.applicant || base.chargePerson,
    applyUnit: base.applyUnit || base.workUnit,
    applyTime: base.applyTime || formatNow(),
    riskAssessment: base.riskAssessment || {
      result: "较大风险，已制定管控措施",
      remark: "作业区域可燃气体浓度需持续监测",
      attachments: [{ name: "JSA分析表.pdf" }],
      gasDetectionRequired: true,
      gasFrequency: "每2小时一次",
      gasList: [
        {
          detectorName: "便携式四合一检测仪",
          detectTime: "2026-05-12 07:40",
          analysisItem: "O2、LEL、H2S、CO",
          analysisPart: "作业点下风向1m",
          result: "O2 20.8%，LEL 0%，合格",
          standard: "O2 19.5%~23.5%，LEL<10%",
          judgment: "合格",
          photos: ["检测照片.jpg"],
          signName: "张监护",
          signed: true
        }
      ]
    },
    safetyMeasureList: base.safetyMeasureList || [
      {
        content: "动火点周围10m内清除易燃物，配备灭火器",
        sitePhotos: ["措施落实1.jpg"],
        confirmer: "张监护",
        confirmTime: "2026-05-12 08:00",
        confirmResult: "已落实"
      },
      {
        content: "设置警戒区域及警示标识",
        sitePhotos: [],
        confirmer: "李安全",
        confirmTime: "2026-05-12 08:05",
        confirmResult: "已落实"
      }
    ],
    briefing: base.briefing || {
      briefingPerson: base.safetyBriefingPerson || "李安全",
      briefingSignTime: "2026-05-12 07:50",
      attachments: [{ name: "安全交底记录.docx" }],
      recipients: [
        { name: "王建国", signTime: "2026-05-12 07:55" },
        { name: "刘强", signTime: "2026-05-12 07:56" }
      ]
    },
    approvalList: base.approvalList || [
      {
        nodeName: "安全管理部门审批",
        approver: "王主任",
        opinion: "同意作业，严格执行气体检测与监护要求",
        sitePhotos: ["审批现场.jpg"],
        signTime: "2026-05-11 16:30",
        signed: true
      }
    ],
    monitoringList: base.monitoringList || [
      {
        deviceName: "可燃气体探测器-A3",
        location: "作业点周边",
        monitorStatus: "正常",
        eventDesc: "浓度正常",
        disposeStatus: "—",
        receiveTime: "2026-05-12 09:00"
      }
    ],
    hazardList: base.hazardList || [],
    acceptance: base.acceptance || {
      actualStartTime: "2026-05-12 08:10",
      actualEndTime: "2026-05-12 16:30",
      endCriteria: "动火点冷却无复燃风险，现场工完场清",
      videoRecords: ["完工视频.mp4"],
      completionPhotos: ["完工照片.jpg"],
      attachments: [{ name: "验收单.pdf" }],
      submitSign: "王建国",
      submitDate: "2026-05-12 16:45",
      approvalList: [
        {
          nodeName: "验收审批",
          approver: "赵经理",
          opinion: "验收合格，同意关闭作业票",
          sitePhotos: ["验收现场.jpg"],
          attachments: [],
          signTime: "2026-05-12 17:00",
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
      personnelSummary: "王建国、刘强、陈明（特种）"
    }
  };
}

const DEFAULT_LIST = [
  buildDetail({
    id: "dw-001",
    primaryTab: "applied",
    statusTab: "completed",
    workProgress: "已完成",
    ticketNo: "WX20260512001",
    workType: "动火作业",
    workLevel: "二级",
    workContent: "污水处理站管道焊接维修",
    chargePerson: "王建国",
    workUnit: "环保设施运维单位",
    planStartTime: "2026-05-12 08:00",
    planEndTime: "2026-05-12 18:00",
    workLocation: "污水处理站",
    applyTime: "2026-05-10 14:20",
    pendingHandler: "—",
    monitorEnabled: true
  }),
  buildDetail({
    id: "dw-002",
    primaryTab: "involved",
    statusTab: "inProgress",
    workProgress: "作业中",
    ticketNo: "WX20260518002",
    workType: "高处作业",
    workLevel: "三级",
    workContent: "3号仓库外墙防水修缮及脚手架搭设",
    chargePerson: "李强",
    workUnit: "物业维修组",
    planStartTime: "2026-05-20 08:00",
    planEndTime: "2026-05-20 18:00",
    workLocation: "3号仓库",
    applyTime: "2026-05-18 09:00",
    pendingHandler: "张监护",
    monitorEnabled: true,
    acceptance: {
      actualStartTime: "2026-05-20 08:15",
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
    id: "dw-003",
    primaryTab: "applied",
    statusTab: "applying",
    workProgress: "待评估",
    ticketNo: "WX20260520003",
    workType: "受限空间",
    workLevel: "一级",
    workContent: "地下消防水池清淤及防腐涂装",
    chargePerson: "吴刚",
    workUnit: "消防维保单位",
    planStartTime: "2026-05-22 08:00",
    planEndTime: "2026-05-22 16:00",
    workLocation: "地下消防水池",
    applyTime: "2026-05-19 11:00",
    pendingHandler: "李安全",
    monitorEnabled: false,
    riskAssessment: {
      result: "",
      remark: "",
      attachments: [],
      gasDetectionRequired: true,
      gasFrequency: "连续监测",
      gasList: []
    },
    approvalList: []
  }),
  buildDetail({
    id: "dw-004",
    primaryTab: "involved",
    statusTab: "applying",
    workProgress: "审批中",
    ticketNo: "WX20260521004",
    workType: "临时用电",
    workLevel: "二级",
    workContent: "充电桩区域电缆沟开挖及敷设",
    chargePerson: "冯军",
    workUnit: "电气安装班组",
    planStartTime: "2026-05-26 09:00",
    planEndTime: "2026-05-26 18:00",
    workLocation: "P2停车场",
    applyTime: "2026-05-20 15:30",
    pendingHandler: "王主任",
    monitorEnabled: false
  }),
  buildDetail({
    id: "dw-005",
    primaryTab: "applied",
    statusTab: "voided",
    workProgress: "已作废",
    ticketNo: "WX20260501005",
    workType: "吊装作业",
    workLevel: "一级",
    workContent: "雨棚钢结构吊装（计划取消）",
    chargePerson: "张鹏",
    workUnit: "施工单位",
    planStartTime: "2026-05-15 07:00",
    planEndTime: "2026-05-15 12:00",
    workLocation: "物流月台",
    applyTime: "2026-05-14 10:00",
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
    id: `dw-${Date.now()}`,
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

export const MOCK_DANGEROUS_WORK_LIST = DEFAULT_LIST;
