import { NOTIFY_CARD_STATUS } from "./risk-identification-detail-mock";

/** 告知卡状态选项 */
export const NOTIFY_CARD_STATUS_OPTIONS = [
  { label: NOTIFY_CARD_STATUS.DRAFT, value: NOTIFY_CARD_STATUS.DRAFT },
  { label: NOTIFY_CARD_STATUS.PUBLISHED, value: NOTIFY_CARD_STATUS.PUBLISHED },
  { label: NOTIFY_CARD_STATUS.DISABLED, value: NOTIFY_CARD_STATUS.DISABLED }
];

/** 风险等级选项 */
export const NOTIFY_CARD_RISK_LEVEL_OPTIONS = [
  { label: "重大风险", value: "重大风险" },
  { label: "较大风险", value: "较大风险" },
  { label: "一般风险", value: "一般风险" },
  { label: "低风险", value: "低风险" },
  { label: "可接受风险", value: "可接受风险" }
];

/** 安全警示标志 */
export const SAFETY_SIGN_OPTIONS = [
  { label: "禁止烟火", value: "禁止烟火" },
  { label: "禁止入内", value: "禁止入内" },
  { label: "当心触电", value: "当心触电" },
  { label: "当心火灾", value: "当心火灾" },
  { label: "当心爆炸", value: "当心爆炸" },
  { label: "必须戴防护帽", value: "必须戴防护帽" },
  { label: "必须穿防护服", value: "必须穿防护服" }
];

/**
 * 格式化当前时间
 */
export function formatNowDateTime() {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
