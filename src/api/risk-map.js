import request from "@/utils/request";

// 接口配置
const API_CONFIG = {
  timeout: 30000, // 30秒超时
  retry: 2, // 重试次数
  retryDelay: 1000 // 重试延迟时间（毫秒）
};

// API 基础路径
const BASE_PATH = "/api/smart-mine/risk-map";

// 创建带重试机制的请求函数
function createRetryRequest(requestFn) {
  return async function(...args) {
    let lastError = null;
    for (let i = 0; i <= API_CONFIG.retry; i++) {
      try {
        return await requestFn(...args);
      } catch (error) {
        lastError = error;
        if (i === API_CONFIG.retry) break;
        await new Promise(resolve =>
          setTimeout(resolve, API_CONFIG.retryDelay)
        );
      }
    }
    throw lastError;
  };
}

// 保存风险区域数据
export const saveRiskAreas = createRetryRequest(data => {
  return request({
    url: `${BASE_PATH}/areas`,
    method: "post",
    data,
    timeout: API_CONFIG.timeout
  });
});

// 获取风险区域数据
export const getRiskAreas = createRetryRequest(params => {
  return request({
    url: `${BASE_PATH}/areas`,
    method: "get",
    params,
    timeout: API_CONFIG.timeout
  });
});

// 更新风险区域数据
export const updateRiskArea = createRetryRequest((id, data) => {
  return request({
    url: `${BASE_PATH}/areas/${id}`,
    method: "put",
    data,
    timeout: API_CONFIG.timeout
  });
});

// 删除风险区域
export const deleteRiskArea = createRetryRequest(id => {
  return request({
    url: `${BASE_PATH}/areas/${id}`,
    method: "delete",
    timeout: API_CONFIG.timeout
  });
});

// 上传平面图
export const uploadFloorPlan = createRetryRequest(data => {
  return request({
    url: `${BASE_PATH}/floor-plans/upload`,
    method: "post",
    data,
    timeout: API_CONFIG.timeout * 2, // 上传文件需要更长的超时时间
    headers: {
      "Content-Type": "multipart/form-data"
    },
    onUploadProgress: data.onProgress
  });
});

// 获取平面图列表
export const getFloorPlans = createRetryRequest(() => {
  return request({
    url: `${BASE_PATH}/floor-plans`,
    method: "get",
    timeout: API_CONFIG.timeout
  });
});

// 导出风险区域数据
export const exportRiskAreas = createRetryRequest(floorPlanId => {
  return request({
    url: `${BASE_PATH}/areas/export`,
    method: "get",
    params: { floorPlanId },
    timeout: API_CONFIG.timeout * 2, // 导出可能需要更长时间
    responseType: "blob"
  });
});
