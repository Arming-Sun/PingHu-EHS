/** 复审记录 mock 存储（按证书 id） */
const reviewRecordStore = {
  1: [
    {
      id: 101,
      lastReviewDate: "2024-10-18",
      nextReviewDate: "2027-10-18",
      recorder: "张明",
      recordTime: "2024-10-18 14:30:22"
    }
  ],
  4: [
    {
      id: 102,
      lastReviewDate: "2025-01-10",
      nextReviewDate: "2028-01-10",
      recorder: "李芳",
      recordTime: "2025-01-10 09:15:00"
    },
    {
      id: 103,
      lastReviewDate: "2023-01-12",
      nextReviewDate: "2026-01-12",
      recorder: "王磊",
      recordTime: "2023-01-12 16:40:18"
    }
  ]
};

let recordIdSeq = 200;

/**
 * 获取证书复审记录
 * @param {number|string} certId - 证书 id
 */
export function getReviewRecords(certId) {
  const key = String(certId);
  if (!reviewRecordStore[key]) {
    reviewRecordStore[key] = [];
  }
  return reviewRecordStore[key];
}

/**
 * 新增复审记录
 * @param {number|string} certId - 证书 id
 * @param {Object} payload - 表单数据
 */
export function addReviewRecord(certId, payload) {
  const list = getReviewRecords(certId);
  const now = formatDateTime(new Date());
  const record = {
    id: ++recordIdSeq,
    lastReviewDate: payload.lastReviewDate,
    nextReviewDate: payload.nextReviewDate,
    recorder: payload.recorder || "系统管理员",
    recordTime: now
  };
  list.unshift(record);
  return record;
}

/**
 * 更新复审记录
 * @param {number|string} certId - 证书 id
 * @param {Object} payload - 含 id 的表单数据
 */
export function updateReviewRecord(certId, payload) {
  const list = getReviewRecords(certId);
  const idx = list.findIndex(item => item.id === payload.id);
  if (idx === -1) {
    return null;
  }
  list[idx] = {
    ...list[idx],
    lastReviewDate: payload.lastReviewDate,
    nextReviewDate: payload.nextReviewDate
  };
  return list[idx];
}

/**
 * 删除复审记录
 * @param {number|string} certId - 证书 id
 * @param {number} recordId - 记录 id
 */
export function removeReviewRecord(certId, recordId) {
  const list = getReviewRecords(certId);
  const idx = list.findIndex(item => item.id === recordId);
  if (idx > -1) {
    list.splice(idx, 1);
    return true;
  }
  return false;
}

/**
 * 补充证书展示字段
 * @param {Object} row - 证书行数据
 */
export function enrichCertificateInfo(row) {
  if (!row) {
    return {};
  }
  return {
    ...row,
    certNumber: row.certNumber || `PHZS-${String(row.id).padStart(6, "0")}`,
    issueDate: row.issueDate || "2025-10-18"
  };
}

function formatDateTime(date) {
  const pad = n => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
    date.getSeconds()
  )}`;
}
