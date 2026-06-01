/** 人员信息列表 mock */
export const MOCK_PERSONNEL_LIST = [
  {
    id: 1,
    name: "张三",
    phone: "13800138000",
    department: "物业管理部",
    position: "安保主管",
    isSpecialWorker: true,
    insuranceStatus: "已投保",
    gender: "男",
    idNumber: "330482199005121234",
    entryDate: "2022-03-15"
  },
  {
    id: 2,
    name: "李四",
    phone: "13912345678",
    department: "工程维修部",
    position: "电工班长",
    isSpecialWorker: false,
    insuranceStatus: "已投保",
    gender: "男",
    idNumber: "330482198807203456",
    entryDate: "2021-08-01"
  }
];

let personnelIdSeed = 100;

/**
 * 获取人员列表
 */
export function getPersonnelList() {
  return MOCK_PERSONNEL_LIST.map(item => ({ ...item }));
}

/**
 * 按姓名关键词筛选
 * @param {string} keyword - 搜索关键词
 */
export function filterPersonnelByName(keyword) {
  const kw = (keyword || "").trim().toLowerCase();
  const list = getPersonnelList();
  if (!kw) {
    return list;
  }
  return list.filter(
    item =>
      item.name.toLowerCase().includes(kw) ||
      item.phone.includes(kw) ||
      item.department.toLowerCase().includes(kw)
  );
}

/**
 * 新增人员（演示）
 * @param {Object} data - 表单数据
 */
export function addPersonnel(data) {
  const newItem = {
    id: ++personnelIdSeed,
    name: data.name,
    phone: data.phone,
    department: data.department || "—",
    position: data.position || "—",
    isSpecialWorker: data.isSpecialWorker === "1",
    insuranceStatus: data.insuranceFile ? "已投保" : "待投保",
    gender: data.gender || "—",
    idNumber: data.idNumber || "—",
    entryDate: data.entryDate || "—"
  };
  MOCK_PERSONNEL_LIST.unshift(newItem);
  return newItem;
}
