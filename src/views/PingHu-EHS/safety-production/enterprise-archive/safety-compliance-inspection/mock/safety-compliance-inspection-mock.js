/** 资源类型 */
export const RESOURCE_TYPE_OPTIONS = [
  { label: "厂房租赁", value: "厂房租赁" },
  { label: "仓储服务", value: "仓储服务" },
  { label: "办公场地", value: "办公场地" },
  { label: "危化品仓储", value: "危化品仓储" },
  { label: "生产加工", value: "生产加工" }
];

/** 所属单位树 */
export const MOCK_UNIT_TREE = [
  {
    id: "root",
    label: "平湖市产业投资发展有限公司",
    children: [
      {
        id: "u1",
        label: "平湖经济技术开发区",
        children: [
          { id: "u1-1", label: "化工产业园区" },
          { id: "u1-2", label: "装备制造园区" }
        ]
      },
      {
        id: "u2",
        label: "平湖独山港经济开发区",
        children: [
          { id: "u2-1", label: "港口物流片区" },
          { id: "u2-2", label: "新材料产业片区" }
        ]
      },
      {
        id: "u3",
        label: "平湖市当湖街道",
        children: [{ id: "u3-1", label: "商贸服务片区" }]
      },
      {
        id: "u4",
        label: "平湖市钟埭街道",
        children: [{ id: "u4-1", label: "智能制造片区" }]
      }
    ]
  }
];

/** 安全合规检查列表 */
export const MOCK_COMPLIANCE_INSPECTION_LIST = [
  {
    id: 1,
    unitId: "u1-1",
    customerName: "平湖市华兴化工有限公司",
    customerNature: "企业客户",
    chargePerson: "王建国",
    operatingUnit: "化工产业园区",
    projectName: "华兴化工厂房租赁项目",
    resourceType: "厂房租赁",
    completedTasks: 12,
    hazardFound: 8,
    rectifiedCount: 7,
    unrectifiedCount: 1,
    onTimeRate: 87.5
  },
  {
    id: 2,
    unitId: "u2-1",
    customerName: "平湖市鑫源物流个体经营部",
    customerNature: "个体户客户",
    chargePerson: "李秀英",
    operatingUnit: "港口物流片区",
    projectName: "鑫源物流仓储服务项目",
    resourceType: "仓储服务",
    completedTasks: 6,
    hazardFound: 3,
    rectifiedCount: 3,
    unrectifiedCount: 0,
    onTimeRate: 100
  },
  {
    id: 3,
    unitId: "u2-2",
    customerName: "浙江平湖新材料科技有限公司",
    customerNature: "企业客户",
    chargePerson: "陈伟",
    operatingUnit: "新材料产业片区",
    projectName: "新材料研发生产项目",
    resourceType: "生产加工",
    completedTasks: 18,
    hazardFound: 15,
    rectifiedCount: 12,
    unrectifiedCount: 3,
    onTimeRate: 80
  },
  {
    id: 4,
    unitId: "u4-1",
    customerName: "平湖市顺达机电维修部",
    customerNature: "个体户客户",
    chargePerson: "--",
    operatingUnit: "智能制造片区",
    projectName: "--",
    resourceType: "--",
    completedTasks: 0,
    hazardFound: 0,
    rectifiedCount: 0,
    unrectifiedCount: 0,
    onTimeRate: 0
  },
  {
    id: 5,
    unitId: "u2-1",
    customerName: "平湖港务仓储有限公司",
    customerNature: "企业客户",
    chargePerson: "刘芳",
    operatingUnit: "港口物流片区",
    projectName: "港务危化品仓储项目",
    resourceType: "危化品仓储",
    completedTasks: 24,
    hazardFound: 11,
    rectifiedCount: 10,
    unrectifiedCount: 1,
    onTimeRate: 90.91
  },
  {
    id: 6,
    unitId: "u3-1",
    customerName: "平湖市味美餐饮管理服务部",
    customerNature: "个体户客户",
    chargePerson: "周敏",
    operatingUnit: "商贸服务片区",
    projectName: "味美餐饮办公场地项目",
    resourceType: "办公场地",
    completedTasks: 4,
    hazardFound: 2,
    rectifiedCount: 2,
    unrectifiedCount: 0,
    onTimeRate: 100
  },
  {
    id: 7,
    unitId: "u1-1",
    customerName: "平湖市绿能环保科技有限公司",
    customerNature: "企业客户",
    chargePerson: "孙磊",
    operatingUnit: "化工产业园区",
    projectName: "绿能环保厂房租赁项目",
    resourceType: "厂房租赁",
    completedTasks: 9,
    hazardFound: 5,
    rectifiedCount: 4,
    unrectifiedCount: 1,
    onTimeRate: 80
  },
  {
    id: 8,
    unitId: "u4-1",
    customerName: "平湖市宏达五金加工厂",
    customerNature: "个体户客户",
    chargePerson: "--",
    operatingUnit: "智能制造片区",
    projectName: "--",
    resourceType: "--",
    completedTasks: 0,
    hazardFound: 0,
    rectifiedCount: 0,
    unrectifiedCount: 0,
    onTimeRate: 0
  },
  {
    id: 9,
    unitId: "u1-2",
    customerName: "平湖市安泰消防器材有限公司",
    customerNature: "企业客户",
    chargePerson: "郑丽",
    operatingUnit: "装备制造园区",
    projectName: "安泰消防器材生产项目",
    resourceType: "生产加工",
    completedTasks: 7,
    hazardFound: 4,
    rectifiedCount: 4,
    unrectifiedCount: 0,
    onTimeRate: 100
  },
  {
    id: 10,
    unitId: "u3-1",
    customerName: "平湖市嘉诚包装材料经营部",
    customerNature: "个体户客户",
    chargePerson: "钱浩",
    operatingUnit: "商贸服务片区",
    projectName: "嘉诚包装仓储项目",
    resourceType: "仓储服务",
    completedTasks: 3,
    hazardFound: 1,
    rectifiedCount: 1,
    unrectifiedCount: 0,
    onTimeRate: 100
  }
];

/**
 * 收集节点及子节点 ID
 * @param {Object} node - 树节点
 * @param {Array} ids - ID 集合
 */
function collectUnitIds(node, ids = []) {
  if (!node) {
    return ids;
  }
  ids.push(node.id);
  (node.children || []).forEach(child => collectUnitIds(child, ids));
  return ids;
}

/**
 * 在树中查找节点
 * @param {Array} tree - 树数据
 * @param {string} id - 节点 ID
 */
export function findTreeNode(tree, id) {
  for (let i = 0; i < tree.length; i++) {
    const node = tree[i];
    if (node.id === id) {
      return node;
    }
    if (node.children) {
      const found = findTreeNode(node.children, id);
      if (found) {
        return found;
      }
    }
  }
  return null;
}

/**
 * 获取节点及子级单位 ID 列表
 * @param {string} unitId - 单位 ID
 */
export function getUnitIdScope(unitId) {
  if (!unitId || unitId === "root") {
    return null;
  }
  const node = findTreeNode(MOCK_UNIT_TREE, unitId);
  if (!node) {
    return [unitId];
  }
  return collectUnitIds(node);
}
