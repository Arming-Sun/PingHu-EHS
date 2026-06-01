// Mock数据
const mockData = {
  total: 100,
  list: [
    {
      id: 1,
      code: "GY001",
      name: "加氢裂化工艺",
      isKeyProcess: true,
      area: "炼油区",
      projectCode: "XM2024001"
    },
    {
      id: 2,
      code: "GY002",
      name: "催化重整工艺",
      isKeyProcess: true,
      area: "炼油区",
      projectCode: "XM2024001"
    },
    {
      id: 3,
      code: "GY003",
      name: "氯化工艺",
      isKeyProcess: true,
      area: "化工区",
      projectCode: "XM2024002"
    },
    {
      id: 4,
      code: "GY004",
      name: "硝化工艺",
      isKeyProcess: true,
      area: "化工区",
      projectCode: "XM2024002"
    },
    {
      id: 5,
      code: "GY005",
      name: "合成氨工艺",
      isKeyProcess: true,
      area: "化工区",
      projectCode: "XM2024003"
    },
    {
      id: 6,
      code: "GY006",
      name: "蒸馏工艺",
      isKeyProcess: false,
      area: "炼油区",
      projectCode: "XM2024001"
    },
    {
      id: 7,
      code: "GY007",
      name: "储罐工艺",
      isKeyProcess: false,
      area: "储运区",
      projectCode: "XM2024004"
    },
    {
      id: 8,
      code: "GY008",
      name: "污水处理工艺",
      isKeyProcess: false,
      area: "环保区",
      projectCode: "XM2024005"
    }
  ]
};

// 获取列表
export function listService(params) {
  return new Promise(resolve => {
    setTimeout(() => {
      const { code, name, area, pageNum = 1, pageSize = 10 } = params;
      const list = mockData.list.filter(item => {
        if (code && !item.code.includes(code)) return false;
        if (name && !item.name.includes(name)) return false;
        if (area && !item.area.includes(area)) return false;
        return true;
      });

      resolve({
        code: 200,
        data: {
          total: list.length,
          list: list.slice((pageNum - 1) * pageSize, pageNum * pageSize)
        }
      });
    }, 300);
  });
}

// 新增
export function addService(params) {
  return new Promise(resolve => {
    setTimeout(() => {
      mockData.list.unshift({
        id: mockData.list.length + 1,
        ...params
      });
      resolve({
        code: 200,
        message: "新增成功"
      });
    }, 300);
  });
}

// 编辑
export function updateService(params) {
  return new Promise(resolve => {
    setTimeout(() => {
      const index = mockData.list.findIndex(item => item.id === params.id);
      if (index !== -1) {
        mockData.list[index] = params;
      }
      resolve({
        code: 200,
        message: "编辑成功"
      });
    }, 300);
  });
}

// 删除
export function deleteService(id) {
  return new Promise(resolve => {
    setTimeout(() => {
      const index = mockData.list.findIndex(item => item.id === id);
      if (index !== -1) {
        mockData.list.splice(index, 1);
      }
      resolve({
        code: 200,
        message: "删除成功"
      });
    }, 300);
  });
}

// 上报
export function reportService(id) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        code: 200,
        message: "上报成功"
      });
    }, 300);
  });
}
