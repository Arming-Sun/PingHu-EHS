import { MOCK_PERSONNEL_LIST } from "../../personnel-info/mock/personnel-info-mock";

/** 证书类型 */
export const CERT_TYPE_OPTIONS = [
  { label: "特种作业操作证", value: "特种作业操作证" },
  { label: "安全生产管理人员证", value: "安全生产管理人员证" },
  { label: "电工操作证", value: "电工操作证" },
  { label: "消防设施操作员证", value: "消防设施操作员证" },
  { label: "其他", value: "其他" }
];

/** 人员选项（供新增页选择） */
export const PERSONNEL_NAME_OPTIONS = MOCK_PERSONNEL_LIST.map(item => ({
  label: item.name,
  value: item.name,
  id: item.id
}));

/** 人员证书列表 mock */
export const MOCK_PERSONNEL_CERT_LIST = [
  {
    id: 1,
    personnelName: "张三",
    certType: "特种作业操作证",
    certName: "危险化学品安全作业",
    certNo: "T3304822024001289",
    issueOrg: "浙江省应急管理厅",
    issueDate: "2024-03-15",
    validStartDate: "2024-03-15",
    validEndDate: "2027-03-14",
    status: "有效",
    needReview: true,
    inquiryUrl: "https://cx.mem.gov.cn/"
  },
  {
    id: 2,
    personnelName: "李四",
    certType: "电工操作证",
    certName: "低压电工作业",
    certNo: "T3304822021003567",
    issueOrg: "嘉兴市应急管理局",
    issueDate: "2021-08-01",
    validStartDate: "2021-08-01",
    validEndDate: "2025-07-31",
    status: "即将到期",
    needReview: false,
    inquiryUrl: "https://cx.mem.gov.cn/"
  }
];

let certIdSeed = 100;

/**
 * 获取证书列表
 */
export function getPersonnelCertList() {
  return MOCK_PERSONNEL_CERT_LIST.map(item => ({ ...item }));
}

/**
 * 按姓名筛选证书
 * @param {string} keyword - 关键词
 */
export function filterCertByName(keyword) {
  const kw = (keyword || "").trim().toLowerCase();
  const list = getPersonnelCertList();
  if (!kw) {
    return list;
  }
  return list.filter(
    item =>
      item.personnelName.toLowerCase().includes(kw) ||
      item.certName.toLowerCase().includes(kw) ||
      item.certNo.toLowerCase().includes(kw)
  );
}

/**
 * 新增人员证书（演示）
 * @param {Object} data - 表单数据
 */
export function addPersonnelCert(data) {
  const newItem = {
    id: ++certIdSeed,
    personnelName: data.personnelName,
    certType: data.certType,
    certName: data.certName,
    certNo: data.certNo,
    issueOrg: data.issueOrg,
    issueDate: data.issueDate,
    validStartDate: data.validStartDate,
    validEndDate: data.validEndDate,
    status: "有效",
    needReview: data.needReview === "1",
    inquiryUrl: data.inquiryUrl || ""
  };
  MOCK_PERSONNEL_CERT_LIST.unshift(newItem);
  return newItem;
}
