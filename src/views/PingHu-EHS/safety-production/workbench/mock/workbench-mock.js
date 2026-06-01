/** 顶部汇总统计 */
export const HEADER_STATS = [
  {
    key: "todo",
    label: "待办任务",
    value: 18,
    unread: 6,
    icon: "el-icon-s-order",
    color: "#409eff",
    bg: "#ecf5ff"
  },
  {
    key: "todoNotice",
    label: "待办通知",
    value: 12,
    unread: 4,
    icon: "el-icon-bell",
    color: "#e6a23c",
    bg: "#fdf6ec"
  },
  {
    key: "warning",
    label: "预警信息",
    value: 8,
    unread: 3,
    icon: "el-icon-warning",
    color: "#f56c6c",
    bg: "#fef0f0"
  },
  {
    key: "announce",
    label: "集团公告",
    value: 5,
    unread: 2,
    icon: "el-icon-message",
    color: "#67c23a",
    bg: "#f0f9eb"
  }
];

/** 系统消息 - 待办通知 */
export const TODO_NOTICES = [
  {
    id: "tn1",
    title: "隐患整改验收待办：1号仓库叉车作业区",
    time: "2026-05-16 09:20",
    type: "隐患治理"
  },
  {
    id: "tn2",
    title: "动火作业许可审批：A库维修平台",
    time: "2026-05-16 08:45",
    type: "作业管理"
  },
  {
    id: "tn3",
    title: "隐患排查计划执行提醒：周度综合检查",
    time: "2026-05-15 17:30",
    type: "隐患排查"
  },
  {
    id: "tn4",
    title: "风险管控措施失效复核：总配电房",
    time: "2026-05-15 14:10",
    type: "风险管控"
  },
  {
    id: "tn5",
    title: "应急演练方案审核：消防疏散专项演练",
    time: "2026-05-15 11:00",
    type: "应急管理"
  }
];

/** 系统消息 - 预警信息 */
export const WARNING_NOTICES = [
  {
    id: "wn1",
    title: "【重大】液氨装卸站泄漏报警装置测试未通过",
    time: "2026-05-16 10:05",
    level: "重大"
  },
  {
    id: "wn2",
    title: "【较大】高处作业安全带挂点不符合要求",
    time: "2026-05-16 09:50",
    level: "较大"
  },
  {
    id: "wn3",
    title: "【一般】危化品暂存间通风系统运行记录缺失",
    time: "2026-05-16 08:20",
    level: "一般"
  },
  {
    id: "wn4",
    title: "【提示】应急物资库灭火器即将到期",
    time: "2026-05-15 16:40",
    level: "提示"
  }
];

/** 集团通知公告 */
export const GROUP_ANNOUNCES = [
  {
    id: "ga1",
    title: "关于开展2026年安全生产月活动的通知",
    time: "2026-05-10",
    publisher: "集团安委会"
  },
  {
    id: "ga2",
    title: "夏季高温季节安全生产防范工作要求",
    time: "2026-05-08",
    publisher: "集团安监部"
  },
  {
    id: "ga3",
    title: "双重预防机制数字化建设推进方案",
    time: "2026-05-05",
    publisher: "集团信息化部"
  },
  {
    id: "ga4",
    title: "五一假期后复工复产安全检查通知",
    time: "2026-05-04",
    publisher: "集团生产部"
  }
];

/** 待办任务 - 隐患排查 */
export const TODO_HAZARD_LIST = [
  {
    id: "th1",
    title: "隐患随手拍审核",
    desc: "上报人：张三 · 隐患单位：仓储部",
    location: "1号仓库东侧通道",
    time: "2026-05-16 09:15",
    level: "一般隐患",
    levelType: "warning"
  },
  {
    id: "th2",
    title: "隐患整改验收",
    desc: "责任人：李四 · 限期：今日18:00",
    location: "总配电房",
    time: "2026-05-16 08:30",
    level: "重大隐患",
    levelType: "danger"
  },
  {
    id: "th3",
    title: "巡检任务执行",
    desc: "计划：周度综合隐患排查",
    location: "智慧化物流综合体",
    time: "2026-05-16 08:00",
    level: "待执行",
    levelType: "info"
  },
  {
    id: "th4",
    title: "隐患评估确认",
    desc: "来源：安全检查 · 待评估",
    location: "污水处理站",
    time: "2026-05-15 16:20",
    level: "一般隐患",
    levelType: "warning"
  }
];

/** 待办任务 - 作业 */
export const TODO_OPERATION_LIST = [
  {
    id: "to1",
    title: "动火作业许可审批",
    desc: "作业单位：维修班组 · 监护人：王五",
    location: "A库维修平台",
    time: "2026-05-16 10:00",
    level: "危险作业",
    levelType: "danger"
  },
  {
    id: "to2",
    title: "高处作业现场确认",
    desc: "作业高度：12m · 预计2小时",
    location: "研发中心3楼",
    time: "2026-05-16 09:40",
    level: "危险作业",
    levelType: "danger"
  },
  {
    id: "to3",
    title: "非标作业方案审核",
    desc: "作业内容：临时用电改造",
    location: "B区装卸平台",
    time: "2026-05-16 09:10",
    level: "非标作业",
    levelType: "warning"
  },
  {
    id: "to4",
    title: "零星小散作业登记确认",
    desc: "作业人数：3人 · 预计半天",
    location: "园区南门绿化带",
    time: "2026-05-15 15:30",
    level: "零星小散",
    levelType: "info"
  }
];

/** 待办任务 - 应急演练 */
export const TODO_DRILL_LIST = [
  {
    id: "td1",
    title: "消防疏散专项演练筹备",
    desc: "计划时间：2026-05-20 · 参演约120人",
    location: "综合办公楼",
    time: "2026-05-16 09:00",
    level: "待筹备",
    levelType: "warning"
  },
  {
    id: "td2",
    title: "液氨泄漏应急处置演练评估",
    desc: "演练已完成 · 待提交评估报告",
    location: "液氨装卸站",
    time: "2026-05-15 14:00",
    level: "待评估",
    levelType: "info"
  },
  {
    id: "td3",
    title: "年度综合应急演练方案审批",
    desc: "牵头部门：安监部",
    location: "全园区",
    time: "2026-05-14 10:30",
    level: "审批中",
    levelType: "warning"
  }
];

/** 消息中心 */
export const MESSAGE_LIST = [
  {
    id: "msg1",
    content: "隐患「叉车作业区防护栏缺失」已进入整改验收环节",
    time: "10:25",
    icon: "el-icon-warning-outline",
    color: "#e6a23c"
  },
  {
    id: "msg2",
    content: "动火作业许可 A库维修平台 已通过审批",
    time: "09:48",
    icon: "el-icon-circle-check",
    color: "#67c23a"
  },
  {
    id: "msg3",
    content: "风险管控措施失效预警：总配电房电气绝缘检测",
    time: "09:12",
    icon: "el-icon-warning",
    color: "#f56c6c"
  },
  {
    id: "msg4",
    content: "应急物资库灭火器年检提醒（15天内到期）",
    time: "昨天",
    icon: "el-icon-box",
    color: "#409eff"
  },
  {
    id: "msg5",
    content: "安全培训「新员工三级安全教育」完成率已达92%",
    time: "昨天",
    icon: "el-icon-reading",
    color: "#909399"
  },
  {
    id: "msg6",
    content: "集团通知：安全生产月活动方案已发布",
    time: "05-10",
    icon: "el-icon-message",
    color: "#67c23a"
  }
];

/** 业务模块快捷入口（支持配置显示） */
export const QUICK_MODULES = [
  {
    id: "qm1",
    title: "危险作业",
    icon: "el-icon-warning",
    color: "#f56c6c",
    path: "/pinghu-ehs/safety-production/work-management",
    visible: true
  },
  {
    id: "qm2",
    title: "零星小散作业",
    icon: "el-icon-s-grid",
    color: "#e6a23c",
    path: "/pinghu-ehs/safety-production/work-management",
    visible: true
  },
  {
    id: "qm3",
    title: "非标作业",
    icon: "el-icon-s-tools",
    color: "#409eff",
    path: "/pinghu-ehs/safety-production/work-management",
    visible: true
  },
  {
    id: "qm4",
    title: "隐患排查",
    icon: "el-icon-search",
    color: "#67c23a",
    path:
      "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/my-tasks",
    visible: true
  },
  {
    id: "qm5",
    title: "课程中心",
    icon: "el-icon-notebook-2",
    color: "#909399",
    path: "/pinghu-ehs/promotion-training/course-center",
    visible: true
  },
  {
    id: "qm6",
    title: "安全生产一张图",
    icon: "el-icon-map-location",
    color: "#409eff",
    path: "/pinghu-ehs/safety-production/safety-one-map",
    visible: true
  },
  {
    id: "qm7",
    title: "隐患清单",
    icon: "el-icon-document",
    color: "#e6a23c",
    path:
      "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/hazard-list",
    visible: false
  },
  {
    id: "qm8",
    title: "风险点划分",
    icon: "el-icon-location-outline",
    color: "#f56c6c",
    path:
      "/pinghu-ehs/safety-production/double-prevention/risk-classification-control/risk-point-division",
    visible: false
  }
];

/** 安全数据看板 */
export const DATA_DASHBOARD = {
  hazardRectify: {
    title: "隐患整改统计",
    total: 150,
    rectified: 123,
    rectifying: 10,
    pending: 5,
    overdue: 2,
    closeRate: 82.0,
    chartData: [
      { name: "已整改", value: 123 },
      { name: "整改中", value: 10 },
      { name: "待整改", value: 5 },
      { name: "整改逾期", value: 2 }
    ]
  },
  operation: {
    title: "作业统计",
    activeTotal: 23,
    nonStandard: 8,
    dangerous: 10,
    scattered: 5,
    permitToday: 38,
    completedToday: 15,
    chartData: [
      { name: "危险作业", value: 10 },
      { name: "非标作业", value: 8 },
      { name: "零星小散", value: 5 }
    ]
  },
  drill: {
    title: "应急演练统计",
    planYear: 12,
    completed: 8,
    inProgress: 2,
    pending: 2,
    passRate: 95.5,
    chartData: [
      { name: "已完成", value: 8 },
      { name: "进行中", value: 2 },
      { name: "待开展", value: 2 }
    ]
  },
  training: {
    title: "安全培训统计",
    planCount: 36,
    completed: 28,
    inProgress: 5,
    notStarted: 3,
    passRate: 94.2,
    chartData: [
      { name: "已完成", value: 28 },
      { name: "进行中", value: 5 },
      { name: "未开始", value: 3 }
    ]
  }
};
