/**
 * 深度合并对象
 * @param {Object} target 目标对象
 * @param {Object} source 源对象
 * @returns {Object} 合并后的对象
 */
export function merge(target, source) {
  if (typeof target !== "object" || typeof source !== "object") {
    return source;
  }

  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      const targetValue = target[key];
      const sourceValue = source[key];

      if (Array.isArray(sourceValue)) {
        target[key] = Array.isArray(targetValue)
          ? targetValue.concat(sourceValue)
          : sourceValue;
      } else if (typeof sourceValue === "object") {
        target[key] = merge(targetValue || {}, sourceValue);
      } else {
        target[key] = sourceValue;
      }
    }
  }

  return target;
}

/**
 * 判断是否为对象
 * @param {any} item 要判断的项
 * @returns {boolean} 是否为对象
 */
function isObject(item) {
  return item && typeof item === "object" && !Array.isArray(item);
}

/**
 * 深度合并对象（不修改原对象）
 * @param {Object} target 目标对象
 * @param {Object} source 源对象
 * @returns {Object} 合并后的对象
 */
export function mergeDeep(target, source) {
  const output = Object.assign({}, target);

  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          Object.assign(output, { [key]: source[key] });
        } else {
          output[key] = mergeDeep(target[key], source[key]);
        }
      } else {
        Object.assign(output, { [key]: source[key] });
      }
    });
  }

  return output;
}

/**
 * 多对象合并
 * @param  {...Object} objs 要合并的对象列表
 * @returns {Object} 合并后的对象
 */
export function objMerge(...objs) {
  const result = {};
  objs.forEach(obj => {
    if (obj && typeof obj === "object") {
      Object.keys(obj).forEach(key => {
        if (obj[key] !== undefined) {
          result[key] = obj[key];
        }
      });
    }
  });
  return result;
}

export default merge;
