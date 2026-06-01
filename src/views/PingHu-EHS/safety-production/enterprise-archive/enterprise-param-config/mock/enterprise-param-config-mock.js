/** 配置区块定义 */
export const CONFIG_SECTION_LIST = [
  {
    key: "resourceType",
    title: "承租资源类型设定",
    nameLabel: "承租资源名称",
    nameProp: "configName"
  },
  {
    key: "tenantSource",
    title: "承租方来源设定",
    nameLabel: "承租资源名称",
    nameProp: "configName"
  },
  {
    key: "planMode",
    title: "计划模式设定",
    nameLabel: "承租资源名称",
    nameProp: "configName"
  }
];

/** 承租资源类型 */
export const MOCK_RESOURCE_TYPE_LIST = [
  {
    id: 1,
    configName: "九小场所",
    creator: "--",
    createTime: "2024-10-22 20:30:57",
    status: "禁用"
  },
  {
    id: 2,
    configName: "教学楼",
    creator: "外运长航",
    createTime: "2024-10-21 15:18:32",
    status: "启用"
  },
  {
    id: 3,
    configName: "停车场",
    creator: "--",
    createTime: "2024-10-20 09:45:10",
    status: "禁用"
  },
  {
    id: 4,
    configName: "公安局",
    creator: "张明",
    createTime: "2024-10-18 14:22:08",
    status: "启用"
  },
  {
    id: 5,
    configName: "厂房",
    creator: "李芳",
    createTime: "2024-10-15 11:30:45",
    status: "启用"
  },
  {
    id: 6,
    configName: "车间",
    creator: "--",
    createTime: "2024-10-12 16:55:20",
    status: "禁用"
  },
  {
    id: 7,
    configName: "办公楼",
    creator: "王磊",
    createTime: "2024-10-10 08:12:33",
    status: "启用"
  },
  {
    id: 8,
    configName: "仓储库房",
    creator: "陈伟",
    createTime: "2024-10-08 17:40:18",
    status: "启用"
  }
];

/** 承租方来源 */
export const MOCK_TENANT_SOURCE_LIST = [
  {
    id: 1,
    configName: "政府驻场办公人员",
    creator: "外运长航",
    createTime: "2024-09-28 10:20:15",
    status: "启用"
  },
  {
    id: 2,
    configName: "国外客户",
    creator: "--",
    createTime: "2024-09-25 14:35:42",
    status: "启用"
  },
  {
    id: 3,
    configName: "中国外运",
    creator: "外运长航",
    createTime: "2024-09-22 09:18:06",
    status: "启用"
  },
  {
    id: 4,
    configName: "集团内其他客户",
    creator: "刘洋",
    createTime: "2024-09-20 16:42:30",
    status: "禁用"
  },
  {
    id: 5,
    configName: "个人·其它",
    creator: "--",
    createTime: "2024-09-18 11:05:55",
    status: "启用"
  },
  {
    id: 6,
    configName: "集团外部客户",
    creator: "赵敏",
    createTime: "2024-09-15 13:28:40",
    status: "启用"
  }
];

/** 计划模式（默认空） */
export const MOCK_PLAN_MODE_LIST = [];
