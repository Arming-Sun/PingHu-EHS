export {
  getWorkTicketById,
  WORK_BASE_INFO_PROPS,
  DEFAULT_RISK_ITEMS,
  DEFAULT_SAFETY_MEASURES,
  DEFAULT_FIELD_CHECKS,
  DEFAULT_ACCEPTANCE_ITEMS
} from "../../../work-management/my-todo/mock/work-ticket-detail-mock";

/** 移动端基本信息展示字段 */
export const MOBILE_BASE_INFO_FIELDS = [
  { label: "作业票编号", prop: "ticketNo" },
  { label: "作业类型", prop: "workType" },
  { label: "作业类型/等级", prop: "workTypeLevel" },
  { label: "作业内容", prop: "workContent" },
  { label: "计划时间", prop: "planTime" },
  { label: "作业地点", prop: "workLocation" },
  { label: "负责人", prop: "chargePerson" },
  { label: "作业单位", prop: "workUnit" }
];
