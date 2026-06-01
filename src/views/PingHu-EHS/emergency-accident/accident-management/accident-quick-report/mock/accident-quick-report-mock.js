/** 事故快报 - 页签类型 */
export const QUICK_REPORT_TAB_LIST = [
  { key: "all", label: "全部事故快报" },
  { key: "received", label: "我接收的事故快报" },
  { key: "reported", label: "我上报的事故快报" }
];

/** 事故发生地点 mock 选项 */
export const ACCIDENT_LOCATION_OPTIONS = [
  { label: "平湖园区3号车间装卸区", value: "平湖园区3号车间装卸区" },
  { label: "2号厂房配电室", value: "2号厂房配电室" },
  { label: "5号仓库屋顶维修区", value: "5号仓库屋顶维修区" },
  { label: "危化品暂存间", value: "危化品暂存间" },
  { label: "1号码头吊装作业面", value: "1号码头吊装作业面" },
  { label: "员工食堂厨房", value: "员工食堂厨房" }
];

/** 发生方 mock 选项 */
export const OCCUR_PARTY_OPTIONS = [
  { label: "园区运营方", value: "园区运营方" },
  { label: "承租方A公司", value: "承租方A公司" },
  { label: "承租方B公司", value: "承租方B公司" },
  { label: "承租方C公司", value: "承租方C公司" },
  { label: "餐饮服务商", value: "餐饮服务商" }
];

/** 事故事件类型 */
export const ACCIDENT_EVENT_TYPE_OPTIONS = [
  { label: "物体打击", value: "物体打击" },
  { label: "车辆伤害", value: "车辆伤害" },
  { label: "机械伤害", value: "机械伤害" },
  { label: "起重伤害", value: "起重伤害" },
  { label: "触电", value: "触电" },
  { label: "火灾", value: "火灾" },
  { label: "高处坠落", value: "高处坠落" },
  { label: "灼烫", value: "灼烫" },
  { label: "其他", value: "其他" }
];

/**
 * 事故快报 mock 列表
 * scope: reported-我上报 | received-我接收
 */
export const MOCK_ACCIDENT_QUICK_REPORT_LIST = [
  {
    id: "aqr-001",
    scope: "reported",
    eventName: "3号车间叉车碰撞轻伤事故",
    occurTime: "2026-05-10 09:35:00",
    occurLocation: "平湖园区3号车间装卸区",
    overview: "叉车在倒车过程中与作业人员发生碰撞，造成腿部擦伤，已送医检查。",
    attachments: [{ name: "现场照片1.jpg" }, { name: "现场照片2.jpg" }],
    eventType: "车辆伤害",
    occurParty: "承租方A公司"
  },
  {
    id: "aqr-002",
    scope: "reported",
    eventName: "配电室线路短路冒烟事件",
    occurTime: "2026-05-08 14:20:00",
    occurLocation: "2号厂房配电室",
    overview: "线路老化导致短路冒烟，现场已断电处置，未造成人员伤亡。",
    attachments: [{ name: "处置记录.pdf" }],
    eventType: "触电",
    occurParty: "园区运营方"
  },
  {
    id: "aqr-003",
    scope: "received",
    eventName: "高处作业未系安全带险情",
    occurTime: "2026-05-06 11:10:00",
    occurLocation: "5号仓库屋顶维修区",
    overview: "维修人员高处作业未按规定系安全带，被安全员制止，未发生事故。",
    attachments: [],
    eventType: "高处坠落",
    occurParty: "承租方B公司"
  },
  {
    id: "aqr-004",
    scope: "received",
    eventName: "化学品少量泄漏事件",
    occurTime: "2026-05-03 16:45:00",
    occurLocation: "危化品暂存间",
    overview: "搬运过程中容器倾倒导致少量化学品泄漏，已按预案完成吸附清理。",
    attachments: [{ name: "泄漏处置报告.docx" }],
    eventType: "其他",
    occurParty: "承租方C公司"
  },
  {
    id: "aqr-005",
    scope: "reported",
    eventName: "起重吊装钢丝绳断股事件",
    occurTime: "2026-04-28 08:55:00",
    occurLocation: "1号码头吊装作业面",
    overview: "吊装作业中发现钢丝绳断股，当即停止作业并更换索具，无人员伤亡。",
    attachments: [{ name: "索具检查表.xlsx" }],
    eventType: "起重伤害",
    occurParty: "园区运营方"
  },
  {
    id: "aqr-006",
    scope: "received",
    eventName: "食堂厨房油锅起火事件",
    occurTime: "2026-04-25 12:30:00",
    occurLocation: "员工食堂厨房",
    overview: "油锅温度过高引发起火，现场人员使用灭火器扑灭，轻微烟熏损失。",
    attachments: [{ name: "消防处置记录.pdf" }, { name: "现场照片.jpg" }],
    eventType: "火灾",
    occurParty: "餐饮服务商"
  }
];
