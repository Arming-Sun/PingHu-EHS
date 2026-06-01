/**
 * 根据所选类型格式化为下拉框数据
 * @param {*} allParams 所有参数
 * @param {*} paramType 参数类型 如查询所属系统 传入值：belong_system 为空不过滤
 * @param {*} valKey 下拉框实际值对应key：如实际值为belong_system_cold_chain 传入值:code
 * @param {*} labelKey 下拉框显示值对应key：如显示值为冷链系统 传入值：name
 * @returns 格式化后数组 [{value:"12", label:""}, ]
 */
export function fmtParam(
  allParams,
  paramType,
  valKey = "code",
  labelKey = "name"
) {
  let param = [],
    tempArr = [];
  if (paramType != null && paramType != "") {
    param = allParams.filter(function(value, index, array) {
      return value.type == paramType;
    });
  } else {
    param = allParams;
  }
  for (let index = 0; index < param.length; index++) {
    const element = param[index];
    tempArr.push({ value: element[valKey], label: element[labelKey] });
  }
  return tempArr;
}
/**
 * 根据参数信息返回对应名
 * @param {*} params
 * @param {*} code
 * @returns
 */
export function getParamNameByCode(params, code) {
  for (let index = 0; index < params.length; index++) {
    const element = params[index];
    if (element["code"] == code) {
      return element["name"];
    }
  }
}

/**
 * 无返回值：使用于固定写法版本的this.searchForm.curPage形式
 * 获取删除数据后当前页是否变动、如果为当前页最后一条删除，需跳转到第一页
 * @param {*} curPage  当前页
 * @param {*} pageSize  条数
 * @param {*} totalCount  总条数
 * @param {*} deleteCount  删除条数
 * @param {*} searchForm  分页对象
 * @returns 无返回值
 */
export function getCurPageByDelete(searchForm, deleteCount) {
  console.log(searchForm);
  //如果当前页为第一页，直接返回
  if (searchForm.curPage == 1) {
    return;
  }
  //计算删除指定条数后的总条数
  var totalCount = searchForm.totalCount - deleteCount;
  //计算前一页页最大条数
  var curCount = (searchForm.curPage - 1) * searchForm.pageSize;
  //如果当前总条数小于等于前一页总条数，表示当前页没有条数，跳转到第一页
  //大于表示当前页还有数据，页数不做调整
  if (totalCount <= curCount) {
    searchForm.curPage = 1;
  }
}
function getStrLength(str) {
  return str.replace(/[一-龥]/g, "xx").length;
}
// 名称：包含中文、英文、下划线、括号、@符号
export function checkInputName(rule, value, callback) {
  var reg = new RegExp("^[一-龥A-Z\\_\\-\\(\\)\\@a-z0-9]+$");
  if (!value) {
    console.log("输入为空!");
    return callback();
  } else if (!reg.test(value)) {
    console.log("输入不符合正则!");
    return callback(new Error(`仅支持中英文、数字和特殊字符_-@()`));
  } else if (this.min > getStrLength(value) || getStrLength(value) > this.max) {
    return callback(
      new Error(`长度限制为 ${this.min}~${this.max} 个字符，中文算 2 个字符`)
    );
  } else {
    return callback();
  }
}

// 名称：包含英文、下划线、括号、@符号
export function checkVersion(rule, value, callback) {
  var reg = new RegExp("^[A-Z\\_\\-\\(\\)\\@\\.a-z0-9]+$");
  if (!value) {
    return callback();
  } else if (!reg.test(value)) {
    console.log("输入不符合正则!");
    return callback(new Error(`仅支持英文字母、数字、小数点和特殊字符_-@()`));
  } else if (this.min > getStrLength(value) || getStrLength(value) > this.max) {
    return callback(new Error(`长度限制为 ${this.min}~${this.max} 个字符`));
  } else {
    return callback();
  }
}
// 输入框防抖
export function debounceM(fun, delay) {
  if (delay == null || delay == undefined) {
    delay = 1500;
  }
  return function(args) {
    let that = this;
    let _args = args;
    clearTimeout(fun.id);
    fun.id = setTimeout(function() {
      fun.call(that, _args);
    }, delay);
  };
}
/**
 * Parse the time to string
 * @param {(Object|string|number)} time
 * @param {string} cFormat
 * @returns {string}
 */
export function parseTime(time, cFormat) {
  // 传入时间为null，传入数据改为0 (数据库默认时间为null会导致报错)
  if (time === null) {
    time = 0;
  }
  if (arguments.length === 0) {
    return null;
  }
  const format = cFormat || "{y}-{m}-{d} {h}:{i}:{s}";
  let date;
  if (typeof time === "object") {
    date = time;
  } else {
    if (typeof time === "string" && /^[0-9]+$/.test(time)) {
      time = parseInt(time, 10);
    }
    if (typeof time === "number" && time.toString().length === 10) {
      time *= 1000;
    }
    date = new Date(time);
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  };
  const timeStr = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key];
    // Note: getDay() returns 0 on Sunday
    if (key === "a") {
      return ["日", "一", "二", "三", "四", "五", "六"][value];
    }
    if (result.length > 0 && value < 10) {
      value = `0${value}`;
    }
    return value || 0;
  });
  return timeStr;
}
// 退出全屏
export function exitFullScreen() {
  if (document.exitFullScreen) {
    document.exitFullscreen();
  }
  //兼容火狐
  if (document.mozCancelFullScreen) {
    document.mozCancelFullScreen();
  }
  //兼容谷歌等
  if (document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  }
  //兼容IE
  if (document.msExitFullscreen) {
    document.msExitFullscreen();
  }
}
// 判断当前是否是全屏
export function isFullScreen() {
  var isFull =
    document.mozFullScreen ||
    document.fullScreen ||
    //谷歌浏览器及Webkit内核浏览器
    document.webkitIsFullScreen ||
    document.webkitRequestFullScreen ||
    document.mozRequestFullScreen ||
    document.msFullscreenEnabled;
  if (isFull === undefined) isFull = false;
  return isFull;
}
// 打开全屏
export function fullScreen() {
  if (document.documentElement.RequestFullScreen) {
    document.documentElement.RequestFullScreen();
  }
  //兼容火狐
  if (document.documentElement.mozRequestFullScreen) {
    document.documentElement.mozRequestFullScreen();
  }
  //兼容谷歌等可以webkitRequestFullScreen也可以webkitRequestFullscreen
  if (document.documentElement.webkitRequestFullScreen) {
    document.documentElement.webkitRequestFullScreen();
  }
  //兼容IE,只能写msRequestFullscreen
  if (document.documentElement.msRequestFullscreen) {
    document.documentElement.msRequestFullscreen();
  }
}

/**
 * @desc 获取数据类型
 * @param {Any} val
 * @returns {String} [array|string|number|null|undefind|function|object|boolean]
 */
export const fn_util__data_type = val => {
  let type = Object.prototype.toString.call(val);
  type = /^\[object\s(.*)\]$/.exec(type)[1];
  return type.toLocaleLowerCase();
};

/**
 * @desc 对象深克隆(真 -> 包括函数)
 * @param {Any} value
 * @param {Boolean} bool - 是否为真克隆
 * @returns {Any}
 */
export const fn_util__deep_clone = (value, bool = false) => {
  if (bool) {
    const type = fn_util__data_type(value);
    if (type === "array") {
      return value.map(item => fn_util__deep_clone(item));
    } else if (type === "object") {
      const res = {};
      for (const key in value) {
        res[key] = fn_util__deep_clone(value[key]);
      }
      return res;
    }
    return value;
  } else {
    return JSON.parse(JSON.stringify(value));
  }
};
/**
 * @desc 过滤对象中的空数据
 * @param {Object} obj
 * @returns {Object}
 */
export const fn_util__filter_null = (obj, bool = false) => {
  const res = {};
  for (const key in obj) {
    const value = obj[key];
    const emptyVal = ["null", null, undefined, "undefined", ""];
    if (bool && typeof value === "object" && value !== null) {
      value.length > 0 && (res[key] = value);
    } else {
      !emptyVal.includes(value) && (res[key] = value);
    }
  }
  return res;
};
//  表单校验是否为数字
export const validateNumber = (rule, value, callback) => {
  if (isNaN(+value)) {
    callback(new Error("请输入数字"));
  } else {
    callback();
  }
};
