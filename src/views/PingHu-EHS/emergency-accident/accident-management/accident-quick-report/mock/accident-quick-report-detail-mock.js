import { MOCK_ACCIDENT_QUICK_REPORT_LIST } from "./accident-quick-report-mock";

const SCOPE_LABEL_MAP = {
  reported: "我上报",
  received: "我接收"
};

const DEFAULT_RECIPIENTS = [
  {
    code: "u001",
    name: "安全管理部-李强",
    dept: "安全管理部",
    readStatus: "已读"
  },
  {
    code: "u002",
    name: "园区运营部-王芳",
    dept: "园区运营部",
    readStatus: "已读"
  },
  {
    code: "u003",
    name: "总经理办公室-赵敏",
    dept: "总经理办公室",
    readStatus: "未读"
  }
];

const BASE_TIMELINE = [
  {
    time: "",
    action: "发布事故快报",
    operator: "当前用户",
    remark: "快报已发送至接收对象"
  },
  { time: "", action: "接收确认", operator: "李强", remark: "已阅知" }
];

/**
 * 根据 ID 获取事故快报详情
 * @param {string} id - 快报 ID
 */
export function getAccidentQuickReportDetailById(id) {
  const item = MOCK_ACCIDENT_QUICK_REPORT_LIST.find(
    row => String(row.id) === String(id)
  );
  if (!item) {
    return null;
  }

  const num = String(item.id).replace("aqr-", "");
  const reportCode = `KB-2026-${String(num).padStart(4, "0")}`;
  const recipients =
    item.recipients && item.recipients.length
      ? item.recipients.map((r, idx) => ({
          ...r,
          dept:
            r.dept || DEFAULT_RECIPIENTS[idx % DEFAULT_RECIPIENTS.length].dept,
          readStatus:
            r.readStatus ||
            DEFAULT_RECIPIENTS[idx % DEFAULT_RECIPIENTS.length].readStatus
        }))
      : DEFAULT_RECIPIENTS.map(r => ({ ...r }));

  const reportTime = item.reportTime || "2026-05-10 10:00:00";
  const timeline = BASE_TIMELINE.map((t, idx) => ({
    id: `tl-${idx + 1}`,
    ...t,
    time:
      idx === 0 ? reportTime : idx === 1 ? "2026-05-10 10:15:00" : reportTime
  }));

  return {
    ...item,
    reportCode,
    scopeLabel: SCOPE_LABEL_MAP[item.scope] || item.scope,
    reporter: item.reporter || "当前用户",
    reporterDept: item.reporterDept || "安全管理部",
    reportTime,
    publishStatus: item.publishStatus || "已发布",
    casualtyInfo: item.casualtyInfo || "无人员伤亡",
    attachmentCount: (item.attachments || []).length,
    recipientCount: recipients.length,
    recipients,
    timeline
  };
}
