import { MOCK_SERVICE_PROJECT_LIST } from "../../../safety-production/enterprise-archive/tenant-management/mock/tenant-management-mock";
import { MOCK_COMPLIANCE_INSPECTION_LIST } from "../../../safety-production/enterprise-archive/safety-compliance-inspection/mock/safety-compliance-inspection-mock";
import { getProjectDetailById } from "../../../safety-production/enterprise-archive/tenant-management/mock/project-detail-mock";

/** 企业类型 */
export const ENTERPRISE_TYPE_OPTIONS = [
  { label: "全部", value: "" },
  { label: "制造业", value: "制造业" },
  { label: "仓储物流", value: "仓储物流" },
  { label: "化工生产", value: "化工生产" },
  { label: "其他服务业", value: "其他服务业" }
];

/** 租赁区域 */
export const LEASE_AREA_OPTIONS = [
  { label: "全部", value: "" },
  { label: "化工产业园区", value: "化工产业园区" },
  { label: "装备制造园区", value: "装备制造园区" },
  { label: "港口物流片区", value: "港口物流片区" },
  { label: "新材料产业片区", value: "新材料产业片区" },
  { label: "商贸服务片区", value: "商贸服务片区" },
  { label: "智能制造片区", value: "智能制造片区" }
];

/** 安全态势等级 */
export const POSTURE_LEVEL_OPTIONS = [
  { label: "全部", value: "" },
  { label: "优秀", value: "优秀" },
  { label: "良好", value: "良好" },
  { label: "一般", value: "一般" },
  { label: "较差", value: "较差" },
  { label: "高风险", value: "高风险" }
];

const RESOURCE_TO_ENTERPRISE_TYPE = {
  生产加工: "制造业",
  仓储服务: "仓储物流",
  危化品仓储: "化工生产",
  厂房租赁: "制造业",
  办公场地: "其他服务业"
};

/** 退租企业（补充统计） */
const TERMINATED_ENTERPRISES = [
  {
    id: 201,
    customerName: "平湖市鼎盛建材有限公司",
    enterpriseType: "制造业",
    leaseArea: "装备制造园区",
    status: "退租",
    postureLevel: "较差",
    safetyScore: 62,
    hazardTotal: 6,
    rectifyRate: 50,
    overdueCount: 2,
    agreementSigned: false,
    managerCompliant: false,
    licenseValid: false,
    equipmentRegistered: 72,
    isWeak: true
  },
  {
    id: 202,
    customerName: "平湖市远航货运服务部",
    enterpriseType: "仓储物流",
    leaseArea: "港口物流片区",
    status: "退租",
    postureLevel: "高风险",
    safetyScore: 55,
    hazardTotal: 8,
    rectifyRate: 37.5,
    overdueCount: 3,
    agreementSigned: false,
    managerCompliant: false,
    licenseValid: true,
    equipmentRegistered: 65,
    isWeak: true
  }
];

/**
 * 根据资源类型映射企业类型
 * @param {string} resourceType
 */
function mapEnterpriseType(resourceType) {
  return RESOURCE_TO_ENTERPRISE_TYPE[resourceType] || "其他服务业";
}

/**
 * 根据合规数据计算安全态势
 * @param {object} compliance
 */
function calcPosture(compliance, safetyScore) {
  if (safetyScore >= 90) {
    return "优秀";
  }
  if (safetyScore >= 80) {
    return "良好";
  }
  if (safetyScore >= 70) {
    return "一般";
  }
  if (safetyScore >= 60) {
    return "较差";
  }
  return "高风险";
}

/**
 * 构建承租方分析列表（关联一企一档租户与合规检查数据）
 */
function buildEnterpriseList() {
  return MOCK_SERVICE_PROJECT_LIST.map(tenant => {
    const compliance = MOCK_COMPLIANCE_INSPECTION_LIST.find(
      item => item.customerName === tenant.customerName
    );
    const hazardTotal = compliance ? compliance.hazardFound : 0;
    const rectified = compliance ? compliance.rectifiedCount : 0;
    const rectifyRate =
      hazardTotal > 0
        ? Number(((rectified / hazardTotal) * 100).toFixed(1))
        : 100;
    const overdueCount = compliance ? compliance.unrectifiedCount : 0;
    const onTimeRate = compliance ? compliance.onTimeRate : 100;
    const safetyScore = Math.min(
      100,
      Math.round(
        onTimeRate * 0.4 +
          rectifyRate * 0.35 +
          (tenant.customerNature === "企业客户" ? 15 : 10) +
          10
      )
    );
    const leaseArea = compliance ? compliance.operatingUnit : "化工产业园区";
    const agreementSigned = safetyScore >= 70;
    const managerCompliant =
      tenant.customerNature === "企业客户" && safetyScore >= 75;
    const licenseValid = safetyScore >= 65;
    const equipmentRegistered = Math.min(100, safetyScore + (tenant.id % 8));
    const postureLevel = calcPosture(compliance, safetyScore);

    return {
      id: tenant.id,
      enterpriseName: tenant.customerName,
      enterpriseType: mapEnterpriseType(tenant.resourceType),
      leaseArea,
      resourceType: tenant.resourceType,
      customerNature: tenant.customerNature,
      chargePerson: tenant.chargePerson,
      chargePhone: tenant.chargePhone,
      status: "活跃",
      postureLevel,
      safetyScore,
      hazardTotal,
      rectifyRate,
      overdueCount,
      agreementSigned,
      managerCompliant,
      licenseValid,
      equipmentRegistered,
      isWeak:
        postureLevel === "较差" || postureLevel === "高风险" || overdueCount > 0
    };
  });
}

export const ENTERPRISE_ANALYSIS_LIST = buildEnterpriseList();

/** 全部承租方（含退租） */
export const ALL_ENTERPRISE_LIST = [
  ...ENTERPRISE_ANALYSIS_LIST,
  ...TERMINATED_ENTERPRISES
];

/** 综合概览 */
export const ARCHIVE_OVERVIEW = {
  totalCount: ALL_ENTERPRISE_LIST.length,
  activeCount: ENTERPRISE_ANALYSIS_LIST.length,
  terminatedCount: TERMINATED_ENTERPRISES.length,
  avgSafetyScore: Number(
    (
      ENTERPRISE_ANALYSIS_LIST.reduce(
        (sum, item) => sum + item.safetyScore,
        0
      ) / ENTERPRISE_ANALYSIS_LIST.length
    ).toFixed(1)
  ),
  agreementRate: 91.2,
  managerCompliantRate: 86.7,
  licenseValidRate: 93.3,
  equipmentRegisterRate: 88.5,
  hazardRectifyRate: 87.6,
  weakEnterpriseCount: ALL_ENTERPRISE_LIST.filter(item => item.isWeak).length
};

/** 企业类型分布 */
export const TYPE_DISTRIBUTION = [
  { name: "制造业", value: 0 },
  { name: "仓储物流", value: 0 },
  { name: "化工生产", value: 0 },
  { name: "其他服务业", value: 0 }
].map(item => ({
  ...item,
  value: ENTERPRISE_ANALYSIS_LIST.filter(e => e.enterpriseType === item.name)
    .length
}));

/** 安全态势分布 */
export const POSTURE_DISTRIBUTION = [
  { name: "优秀", value: 0 },
  { name: "良好", value: 0 },
  { name: "一般", value: 0 },
  { name: "较差", value: 0 },
  { name: "高风险", value: 0 }
].map(item => ({
  ...item,
  value: ALL_ENTERPRISE_LIST.filter(e => e.postureLevel === item.name).length
}));

/** 安全态势评分趋势 */
export const POSTURE_SCORE_TREND = {
  xAxis: ["2024Q3", "2024Q4", "2025Q1", "2025Q2"],
  avgScore: [78.5, 80.2, 82.6, 83.4]
};

/** 安全信息指标 */
export const SAFETY_INFO_STAT = {
  agreementRate: ARCHIVE_OVERVIEW.agreementRate,
  managerCompliantRate: ARCHIVE_OVERVIEW.managerCompliantRate,
  licenseValidRate: ARCHIVE_OVERVIEW.licenseValidRate,
  equipmentRegisterRate: ARCHIVE_OVERVIEW.equipmentRegisterRate,
  indicators: [
    { name: "安全生产协议签订率", value: ARCHIVE_OVERVIEW.agreementRate },
    {
      name: "安全管理人员配备达标率",
      value: ARCHIVE_OVERVIEW.managerCompliantRate
    },
    { name: "安全生产许可证有效性", value: ARCHIVE_OVERVIEW.licenseValidRate },
    { name: "特种设备登记率", value: ARCHIVE_OVERVIEW.equipmentRegisterRate }
  ]
};

/** 隐患对比（按承租方） */
export const HAZARD_COMPARE_LIST = [...ENTERPRISE_ANALYSIS_LIST]
  .sort((a, b) => b.hazardTotal - a.hazardTotal)
  .map(item => ({
    enterpriseName: item.enterpriseName,
    hazardTotal: item.hazardTotal,
    rectifyRate: item.rectifyRate,
    overdueCount: item.overdueCount
  }));

/**
 * 获取企业详情（钻取）
 * @param {string|number} id
 */
export function getEnterpriseDetailById(id) {
  const numId = Number(id);
  const base = ALL_ENTERPRISE_LIST.find(item => item.id === numId);
  if (!base) {
    return null;
  }
  const projectDetail = getProjectDetailById(numId);
  return {
    ...base,
    creditCode: projectDetail ? projectDetail.creditCode : "—",
    affiliatedUnit: projectDetail ? projectDetail.affiliatedUnit : "—",
    leaseAreaDetail: projectDetail ? projectDetail.leaseArea : "—",
    leaseTerm: projectDetail ? projectDetail.leaseTerm : "—",
    adminAccount: projectDetail ? projectDetail.adminAccount : "—"
  };
}
