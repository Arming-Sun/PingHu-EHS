export const defaultFilterBtnProps = {
  resetBtn: false, // 是否显示重置按钮
  resetText: "重置", // 重置按钮文本
  queryBtn: false, // 是否显示搜索按钮
  queryText: "查询", // 搜索按钮文本
  addBtn: false, // 是否显示新增按钮
  addText: "新增", // 新增按钮文本
  filterBtn: true, // 是否显示 控制列显示 按钮
  handleReset: null, // 搜索重置回调函数
  handleAdd: null, // 点击新增按钮回调函数
  handleQuery: null, // 触发搜索回调函数
  exportBtn: null, // 是否显示导出按钮
  // {
  //     permission: '', // 按钮权限
  //     label: '导出',  // 导出按钮文本
  //     service: null,   // 导出接口, promise
  //     fileName: '', // 导出文件名
  //     method: null, // 自定义导出方法
  // }
  createBtn: null // 是否显示新增按钮
  // {
  //     permission: '', // 按钮权限
  //     label: '新增',  // 新增按钮文本
  //     url: '',   // 新增接口跳转的url
  //     method: null, // 自定义新增方法
  // }
};
