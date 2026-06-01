import {
  loadArchiveListFromStorage,
  MOCK_ACCIDENT_ARCHIVE_LIST
} from "./accident-archive-mock";

const DETAIL_EXTEND_MAP = {
  "aa-001": {
    archiveCode: "DA-2026-0001",
    overview:
      "2026年5月10日9时35分，平湖园区3号车间装卸区发生叉车碰撞事故，造成1名作业人员轻伤。经初步调查，事故与叉车倒车盲区、现场指挥不到位有关。",
    casualtyInfo: "轻伤1人，无死亡",
    directLoss: "8.5万元",
    indirectLoss: "4.0万元",
    safetyReportFile: {
      name: "3号车间叉车碰撞事故调查报告.pdf",
      sizeText: "2.35MB"
    },
    archiveFiles: [
      { name: "事故现场照片.zip", sizeText: "15.20MB" },
      { name: "伤员诊断证明.pdf", sizeText: "0.85MB" },
      { name: "叉车检验记录.pdf", sizeText: "1.12MB" },
      { name: "事故调查组会议纪要.docx", sizeText: "0.56MB" }
    ],
    relatedRecords: [
      {
        type: "事故快报",
        code: "KB-2026-0012",
        title: "3号车间叉车碰撞轻伤事故快报",
        time: "2026-05-10 10:00:00"
      },
      {
        type: "事故报告",
        code: "SG-2026-0001",
        title: "3号车间叉车碰撞轻伤事故",
        time: "2026-05-11 09:30:00"
      },
      {
        type: "整改措施",
        code: "ZG-2026-0001",
        title: "叉车安全整改措施",
        time: "2026-05-12 14:00:00"
      }
    ]
  },
  "aa-002": {
    archiveCode: "DA-2026-0002",
    overview:
      "2026年5月8日14时20分，2号厂房配电室发生线路短路冒烟事故，未造成人员伤亡。经排查为电缆老化、接线端子松动导致局部过热。",
    casualtyInfo: "无人员伤亡",
    directLoss: "3.2万元",
    indirectLoss: "1.5万元",
    safetyReportFile: {
      name: "配电室线路短路冒烟事故调查报告.pdf",
      sizeText: "1.88MB"
    },
    archiveFiles: [
      { name: "配电室现场照片.jpg", sizeText: "4.50MB" },
      { name: "电缆更换验收单.pdf", sizeText: "0.72MB" },
      { name: "电气巡检记录.xlsx", sizeText: "0.38MB" }
    ],
    relatedRecords: [
      {
        type: "事故快报",
        code: "KB-2026-0008",
        title: "配电室线路短路冒烟事故快报",
        time: "2026-05-08 15:00:00"
      },
      {
        type: "事故报告",
        code: "SG-2026-0002",
        title: "配电室线路短路冒烟事故",
        time: "2026-05-09 10:00:00"
      },
      {
        type: "整改措施",
        code: "ZG-2026-0002",
        title: "电气安全整改措施",
        time: "2026-05-09 16:30:00"
      }
    ]
  }
};

/**
 * 根据 ID 获取事故档案详情
 * @param {string} id - 档案 ID
 */
export function getAccidentArchiveDetailById(id) {
  const list = loadArchiveListFromStorage() || MOCK_ACCIDENT_ARCHIVE_LIST;
  const item = list.find(row => String(row.id) === String(id));
  if (!item) {
    return null;
  }
  const num = String(item.id).replace("aa-", "");
  const extend = DETAIL_EXTEND_MAP[item.id] || {};
  const archiveCode =
    extend.archiveCode ||
    item.archiveCode ||
    `DA-2026-${String(num).padStart(4, "0")}`;
  return {
    ...item,
    archiveCode,
    eventTypesText: (item.eventTypes || []).join("、"),
    overview:
      item.overview ||
      extend.overview ||
      `${item.accidentName}相关调查及处理材料已归档，详见附件列表。`,
    casualtyInfo: item.casualtyInfo || extend.casualtyInfo || "--",
    directLoss: item.directLoss || extend.directLoss || "--",
    indirectLoss: item.indirectLoss || extend.indirectLoss || "--",
    safetyReportFile: item.safetyReportFile || extend.safetyReportFile || null,
    archiveFiles: item.archiveFiles || extend.archiveFiles || [],
    relatedRecords: item.relatedRecords || extend.relatedRecords || []
  };
}
