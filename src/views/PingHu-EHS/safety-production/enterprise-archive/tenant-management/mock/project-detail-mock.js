import {
  MOCK_SERVICE_PROJECT_LIST,
  MOCK_BLACKLIST_LIST
} from "./tenant-management-mock";

/** 详情页右侧锚点导航 */
export const SECTION_NAV_LIST = [
  {
    group: "租户基础信息",
    children: [
      { key: "basic-info", label: "基本信息" },
      { key: "business-license", label: "营业执照" },
      { key: "floor-plan", label: "租户平面图" }
    ]
  },
  {
    group: "安全档案",
    children: [
      { key: "safety-org", label: "安全机构" },
      { key: "safety-person", label: "安全负责人" },
      { key: "responsibility-doc", label: "安全生产责任书" },
      { key: "standard-system", label: "标准化制度" },
      { key: "special-equipment", label: "特种设备" },
      { key: "hazard-ledger", label: "隐患台账" },
      { key: "risk-control", label: "风险管控台账" },
      { key: "work-report", label: "作业报备台账" },
      { key: "fire-maintenance", label: "消防维保记录" }
    ]
  }
];

/** 项目详情扩展字段 */
const DETAIL_EXTRA_MAP = {
  1: {
    creditCode: "91330482MA2CWXYZ1A",
    affiliatedUnit: "平湖经济技术开发区",
    operatingUnit: "平湖市华兴化工有限公司",
    affiliatedCompany: "平湖化工产业集团",
    customerSource: "集团外部客户",
    leaseArea: "3200㎡",
    leaseTerm: "2023-01-01 至 2028-12-31",
    deposit: "50万元",
    tenantType: "企业承租",
    industry: "化学原料和化学制品制造业",
    establishDate: "2010-06-18",
    legalRepresentative: "王建国",
    safetyPerson: "张磊",
    safetyPhone: "13957321098",
    registeredCapital: "5000",
    businessTerm: "2010-06-18 至 长期",
    employeeCount: "86",
    registeredAddress: "浙江省嘉兴市平湖市独山港镇化工园区华兴路88号",
    adminDivision: "浙江省 / 嘉兴市 / 平湖市",
    tenantProfile:
      "平湖市华兴化工有限公司主要从事精细化工产品生产，为园区重点监管企业，已纳入一企一档安全管理。",
    businessScope:
      "危险化学品生产（凭许可证经营）；化工产品（不含危险化学品）销售；货物进出口、技术进出口。",
    updateTime: "2026-05-20",
    safetyOrgName: "安全生产管理委员会",
    safetyPersonPosition: "安全总监",
    safetyPersonDept: "安全环保部"
  },
  2: {
    creditCode: "92330482MA2B1234X",
    affiliatedUnit: "平湖市当湖街道",
    operatingUnit: "平湖市鑫源物流个体经营部",
    affiliatedCompany: "—",
    customerSource: "集团外部客户",
    leaseArea: "800㎡",
    leaseTerm: "2024-03-01 至 2026-02-28",
    deposit: "8万元",
    tenantType: "个体承租",
    industry: "道路运输业",
    establishDate: "2018-11-05",
    legalRepresentative: "李秀英",
    safetyPerson: "李秀英",
    safetyPhone: "13957324567",
    registeredCapital: "50",
    businessTerm: "2018-11-05 至 2028-11-04",
    employeeCount: "12",
    registeredAddress: "浙江省嘉兴市平湖市当湖街道物流大道126号",
    adminDivision: "浙江省 / 嘉兴市 / 平湖市",
    tenantProfile: "主要从事普通货物仓储及配送服务。",
    businessScope: "道路货物运输；仓储服务（不含危险化学品）；装卸搬运服务。",
    updateTime: "2026-05-18",
    safetyOrgName: "安全管理小组",
    safetyPersonPosition: "负责人",
    safetyPersonDept: "—"
  },
  3: {
    creditCode: "91330482MA2ABCDEF3",
    affiliatedUnit: "平湖独山港经济开发区",
    operatingUnit: "浙江平湖新材料科技有限公司",
    affiliatedCompany: "浙江新材料控股集团",
    customerSource: "集团内部客户",
    leaseArea: "5600㎡",
    leaseTerm: "2022-06-01 至 2027-05-31",
    deposit: "120万元",
    tenantType: "企业承租",
    industry: "新材料制造业",
    establishDate: "2015-03-22",
    legalRepresentative: "陈伟",
    safetyPerson: "周明",
    safetyPhone: "13705839876",
    registeredCapital: "8000",
    businessTerm: "2015-03-22 至 长期",
    employeeCount: "156",
    registeredAddress: "浙江省嘉兴市平湖市独山港镇新材料产业园创新路66号",
    adminDivision: "浙江省 / 嘉兴市 / 平湖市",
    tenantProfile: "专注于高性能复合材料研发与生产，为省级高新技术企业。",
    businessScope: "新材料技术研发；塑料制品制造、销售；技术咨询服务。",
    updateTime: "2026-05-19",
    safetyOrgName: "EHS管理部",
    safetyPersonPosition: "EHS经理",
    safetyPersonDept: "安全环保部"
  },
  4: {
    creditCode: "92330482MA2D5678Y",
    affiliatedUnit: "平湖市钟埭街道",
    operatingUnit: "平湖市顺达机电维修部",
    affiliatedCompany: "—",
    customerSource: "集团外部客户",
    leaseArea: "200㎡",
    leaseTerm: "2024-01-15 至 2025-01-14",
    deposit: "3万元",
    tenantType: "个体承租",
    industry: "设备修理业",
    establishDate: "2019-08-10",
    legalRepresentative: "赵强",
    safetyPerson: "赵强",
    safetyPhone: "13666781290",
    registeredCapital: "30",
    businessTerm: "2019-08-10 至 2029-08-09",
    employeeCount: "5",
    registeredAddress: "浙江省嘉兴市平湖市钟埭街道机电市场B区12号",
    adminDivision: "浙江省 / 嘉兴市 / 平湖市",
    tenantProfile: "机电设备维修及配件销售。",
    businessScope: "机电设备维修；五金配件零售。",
    updateTime: "2026-05-15",
    safetyOrgName: "—",
    safetyPersonPosition: "负责人",
    safetyPersonDept: "—"
  },
  5: {
    creditCode: "91330482MA2GHIJK5L",
    affiliatedUnit: "平湖独山港经济开发区",
    operatingUnit: "平湖港务仓储有限公司",
    affiliatedCompany: "浙江港务物流集团",
    customerSource: "集团外部客户",
    leaseArea: "12000㎡",
    leaseTerm: "2021-09-01 至 2026-08-31",
    deposit: "200万元",
    tenantType: "企业承租",
    industry: "仓储业",
    establishDate: "2008-12-01",
    legalRepresentative: "刘芳",
    safetyPerson: "孙磊",
    safetyPhone: "13587345621",
    registeredCapital: "12000",
    businessTerm: "2008-12-01 至 长期",
    employeeCount: "68",
    registeredAddress: "浙江省嘉兴市平湖市独山港镇港口大道1号",
    adminDivision: "浙江省 / 嘉兴市 / 平湖市",
    tenantProfile: "港口危化品及普通货物仓储物流企业，重点防火防爆监管单位。",
    businessScope: "危险化学品仓储（凭许可证）；普通货物仓储；港口货物装卸。",
    updateTime: "2026-05-20",
    safetyOrgName: "安全生产委员会",
    safetyPersonPosition: "安全总监",
    safetyPersonDept: "安全部"
  }
};

const DEFAULT_EXTRA = {
  creditCode: "91330482MA0000000X",
  affiliatedUnit: "平湖经济技术开发区",
  operatingUnit: "—",
  affiliatedCompany: "平湖产业投资发展有限公司",
  customerSource: "集团外部客户",
  leaseArea: "—",
  leaseTerm: "—",
  deposit: "—",
  tenantType: "企业承租",
  industry: "—",
  establishDate: "—",
  legalRepresentative: "—",
  safetyPerson: "—",
  safetyPhone: "—",
  registeredCapital: "—",
  businessTerm: "—",
  employeeCount: "—",
  registeredAddress: "—",
  adminDivision: "浙江省 / 嘉兴市 / 平湖市",
  tenantProfile: "—",
  businessScope: "—",
  updateTime: "2026-05-20",
  safetyOrgName: "—",
  safetyPersonPosition: "—",
  safetyPersonDept: "—"
};

/** 附件 mock */
function buildAttachmentList(prefix) {
  return [
    {
      id: 1,
      name: `${prefix}_2025年度.pdf`,
      size: "2.4MB",
      uploadTime: "2025-01-10"
    },
    {
      id: 2,
      name: `${prefix}_补充协议.pdf`,
      size: "1.1MB",
      uploadTime: "2025-03-15"
    }
  ];
}

/** 特种设备列表 */
function buildSpecialEquipmentList(seed) {
  const types = ["压力容器", "起重机械", "叉车", "锅炉"];
  return types.slice(0, 2 + (seed % 3)).map((type, i) => ({
    id: i + 1,
    equipName: `${type}-${100 + seed + i}`,
    equipType: type,
    registerNo: `PH${seed}0${i + 1}`,
    inspectDate: `2025-0${(i % 6) + 1}-15`,
    nextInspectDate: `2026-0${(i % 6) + 1}-15`,
    status: i % 4 === 0 ? "即将到期" : "正常"
  }));
}

/** 隐患台账 */
function buildHazardLedgerList(seed) {
  const levels = ["一般隐患", "重大隐患"];
  const statuses = ["待整改", "整改中", "已整改"];
  return Array.from({ length: 3 + (seed % 3) }, (_, i) => ({
    id: i + 1,
    hazardDesc: [
      "消防通道堆放杂物",
      "配电箱未上锁",
      "危化品标识不全",
      "应急灯损坏"
    ][i % 4],
    hazardLevel: levels[i % 2],
    findDate: `2025-0${(i % 5) + 4}-10`,
    rectifyStatus: statuses[i % 3],
    deadline: `2025-0${(i % 5) + 5}-30`
  }));
}

/** 风险管控台账 */
function buildRiskControlList(seed) {
  const levels = ["重大风险", "较大风险", "一般风险", "低风险"];
  return Array.from({ length: 4 }, (_, i) => ({
    id: i + 1,
    riskPoint: ["危化品储罐区", "配电室", "叉车作业区", "锅炉房"][i],
    riskLevel: levels[i],
    controlMeasure: "分级管控、定期巡检、设置警示标识",
    responsiblePerson: ["张磊", "王建国", "李娜", "陈伟"][i % 4],
    updateDate: `2025-0${(seed % 6) + 1}-20`
  }));
}

/** 作业报备台账 */
function buildWorkReportList(seed) {
  const types = ["动火作业", "高处作业", "受限空间", "临时用电"];
  return Array.from({ length: 2 + (seed % 2) }, (_, i) => ({
    id: i + 1,
    ticketNo: `ZY${2025}${String(seed).padStart(2, "0")}${String(
      i + 1
    ).padStart(3, "0")}`,
    workType: types[i % 4],
    workLocation: ["A区车间", "B区仓库", "罐区东侧", "办公楼屋顶"][i % 4],
    applicant: ["王建国", "张磊", "李娜"][i % 3],
    planStart: `2025-06-0${i + 1} 08:00`,
    planEnd: `2025-06-0${i + 1} 18:00`,
    status: i % 2 === 0 ? "已完工" : "作业中"
  }));
}

/** 消防维保记录 */
function buildFireMaintenanceList(seed) {
  return Array.from({ length: 3 }, (_, i) => ({
    id: i + 1,
    recordNo: `XF${2025}${String(seed).padStart(2, "0")}${i + 1}`,
    maintenanceDate: `2025-0${i + 3}-15`,
    maintenanceUnit: "平湖市安泰消防器材有限公司",
    maintenanceContent: ["消防栓检查", "灭火器更换", "烟感系统测试"][i],
    result: i === 2 ? "需整改" : "合格",
    recorder: "郑丽"
  }));
}

/**
 * 根据 ID 获取项目详情
 * @param {string|number} id - 客户 ID
 */
export function getProjectDetailById(id) {
  const numId = Number(id);
  const all = [...MOCK_SERVICE_PROJECT_LIST, ...MOCK_BLACKLIST_LIST];
  const base = all.find(item => item.id === numId);
  if (!base) {
    return null;
  }
  const extra = DETAIL_EXTRA_MAP[numId] || {
    ...DEFAULT_EXTRA,
    operatingUnit: base.customerName,
    affiliatedCompany:
      base.customerNature === "企业客户" ? "平湖产业投资发展有限公司" : "—",
    legalRepresentative: base.chargePerson,
    safetyPerson: base.chargePerson,
    safetyPhone: base.chargePhone
  };
  const seed = numId % 10 || 1;
  return {
    ...base,
    ...extra,
    hasBusinessLicense: numId !== 4,
    hasFloorPlan: numId !== 2 && numId !== 4,
    responsibilityFiles: buildAttachmentList("安全生产责任书"),
    standardFiles: buildAttachmentList("标准化制度"),
    specialEquipmentList: buildSpecialEquipmentList(seed),
    hazardLedgerList: buildHazardLedgerList(seed),
    riskControlList: buildRiskControlList(seed),
    workReportList: buildWorkReportList(seed),
    fireMaintenanceList: buildFireMaintenanceList(seed)
  };
}
