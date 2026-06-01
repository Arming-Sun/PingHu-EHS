// Mock数据
const mockData = {
  total: 100,
  list: [
    {
      id: 1,
      name: "化工原料库",
      code: "WH001",
      type: "危险品库",
      maxStorage: 1000,
      isHazardous: true,
      hazardousSourceName: "易燃易爆品库区",
      hazardousSourceCode: "HZ001",
      storageArea: 500,
      status: "运行中",
      materials: "甲苯、二甲苯",
      casNumbers: "108-88-3, 1330-20-7"
    },
    {
      id: 2,
      name: "成品库",
      code: "WH002",
      type: "普通库",
      maxStorage: 2000,
      isHazardous: false,
      hazardousSourceName: "",
      hazardousSourceCode: "",
      storageArea: 1000,
      status: "运行中",
      materials: "润滑油",
      casNumbers: "74869-22-0"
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
