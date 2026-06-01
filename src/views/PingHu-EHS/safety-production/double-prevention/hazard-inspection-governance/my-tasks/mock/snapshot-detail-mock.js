/**
 * 构建隐患分类展示路径
 * @param {string} category - 分类名称
 */
export function buildHazardCategoryPath(category) {
  if (!category) {
    return "";
  }
  return `基础管理 > ${category}`;
}

/**
 * 根据上报时间推算审核时间（mock）
 * @param {string} reportTime - 上报时间
 */
export function buildMockAuditTime(reportTime) {
  if (!reportTime) {
    return "";
  }
  const normalized = reportTime.length === 16 ? `${reportTime}:00` : reportTime;
  const date = new Date(normalized.replace(/-/g, "/"));
  if (Number.isNaN(date.getTime())) {
    return reportTime;
  }
  date.setMinutes(date.getMinutes() + 3);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const h = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  return `${y}-${m}-${d} ${h}:${min}:${s}`;
}

/**
 * 构建随手拍详情数据
 * @param {Object} row - 列表行
 */
export function buildSnapshotDetail(row = {}) {
  const category = row.hazardCategory || "";
  const audited = row.auditStatus === "已审核";
  const confirmed = row.confirmStatus === "已确认";

  return {
    reporter: row.reporter || "",
    reporterOrg:
      row.reporterOrg ||
      (row.hazardUnit ? row.hazardUnit.replace("-", "/") : ""),
    hazardUnit: row.hazardUnit || "",
    hazardCategoryPath:
      row.hazardCategoryPath || buildHazardCategoryPath(category),
    hazardDesc: row.hazardDesc || "",
    reportTime: row.reportTime || "",
    building: row.building || "",
    floor: row.floor || "",
    hazardLocation: row.hazardLocation || "",
    hazardImages: row.hazardImages || [],
    auditStatus: row.auditStatus || "",
    confirmStatus: row.confirmStatus || "",
    auditor: row.auditor || "",
    auditTime:
      row.auditTime || (audited ? buildMockAuditTime(row.reportTime) : ""),
    rectifyPerson:
      row.rectifyPerson || (audited && confirmed ? row.reporter || "" : ""),
    formalHazardLocation:
      row.formalHazardLocation || row.building || row.hazardLocation || "",
    hazardLevel: row.hazardLevel || "",
    legalBasis: row.legalBasis !== undefined ? row.legalBasis : "--",
    complianceRequirement:
      row.complianceRequirement !== undefined
        ? row.complianceRequirement
        : "--",
    legalText: row.legalText !== undefined ? row.legalText : "--"
  };
}
