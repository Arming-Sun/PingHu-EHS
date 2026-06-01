/** 隐患库列表 */
export const MOCK_HAZARD_LIBRARIES = [
  {
    id: "lib-1",
    libraryName: "场站安全隐患库",
    compileTime: "2025-03-16 09:19:49",
    itemCount: 15,
    syncCount: 12,
    manualCount: 3,
    remark: "归集场站区域隐患清单及手动归档数据"
  },
  {
    id: "lib-2",
    libraryName: "消防安全隐患库",
    compileTime: "2025-03-15 11:29:32",
    itemCount: 21,
    syncCount: 18,
    manualCount: 3,
    remark: "归集消防安全类隐患，用于检查表与知识库引用"
  },
  {
    id: "lib-3",
    libraryName: "危化品作业隐患库",
    compileTime: "2025-02-20 14:08:10",
    itemCount: 8,
    syncCount: 7,
    manualCount: 1,
    remark: "危化品区域专项隐患归档"
  }
];

/** 消防安全隐患库 - 分类树 */
const FIRE_CATEGORY_TREE = [
  {
    id: "cat-fire-1",
    label: "消防设施类",
    children: [
      {
        id: "cat-fire-1-1",
        label: "消防给水设施",
        children: [
          { id: "cat-fire-1-1-1", label: "消防水池/水箱" },
          { id: "cat-fire-1-1-2", label: "消防水泵房" }
        ]
      },
      {
        id: "cat-fire-1-2",
        label: "消防栓系统",
        children: [
          { id: "cat-fire-1-2-1", label: "消防管网" },
          { id: "cat-fire-1-2-2", label: "室外消火栓" }
        ]
      }
    ]
  },
  {
    id: "cat-fire-2",
    label: "安全现场类",
    children: [
      { id: "cat-fire-2-1", label: "人员离岗" },
      { id: "cat-fire-2-2", label: "通道堵塞" },
      { id: "cat-fire-2-3", label: "未戴安全帽" }
    ]
  }
];

/** 场站安全隐患库 - 分类树 */
const STATION_CATEGORY_TREE = [
  {
    id: "cat-st-1",
    label: "基础管理",
    children: [
      { id: "cat-st-1-1", label: "消防安全管理" },
      { id: "cat-st-1-2", label: "电气安全管理" }
    ]
  },
  {
    id: "cat-st-2",
    label: "作业现场",
    children: [
      { id: "cat-st-2-1", label: "高处作业" },
      { id: "cat-st-2-2", label: "动火作业" }
    ]
  }
];

const LIBRARY_CATEGORY_MAP = {
  "lib-1": STATION_CATEGORY_TREE,
  "lib-2": FIRE_CATEGORY_TREE,
  "lib-3": [
    {
      id: "cat-wh-1",
      label: "储存环节",
      children: [{ id: "cat-wh-1-1", label: "危化品仓库" }]
    },
    {
      id: "cat-wh-2",
      label: "装卸环节",
      children: [{ id: "cat-wh-2-1", label: "装卸作业区" }]
    }
  ]
};

/** 检查项样例 */
const FIRE_ITEMS_BASE = [
  {
    categoryId: "cat-fire-2-3",
    categoryPath: "安全现场类 > 未戴安全帽",
    itemTitle: "是否未戴安全帽",
    checkContent: "人员是否未戴安全帽",
    hazardLevel: "一般隐患（C级）",
    commonHazards: ["未戴安全帽"],
    hazardDesc: "作业人员进入生产区域未佩戴安全帽",
    createType: "自动归集",
    hazardCode: "YH-2025-11-0088"
  },
  {
    categoryId: "cat-fire-2-2",
    categoryPath: "安全现场类 > 通道堵塞",
    itemTitle: "通道畅通性",
    checkContent: "是否存在消防通道/室内通道被堵塞",
    hazardLevel: "一般隐患（C级）",
    commonHazards: ["消防通道/室内通道被堵塞"],
    hazardDesc: "消防通道堆放杂物影响疏散",
    createType: "自动归集",
    hazardCode: "YH-2025-12-0012"
  },
  {
    categoryId: "cat-fire-2-1",
    categoryPath: "安全现场类 > 人员离岗",
    itemTitle: "在岗状态",
    checkContent: "是否在指定工作区域",
    hazardLevel: "一般隐患（C级）",
    commonHazards: ["工作人员未在指定工作区域履行岗位职责"],
    hazardDesc: "值班人员擅自离岗",
    createType: "手动创建",
    hazardCode: ""
  },
  {
    categoryId: "cat-fire-1",
    categoryPath: "消防设施类",
    itemTitle: "火灾自动报警系统",
    checkContent: "消防设备电源监控主机供电、工作状态应正常",
    hazardLevel: "一般隐患（B级）",
    commonHazards: ["消防设备电源监控主机供电异常"],
    hazardDesc: "消防主机电源指示灯异常",
    createType: "自动归集",
    hazardCode: "YH-2026-01-0035"
  },
  {
    categoryId: "cat-fire-1-1-1",
    categoryPath: "消防设施类 > 消防给水设施 > 消防水池/水箱",
    itemTitle: "消防水池水位",
    checkContent: "消防水池水位是否满足设计要求",
    hazardLevel: "一般隐患（C级）",
    commonHazards: ["消防水池水位不足"],
    hazardDesc: "消防水池水位低于最低水位线",
    createType: "自动归集",
    hazardCode: "YH-2026-02-0018"
  },
  {
    categoryId: "cat-fire-1-2-2",
    categoryPath: "消防设施类 > 消防栓系统 > 室外消火栓",
    itemTitle: "室外消火栓完好性",
    checkContent: "室外消火栓是否完好、标识清晰",
    hazardLevel: "一般隐患（C级）",
    commonHazards: ["消火栓被遮挡", "消火栓锈蚀损坏"],
    hazardDesc: "室外消火栓箱门损坏",
    createType: "手动创建",
    hazardCode: ""
  }
];

/**
 * 获取隐患库分类树
 * @param {string} libraryId
 */
export function getCategoryTreeByLibrary(libraryId) {
  return LIBRARY_CATEGORY_MAP[libraryId] || FIRE_CATEGORY_TREE;
}

/**
 * 构建隐患库检查项列表
 * @param {string} libraryId
 */
export function buildLibraryItems(libraryId) {
  const lib = MOCK_HAZARD_LIBRARIES.find(item => item.id === libraryId);
  const total = lib ? lib.itemCount : 21;
  const base = libraryId === "lib-2" ? FIRE_ITEMS_BASE : FIRE_ITEMS_BASE;
  const list = [];
  for (let i = 0; i < total; i++) {
    const src = base[i % base.length];
    list.push({
      id: `${libraryId}-item-${i + 1}`,
      libraryId,
      ...src,
      itemTitle: src.itemTitle || `检查项${i + 1}`
    });
  }
  return list;
}

/**
 * 根据 id 获取隐患库
 */
export function getLibraryById(libraryId) {
  return MOCK_HAZARD_LIBRARIES.find(item => item.id === libraryId) || null;
}

/**
 * 收集分类树下所有节点 id（含子节点）
 */
export function collectCategoryIds(node) {
  const ids = [node.id];
  if (node.children && node.children.length) {
    node.children.forEach(child => {
      ids.push(...collectCategoryIds(child));
    });
  }
  return ids;
}

/**
 * 在分类树中查找节点
 */
export function findCategoryNode(tree, categoryId) {
  for (let i = 0; i < tree.length; i++) {
    const node = tree[i];
    if (node.id === categoryId) {
      return node;
    }
    if (node.children) {
      const found = findCategoryNode(node.children, categoryId);
      if (found) {
        return found;
      }
    }
  }
  return null;
}
