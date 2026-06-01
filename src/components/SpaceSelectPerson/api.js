import { request } from "@/plugins";
import website from "@/config/website";
let key =
  process.env.NODE_ENV === "production" ? website.env.portalUrl : "/portal";

// 模拟数据
const mockData = {
  // 组织树模拟数据
  orgTree: [
    {
      id: "1",
      name: "总公司",
      children: [
        {
          id: "1-1",
          name: "技术部",
          children: [
            { id: "1-1-1", name: "研发组" },
            { id: "1-1-2", name: "测试组" }
          ]
        },
        {
          id: "1-2",
          name: "市场部",
          children: [
            { id: "1-2-1", name: "销售组" },
            { id: "1-2-2", name: "市场组" }
          ]
        },
        { id: "1-3", name: "行政部" }
      ]
    }
  ],
  // 角色列表模拟数据
  roleList: [
    { id: "r1", name: "管理员" },
    { id: "r2", name: "普通用户" },
    { id: "r3", name: "访客" }
  ],
  // 岗位树模拟数据
  positionTree: [
    {
      id: "p1",
      name: "高级管理",
      children: [
        { id: "p1-1", name: "总经理" },
        { id: "p1-2", name: "副总经理" }
      ]
    },
    {
      id: "p2",
      name: "中级管理",
      children: [
        { id: "p2-1", name: "部门经理" },
        { id: "p2-2", name: "项目经理" }
      ]
    },
    {
      id: "p3",
      name: "普通职位",
      children: [
        { id: "p3-1", name: "开发工程师" },
        { id: "p3-2", name: "测试工程师" },
        { id: "p3-3", name: "运维工程师" }
      ]
    }
  ],
  // 用户列表模拟数据
  userList: [
    {
      userId: "1001",
      userName: "张三",
      phone: "13800138001",
      department: "技术部",
      position: "开发工程师"
    },
    {
      userId: "1002",
      userName: "李四",
      phone: "13800138002",
      department: "技术部",
      position: "测试工程师"
    },
    {
      userId: "1003",
      userName: "王五",
      phone: "13800138003",
      department: "市场部",
      position: "销售经理"
    },
    {
      userId: "1004",
      userName: "赵六",
      phone: "13800138004",
      department: "行政部",
      position: "人事专员"
    },
    {
      userId: "1005",
      userName: "钱七",
      phone: "13800138005",
      department: "技术部",
      position: "项目经理"
    }
  ]
};

const sp = {
  // 获取组织
  queryOsGroups(data) {
    // 使用模拟数据
    return Promise.resolve({
      code: 200,
      data: mockData.orgTree,
      success: true,
      message: "success"
    });

    // 原始请求代码保留，但不使用
    /* return request({
			url: `${key}/api/queryOrgTree`,
			method: 'POST',
			data
		}); */
  },
  // 获取角色列表
  queryRoleList(data) {
    // 使用模拟数据
    return Promise.resolve({
      code: 200,
      data: mockData.roleList,
      success: true,
      message: "success"
    });

    /* return request({
			url: `${key}/api/queryRoleList`,
			method: 'POST',
			data
		}); */
  },
  // 获取岗位树
  queryPositionTree(data) {
    // 使用模拟数据
    return Promise.resolve({
      code: 200,
      data: mockData.positionTree,
      success: true,
      message: "success"
    });

    /* return request({
			url: `${key}/api/queryPositionTree`,
			method: 'POST',
			data
		}); */
  },
  // 获取用户
  queryOsUser(data) {
    // 使用模拟数据
    return Promise.resolve({
      code: 200,
      data: {
        records: mockData.userList,
        total: mockData.userList.length
      },
      success: true,
      message: "success"
    });

    /* return request({
			url: `${key}/api/queryOrgUserList`,
			method: 'POST',
			data
		}); */
  }
};
export default sp;
