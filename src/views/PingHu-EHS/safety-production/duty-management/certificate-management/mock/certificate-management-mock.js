export const CERT_CATEGORY_OPTIONS = [
  { label: "三小证", value: "三小证" },
  { label: "锅炉作业", value: "锅炉作业" },
  { label: "压力容器", value: "压力容器" },
  { label: "电工作业", value: "电工作业" },
  { label: "其他", value: "其他" }
];

/** 证书分类与类型联动 */
export const CERT_TYPE_BY_CATEGORY = {
  三小证: ["HSE培训合格证", "硫化氢培训合格证"],
  锅炉作业: ["工业锅炉司炉"],
  压力容器: ["焊接与热切割"],
  电工作业: ["低压电工"],
  其他: ["高处作业", "焊接与热切割"]
};

export const CERT_TYPE_OPTIONS = [
  { label: "HSE培训合格证", value: "HSE培训合格证" },
  { label: "硫化氢培训合格证", value: "硫化氢培训合格证" },
  { label: "工业锅炉司炉", value: "工业锅炉司炉" },
  { label: "低压电工", value: "低压电工" },
  { label: "高处作业", value: "高处作业" },
  { label: "焊接与热切割", value: "焊接与热切割" }
];

export const REVIEW_STATUS_OPTIONS = [
  { label: "正常", value: "正常" },
  { label: "待复审", value: "待复审" },
  { label: "复审中", value: "复审中" }
];

export const NEED_REVIEW_OPTIONS = [
  { label: "是", value: "yes" },
  { label: "否", value: "no" }
];

export const EXPIRY_STATUS_OPTIONS = [
  { label: "正常", value: "正常" },
  { label: "即将到期", value: "即将到期" },
  { label: "已过期", value: "已过期" }
];

/** 状态标签样式 */
export const STATUS_TAG_STYLE = {
  正常: { color: "#fff", bg: "#67c23a", border: "#67c23a" },
  待复审: { color: "#fff", bg: "#e6a23c", border: "#e6a23c" },
  复审中: { color: "#fff", bg: "#409eff", border: "#409eff" },
  即将到期: { color: "#fff", bg: "#e6a23c", border: "#e6a23c" },
  已过期: { color: "#fff", bg: "#f56c6c", border: "#f56c6c" }
};

export function getStatusTagStyle(status) {
  const s = STATUS_TAG_STYLE[status];
  if (!s) {
    return {};
  }
  return {
    color: s.color,
    backgroundColor: s.bg,
    borderColor: s.border
  };
}

/** 证书清单 mock */
export const MOCK_CERTIFICATE_LIST = [
  {
    id: 1,
    certCategory: "三小证",
    certType: "HSE培训合格证",
    employeeName: "王建国",
    employeePhone: "13805731234",
    certName: "HSE培训合格证（初训）",
    reviewStatus: "正常",
    remainingDays: 186,
    expiryStatus: "正常",
    needReview: false
  },
  {
    id: 2,
    certCategory: "三小证",
    certType: "硫化氢培训合格证",
    employeeName: "李秀英",
    employeePhone: "13957324567",
    certName: "硫化氢防护培训合格证",
    reviewStatus: "正常",
    remainingDays: 92,
    expiryStatus: "正常",
    needReview: false
  },
  {
    id: 3,
    certCategory: "锅炉作业",
    certType: "工业锅炉司炉",
    employeeName: "陈伟",
    employeePhone: "13705839876",
    certName: "工业锅炉司炉作业证",
    reviewStatus: "正常",
    remainingDays: null,
    expiryStatus: "正常",
    needReview: true
  },
  {
    id: 4,
    certCategory: "锅炉作业",
    certType: "工业锅炉司炉",
    employeeName: "赵强",
    employeePhone: "13666781290",
    certName: "工业锅炉司炉（复审）",
    reviewStatus: "待复审",
    remainingDays: 28,
    expiryStatus: "即将到期",
    needReview: true
  },
  {
    id: 5,
    certCategory: "电工作业",
    certType: "低压电工",
    employeeName: "刘芳",
    employeePhone: "13587345621",
    certName: "低压电工作业操作证",
    reviewStatus: "正常",
    remainingDays: 245,
    expiryStatus: "正常",
    needReview: false
  },
  {
    id: 6,
    certCategory: "其他",
    certType: "高处作业",
    employeeName: "周敏",
    employeePhone: "15824356789",
    certName: "高处安装维护拆除作业证",
    reviewStatus: "正常",
    remainingDays: 15,
    expiryStatus: "即将到期",
    needReview: true
  },
  {
    id: 7,
    certCategory: "压力容器",
    certType: "焊接与热切割",
    employeeName: "孙磊",
    employeePhone: "13325897654",
    certName: "熔化焊接与热切割作业证",
    reviewStatus: "复审中",
    remainingDays: 120,
    expiryStatus: "正常",
    needReview: true
  },
  {
    id: 8,
    certCategory: "三小证",
    certType: "HSE培训合格证",
    employeeName: "吴涛",
    employeePhone: "18657312890",
    certName: "HSE培训合格证（复训）",
    reviewStatus: "正常",
    remainingDays: -5,
    expiryStatus: "已过期",
    needReview: true
  },
  {
    id: 9,
    certCategory: "其他",
    certType: "高处作业",
    employeeName: "郑丽",
    employeePhone: "13757389012",
    certName: "高处作业证（新证）",
    reviewStatus: "正常",
    remainingDays: null,
    expiryStatus: "正常",
    needReview: false
  },
  {
    id: 10,
    certCategory: "电工作业",
    certType: "低压电工",
    employeeName: "钱浩",
    employeePhone: "15968342107",
    certName: "低压电工操作证",
    reviewStatus: "正常",
    remainingDays: 310,
    expiryStatus: "正常",
    needReview: false
  },
  {
    id: 11,
    certCategory: "锅炉作业",
    certType: "工业锅炉司炉",
    employeeName: "张明",
    employeePhone: "13812345678",
    certName: "工业锅炉司炉作业证",
    reviewStatus: "正常",
    remainingDays: 68,
    expiryStatus: "正常",
    needReview: false
  },
  {
    id: 12,
    certCategory: "三小证",
    certType: "硫化氢培训合格证",
    employeeName: "李娜",
    employeePhone: "13987654321",
    certName: "硫化氢培训合格证",
    reviewStatus: "正常",
    remainingDays: null,
    expiryStatus: "正常",
    needReview: false
  }
];

const EXTRA_NAMES = [
  "黄伟",
  "林静",
  "徐刚",
  "马丽",
  "胡斌",
  "朱琳",
  "高强",
  "何娟",
  "罗勇",
  "梁雪",
  "宋杰",
  "唐敏",
  "韩磊",
  "冯洋",
  "董慧",
  "曹鹏"
];
const EXTRA_CATEGORIES = ["三小证", "锅炉作业", "电工作业", "其他"];
const EXTRA_TYPES = ["HSE培训合格证", "工业锅炉司炉", "低压电工", "高处作业"];
const EXTRA_REVIEW = ["正常", "待复审", "复审中"];
const EXTRA_EXPIRY = ["正常", "即将到期", "已过期"];

/** 扩展列表数据，便于分页演示 */
/** 选人后 mock 部门/岗位（演示用） */
export const MOCK_EMPLOYEE_ORG_MAP = {
  u001: { department: "安全生产部", position: "安全管理员" },
  u002: { department: "设备管理部", position: "锅炉司炉工" },
  u003: { department: "工程技术部", position: "电工" }
};

export function buildExtendedCertificateList(baseList, extraCount = 38) {
  const list = baseList.map(item => ({ ...item }));
  for (let i = 0; i < extraCount; i += 1) {
    const idx = i % baseList.length;
    const src = baseList[idx];
    const name = EXTRA_NAMES[i % EXTRA_NAMES.length];
    list.push({
      ...src,
      id: baseList.length + i + 1,
      employeeName: name,
      employeePhone: `13${String(800000000 + i).slice(-9)}`,
      certCategory: EXTRA_CATEGORIES[i % EXTRA_CATEGORIES.length],
      certType: EXTRA_TYPES[i % EXTRA_TYPES.length],
      reviewStatus: EXTRA_REVIEW[i % EXTRA_REVIEW.length],
      expiryStatus: EXTRA_EXPIRY[i % EXTRA_EXPIRY.length],
      remainingDays: i % 5 === 0 ? null : i % 7 === 0 ? -3 : 30 + i * 7,
      needReview: i % 3 === 0
    });
  }
  return list;
}
