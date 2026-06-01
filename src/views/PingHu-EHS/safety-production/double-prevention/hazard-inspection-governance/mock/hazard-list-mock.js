import { HAZARD_STATUS } from "./hazard-governance-constants";

export const HAZARD_LIST_STATUS_OPTIONS = [
  { label: "全部", value: "" },
  { label: HAZARD_STATUS.PENDING_EVAL, value: HAZARD_STATUS.PENDING_EVAL },
  {
    label: HAZARD_STATUS.PENDING_RECTIFY,
    value: HAZARD_STATUS.PENDING_RECTIFY
  },
  { label: HAZARD_STATUS.RECTIFYING, value: HAZARD_STATUS.RECTIFYING },
  { label: HAZARD_STATUS.PENDING_ACCEPT, value: HAZARD_STATUS.PENDING_ACCEPT },
  { label: HAZARD_STATUS.ACCEPT_FAIL, value: HAZARD_STATUS.ACCEPT_FAIL },
  { label: HAZARD_STATUS.CLOSED, value: HAZARD_STATUS.CLOSED }
];

const BASE = [
  {
    hazardCode: "YH-2026-05-0001",
    hazardName: "1号仓库消防通道堵塞",
    hazardSource: "排查发现",
    hazardLevel: "一般隐患",
    hazardType: "火灾",
    hazardDesc: "1号仓库北侧消防通道堆放杂物，影响应急疏散",
    discoverDate: "2026-05-10 09:30:00",
    discoverPerson: "张三",
    discoverDept: "安全部",
    hazardStatus: HAZARD_STATUS.PENDING_RECTIFY,
    areaName: "物流园区-A库-1层-北侧通道",
    deptName: "仓储部",
    riskPointCode: "FXD009",
    riskPointName: "1号仓库",
    riskLevel: "黄色",
    controlMeasureCode: "GK-2026-001",
    measureInvalid: true,
    isMajor: false,
    rectifyPerson: "李四",
    rectifyDept: "仓储部",
    rectifyDeadline: "2026-05-17",
    overdueDays: 0,
    acceptPerson: "",
    acceptDate: "",
    closeDate: ""
  },
  {
    hazardCode: "YH-2026-05-0002",
    hazardName: "配电间电缆桥架绝缘层老化",
    hazardSource: "随手拍上报",
    hazardLevel: "一般隐患",
    hazardType: "触电",
    hazardDesc: "配电间2号桥架电缆绝缘层破损，存在漏电风险",
    discoverDate: "2026-05-11 14:20:00",
    discoverPerson: "王五",
    discoverDept: "设备部",
    hazardStatus: HAZARD_STATUS.RECTIFYING,
    areaName: "动力中心-配电间",
    deptName: "设备部",
    riskPointCode: "FXD012",
    riskPointName: "总配电房",
    riskLevel: "橙色",
    controlMeasureCode: "GK-2026-015",
    measureInvalid: false,
    isMajor: false,
    rectifyPerson: "赵六",
    rectifyDept: "设备部",
    rectifyDeadline: "2026-05-18",
    overdueDays: 0,
    acceptPerson: "孙七",
    acceptDate: "",
    closeDate: ""
  },
  {
    hazardCode: "YH-2026-04-0088",
    hazardName: "液氨装卸站安全阀未定期校验",
    hazardSource: "安全检查",
    hazardLevel: "重大隐患",
    hazardType: "中毒和窒息",
    hazardDesc: "液氨装卸站2号安全阀超过校验周期，存在泄漏风险",
    discoverDate: "2026-04-28 10:00:00",
    discoverPerson: "周八",
    discoverDept: "安全部",
    hazardStatus: HAZARD_STATUS.PENDING_ACCEPT,
    areaName: "危化品区-液氨装卸站",
    deptName: "生产部",
    riskPointCode: "FXD020",
    riskPointName: "液氨装卸站",
    riskLevel: "红色",
    controlMeasureCode: "GK-2026-032",
    measureInvalid: true,
    isMajor: true,
    rectifyPerson: "吴九",
    rectifyDept: "生产部",
    rectifyDeadline: "2026-05-28",
    overdueDays: 0,
    acceptPerson: "郑十",
    acceptDate: "2026-05-12",
    closeDate: ""
  },
  {
    hazardCode: "YH-2026-03-0156",
    hazardName: "叉车作业区警示标识缺失",
    hazardSource: "排查发现",
    hazardLevel: "一般隐患",
    hazardType: "车辆伤害",
    hazardDesc: "叉车作业交叉路口缺少限速及警示标识",
    discoverDate: "2026-03-15 08:45:00",
    discoverPerson: "刘洋",
    discoverDept: "物流部",
    hazardStatus: HAZARD_STATUS.CLOSED,
    areaName: "堆场区-叉车通道",
    deptName: "物流部",
    riskPointCode: "FXD005",
    riskPointName: "叉车作业区",
    riskLevel: "黄色",
    controlMeasureCode: "",
    measureInvalid: false,
    isMajor: false,
    rectifyPerson: "陈静",
    rectifyDept: "物流部",
    rectifyDeadline: "2026-03-22",
    rectifyCompleteDate: "2026-03-20",
    overdueDays: 0,
    acceptPerson: "张伟",
    acceptDate: "2026-03-21",
    closeDate: "2026-03-22"
  },
  {
    hazardCode: "YH-2026-05-0010",
    hazardName: "高处作业平台护栏松动",
    hazardSource: "排查发现",
    hazardLevel: "一般隐患",
    hazardType: "高处坠落",
    hazardDesc: "3号检修平台西侧护栏固定螺栓松动",
    discoverDate: "2026-05-14 11:30:00",
    discoverPerson: "李强",
    discoverDept: "设备部",
    hazardStatus: HAZARD_STATUS.PENDING_EVAL,
    areaName: "动力车间-锅炉房",
    deptName: "设备部",
    riskPointCode: "FXD018",
    riskPointName: "锅炉房检修平台",
    riskLevel: "橙色",
    controlMeasureCode: "",
    measureInvalid: false,
    isMajor: false,
    rectifyPerson: "",
    rectifyDept: "",
    rectifyDeadline: "",
    overdueDays: 0,
    acceptPerson: "",
    acceptDate: "",
    closeDate: ""
  }
];

export const MOCK_HAZARD_STAT_SUMMARY = {
  total: 1017,
  overdue: 213,
  pendingRectify: 427,
  rectifying: 156,
  pendingAccept: 127,
  pendingReview: 45,
  closed: 49
};

export const MOCK_HAZARD_LIST = (function build() {
  const list = [];
  for (let i = 0; i < 30; i++) {
    const src = BASE[i % BASE.length];
    list.push({
      id: String(i + 1),
      ...src,
      hazardCode: `YH-2026-05-${String(i + 1).padStart(4, "0")}`,
      overdueDays:
        src.hazardStatus === HAZARD_STATUS.PENDING_RECTIFY && i % 3 === 0
          ? 2
          : src.overdueDays
    });
  }
  return list;
})();
