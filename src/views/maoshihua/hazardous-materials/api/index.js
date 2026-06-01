// Mock数据
const mockData = {
  total: 100,
  list: [
    {
      id: 1,
      name: "氯气",
      casNo: "7782-50-5",
      isKeyMonitoring: true,
      isGas: true,
      productionCapacity: null,
      gasProductionCapacity: 50000,
      maxGasStorage: 10000,
      purpose: "用于氯化反应、氧化反应、制备氯化物等工艺过程"
    },
    {
      id: 2,
      name: "硫酸",
      casNo: "7664-93-9",
      isKeyMonitoring: true,
      isGas: false,
      productionCapacity: 100000,
      gasProductionCapacity: null,
      maxGasStorage: null,
      purpose: "用于酸性催化剂、脱水剂、氧化剂等工艺过程"
    },
    {
      id: 3,
      name: "氢气",
      casNo: "1333-74-0",
      isKeyMonitoring: true,
      isGas: true,
      productionCapacity: null,
      gasProductionCapacity: 80000,
      maxGasStorage: 15000,
      purpose: "用于加氢反应、还原反应等工艺过程"
    },
    {
      id: 4,
      name: "甲苯",
      casNo: "108-88-3",
      isKeyMonitoring: true,
      isGas: false,
      productionCapacity: 75000,
      gasProductionCapacity: null,
      maxGasStorage: null,
      purpose: "用作溶剂、原料等工艺过程"
    },
    {
      id: 5,
      name: "环氧乙烷",
      casNo: "75-21-8",
      isKeyMonitoring: true,
      isGas: true,
      productionCapacity: null,
      gasProductionCapacity: 30000,
      maxGasStorage: 5000,
      purpose: "用于环氧化反应、制备乙二醇等工艺过程"
    },
    {
      id: 6,
      name: "氢氟酸",
      casNo: "7664-39-3",
      isKeyMonitoring: true,
      isGas: false,
      productionCapacity: 45000,
      gasProductionCapacity: null,
      maxGasStorage: null,
      purpose: "用于氟化反应、蚀刻、清洗等工艺过程"
    },
    {
      id: 7,
      name: "氨气",
      casNo: "7664-41-7",
      isKeyMonitoring: true,
      isGas: true,
      productionCapacity: null,
      gasProductionCapacity: 60000,
      maxGasStorage: 12000,
      purpose: "用于氨化反应、制冷剂等工艺过程"
    },
    {
      id: 8,
      name: "苯",
      casNo: "71-43-2",
      isKeyMonitoring: true,
      isGas: false,
      productionCapacity: 85000,
      gasProductionCapacity: null,
      maxGasStorage: null,
      purpose: "用作有机合成原料、溶剂等工艺过程"
    },
    {
      id: 9,
      name: "氯化氢",
      casNo: "7647-01-0",
      isKeyMonitoring: true,
      isGas: true,
      productionCapacity: null,
      gasProductionCapacity: 40000,
      maxGasStorage: 8000,
      purpose: "用于氯化反应、酸化反应等工艺过程"
    },
    {
      id: 10,
      name: "硝酸",
      casNo: "7697-37-2",
      isKeyMonitoring: true,
      isGas: false,
      productionCapacity: 65000,
      gasProductionCapacity: null,
      maxGasStorage: null,
      purpose: "用于硝化反应、氧化剂等工艺过程"
    }
  ]
};

// 获取列表
export function listService(params) {
  console.log("请求参数:", params);
  return new Promise(resolve => {
    setTimeout(() => {
      const { name, casNo, pageNum = 1, pageSize = 10 } = params || {};
      const list = mockData.list.filter(item => {
        if (name && !item.name.includes(name)) return false;
        if (casNo && !item.casNo.includes(casNo)) return false;
        return true;
      });

      const result = {
        code: 200,
        data: {
          total: list.length,
          list: list.slice((pageNum - 1) * pageSize, pageNum * pageSize)
        }
      };
      console.log("响应数据:", result);
      resolve(result);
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
