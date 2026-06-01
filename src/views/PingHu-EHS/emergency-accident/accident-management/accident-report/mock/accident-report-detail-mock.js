import { getReportById } from "./accident-report-mock";

const REPORT_TYPE_LABEL = {
  safety: "安全生产事故",
  nearMiss: "未遂事件"
};

const BASE_APPROVAL_RECORDS = [
  {
    nodeName: "提交报告",
    operator: "当前用户",
    result: "已提交",
    remark: "提交审批"
  },
  {
    nodeName: "部门负责人审批",
    operator: "李强",
    result: "同意",
    remark: "同意上报"
  },
  {
    nodeName: "安全管理部门审批",
    operator: "王芳",
    result: "审批中",
    remark: ""
  }
];

/**
 * 根据 ID 获取事故报告详情
 * @param {string} id - 报告 ID
 */
export function getAccidentReportDetailById(id) {
  const item = getReportById(id);
  if (!item) {
    return null;
  }

  const num = String(item.id).replace("ar-", "");
  const reportCode =
    item.reportType === "nearMiss"
      ? `WS-2026-${String(num).padStart(4, "0")}`
      : `SG-2026-${String(num).padStart(4, "0")}`;

  const approvalRecords = BASE_APPROVAL_RECORDS.map((r, idx) => ({
    id: `ap-${idx + 1}`,
    ...r,
    operateTime:
      idx === 0
        ? item.reportTime || "2026-05-10 10:00:00"
        : idx === 1
        ? "2026-05-10 14:30:00"
        : "--"
  }));

  if (item.approvalStatus === "草稿") {
    approvalRecords.length = 0;
  } else if (item.approvalStatus === "待审批") {
    approvalRecords.splice(1);
  }

  return {
    ...item,
    reportCode,
    reportTypeLabel: REPORT_TYPE_LABEL[item.reportType] || item.reportType,
    occurLocation: item.occurLocation || "平湖园区3号车间装卸区",
    overview:
      item.overview ||
      `${item.eventName}相关经过已初步调查，现场已采取临时处置措施，详细原因分析正在进行中。`,
    casualtyInfo:
      item.casualtyInfo ||
      (item.reportType === "nearMiss" ? "无人员伤亡" : "轻伤1人"),
    reporter: item.reporter || "当前用户",
    reporterDept: item.reporterDept || item.orgName,
    reportTime: item.reportTime || "2026-05-10 10:00:00",
    accidentLevel:
      item.accidentLevel ||
      (item.reportType === "nearMiss" ? "一般未遂" : "一般事故"),
    directLoss:
      item.directLoss || (item.reportType === "nearMiss" ? "0元" : "8.5万元"),
    indirectLoss:
      item.indirectLoss || (item.reportType === "nearMiss" ? "0元" : "4.0万元"),
    potentialHarm: item.potentialHarm || "可能导致人员坠落伤亡或物体打击伤害",
    causeAnalysis: item.causeAnalysis || "作业人员安全意识不足，现场监护不到位",
    preventiveMeasures:
      item.preventiveMeasures || "加强高处作业培训，落实安全带佩戴检查",
    attachments: item.attachments || [
      { name: "现场照片1.jpg" },
      { name: "调查报告.pdf" }
    ],
    attachmentCount: (item.attachments || [{}, {}]).length,
    approvalRecords
  };
}
