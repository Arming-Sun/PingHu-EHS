/** 企业状态 */
export const ENTERPRISE_STATUS_OPTIONS = [
  { label: "正常", value: "正常", color: "#67c23a" },
  { label: "关注", value: "关注", color: "#e6a23c" },
  { label: "预警", value: "预警", color: "#f56c6c" }
];

/** 安全积分概览 mock */
export const MOCK_SAFETY_POINTS_SUMMARY = {
  enterpriseName: "平湖市华兴化工有限公司",
  currentScore: 100,
  enterpriseStatus: "正常",
  updateTime: "2026-05-20 14:30:00"
};

/**
 * 安全积分变动记录 mock（默认空列表，与空状态图一致）
 * 如需演示列表，可取消注释 MOCK_SAFETY_POINTS_RECORDS_SAMPLE
 */
export const MOCK_SAFETY_POINTS_RECORDS = [];

/** 演示用积分记录样本 */
export const MOCK_SAFETY_POINTS_RECORDS_SAMPLE = [
  {
    id: 1,
    changeDate: "2026-05-18",
    reason: "完成月度安全自查",
    changePoints: 5,
    changeType: "add"
  },
  {
    id: 2,
    changeDate: "2026-05-10",
    reason: "隐患整改逾期",
    changePoints: -10,
    changeType: "deduct"
  },
  {
    id: 3,
    changeDate: "2026-05-01",
    reason: "参加园区安全培训",
    changePoints: 3,
    changeType: "add"
  }
];

/**
 * 获取安全积分数据
 * @param {string|number} [enterpriseId] - 企业 ID（可选）
 */
export function getSafetyPointsData(enterpriseId) {
  const numId = Number(enterpriseId);
  let summary = { ...MOCK_SAFETY_POINTS_SUMMARY };
  let records = [...MOCK_SAFETY_POINTS_RECORDS];

  if (numId === 1) {
    summary = {
      ...summary,
      enterpriseName: "平湖市华兴化工有限公司",
      currentScore: 100,
      enterpriseStatus: "正常"
    };
  } else if (numId === 3) {
    summary = {
      ...summary,
      enterpriseName: "浙江平湖新材料科技有限公司",
      currentScore: 86,
      enterpriseStatus: "关注",
      updateTime: "2026-05-19 09:15:00"
    };
    records = MOCK_SAFETY_POINTS_RECORDS_SAMPLE.map(item => ({ ...item }));
  }

  return { summary, records };
}
