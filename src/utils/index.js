/**
 * Created by PanJiaChen on 16/11/18.
 */

/**
 * Parse the time to string
 * @param {(Object|string|number)} time
 * @param {string} cFormat
 * @returns {string | null}
 */
export function parseTime(time, cFormat) {
  if (arguments.length === 0 || !time) {
    return null;
  }
  const format = cFormat || "{y}-{m}-{d} {h}:{i}:{s}";
  let date;
  if (typeof time === "object") {
    date = time;
  } else {
    if (typeof time === "string") {
      if (/^[0-9]+$/.test(time)) {
        // support "1548221490638"
        time = parseInt(time);
      } else {
        // support safari
        // https://stackoverflow.com/questions/4310953/invalid-date-in-safari
        time = time.replace(new RegExp(/-/gm), "/");
      }
    }

    if (typeof time === "number" && time.toString().length === 10) {
      time = time * 1000;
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
  const time_str = format.replace(/{([ymdhisa])+}/g, (result, key) => {
    const value = formatObj[key];
    // Note: getDay() returns 0 on Sunday
    if (key === "a") {
      return ["日", "一", "二", "三", "四", "五", "六"][value];
    }
    return value.toString().padStart(2, "0");
  });
  return time_str;
}

/**
 * @param {number} time
 * @param {string} option
 * @returns {string}
 */
export function formatTime(time, option) {
  if (("" + time).length === 10) {
    time = parseInt(time) * 1000;
  } else {
    time = +time;
  }
  const d = new Date(time);
  const now = Date.now();

  const diff = (now - d) / 1000;

  if (diff < 30) {
    return "刚刚";
  } else if (diff < 3600) {
    // less 1 hour
    return Math.ceil(diff / 60) + "分钟前";
  } else if (diff < 3600 * 24) {
    return Math.ceil(diff / 3600) + "小时前";
  } else if (diff < 3600 * 24 * 2) {
    return "1天前";
  }
  if (option) {
    return parseTime(time, option);
  } else {
    return (
      d.getMonth() +
      1 +
      "月" +
      d.getDate() +
      "日" +
      d.getHours() +
      "时" +
      d.getMinutes() +
      "分"
    );
  }
}

/**
 * @param {string} url
 * @returns {Object}
 */
export function param2Obj(url) {
  const search = decodeURIComponent(url.split("?")[1]).replace(/\+/g, " ");
  if (!search) {
    return {};
  }
  const obj = {};
  const searchArr = search.split("&");
  searchArr.forEach(v => {
    const index = v.indexOf("=");
    if (index !== -1) {
      const name = v.substring(0, index);
      const val = v.substring(index + 1, v.length);
      obj[name] = val;
    }
  });
  return obj;
}

// 2020-02-11T12:24:18.000+0000转化成正常格式
export function renderTime(date) {
  var dateee = new Date(date).toJSON();
  return new Date(+new Date(dateee) + 8 * 3600 * 1000)
    .toISOString()
    .replace(/T/g, " ")
    .replace(/\.[\d]{3}Z/, "");
}

// eslint-disable-next-line no-extend-native
Array.prototype.useForRemove = function(val) {
  for (var i = 0; i < this.length; i++) {
    if (this[i] === val) return i;
  }
  return -1;
};
// eslint-disable-next-line no-extend-native
Array.prototype.remove = function(val) {
  var index = this.useForRemove(val);
  if (index > -1) {
    this.splice(index, 1);
  }
};

const tostr = function(str) {
  if (typeof str === "function") {
    return tostr(str.call());
  }
  return "" + str;
};

/**
 * @export formatDate 时间戳格式化
 * @param {String} str 为10位秒级或13位毫秒级的时间戳 如：1539589998
 * @returns 中文格式字符串 如：2018-10-15
 */
export function formatDate(timestamp, format = "yyyy/MM/dd hh:mm:ss") {
  // 处理timestamp为空或者为空字符串时
  if (timestamp == undefined || timestamp == "") {
    return "";
  }
  let date;
  // 判断参数长度 判断传入的时间戳是毫秒还是秒
  if (String(timestamp).length == 10) {
    date = new Date(timestamp * 1000);
  } else {
    date = new Date(timestamp * 1);
  }

  format = tostr(format);
  if (/([Y|y]+)/.test(format)) {
    var yyyy = tostr(date.getFullYear());
    format = format.replace(RegExp.$1, yyyy.substr(4 - RegExp.$1.length));
  }

  var o = {
    "M+": date.getMonth() + 1,
    "[D|d]+": date.getDate(),
    "[H|h]+": date.getHours(),
    "m+": date.getMinutes(),
    "s+": date.getSeconds(),
    "[Q|q]+": Math.floor((date.getMonth() + 3) / 3),
    S: date.getMilliseconds()
  };

  var doubleNumberHandler = function() {
    for (var k in o) {
      // eslint-disable-next-line no-prototype-builtins
      if (o.hasOwnProperty(k)) {
        var reg = new RegExp("(" + k + ")").test(format);
        if (!reg) {
          continue;
        }
        var str = tostr(o[k]);
        format = format.replace(
          RegExp.$1,
          RegExp.$1.length === 1 ? str : ("00" + str).substr(str.length)
        );
      }
    }
  };
  doubleNumberHandler();

  return format;
}

// 导出
export function downloadFile(res, fileName) {
  if (!res) {
    return;
  }
  if (window.navigator.msSaveBlob) {
    // IE以及IE内核的浏览器
    try {
      window.navigator.msSaveBlob(res, fileName); // res为接口返回数据，这里请求的时候已经处理了，如果没处理需要在此之前自行处理var data = new Blob([res.data]) 注意这里需要是数组形式的,fileName就是下载之后的文件名
      // window.navigator.msSaveOrOpenBlob(res, fileName);  //此方法类似上面的方法，区别可自行百度
    } catch (e) {
      console.log(e);
    }
  } else {
    const url = window.URL.createObjectURL(new Blob([res]));
    const link = document.createElement("a");
    link.style.display = "none";
    link.href = url;
    link.setAttribute("download", fileName); // 文件名
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link); // 下载完成移除元素
  }
}
// 查找所有父级code
export function findParents(treeData, id) {
  let allparents = [];
  if (treeData.length == 0) {
    return;
  }

  let findele = (data, id) => {
    if (!id) return;
    data.forEach(item => {
      if (item.internalCode === id) {
        allparents.unshift(item.internalCode);
        findele(treeData, item.internalParentCode);
      } else if (item.children) {
        findele(item.children, id);
      }
    });
  };

  findele(treeData, id);
  return allparents;
}
//获取url中的参数
export function getUrlParam(url, name) {
  // 构造一个含有目标参数的正则表达式对象
  var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)");
  // 匹配目标参数
  var r = url.search.substr(1).match(reg);
  // 返回参数值
  if (r != null) return unescape(r[2]);
  return null;
}

// 图片url转成base64去掉前缀
export function getBase64Image(image, ext) {
  let canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  let context = canvas.getContext("2d");
  context.drawImage(image, 0, 0, image.width, image.height);
  // 这里是不支持跨域的
  let base64 = canvas.toDataURL(`image/${ext}`);
  base64 = base64.substring(base64.indexOf(",") + 1);
  return base64;
}
