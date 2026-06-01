import request from "@/plugins/request";

// 获取评估列表
export function getAssessmentList(params) {
  return request({
    url: "/mental-health/assessment/list",
    method: "get",
    params
  });
}

// 获取评估详情
export function getAssessmentDetail(id) {
  return request({
    url: `/mental-health/assessment/detail/${id}`,
    method: "get"
  });
}

// 创建评估
export function createAssessment(data) {
  return request({
    url: "/mental-health/assessment/create",
    method: "post",
    data
  });
}

// 更新评估
export function updateAssessment(id, data) {
  return request({
    url: `/mental-health/assessment/update/${id}`,
    method: "put",
    data
  });
}

// 删除评估
export function deleteAssessment(id) {
  return request({
    url: `/mental-health/assessment/delete/${id}`,
    method: "delete"
  });
}

// 批量评估
export function batchAssessment(data) {
  return request({
    url: "/mental-health/assessment/batch",
    method: "post",
    data
  });
}

// 获取评估历史
export function getAssessmentHistory(params) {
  return request({
    url: "/mental-health/assessment/history",
    method: "get",
    params
  });
}

// 获取员工信息
export function getEmployeeInfo(id) {
  return request({
    url: `/mental-health/employee/info/${id}`,
    method: "get"
  });
}

// 获取所有员工列表
export function getAllEmployees(params) {
  return request({
    url: "/mental-health/employee/list",
    method: "get",
    params
  });
}

// 获取脑机数据
export function getBrainData(params) {
  return request({
    url: "/mental-health/brain-data",
    method: "get",
    params
  });
}

// 开始脑机监测
export function startBrainMonitoring(data) {
  return request({
    url: "/mental-health/brain-monitoring/start",
    method: "post",
    data
  });
}

// 停止脑机监测
export function stopBrainMonitoring(id) {
  return request({
    url: `/mental-health/brain-monitoring/stop/${id}`,
    method: "post"
  });
}

// 获取评估设置
export function getAssessmentSettings() {
  return request({
    url: "/mental-health/settings",
    method: "get"
  });
}

// 更新评估设置
export function updateAssessmentSettings(data) {
  return request({
    url: "/mental-health/settings",
    method: "put",
    data
  });
}

// 测试设备连接
export function testDeviceConnection(data) {
  return request({
    url: "/mental-health/device/test",
    method: "post",
    data
  });
}

// 获取统计数据
export function getStatistics(params) {
  return request({
    url: "/mental-health/statistics",
    method: "get",
    params
  });
}

// 导出评估报告
export function exportAssessmentReport(params) {
  return request({
    url: "/mental-health/assessment/export",
    method: "get",
    params,
    responseType: "blob"
  });
}

// 获取趋势数据
export function getTrendData(params) {
  return request({
    url: "/mental-health/trend-data",
    method: "get",
    params
  });
}

// 获取对比分析数据
export function getCompareData(params) {
  return request({
    url: "/mental-health/compare-data",
    method: "get",
    params
  });
}

// 获取干预措施
export function getInterventionMeasures(params) {
  return request({
    url: "/mental-health/intervention/measures",
    method: "get",
    params
  });
}

// 创建干预计划
export function createInterventionPlan(data) {
  return request({
    url: "/mental-health/intervention/plan",
    method: "post",
    data
  });
}

// 获取干预历史
export function getInterventionHistory(params) {
  return request({
    url: "/mental-health/intervention/history",
    method: "get",
    params
  });
}
