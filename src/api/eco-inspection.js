import request from "@/plugins/request";

// 获取环保检测结果列表
export function getEcoInspectionList(params) {
  return request({
    url: "/api/park-platform/eco-inspection/list",
    method: "get",
    params
  });
}

// 获取环保检测结果详情
export function getEcoInspectionDetail(id) {
  return request({
    url: `/api/park-platform/eco-inspection/detail/${id}`,
    method: "get"
  });
}

// 新增环保检测结果
export function addEcoInspection(data) {
  return request({
    url: "/api/park-platform/eco-inspection/add",
    method: "post",
    data
  });
}

// 更新环保检测结果
export function updateEcoInspection(data) {
  return request({
    url: "/api/park-platform/eco-inspection/update",
    method: "put",
    data
  });
}

// 删除环保检测结果
export function deleteEcoInspection(id) {
  return request({
    url: `/api/park-platform/eco-inspection/delete/${id}`,
    method: "delete"
  });
}

// 获取检测项目字典
export function getInspectionItems() {
  return request({
    url: "/api/park-platform/eco-inspection/items",
    method: "get"
  });
}

// 获取检测方法字典
export function getInspectionMethods() {
  return request({
    url: "/api/park-platform/eco-inspection/methods",
    method: "get"
  });
}
