/** 隐患分类选项 */
export const SNAPSHOT_AUDIT_CATEGORY_OPTIONS = [
  { label: "消防安全管理", value: "消防安全管理" },
  { label: "安全标识类", value: "安全标识类" },
  { label: "消防水池/水箱", value: "消防水池/水箱" },
  { label: "标志与标识", value: "标志与标识" },
  { label: "电气安全", value: "电气安全" },
  { label: "机械设备", value: "机械设备" },
  { label: "作业环境", value: "作业环境" },
  { label: "其他", value: "其他" }
];

/** 隐患等级选项 */
export const SNAPSHOT_AUDIT_LEVEL_OPTIONS = [
  { label: "一般隐患（C级）", value: "一般隐患（C级）" },
  { label: "一般隐患（B级）", value: "一般隐患（B级）" },
  { label: "一般隐患（A级）", value: "一般隐患（A级）" },
  { label: "重大隐患", value: "重大隐患" }
];

/** 所属施工现场 */
export const CONSTRUCTION_SITE_OPTIONS = [
  { label: "主厂区施工现场", value: "主厂区施工现场" },
  { label: "物流园区施工现场", value: "物流园区施工现场" },
  { label: "研发中心施工现场", value: "研发中心施工现场" },
  { label: "危化品区施工现场", value: "危化品区施工现场" }
];

/** 整改期限快捷天数 */
export const DEADLINE_SHORTCUTS = [
  { label: "一周", days: 7 },
  { label: "两周", days: 14 },
  { label: "一个月", days: 30 },
  { label: "两个月", days: 60 }
];

/**
 * 日期加天数，返回 yyyy-MM-dd
 * @param {number} days - 增加天数
 */
export function formatDateAfterDays(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
