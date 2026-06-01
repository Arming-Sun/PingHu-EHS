// Mock数据
const mockData = {
  total: 100,
  list: [
    {
      id: 1,
      name: "原油储罐1号",
      code: "TK001",
      type: "固定顶罐",
      pressureType: "常压",
      buildDate: "2020-01-01",
      maxStorage: 10000,
      lastMaintenanceDate: "2024-01-15",
      location: "原油储罐区A区",
      chemicalName: "原油",
      casNumber: "8002-05-9",
      materialState: "液态",
      isHazardous: true,
      hazardousSourceName: "原油储罐区",
      hazardousSourceCode: "HZ001"
    },
    {
      id: 2,
      name: "汽油储罐2号",
      code: "TK002",
      type: "内浮顶罐",
      pressureType: "常压",
      buildDate: "2020-02-01",
      maxStorage: 5000,
      lastMaintenanceDate: "2024-02-20",
      location: "成品油储罐区B区",
      chemicalName: "汽油",
      casNumber: "86290-81-5",
      materialState: "液态",
      isHazardous: true,
      hazardousSourceName: "成品油储罐区",
      hazardousSourceCode: "HZ002"
    }
  ]
};

// 获取列表
export function listService(params) {
  return new Promise(resolve => {
    setTimeout(() => {
      const { pageNum, pageSize } = params;
      const start = (pageNum - 1) * pageSize;
      const end = start + pageSize;
      resolve({
        code: 200,
        data: {
          total: mockData.total,
          list: mockData.list.slice(start, end)
        }
      });
    }, 500);
  });
}

// 新增
export function addService(data) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        code: 200,
        message: "新增成功"
      });
    }, 500);
  });
}

// 更新
export function updateService(data) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        code: 200,
        message: "更新成功"
      });
    }, 500);
  });
}

// 删除
export function deleteService(id) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        code: 200,
        message: "删除成功"
      });
    }, 500);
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
    }, 500);
  });
}
