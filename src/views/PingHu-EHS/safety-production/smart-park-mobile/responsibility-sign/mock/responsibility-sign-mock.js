/** 签署状态 */
export const SIGN_STATUS_OPTIONS = [
  { label: "待签署", value: "待签署", color: "#909399" },
  { label: "已签署", value: "已签署", color: "#67c23a" },
  { label: "已逾期", value: "已逾期", color: "#f56c6c" }
];

/** 责任制签署人员列表 mock */
export const MOCK_RESPONSIBILITY_SIGN_LIST = [
  {
    id: 1,
    name: "张三",
    joinTime: "2026-03-13 19:04:45",
    phone: "13800138000",
    account: "zhangsan_ph",
    department: "物业管理部",
    position: "安保主管",
    documentName: "2026年度安全生产责任制承诺书",
    signStatus: "待签署",
    signedFile: ""
  },
  {
    id: 2,
    name: "李四",
    joinTime: "2026-02-20 10:15:30",
    phone: "13912345678",
    account: "lisi_ph",
    department: "工程维修部",
    position: "电工班长",
    documentName: "2026年度安全生产责任制承诺书",
    signStatus: "已签署",
    signedFile: "李四_责任制签署文件.pdf"
  },
  {
    id: 3,
    name: "王五",
    joinTime: "2026-01-08 08:30:00",
    phone: "13757389012",
    account: "wangwu_ph",
    department: "安环管理部",
    position: "安全员",
    documentName: "园区消防安全责任书",
    signStatus: "待签署",
    signedFile: ""
  }
];

/** 上传记录 mock（按人员 ID） */
const UPLOAD_RECORD_MAP = {
  2: [
    {
      id: 1,
      fileName: "李四_责任制签署文件.pdf",
      uploadTime: "2026-03-10 14:22:18",
      fileSize: "1.2MB",
      status: "已完成"
    }
  ]
};

let uploadRecordIdSeed = 100;

/**
 * 获取责任制签署列表
 */
export function getResponsibilitySignList() {
  return MOCK_RESPONSIBILITY_SIGN_LIST.map(item => ({ ...item }));
}

/**
 * 按姓名筛选
 * @param {string} keyword - 关键词
 */
export function filterSignListByName(keyword) {
  const kw = (keyword || "").trim().toLowerCase();
  const list = getResponsibilitySignList();
  if (!kw) {
    return list;
  }
  return list.filter(
    item =>
      item.name.toLowerCase().includes(kw) ||
      item.account.toLowerCase().includes(kw) ||
      item.phone.includes(kw)
  );
}

/**
 * 根据 ID 获取人员签署信息
 * @param {string|number} id - 人员 ID
 */
export function getResponsibilitySignById(id) {
  const numId = Number(id);
  const item = MOCK_RESPONSIBILITY_SIGN_LIST.find(row => row.id === numId);
  if (!item) {
    return null;
  }
  return { ...item };
}

/**
 * 获取上传记录列表
 * @param {string|number} id - 人员 ID
 */
export function getUploadRecordList(id) {
  const numId = Number(id);
  return (UPLOAD_RECORD_MAP[numId] || []).map(item => ({ ...item }));
}

/**
 * 上传签字文件（演示）
 * @param {string|number} id - 人员 ID
 * @param {Object} fileInfo - 文件信息
 */
export function uploadSignedFile(id, fileInfo) {
  const numId = Number(id);
  const person = MOCK_RESPONSIBILITY_SIGN_LIST.find(row => row.id === numId);
  if (!person) {
    return null;
  }
  const fileName = fileInfo.fileName || `${person.name}_责任制签署文件.pdf`;
  const now = formatDateTime(new Date());
  person.signedFile = fileName;
  person.signStatus = "已签署";

  if (!UPLOAD_RECORD_MAP[numId]) {
    UPLOAD_RECORD_MAP[numId] = [];
  }
  const record = {
    id: ++uploadRecordIdSeed,
    fileName,
    uploadTime: now,
    fileSize: fileInfo.fileSize || "—",
    status: "已完成"
  };
  UPLOAD_RECORD_MAP[numId].unshift(record);
  return record;
}

/**
 * 格式化日期时间
 * @param {Date} date - 日期对象
 */
function formatDateTime(date) {
  const pad = n => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
    date.getSeconds()
  )}`;
}
