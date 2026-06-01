/** 资源类型 */
export const RESOURCE_TYPE_OPTIONS = [
  { label: "厂房租赁", value: "厂房租赁" },
  { label: "仓储服务", value: "仓储服务" },
  { label: "办公场地", value: "办公场地" },
  { label: "危化品仓储", value: "危化品仓储" },
  { label: "生产加工", value: "生产加工" }
];

/** 客户性质 */
export const CUSTOMER_NATURE_OPTIONS = [
  { label: "企业客户", value: "企业客户" },
  { label: "个体户客户", value: "个体户客户" }
];

/** 服务项目列表 mock */
export const MOCK_SERVICE_PROJECT_LIST = [
  {
    id: 1,
    customerName: "平湖市华兴化工有限公司",
    adminAccount: "hxhg_admin",
    customerNature: "企业客户",
    chargePerson: "王建国",
    chargePhone: "13805731234",
    resourceType: "厂房租赁",
    isBlacklisted: false
  },
  {
    id: 2,
    customerName: "平湖市鑫源物流个体经营部",
    adminAccount: "xywl_2024",
    customerNature: "个体户客户",
    chargePerson: "李秀英",
    chargePhone: "13957324567",
    resourceType: "仓储服务",
    isBlacklisted: false
  },
  {
    id: 3,
    customerName: "浙江平湖新材料科技有限公司",
    adminAccount: "phxcl_tech",
    customerNature: "企业客户",
    chargePerson: "陈伟",
    chargePhone: "13705839876",
    resourceType: "生产加工",
    isBlacklisted: false
  },
  {
    id: 4,
    customerName: "平湖市顺达机电维修部",
    adminAccount: "sdjd_shop",
    customerNature: "个体户客户",
    chargePerson: "赵强",
    chargePhone: "13666781290",
    resourceType: "办公场地",
    isBlacklisted: false
  },
  {
    id: 5,
    customerName: "平湖港务仓储有限公司",
    adminAccount: "phgw_storage",
    customerNature: "企业客户",
    chargePerson: "刘芳",
    chargePhone: "13587345621",
    resourceType: "危化品仓储",
    isBlacklisted: false
  },
  {
    id: 6,
    customerName: "平湖市味美餐饮管理服务部",
    adminAccount: "wmcy_ind",
    customerNature: "个体户客户",
    chargePerson: "周敏",
    chargePhone: "15824356789",
    resourceType: "办公场地",
    isBlacklisted: false
  },
  {
    id: 7,
    customerName: "平湖市绿能环保科技有限公司",
    adminAccount: "lnhb_green",
    customerNature: "企业客户",
    chargePerson: "孙磊",
    chargePhone: "13325897654",
    resourceType: "厂房租赁",
    isBlacklisted: false
  },
  {
    id: 8,
    customerName: "平湖市宏达五金加工厂",
    adminAccount: "hdwj_factory",
    customerNature: "个体户客户",
    chargePerson: "吴涛",
    chargePhone: "18657312890",
    resourceType: "生产加工",
    isBlacklisted: false
  },
  {
    id: 9,
    customerName: "平湖市安泰消防器材有限公司",
    adminAccount: "atxf_safe",
    customerNature: "企业客户",
    chargePerson: "郑丽",
    chargePhone: "13757389012",
    resourceType: "仓储服务",
    isBlacklisted: false
  },
  {
    id: 10,
    customerName: "平湖市嘉诚包装材料经营部",
    adminAccount: "jcbz_pack",
    customerNature: "个体户客户",
    chargePerson: "钱浩",
    chargePhone: "15968342107",
    resourceType: "厂房租赁",
    isBlacklisted: false
  }
];

/** 黑名单列表 mock */
export const MOCK_BLACKLIST_LIST = [
  {
    id: 101,
    customerName: "平湖市某某违规化工经营部",
    adminAccount: "wg_hg_001",
    customerNature: "个体户客户",
    chargePerson: "胡某",
    chargePhone: "13800001111",
    resourceType: "危化品仓储",
    isBlacklisted: true
  },
  {
    id: 102,
    customerName: "平湖市鼎盛建材有限公司",
    adminAccount: "dsjc_corp",
    customerNature: "企业客户",
    chargePerson: "马某",
    chargePhone: "13900002222",
    resourceType: "厂房租赁",
    isBlacklisted: true
  },
  {
    id: 103,
    customerName: "平湖市远航货运服务部",
    adminAccount: "yhhy_log",
    customerNature: "个体户客户",
    chargePerson: "林某",
    chargePhone: "13700003333",
    resourceType: "仓储服务",
    isBlacklisted: true
  }
];
