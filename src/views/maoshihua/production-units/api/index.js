// Mock数据
const mockData = {
  total: 100,
  list: [
    {
      id: 1,
      code: "SB001",
      name: "加氢裂化装置",
      hasKeyProcess: true,
      keyProcessTypes: ["加氢工艺", "裂解（裂化）工艺"],
      hasMajorHazard: true,
      hazardName: "加氢裂化重大危险源",
      hazardCode: "HZ001",
      hazardousChemical: "氢气",
      casNo: "1333-74-0",
      mediumState: "气态",
      operationStatus: "运行"
    },
    {
      id: 2,
      code: "SB002",
      name: "氯化装置",
      hasKeyProcess: true,
      keyProcessTypes: ["氯化工艺"],
      hasMajorHazard: true,
      hazardName: "氯化重大危险源",
      hazardCode: "HZ002",
      hazardousChemical: "氯气",
      casNo: "7782-50-5",
      mediumState: "气态",
      operationStatus: "运行"
    },
    {
      id: 3,
      code: "SB003",
      name: "硝化装置",
      hasKeyProcess: true,
      keyProcessTypes: ["硝化工艺"],
      hasMajorHazard: true,
      hazardName: "硝化重大危险源",
      hazardCode: "HZ003",
      hazardousChemical: "硝酸",
      casNo: "7697-37-2",
      mediumState: "液态",
      operationStatus: "运行"
    },
    {
      id: 4,
      code: "SB004",
      name: "合成氨装置",
      hasKeyProcess: true,
      keyProcessTypes: ["合成氨工艺"],
      hasMajorHazard: true,
      hazardName: "合成氨重大危险源",
      hazardCode: "HZ004",
      hazardousChemical: "氨",
      casNo: "7664-41-7",
      mediumState: "气态",
      operationStatus: "运行"
    },
    {
      id: 5,
      code: "SB005",
      name: "电解装置",
      hasKeyProcess: true,
      keyProcessTypes: ["电解工艺"],
      hasMajorHazard: false,
      hazardName: "",
      hazardCode: "",
      hazardousChemical: "氢氧化钠",
      casNo: "1310-73-2",
      mediumState: "液态",
      operationStatus: "运行"
    }
  ]
};

// 获取列表
export function listService(params) {
  return new Promise(resolve => {
    setTimeout(() => {
      const { code, name, pageNum = 1, pageSize = 10 } = params;
      const list = mockData.list.filter(item => {
        if (code && !item.code.includes(code)) return false;
        if (name && !item.name.includes(name)) return false;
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
