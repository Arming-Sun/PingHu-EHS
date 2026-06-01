/**
 * 遍历整颗树并返回一个新的树
 * 默认使用children作为子节点
 * @param {Array} list //需要遍历的树形数据
 * @param {function} cb //遍历函数，返回true则保留，false过滤，类似于Array.map的回调方法
 * @param {Object} parent //父节点，递归自动注册，不需要传入
 * @param {Object} options //配置项
 * @param {boolean} [options.isConsole = false] //是否开启调试模式 会打印递归时间以及每次递归返回的新数组
 * @param {string} [options.children = 'children'] //子节点的字段名，默认为children
 * @returns {Array} 返回一颗新的树
 */
export const treeFilter = function(
  tree,
  cb,
  { isConsole, childrenKey } = { isConsole: false, childrenKey: "children" },
  parent = null
) {
  //调试用代码
  let str = (tree[0] && tree[0].name) || "空数组";
  if (isConsole) console.time(`遍历${str}`);

  let newArr = tree.reduce((p, node) => {
    var children = [];

    //保存子节点对应的字段名

    // 执行回调，获取回调返回值
    var res = cb({ node, parent });

    //存在子节点则继续递归遍历子节点
    if (node[childrenKey]) {
      //将当前node当作下一次遍历的父node
      children = treeFilter(
        node[childrenKey],
        cb,
        { isConsole, childrenKey },
        node
      );

      //遍历完成后替换当前node的子节点
      node[childrenKey] = children;
    }

    //回调返回true则保留当前节点，否则不保存
    return res ? [...p, node] : p;
  }, []);

  //调试用代码
  if (isConsole) console.timeEnd(`遍历${str}`);
  if (isConsole) console.log(newArr, "newArr");

  return newArr;
};

//查找树中某一个符合条件的子节点
/**
 *
 * @param {array} tree //传入的树节点
 * @param {string|number} key
 * @param {object} options
 * @returns {array} 返回查找到的节点
 */
export const treeFind = function(
  tree,
  key,
  { nodeKey = "id", childrenKey = "children" } = {},
  recursiveParams = { isFind: false, result: null }
) {
  console.log(tree, "tree");
  tree.some(v => {
    if (recursiveParams.isFind) return true;
    let isSame = v[nodeKey] === key;
    if (isSame) {
      recursiveParams.isFind = isSame;
      recursiveParams.result = v;
      return isSame;
    }
    if (v[childrenKey] && v[childrenKey].length) {
      treeFind(v[childrenKey], key, { key, childrenKey }, recursiveParams);
    }
  });
  return recursiveParams.result;
};
const data = [
  {
    id: 1,
    children: [
      {
        id: 2,
        children: [
          {
            id: 3,
            children: [
              {
                id: 7,
                children: [
                  {
                    id: 8
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 4,
    children: [
      {
        id: 5
      },
      {
        id: 6
      }
    ]
  }
];

export const tree2Arr = function([obj], key = "children") {
  if (!obj) return [];
  let temp = obj[key];
  let result = [obj];

  if (temp && temp.constructor === Array) {
    // 1.将子级 push 到父级（造成二维数组 [obj, [children]]）
    // 2.递归子级的扁平化（清理子级中的第三维）
    result.push(temp.map(item => tree2Arr([item], key)).flat());
  }
  // 清理输出内容中的二维
  return result.flat();
};
// console.time('start2');
// console.log(treeFind(data, 8), 'res2');
// console.timeEnd('start2');
