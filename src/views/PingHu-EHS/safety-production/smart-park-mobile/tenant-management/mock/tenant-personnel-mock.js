/** 承租方人员信息 mock（按承租方 ID） */
const TENANT_PERSONNEL_MAP = {
  1: [
    {
      id: 101,
      name: "张磊",
      phone: "13957321098",
      account: "zl_safety",
      idNumber: "330482198503151234",
      idCardValidity: ["2015-03-15", "2035-03-15"],
      insuranceInfo: "已投保（工伤）"
    },
    {
      id: 102,
      name: "王明",
      phone: "13857345678",
      account: "wm_prod",
      idNumber: "330482199207081567",
      idCardValidity: ["2020-08-20", "2040-08-20"],
      insuranceInfo: "已投保（工伤）"
    }
  ],
  2: [
    {
      id: 201,
      name: "李秀英",
      phone: "13957324567",
      account: "lxy_admin",
      idNumber: "330482197512203456",
      idCardValidity: ["2010-01-10", "长期"],
      insuranceInfo: "已投保（工伤）"
    }
  ],
  3: [
    {
      id: 301,
      name: "周明",
      phone: "13705839876",
      account: "zm_ehs",
      idNumber: "330482198811051789",
      idCardValidity: ["2018-06-01", "2038-06-01"],
      insuranceInfo: "已投保（工伤）"
    },
    {
      id: 302,
      name: "陈静",
      phone: "13666782345",
      account: "cj_lab",
      idNumber: "330482199506122345",
      idCardValidity: ["2022-03-10", "2042-03-10"],
      insuranceInfo: "待投保"
    }
  ]
};

let personnelIdSeed = 1000;

/**
 * 获取指定承租方的人员列表
 * @param {string|number} tenantId - 承租方 ID
 */
export function getTenantPersonnelList(tenantId) {
  const numId = Number(tenantId);
  const list = TENANT_PERSONNEL_MAP[numId] || [];
  return list.map(item => ({ ...item }));
}

/**
 * 按关键词筛选人员
 * @param {string|number} tenantId - 承租方 ID
 * @param {string} keyword - 搜索关键词
 */
export function filterTenantPersonnel(tenantId, keyword) {
  const kw = (keyword || "").trim().toLowerCase();
  const list = getTenantPersonnelList(tenantId);
  if (!kw) {
    return list;
  }
  return list.filter(
    item =>
      item.name.toLowerCase().includes(kw) ||
      item.phone.includes(kw) ||
      (item.account && item.account.toLowerCase().includes(kw)) ||
      (item.idNumber && item.idNumber.includes(kw))
  );
}

/**
 * 根据 ID 获取人员详情
 * @param {string|number} tenantId - 承租方 ID
 * @param {string|number} personId - 人员 ID
 */
export function getTenantPersonnelById(tenantId, personId) {
  const list = getTenantPersonnelList(tenantId);
  return list.find(item => item.id === Number(personId)) || null;
}

/**
 * 新增人员
 * @param {string|number} tenantId - 承租方 ID
 * @param {Object} data - 表单数据
 */
export function addTenantPersonnel(tenantId, data) {
  const numId = Number(tenantId);
  if (!TENANT_PERSONNEL_MAP[numId]) {
    TENANT_PERSONNEL_MAP[numId] = [];
  }
  const newItem = {
    id: ++personnelIdSeed,
    name: data.name,
    phone: data.phone,
    account: data.account || `user_${personnelIdSeed}`,
    idNumber: data.idNumber || "—",
    idCardValidity: data.idCardValidity || [],
    insuranceInfo: data.insuranceFile ? "已投保（工伤）" : "待投保"
  };
  TENANT_PERSONNEL_MAP[numId].unshift(newItem);
  return newItem;
}

/**
 * 更新人员
 * @param {string|number} tenantId - 承租方 ID
 * @param {string|number} personId - 人员 ID
 * @param {Object} data - 表单数据
 */
export function updateTenantPersonnel(tenantId, personId, data) {
  const numId = Number(tenantId);
  const list = TENANT_PERSONNEL_MAP[numId];
  if (!list) {
    return null;
  }
  const index = list.findIndex(item => item.id === Number(personId));
  if (index === -1) {
    return null;
  }
  list[index] = {
    ...list[index],
    name: data.name,
    phone: data.phone,
    idNumber: data.idNumber || list[index].idNumber,
    idCardValidity: data.idCardValidity || list[index].idCardValidity,
    insuranceInfo: data.insuranceFile
      ? "已投保（工伤）"
      : list[index].insuranceInfo
  };
  return list[index];
}

/**
 * 删除人员
 * @param {string|number} tenantId - 承租方 ID
 * @param {string|number} personId - 人员 ID
 */
export function deleteTenantPersonnel(tenantId, personId) {
  const numId = Number(tenantId);
  const list = TENANT_PERSONNEL_MAP[numId];
  if (!list) {
    return false;
  }
  const index = list.findIndex(item => item.id === Number(personId));
  if (index === -1) {
    return false;
  }
  list.splice(index, 1);
  return true;
}
