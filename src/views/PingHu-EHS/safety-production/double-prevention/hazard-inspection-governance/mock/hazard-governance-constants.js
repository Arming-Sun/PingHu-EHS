/** 隐患状态 */
export const HAZARD_STATUS = {
  PENDING_EVAL: "待评估",
  PENDING_RECTIFY: "待整改",
  RECTIFYING: "整改中",
  PENDING_ACCEPT: "待验收",
  ACCEPT_FAIL: "验收不通过",
  CLOSED: "已销项"
};

/** 隐患来源 */
export const HAZARD_SOURCE_OPTIONS = [
  { label: "排查发现", value: "排查发现" },
  { label: "随手拍上报", value: "随手拍上报" },
  { label: "安全检查", value: "安全检查" },
  { label: "事故调查", value: "事故调查" },
  { label: "上级督办", value: "上级督办" },
  { label: "其他", value: "其他" }
];

/** 隐患等级 */
export const HAZARD_LEVEL_OPTIONS = [
  { label: "一般隐患", value: "一般隐患" },
  { label: "重大隐患", value: "重大隐患" }
];

/** 计划状态 */
export const PLAN_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: "草稿", value: "草稿" },
  { label: "待审核", value: "待审核" },
  { label: "已审核", value: "已审核" },
  { label: "执行中", value: "执行中" },
  { label: "已完成", value: "已完成" },
  { label: "已停用", value: "已停用" }
];

/** 自定义计划状态 */
export const CUSTOM_PLAN_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: "待开始", value: "待开始" },
  { label: "执行中", value: "执行中" },
  { label: "已结束", value: "已结束" }
];

/** 管控层级 */
export const CONTROL_LEVEL_OPTIONS = [
  { label: "公司级", value: "公司级" },
  { label: "部门级", value: "部门级" },
  { label: "车间班组级", value: "车间班组级" },
  { label: "岗位级", value: "岗位级" }
];

/** 风险等级颜色 */
export const RISK_LEVEL_STYLE = {
  红色: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  橙色: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  黄色: { color: "#e6c23c", bg: "#fdfce6", border: "#f3e58d" },
  蓝色: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" }
};

/** 状态标签通用样式 */
export const STATUS_TAG_STYLE = {
  待评估: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  待整改: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  整改中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  待验收: { color: "#f0a020", bg: "#fff7e6", border: "#ffd591" },
  验收不通过: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  已销项: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  待执行: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  执行中: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  已完成: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  已超期: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  待审核: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  审核通过: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  审核不通过: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  草稿: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  已审核: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  已停用: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  待开始: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  已结束: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  已生效: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  启用: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  停用: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  已同步: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  待同步: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  未审核: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" },
  已确认: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  待确认: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" }
};

/**
 * 获取状态标签样式
 * @param {string} status - 状态
 */
export function getStatusTagStyle(status) {
  const style = STATUS_TAG_STYLE[status];
  if (!style) return {};
  return {
    color: style.color,
    backgroundColor: style.bg,
    borderColor: style.border
  };
}
