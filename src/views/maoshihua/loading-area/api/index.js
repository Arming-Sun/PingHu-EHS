// Mock数据
const mockData = {
  total: 100,
  list: [
    {
      id: 1,
      code: "ZXQ001",
      name: "原油装卸区",
      isMajorHazard: true,
      hazardName: "原油储运重大危险源",
      hazardCode: "HZ001",
      location: "码头区域A区"
    },
    {
      id: 2,
      code: "ZXQ002",
      name: "汽油装卸区",
      isMajorHazard: true,
      hazardName: "成品油储运重大危险源",
      hazardCode: "HZ002",
      location: "储运区B区"
    },
    {
      id: 3,
      code: "ZXQ003",
      name: "柴油装卸区",
      isMajorHazard: true,
      hazardName: "成品油储运重大危险源",
      hazardCode: "HZ002",
      location: "储运区C区"
    },
    {
      id: 4,
      code: "ZXQ004",
      name: "液化气装卸区",
      isMajorHazard: true,
      hazardName: "LPG储运重大危险源",
      hazardCode: "HZ003",
      location: "气体储运区A区"
    },
    {
      id: 5,
      code: "ZXQ005",
      name: "化学品装卸区A",
      isMajorHazard: true,
      hazardName: "化学品储运重大危险源",
      hazardCode: "HZ004",
      location: "化工区A区"
    },
    {
      id: 6,
      code: "ZXQ006",
      name: "化学品装卸区B",
      isMajorHazard: false,
      hazardName: "",
      hazardCode: "",
      location: "化工区B区"
    },
    {
      id: 7,
      code: "ZXQ007",
      name: "润滑油装卸区",
      isMajorHazard: false,
      hazardName: "",
      hazardCode: "",
      location: "储运区D区"
    },
    {
      id: 8,
      code: "ZXQ008",
      name: "沥青装卸区",
      isMajorHazard: false,
      hazardName: "",
      hazardCode: "",
      location: "储运区E区"
    }
  ]
};

// 获取列表
export function listService(params) {
  return new Promise(resolve => {
    const {
      pageNum = 1,
      pageSize = 10,
      code = "",
      name = "",
      location = ""
    } = params;
    let filteredList = [...mockData.list];

    // 根据搜索条件过滤
    if (code) {
      filteredList = filteredList.filter(item =>
        item.code.toLowerCase().includes(code.toLowerCase())
      );
    }
    if (name) {
      filteredList = filteredList.filter(item =>
        item.name.toLowerCase().includes(name.toLowerCase())
      );
    }
    if (location) {
      filteredList = filteredList.filter(item =>
        item.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // 分页处理
    const total = filteredList.length;
    const start = (pageNum - 1) * pageSize;
    const end = start + pageSize;
    const list = filteredList.slice(start, end);

    setTimeout(() => {
      resolve({
        code: 200,
        data: {
          list,
          total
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

// 编辑
export function updateService(data) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        code: 200,
        message: "编辑成功"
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
