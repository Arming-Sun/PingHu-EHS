/**
 * 根据传入props值，递归修改树种的字段值
 *
 * @export
 * @param {Array} tree 需要处理的树状结构数据
 * @param {Object} [props={}] 需要处理的字段，key表示新增的字段，value表示原字段
 * @param {Object} [addParams={}] 需要新增的字段，key表示新增的字段，value值
 * @param {Boolean} [isClear=true] 需要新增的字段，key表示新增的字段，value值
 * @param {string} [children='children'] 子级字段名
 * @return {Array} 返回新的树
 */
export function dealTree(
  tree,
  props = {},
  addParams = {},
  isClear = true,
  children = "children"
) {
  // 接收的tree不是数组，或者数组长度为0时，不做处理
  if (!Array.isArray(tree) || tree.length === 0) {
    return;
  }
  // 将要转换的数据字段未传值，不做处理
  if (Object.keys(props).length === 0 && Object.keys(addParams).length === 0) {
    return;
  }
  let result = tree.map(item => {
    let temp = isClear ? {} : item;
    Object.keys(props).forEach(key => {
      temp[key] = item[props[key]];
    });
    Object.keys(addParams).forEach(key => {
      temp[key] = addParams[key];
    });
    if (item[children]) {
      temp[children] = dealTree(item[children], props, addParams, children);
    }
    return temp;
  });
  return result;
}
