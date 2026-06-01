import { getProjectDetailById } from "../../../enterprise-archive/tenant-management/mock/project-detail-mock";

/** 移动端承租项目扩展字段 */
const MOBILE_PROJECT_EXTRA = {
  1: {
    projectName: "华兴化工厂房租赁项目",
    resourceLocationName: "独山港化工园区A区3号楼",
    resourceName: "A区3号标准厂房",
    buildingArea: "4200",
    usableArea: "3200",
    contactPhone: "13805731234"
  },
  2: {
    projectName: "鑫源物流仓储服务项目",
    resourceLocationName: "当湖街道物流大道仓储区",
    resourceName: "B区2号仓库",
    buildingArea: "1200",
    usableArea: "800",
    contactPhone: "13957324567"
  },
  3: {
    projectName: "新材料科技生产加工项目",
    resourceLocationName: "新材料产业园创新路66号",
    resourceName: "C区生产车间",
    buildingArea: "6800",
    usableArea: "5600",
    contactPhone: "13705839876"
  },
  4: {
    projectName: "顺达机电办公场地项目",
    resourceLocationName: "钟埭街道机电市场",
    resourceName: "D区办公单元",
    buildingArea: "600",
    usableArea: "480",
    contactPhone: "13666781290"
  },
  5: {
    projectName: "港务危化品仓储项目",
    resourceLocationName: "平湖港危化品仓储区",
    resourceName: "危化品1号库",
    buildingArea: "3500",
    usableArea: "2800",
    contactPhone: "13587345621"
  },
  6: {
    projectName: "味美餐饮办公场地项目",
    resourceLocationName: "当湖街道商业中心",
    resourceName: "E区商铺办公",
    buildingArea: "400",
    usableArea: "320",
    contactPhone: "15824356789"
  },
  7: {
    projectName: "绿能环保厂房租赁项目",
    resourceLocationName: "环保产业园5号楼",
    resourceName: "5号环保厂房",
    buildingArea: "5000",
    usableArea: "4100",
    contactPhone: "13757328901"
  }
};

/** 附件信息 mock（按承租方 ID） */
const ATTACHMENT_STORE = {
  1: {
    licenseValidity: ["2020-06-18", "2030-06-17"],
    businessLicense: { name: "营业执照.pdf", url: "" },
    safetyAgreement: { name: "安全协议_华兴化工.pdf", url: "" },
    otherAttachments: [
      { id: 1, name: "环评批复.pdf" },
      { id: 2, name: "消防验收意见.pdf" }
    ]
  },
  2: {
    licenseValidity: ["2018-11-05", "2028-11-04"],
    businessLicense: { name: "营业执照.pdf", url: "" },
    safetyAgreement: { name: "安全协议_鑫源物流.pdf", url: "" },
    otherAttachments: [{ id: 1, name: "仓储服务协议.pdf" }]
  },
  3: {
    licenseValidity: ["2015-03-22", "2035-03-21"],
    businessLicense: { name: "营业执照.pdf", url: "" },
    safetyAgreement: { name: "安全协议_新材料科技.pdf", url: "" },
    otherAttachments: []
  }
};

/**
 * 获取移动端承租方履历详情
 * @param {string|number} id - 承租方 ID
 */
export function getMobileTenantDetailById(id) {
  const raw = getProjectDetailById(id);
  if (!raw) {
    return null;
  }
  const numId = Number(id);
  const extra = MOBILE_PROJECT_EXTRA[numId] || {
    projectName: `${raw.customerName}租赁项目`,
    resourceLocationName: "—",
    resourceName: "—",
    buildingArea: "—",
    usableArea: raw.leaseArea ? String(raw.leaseArea).replace(/㎡/g, "") : "—",
    contactPhone: raw.chargePhone || "—"
  };
  const attachment = ATTACHMENT_STORE[numId] || {
    licenseValidity: [],
    businessLicense: null,
    safetyAgreement: null,
    otherAttachments: []
  };
  return {
    ...raw,
    ...extra,
    contactPhone: extra.contactPhone || raw.chargePhone,
    businessLicenseText: attachment.businessLicense
      ? attachment.businessLicense.name
      : raw.hasBusinessLicense
      ? "营业执照.pdf"
      : "",
    safetyAgreementText: attachment.safetyAgreement
      ? attachment.safetyAgreement.name
      : raw.responsibilityFiles && raw.responsibilityFiles.length
      ? raw.responsibilityFiles[0].name
      : "",
    otherAttachmentsText:
      attachment.otherAttachments.length > 0
        ? `共 ${attachment.otherAttachments.length} 个文件`
        : raw.standardFiles && raw.standardFiles.length
        ? `共 ${raw.standardFiles.length} 个文件`
        : ""
  };
}

/**
 * 获取承租方附件数据
 * @param {string|number} tenantId - 承租方 ID
 */
export function getTenantAttachmentById(tenantId) {
  const numId = Number(tenantId);
  if (!ATTACHMENT_STORE[numId]) {
    ATTACHMENT_STORE[numId] = {
      licenseValidity: [],
      businessLicense: null,
      safetyAgreement: null,
      otherAttachments: []
    };
  }
  return {
    ...ATTACHMENT_STORE[numId],
    otherAttachments: [...ATTACHMENT_STORE[numId].otherAttachments]
  };
}

/**
 * 保存承租方附件（演示）
 * @param {string|number} tenantId - 承租方 ID
 * @param {Object} data - 附件表单数据
 */
export function saveTenantAttachment(tenantId, data) {
  const numId = Number(tenantId);
  ATTACHMENT_STORE[numId] = {
    licenseValidity: data.licenseValidity || [],
    businessLicense:
      data.businessLicense || ATTACHMENT_STORE[numId]?.businessLicense || null,
    safetyAgreement:
      data.safetyAgreement || ATTACHMENT_STORE[numId]?.safetyAgreement || null,
    otherAttachments:
      data.otherAttachments || ATTACHMENT_STORE[numId]?.otherAttachments || []
  };
  return ATTACHMENT_STORE[numId];
}
