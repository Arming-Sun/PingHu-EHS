// 生成随机ID
const generateId = () =>
  Math.random()
    .toString(36)
    .substr(2, 9);

// 创建默认底图（使用空字符串作为占位）
const defaultMapData = "";

// 模拟平面图数据
const mockFloorPlans = [
  {
    id: "default-map",
    name: "默认平面图",
    url: defaultMapData,
    isDefault: true,
    createTime: "2024-03-01 10:00:00"
  }
];

// 模拟风险区域数据
const mockAreas = new Map();

// Mock API 响应
const mockApi = {
  // 获取平面图列表
  "GET /api/smart-mine/risk-map/floor-plans": () => {
    return {
      code: 200,
      data: mockFloorPlans,
      message: "success"
    };
  },

  // 上传平面图
  "POST /api/smart-mine/risk-map/floor-plans/upload": config => {
    const newFloorPlan = {
      id: generateId(),
      name: "新上传平面图",
      url: "https://img.alicdn.com/tfs/TB1_uT8a5ERMeJjSspiXXbZLFXa-680-453.jpg",
      createTime: new Date()
        .toISOString()
        .replace("T", " ")
        .substr(0, 19)
    };
    mockFloorPlans.push(newFloorPlan);
    return {
      code: 200,
      data: newFloorPlan,
      message: "success"
    };
  },

  // 获取风险区域数据
  "GET /api/smart-mine/risk-map/areas": config => {
    const { floorPlanId } = config.params || {};
    return {
      code: 200,
      data: mockAreas.get(floorPlanId) || [],
      message: "success"
    };
  },

  // 保存风险区域数据
  "POST /api/smart-mine/risk-map/areas": config => {
    const { floorPlanId, areas } = JSON.parse(config.data);
    mockAreas.set(floorPlanId, areas);
    return {
      code: 200,
      data: true,
      message: "success"
    };
  },

  // 更新风险区域
  "PUT /api/smart-mine/risk-map/areas/:id": config => {
    const { id } = config.params;
    const data = JSON.parse(config.data);
    for (const [floorPlanId, areas] of mockAreas.entries()) {
      const index = areas.findIndex(area => area.id === id);
      if (index !== -1) {
        areas[index] = { ...areas[index], ...data };
        break;
      }
    }
    return {
      code: 200,
      data: true,
      message: "success"
    };
  },

  // 删除风险区域
  "DELETE /api/smart-mine/risk-map/areas/:id": config => {
    const { id } = config.params;
    for (const [floorPlanId, areas] of mockAreas.entries()) {
      const index = areas.findIndex(area => area.id === id);
      if (index !== -1) {
        areas.splice(index, 1);
        break;
      }
    }
    return {
      code: 200,
      data: true,
      message: "success"
    };
  }
};

module.exports = {
  mockApi
};
