/**
 * 日期工具函数
 */

/**
 * 日期格式化
 * @param {Date|number|string} date 日期对象/时间戳/日期字符串
 * @param {string} format 格式化模式 默认 YYYY-MM-DD HH:mm:ss
 * @returns {string} 格式化后的日期字符串
 */
export function formatDate(date, format = "YYYY-MM-DD HH:mm:ss") {
  if (!date) return "";

  // 转换为Date对象
  const _date = new Date(date);

  // 如果是无效日期则返回空字符串
  if (isNaN(_date.getTime())) return "";

  const year = _date.getFullYear();
  const month = _date.getMonth() + 1;
  const day = _date.getDate();
  const hours = _date.getHours();
  const minutes = _date.getMinutes();
  const seconds = _date.getSeconds();

  // 补零函数
  const padZero = num => String(num).padStart(2, "0");

  return format.replace(/Y{4}|M{2}|D{2}|H{2}|m{2}|s{2}/g, match => {
    switch (match) {
      case "YYYY":
        return String(year);
      case "MM":
        return padZero(month);
      case "DD":
        return padZero(day);
      case "HH":
        return padZero(hours);
      case "mm":
        return padZero(minutes);
      case "ss":
        return padZero(seconds);
      default:
        return match;
    }
  });
}

/**
 * 获取指定日期的开始时间
 * @param {Date|number|string} date 日期对象/时间戳/日期字符串
 * @returns {Date} 该日期的开始时间（00:00:00.000）
 */
export function getStartOfDay(date) {
  const _date = new Date(date);
  _date.setHours(0, 0, 0, 0);
  return _date;
}

/**
 * 获取指定日期的结束时间
 * @param {Date|number|string} date 日期对象/时间戳/日期字符串
 * @returns {Date} 该日期的结束时间（23:59:59.999）
 */
export function getEndOfDay(date) {
  const _date = new Date(date);
  _date.setHours(23, 59, 59, 999);
  return _date;
}

/**
 * 判断是否为同一天
 * @param {Date|number|string} dateA 日期A
 * @param {Date|number|string} dateB 日期B
 * @returns {boolean} 是否为同一天
 */
export function isSameDay(dateA, dateB) {
  const _dateA = new Date(dateA);
  const _dateB = new Date(dateB);
  return (
    _dateA.getFullYear() === _dateB.getFullYear() &&
    _dateA.getMonth() === _dateB.getMonth() &&
    _dateA.getDate() === _dateB.getDate()
  );
}

/**
 * 获取两个日期之间的天数
 * @param {Date|number|string} startDate 开始日期
 * @param {Date|number|string} endDate 结束日期
 * @returns {number} 天数差
 */
export function getDaysBetween(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const timeDiff = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(timeDiff / (1000 * 3600 * 24));
}

/**
 * 获取相对日期（几天前/后的日期）
 * @param {number} days 天数，正数表示之后，负数表示之前
 * @param {Date|number|string} [baseDate=new Date()] 基准日期，默认为当前日期
 * @returns {Date} 相对日期
 */
export function getRelativeDate(days, baseDate = new Date()) {
  const _date = new Date(baseDate);
  _date.setDate(_date.getDate() + days);
  return _date;
}

/**
 * 日期选择器快捷选项配置
 * 用于 el-date-picker 组件的 picker-options 属性
 */
export const pickerOptions = {
  shortcuts: [
    {
      text: "最近一周",
      onClick(picker) {
        const end = new Date();
        const start = new Date();
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
        picker.$emit("pick", [start, end]);
      }
    },
    {
      text: "最近一个月",
      onClick(picker) {
        const end = new Date();
        const start = new Date();
        start.setMonth(start.getMonth() - 1);
        picker.$emit("pick", [start, end]);
      }
    },
    {
      text: "最近三个月",
      onClick(picker) {
        const end = new Date();
        const start = new Date();
        start.setMonth(start.getMonth() - 3);
        picker.$emit("pick", [start, end]);
      }
    },
    {
      text: "最近半年",
      onClick(picker) {
        const end = new Date();
        const start = new Date();
        start.setMonth(start.getMonth() - 6);
        picker.$emit("pick", [start, end]);
      }
    },
    {
      text: "最近一年",
      onClick(picker) {
        const end = new Date();
        const start = new Date();
        start.setFullYear(start.getFullYear() - 1);
        picker.$emit("pick", [start, end]);
      }
    }
  ]
};
