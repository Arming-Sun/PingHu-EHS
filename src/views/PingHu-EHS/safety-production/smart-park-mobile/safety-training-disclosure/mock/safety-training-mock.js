import { MOCK_PERSONNEL_LIST } from "../../personnel-info/mock/personnel-info-mock";

/** 记录类型 */
export const RECORD_TYPE = {
  DISCLOSURE: "disclosure",
  TRAINING: "training"
};

/** 记录类型选项 */
export const RECORD_TYPE_OPTIONS = [
  { label: "全部", value: "all" },
  { label: "安全交底", value: RECORD_TYPE.DISCLOSURE },
  { label: "培训记录", value: RECORD_TYPE.TRAINING }
];

/** 参训/交底人员选项 */
export const PARTICIPANT_OPTIONS = MOCK_PERSONNEL_LIST.map(item => ({
  label: item.name,
  value: item.name,
  id: item.id
}));

/** 记录状态 */
export const RECORD_STATUS_OPTIONS = [
  { label: "已完成", value: "已完成", color: "#67c23a" },
  { label: "待审核", value: "待审核", color: "#e6a23c" },
  { label: "待上传", value: "待上传", color: "#909399" }
];

/** 安全交底记录 mock */
export const MOCK_DISCLOSURE_LIST = [
  {
    id: 1,
    recordType: RECORD_TYPE.DISCLOSURE,
    disclosureTopic: "园区入场安全交底",
    disclosureDate: "2026-02-28",
    location: "A区施工现场",
    participants: ["李四", "赵强", "王五"],
    participantCount: 8,
    conductor: "周明",
    remarks: "新进场施工人员安全交底，已全员签字确认。",
    status: "已完成",
    hasDisclosureFile: true,
    hasSignFile: true,
    hasOtherAttachments: true,
    fileNames: {
      disclosureFile: "入场安全交底书.pdf",
      signFile: "全员签字确认表.pdf",
      otherAttachmentFile: "现场照片.zip"
    }
  },
  {
    id: 2,
    recordType: RECORD_TYPE.DISCLOSURE,
    disclosureTopic: "高处作业安全交底",
    disclosureDate: "2026-04-10",
    location: "B区办公楼屋顶",
    participants: ["张三", "王明"],
    participantCount: 5,
    conductor: "张磊",
    remarks: "高处作业前专项安全交底。",
    status: "待审核",
    hasDisclosureFile: true,
    hasSignFile: false,
    hasOtherAttachments: false,
    fileNames: {
      disclosureFile: "高处作业交底单.pdf"
    }
  }
];

/** 培训记录 mock */
export const MOCK_TRAINING_LIST = [
  {
    id: 101,
    recordType: RECORD_TYPE.TRAINING,
    trainingTopic: "消防应急演练培训",
    trainingDate: "2026-03-15",
    participants: ["张三", "李四", "王五"],
    participantCount: 15,
    trainer: "张磊",
    location: "园区北门演练场",
    remarks: "本次演练重点讲解灭火器使用及疏散路线。",
    status: "已完成",
    hasTrainingRecord: true,
    hasAssessmentRecord: true,
    hasOtherAttachments: false,
    fileNames: {
      trainingRecordFile: "培训签到表.pdf",
      assessmentRecordFile: "考核成绩单.pdf"
    }
  },
  {
    id: 102,
    recordType: RECORD_TYPE.TRAINING,
    trainingTopic: "危险化学品安全培训",
    trainingDate: "2026-01-20",
    participants: ["李四", "陈静"],
    participantCount: 12,
    trainer: "周明",
    location: "园区培训中心",
    remarks: "",
    status: "已完成",
    hasTrainingRecord: true,
    hasAssessmentRecord: false,
    hasOtherAttachments: true,
    fileNames: {
      trainingRecordFile: "培训记录.pdf",
      otherAttachmentFile: "培训课件.pptx"
    }
  }
];

let disclosureIdSeed = 200;
let trainingIdSeed = 300;

/**
 * 格式化参与人员文本
 * @param {Array} participants - 参与人员
 */
function formatParticipantsText(participants) {
  return Array.isArray(participants) ? participants.join("、") : "—";
}

/**
 * 获取安全交底与培训记录列表
 * @param {string} typeFilter - 类型筛选 all | disclosure | training
 */
export function getRecordList(typeFilter = "all") {
  const disclosureList = MOCK_DISCLOSURE_LIST.map(item => ({
    ...item,
    typeLabel: "安全交底",
    title: item.disclosureTopic,
    recordDate: item.disclosureDate,
    participantsText: formatParticipantsText(item.participants)
  }));
  const trainingList = MOCK_TRAINING_LIST.map(item => ({
    ...item,
    typeLabel: "培训记录",
    title: item.trainingTopic,
    recordDate: item.trainingDate,
    participantsText: formatParticipantsText(item.participants)
  }));
  const all = [...disclosureList, ...trainingList].sort(
    (a, b) => new Date(b.recordDate) - new Date(a.recordDate)
  );
  if (typeFilter === RECORD_TYPE.DISCLOSURE) {
    return disclosureList;
  }
  if (typeFilter === RECORD_TYPE.TRAINING) {
    return trainingList;
  }
  return all;
}

/**
 * 根据 ID 获取记录详情
 * @param {string|number} id - 记录 ID
 */
export function getRecordById(id) {
  const numId = Number(id);
  const disclosure = MOCK_DISCLOSURE_LIST.find(item => item.id === numId);
  if (disclosure) {
    return {
      ...disclosure,
      typeLabel: "安全交底",
      title: disclosure.disclosureTopic,
      recordDate: disclosure.disclosureDate,
      participantsText: formatParticipantsText(disclosure.participants)
    };
  }
  const training = MOCK_TRAINING_LIST.find(item => item.id === numId);
  if (training) {
    return {
      ...training,
      typeLabel: "培训记录",
      title: training.trainingTopic,
      recordDate: training.trainingDate,
      participantsText: formatParticipantsText(training.participants)
    };
  }
  return null;
}

/**
 * 新增安全交底记录
 * @param {Object} data - 表单数据
 */
export function addDisclosureRecord(data) {
  const participants = Array.isArray(data.participants)
    ? data.participants
    : [];
  const newItem = {
    id: ++disclosureIdSeed,
    recordType: RECORD_TYPE.DISCLOSURE,
    disclosureTopic: data.disclosureTopic,
    disclosureDate: data.disclosureDate,
    location: data.location || "—",
    participants,
    participantCount: participants.length,
    conductor: data.conductor || "—",
    remarks: data.remarks || "",
    status: "待审核",
    hasDisclosureFile: !!data.disclosureFile,
    hasSignFile: !!data.signFile,
    hasOtherAttachments: !!data.otherAttachmentFile,
    fileNames: {
      disclosureFile: data.disclosureFile
        ? data.disclosureFileName || "交底文件"
        : "",
      signFile: data.signFile ? data.signFileName || "签字文件" : "",
      otherAttachmentFile: data.otherAttachmentFile
        ? data.otherAttachmentFileName || "其他附件"
        : ""
    }
  };
  MOCK_DISCLOSURE_LIST.unshift(newItem);
  return newItem;
}

/**
 * 新增培训记录
 * @param {Object} data - 表单数据
 */
export function addTrainingRecord(data) {
  const participants = Array.isArray(data.participants)
    ? data.participants
    : [];
  const newItem = {
    id: ++trainingIdSeed,
    recordType: RECORD_TYPE.TRAINING,
    trainingTopic: data.trainingTopic,
    trainingDate: data.trainingDate,
    participants,
    participantCount: participants.length,
    trainer: data.trainer || "—",
    location: data.location || "—",
    remarks: data.remarks || "",
    status: "待审核",
    hasTrainingRecord: !!data.trainingRecordFile,
    hasAssessmentRecord: !!data.assessmentRecordFile,
    hasOtherAttachments: !!data.otherAttachmentFile,
    fileNames: {
      trainingRecordFile: data.trainingRecordFile
        ? data.trainingRecordFileName || "培训记录"
        : "",
      assessmentRecordFile: data.assessmentRecordFile
        ? data.assessmentRecordFileName || "考核记录"
        : "",
      otherAttachmentFile: data.otherAttachmentFile
        ? data.otherAttachmentFileName || "其他附件"
        : ""
    }
  };
  MOCK_TRAINING_LIST.unshift(newItem);
  return newItem;
}
