/** 相关方类型 */
export const STAKEHOLDER_TYPE_OPTIONS = [
  { label: "施工单位", value: "施工单位" },
  { label: "监理单位", value: "监理单位" },
  { label: "外包服务", value: "外包服务" },
  { label: "供应商", value: "供应商" },
  { label: "承租方", value: "承租方" },
  { label: "物业服务", value: "物业服务" }
];

/**
 * 企业信息列表 mock（默认 id=1 与图示一致：附件为空显示 --）
 */
export const MOCK_ENTERPRISE_INFO_LIST = [
  {
    id: 1,
    enterpriseName: "平湖市华兴化工有限公司",
    creditCode: "91330482MA2CWXYZ1A",
    detailAddress: "浙江省嘉兴市平湖市独山港镇化工园区华兴路88号A栋",
    stakeholderType: "承租方",
    registeredCapital: "5000万元",
    enterpriseLeader: "王建国",
    enterpriseLeaderPhone: "13805731234",
    supervisor: "张磊",
    siteLeader: "李娜",
    siteLeaderPhone: "13957321098",
    hasBusinessLicense: true,
    businessLicenseName: "营业执照_华兴化工.jpg",
    hasSafetyAgreement: false,
    safetyAgreementFile: "",
    hasOtherAttachments: false,
    otherAttachmentFiles: []
  },
  {
    id: 2,
    enterpriseName: "浙江平湖新材料科技有限公司",
    creditCode: "91330482MA2ABCDEF3",
    detailAddress: "浙江省嘉兴市平湖市独山港镇新材料产业园创新路66号",
    stakeholderType: "施工单位",
    registeredCapital: "8000万元",
    enterpriseLeader: "陈伟",
    enterpriseLeaderPhone: "13705839876",
    supervisor: "周明",
    siteLeader: "赵强",
    siteLeaderPhone: "13666781290",
    hasBusinessLicense: true,
    businessLicenseName: "营业执照_新材料科技.jpg",
    hasSafetyAgreement: true,
    safetyAgreementFile: "安全生产管理协议_2024.pdf",
    hasOtherAttachments: true,
    otherAttachmentFiles: ["环保评估报告.pdf", "入场培训记录.xlsx"]
  },
  {
    id: 3,
    enterpriseName: "平湖港务仓储有限公司",
    creditCode: "91330482MA2GHIJK5L",
    detailAddress: "浙江省嘉兴市平湖市独山港镇港口大道1号仓储区",
    stakeholderType: "供应商",
    registeredCapital: "12000万元",
    enterpriseLeader: "刘芳",
    enterpriseLeaderPhone: "13587345621",
    supervisor: "孙磊",
    siteLeader: "郑丽",
    siteLeaderPhone: "13757389012",
    hasBusinessLicense: true,
    businessLicenseName: "营业执照_港务仓储.jpg",
    hasSafetyAgreement: true,
    safetyAgreementFile: "危化品仓储安全协议.pdf",
    hasOtherAttachments: false,
    otherAttachmentFiles: []
  },
  {
    id: 4,
    enterpriseName: "平湖市鑫源物流个体经营部",
    creditCode: "92330482MA2B1234X",
    detailAddress: "浙江省嘉兴市平湖市当湖街道物流大道126号",
    stakeholderType: "外包服务",
    registeredCapital: "50万元",
    enterpriseLeader: "李秀英",
    enterpriseLeaderPhone: "13957324567",
    supervisor: "王建军",
    siteLeader: "李秀英",
    siteLeaderPhone: "13957324567",
    hasBusinessLicense: true,
    businessLicenseName: "营业执照_鑫源物流.jpg",
    hasSafetyAgreement: false,
    safetyAgreementFile: "",
    hasOtherAttachments: false,
    otherAttachmentFiles: []
  },
  {
    id: 5,
    enterpriseName: "平湖市安泰消防器材有限公司",
    creditCode: "91330482MA2ATXF01K",
    detailAddress: "浙江省嘉兴市平湖市钟埭街道消防产业园5号",
    stakeholderType: "物业服务",
    registeredCapital: "300万元",
    enterpriseLeader: "郑丽",
    enterpriseLeaderPhone: "13757389012",
    supervisor: "钱浩",
    siteLeader: "吴涛",
    siteLeaderPhone: "18657312890",
    hasBusinessLicense: true,
    businessLicenseName: "营业执照_安泰消防.jpg",
    hasSafetyAgreement: true,
    safetyAgreementFile: "消防维保服务协议.pdf",
    hasOtherAttachments: true,
    otherAttachmentFiles: ["资质证明.zip"]
  }
];

/** 资质证书 mock */
const CERT_MAP = {
  1: [
    {
      id: 1,
      certName: "安全生产许可证",
      certNo: "（浙）WH安许证字[2024]0012",
      issueOrg: "浙江省应急管理厅",
      issueDate: "2024-06-01",
      expireDate: "2027-06-30",
      status: "有效"
    },
    {
      id: 2,
      certName: "危险化学品经营许可证",
      certNo: "浙危经字[2023]088号",
      issueOrg: "嘉兴市应急管理局",
      issueDate: "2023-12-15",
      expireDate: "2026-12-31",
      status: "有效"
    },
    {
      id: 3,
      certName: "排污许可证",
      certNo: "91330482MA2CWXYZ1A001P",
      issueOrg: "嘉兴市生态环境局",
      issueDate: "2024-01-10",
      expireDate: "2029-01-09",
      status: "有效"
    }
  ],
  2: [
    {
      id: 1,
      certName: "高新技术企业证书",
      certNo: "GR202433040012",
      issueOrg: "浙江省科学技术厅",
      issueDate: "2024-11-20",
      expireDate: "2027-11-20",
      status: "有效"
    },
    {
      id: 2,
      certName: "ISO9001质量管理体系认证",
      certNo: "CNCA-R-2022-0888",
      issueOrg: "中国质量认证中心",
      issueDate: "2023-05-08",
      expireDate: "2026-05-07",
      status: "有效"
    }
  ],
  3: [
    {
      id: 1,
      certName: "港口经营许可证",
      certNo: "浙港经证字第PH2021号",
      issueOrg: "浙江省交通运输厅",
      issueDate: "2021-08-20",
      expireDate: "2026-08-31",
      status: "有效"
    },
    {
      id: 2,
      certName: "危化品仓储许可证",
      certNo: "浙危仓字[2022]015号",
      issueOrg: "嘉兴市应急管理局",
      issueDate: "2022-09-01",
      expireDate: "2025-09-15",
      status: "即将到期"
    }
  ],
  4: [
    {
      id: 1,
      certName: "道路运输经营许可证",
      certNo: "浙交运管许可字[2019]PH088号",
      issueOrg: "平湖市交通运输局",
      issueDate: "2019-11-05",
      expireDate: "2025-11-04",
      status: "有效"
    }
  ],
  5: [
    {
      id: 1,
      certName: "消防技术服务机构资质证书",
      certNo: "浙消技服字[2020]012号",
      issueOrg: "浙江省消防救援总队",
      issueDate: "2020-03-12",
      expireDate: "2026-03-11",
      status: "有效"
    },
    {
      id: 2,
      certName: "营业执照（副本）",
      certNo: "91330482MA2ATXF01K",
      issueOrg: "平湖市市场监督管理局",
      issueDate: "2018-06-20",
      expireDate: "长期",
      status: "有效"
    }
  ]
};

/** 合同记录 mock */
const CONTRACT_MAP = {
  1: [
    {
      id: 1,
      contractNo: "HT-PH-2023-001",
      contractName: "园区厂房租赁合同",
      contractType: "租赁合同",
      signDate: "2023-01-01",
      endDate: "2028-12-31",
      contractAmount: "120万元/年",
      status: "履行中"
    },
    {
      id: 2,
      contractNo: "HT-PH-2024-008",
      contractName: "园区物业服务合同",
      contractType: "服务合同",
      signDate: "2024-03-15",
      endDate: "2025-03-14",
      contractAmount: "18万元/年",
      status: "履行中"
    }
  ],
  2: [
    {
      id: 1,
      contractNo: "HT-PH-2022-056",
      contractName: "生产加工场地租赁合同",
      contractType: "租赁合同",
      signDate: "2022-06-01",
      endDate: "2027-05-31",
      contractAmount: "86万元/年",
      status: "履行中"
    },
    {
      id: 2,
      contractNo: "HT-PH-2024-021",
      contractName: "安全生产管理协议",
      contractType: "安全协议",
      signDate: "2024-01-10",
      endDate: "2025-01-09",
      contractAmount: "—",
      status: "履行中"
    }
  ],
  3: [
    {
      id: 1,
      contractNo: "HT-PH-2021-102",
      contractName: "危化品仓储服务合同",
      contractType: "服务合同",
      signDate: "2021-09-01",
      endDate: "2026-08-31",
      contractAmount: "200万元/年",
      status: "履行中"
    }
  ],
  4: [
    {
      id: 1,
      contractNo: "HT-PH-2024-033",
      contractName: "物流仓储场地租赁合同",
      contractType: "租赁合同",
      signDate: "2024-03-01",
      endDate: "2026-02-28",
      contractAmount: "9.6万元/年",
      status: "履行中"
    }
  ],
  5: [
    {
      id: 1,
      contractNo: "HT-PH-2023-078",
      contractName: "园区消防维保服务合同",
      contractType: "维保合同",
      signDate: "2023-06-01",
      endDate: "2024-05-31",
      contractAmount: "12万元/年",
      status: "已到期"
    },
    {
      id: 2,
      contractNo: "HT-PH-2024-095",
      contractName: "园区消防维保服务合同（续签）",
      contractType: "维保合同",
      signDate: "2024-06-01",
      endDate: "2025-05-31",
      contractAmount: "13.5万元/年",
      status: "履行中"
    }
  ]
};

/** 默认空列表 */
const EMPTY_LIST = [];

/**
 * 构建附件展示文案
 * @param {Object} base - 企业基础数据
 */
function buildAttachmentTexts(base) {
  return {
    safetyAgreementText:
      base.hasSafetyAgreement && base.safetyAgreementFile
        ? base.safetyAgreementFile
        : "",
    otherAttachmentsText:
      base.hasOtherAttachments && base.otherAttachmentFiles.length
        ? base.otherAttachmentFiles.join("、")
        : ""
  };
}

/**
 * 根据 ID 获取企业信息（含资质证书、合同记录）
 * @param {string|number} id - 企业 ID
 */
export function getEnterpriseInfoById(id) {
  const numId = Number(id) || 1;
  const base = MOCK_ENTERPRISE_INFO_LIST.find(item => item.id === numId);
  if (!base) {
    return null;
  }
  const attachTexts = buildAttachmentTexts(base);
  return {
    ...base,
    ...attachTexts,
    certList: (CERT_MAP[numId] || EMPTY_LIST).map(item => ({ ...item })),
    contractList: (CONTRACT_MAP[numId] || EMPTY_LIST).map(item => ({ ...item }))
  };
}

/**
 * 获取企业信息列表（供列表页等使用）
 */
export function getEnterpriseInfoList() {
  return MOCK_ENTERPRISE_INFO_LIST.map(item => ({ ...item }));
}
