/** 风险等级样式 */
export const RISK_LEVEL_STYLE = {
  重大风险: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  较大风险: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  一般风险: { color: "#e6c23c", bg: "#fdfce6", border: "#f3e58d" },
  低风险: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" }
};

/** 风险告知卡公示列表 mock */
export const MOCK_RISK_NOTICE_CARD_LIST = [
  {
    id: "1",
    cardName: "应急车辆状态告知牌",
    riskPointName: "应急车辆停放区",
    riskLevel: "低风险",
    status: "已发布",
    responsibleDept: "队级",
    controlPerson: "王建国",
    contactPhone: "13800138001",
    hazardFactors: "车辆制动失效、油料泄漏、违规停放",
    accidentConsequence: "车辆伤害、火灾",
    controlMeasures: "定期车况检查；定点停放；配备灭火器材；驾驶员培训",
    emergencyMeasures: "设置警戒；疏散人员；报告负责人；联系维修",
    safetySigns: "禁止烟火、禁止入内",
    creator: "张三",
    createTime: "2025-03-10 09:30:00",
    lastModifier: "李四",
    lastModifyTime: "2025-03-12 14:20:00"
  },
  {
    id: "2",
    cardName: "设备仓库告知牌",
    riskPointName: "设备仓库",
    riskLevel: "低风险",
    status: "已发布",
    responsibleDept: "队级",
    controlPerson: "李明",
    contactPhone: "13800138002",
    hazardFactors: "重物坠落、通道堵塞、电气线路老化",
    accidentConsequence: "物体打击、人身伤害、财产损失",
    controlMeasures: "货物堆码规范；通道保持畅通；定期电气检测",
    emergencyMeasures: "伤员救护；保护现场；上报事故",
    safetySigns: "当心触电、必须戴防护帽",
    creator: "王五",
    createTime: "2025-02-18 11:00:00",
    lastModifier: "王五",
    lastModifyTime: "2025-02-20 16:45:00"
  },
  {
    id: "3",
    cardName: "燃气发电机间风险告知卡",
    riskPointName: "燃气发电机间",
    riskLevel: "一般风险",
    status: "已发布",
    responsibleDept: "集气站级",
    controlPerson: "刘壮",
    contactPhone: "13800138003",
    hazardFactors: "燃气泄漏、电气线路老化、通风不良",
    accidentConsequence: "火灾、爆炸、中毒和窒息",
    controlMeasures: "定期巡检；安装可燃气体报警器；强制通风；专项培训",
    emergencyMeasures: "切断气源；启动通风；疏散人员；拨打救援电话",
    safetySigns: "禁止烟火、当心火灾、当心爆炸",
    creator: "赵六",
    createTime: "2025-04-01 08:15:00",
    lastModifier: "刘壮",
    lastModifyTime: "2025-04-05 10:30:00"
  },
  {
    id: "4",
    cardName: "甲类仓库风险告知卡",
    riskPointName: "甲类仓库",
    riskLevel: "较大风险",
    status: "草稿",
    responsibleDept: "车间级",
    controlPerson: "颜吉军",
    contactPhone: "13800138004",
    hazardFactors: "易燃液体储存、静电火花、违章动火",
    accidentConsequence: "火灾、其他爆炸",
    controlMeasures: "防爆电气；防静电接地；限量储存；动火作业票",
    emergencyMeasures: "使用干粉灭火器；向上风向疏散；关闭阀门",
    safetySigns: "禁止烟火、当心爆炸",
    creator: "颜吉军",
    createTime: "2025-05-12 14:00:00",
    lastModifier: "颜吉军",
    lastModifyTime: "2025-05-12 14:00:00"
  }
];
