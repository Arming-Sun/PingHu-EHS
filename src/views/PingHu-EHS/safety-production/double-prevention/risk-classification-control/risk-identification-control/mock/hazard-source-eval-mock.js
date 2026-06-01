/** 危险源评估方法 */
export const HAZARD_EVAL_METHOD_OPTIONS = [
  {
    label: "作业条件危险分析法（LEC）",
    value: "LEC",
    formula: "D = L × E × C"
  },
  {
    label: "风险矩阵分析法（LS）",
    value: "LS",
    formula: "R = L × S"
  }
];

/** GB 6441 事故类型（20类，不含「全部」） */
export const ACCIDENT_TYPE_OPTIONS = [
  { label: "物体打击", value: "物体打击" },
  { label: "车辆伤害", value: "车辆伤害" },
  { label: "机械伤害", value: "机械伤害" },
  { label: "起重伤害", value: "起重伤害" },
  { label: "触电", value: "触电" },
  { label: "淹溺", value: "淹溺" },
  { label: "灼烫", value: "灼烫" },
  { label: "火灾", value: "火灾" },
  { label: "高处坠落", value: "高处坠落" },
  { label: "坍塌", value: "坍塌" },
  { label: "冒顶片帮", value: "冒顶片帮" },
  { label: "透水", value: "透水" },
  { label: "放炮", value: "放炮" },
  { label: "火药爆炸", value: "火药爆炸" },
  { label: "瓦斯爆炸", value: "瓦斯爆炸" },
  { label: "锅炉爆炸", value: "锅炉爆炸" },
  { label: "容器爆炸", value: "容器爆炸" },
  { label: "其他爆炸", value: "其他爆炸" },
  { label: "中毒和窒息", value: "中毒和窒息" },
  { label: "其他伤害", value: "其他伤害" }
];

/** LEC - L 可能性 */
export const LEC_L_OPTIONS = [
  { label: "0.1 实际不可能", value: 0.1 },
  { label: "0.2 极不可能发生", value: 0.2 },
  { label: "0.5 很不可能发生", value: 0.5 },
  { label: "1 较不可能发生", value: 1 },
  { label: "3 可能发生", value: 3 },
  { label: "6 很可能发生", value: 6 },
  { label: "10 极有可能会发生", value: 10 }
];

/** LEC - E 暴露频率 */
export const LEC_E_OPTIONS = [
  { label: "0.5 非常罕见暴露", value: 0.5 },
  { label: "1 每年几次暴露", value: 1 },
  { label: "2 每月一次暴露", value: 2 },
  { label: "3 每周一次暴露", value: 3 },
  { label: "6 每天工作时间暴露", value: 6 },
  { label: "10 连续暴露", value: 10 }
];

/** LEC - C 后果 */
export const LEC_C_OPTIONS = [
  { label: "1 轻微", value: 1 },
  { label: "3 一般", value: 3 },
  { label: "7 较重", value: 7 },
  { label: "15 严重", value: 15 },
  { label: "40 非常严重", value: 40 },
  { label: "100 灾难性", value: 100 }
];

/** LS - L / S 取值 */
export const LS_VALUE_OPTIONS = [
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5", value: 5 }
];

/**
 * 计算 LEC 风险度 D
 * @param {number} l - L
 * @param {number} e - E
 * @param {number} c - C
 */
export function calcLecD(l, e, c) {
  const lv = Number(l);
  const ev = Number(e);
  const cv = Number(c);
  if ([lv, ev, cv].some(v => Number.isNaN(v))) {
    return null;
  }
  return Number((lv * ev * cv).toFixed(1));
}

/**
 * 计算 LS 风险度 R
 * @param {number} l - L
 * @param {number} s - S
 */
export function calcLsR(l, s) {
  const lv = Number(l);
  const sv = Number(s);
  if ([lv, sv].some(v => Number.isNaN(v))) {
    return null;
  }
  return Number((lv * sv).toFixed(1));
}

/**
 * LEC 法风险等级
 * @param {number} d - 风险度 D
 */
export function getLecRiskLevel(d) {
  const val = Number(d);
  if (Number.isNaN(val)) {
    return "";
  }
  if (val >= 320) {
    return "重大风险";
  }
  if (val >= 160 && val <= 319) {
    return "较大风险";
  }
  if (val >= 70 && val <= 159) {
    return "一般风险";
  }
  if (val >= 20 && val <= 69) {
    return "低风险";
  }
  if (val < 20) {
    return "可接受风险";
  }
  return "";
}

/**
 * LS 法风险等级
 * @param {number} r - 风险度 R
 */
export function getLsRiskLevel(r) {
  const val = Number(r);
  if (Number.isNaN(val)) {
    return "";
  }
  if (val >= 20 && val <= 25) {
    return "重大风险";
  }
  if (val >= 15 && val <= 18) {
    return "较大风险";
  }
  if (val >= 9 && val <= 12) {
    return "一般风险";
  }
  if (val >= 4 && val <= 8) {
    return "低风险";
  }
  if (val >= 1 && val <= 3) {
    return "可接受风险";
  }
  return "";
}

/**
 * 构建评估公式展示文本
 * @param {string} method - LS / LEC
 * @param {Object} params - 参数
 */
export function buildEvalFormula(method, params) {
  if (method === "LEC") {
    const { lecL, lecE, lecC, lecD } = params;
    if (lecD == null) {
      return "";
    }
    return `D(${lecD})=L(${lecL}) * E(${lecE}) * C(${lecC})`;
  }
  const { lsL, lsS, lsR } = params;
  if (lsR == null) {
    return "";
  }
  return `R(${lsR})=L(${lsL}) * S(${lsS})`;
}

/**
 * 事故类型数组转展示字符串
 * @param {Array|string} types - 事故类型
 */
export function formatAccidentTypes(types) {
  if (Array.isArray(types)) {
    return types.join("、");
  }
  return types || "";
}

/**
 * 事故类型字符串转数组
 * @param {string} text - 展示文本
 */
export function parseAccidentTypes(text) {
  if (!text) {
    return [];
  }
  return text
    .split(/[、,，]/)
    .map(item => item.trim())
    .filter(Boolean);
}
