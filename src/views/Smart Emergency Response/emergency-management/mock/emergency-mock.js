/**
 * 应急管理模块 Mock 数据（与 PRD 字段对齐，供演示）
 */

export const EVENT_LEVEL_OPTIONS = [
  { label: "一般", value: "一般" },
  { label: "较大", value: "较大" },
  { label: "重大", value: "重大" },
  { label: "特别重大", value: "特别重大" }
];

export const EVENT_STATUS_OPTIONS = [
  { label: "待处理", value: "待处理" },
  { label: "响应中", value: "响应中" },
  { label: "已消警", value: "已消警" },
  { label: "已关闭", value: "已关闭" }
];

export const EVENT_TYPES = [
  { label: "火灾", value: "火灾", code: "FIRE" },
  { label: "化学气体泄露", value: "化学气体泄露", code: "CHEMICAL_LEAK" },
  { label: "爆炸", value: "爆炸", code: "EXPLOSION" },
  { label: "设备故障", value: "设备故障", code: "EQUIPMENT_FAULT" },
  { label: "作业事故", value: "作业事故", code: "WORK_ACCIDENT" }
];

export const PLAN_TYPES = [
  { label: "综合应急预案", value: "综合应急预案", code: "COMPREHENSIVE" },
  { label: "现场处置预案", value: "现场处置预案", code: "SITE_DISPOSAL" },
  { label: "专项处置预案", value: "专项处置预案", code: "SPECIAL_DISPOSAL" }
];

export const MATERIAL_TYPE_OPTIONS = [
  { label: "个体防护装备", value: "个体防护装备" },
  { label: "生命救援类", value: "生命救援类" },
  { label: "动力照明类", value: "动力照明类" },
  { label: "通讯指挥类", value: "通讯指挥类" },
  { label: "医疗救护类", value: "医疗救护类" },
  { label: "其他类", value: "其他类" }
];

export const TEAM_TYPE_OPTIONS = [
  { label: "消防救援队", value: "消防救援队" },
  { label: "医疗救护队", value: "医疗救护队" },
  { label: "设备抢修队", value: "设备抢修队" },
  { label: "其他救援队", value: "其他救援队" }
];

export const EDUCATION_OPTIONS = [
  { label: "大专", value: "大专" },
  { label: "本科", value: "本科" },
  { label: "硕士", value: "硕士" },
  { label: "博士", value: "博士" }
];

export const SHIFT_TYPE_OPTIONS = [
  { label: "工作日", value: "工作日" },
  { label: "节假日", value: "节假日" }
];

/** Mock 应急人员（供下拉） */
export const MOCK_PERSONS = [
  {
    id: 1,
    personName: "张三",
    phone: "13800001001",
    positionRole: "处置人员",
    mainDuty: "现场指挥"
  },
  {
    id: 2,
    personName: "李四",
    phone: "13800001002",
    positionRole: "值班班长",
    mainDuty: "值班统筹"
  },
  {
    id: 3,
    personName: "王五",
    phone: "13800001003",
    positionRole: "队员",
    mainDuty: "现场处置"
  },
  {
    id: 4,
    personName: "赵六",
    phone: "13800001004",
    positionRole: "专家",
    mainDuty: "技术研判"
  }
];

/** Mock 物资站点 */
export const MOCK_MATERIAL_STATIONS = [
  {
    id: 1,
    stationCode: "ZD20260428001",
    stationName: "园区仓库A",
    latitude: 22.5431,
    longitude: 114.0579,
    leaderName: "张三",
    phone: "13800001001",
    createTime: "2026-04-01 10:00:00"
  },
  {
    id: 2,
    stationCode: "ZD20260428002",
    stationName: "应急物资库",
    latitude: 22.55,
    longitude: 114.06,
    leaderName: "李四",
    phone: "13800001002",
    createTime: "2026-04-05 14:20:00"
  }
];

/** Mock 值班岗亭 */
export const MOCK_DUTY_POSTS = [
  {
    id: 1,
    postName: "东门岗亭",
    latitude: 22.54,
    longitude: 114.055,
    phone: "0755-88880001"
  },
  {
    id: 2,
    postName: "指挥中心岗亭",
    latitude: 22.548,
    longitude: 114.062,
    phone: "0755-88880002"
  }
];

/** Mock 班次 */
export const MOCK_SHIFTS = [
  {
    id: 1,
    shiftName: "白班",
    shiftType: "工作日",
    startTime: "09:00",
    endTime: "18:00",
    timeRange: "09:00-18:00"
  },
  {
    id: 2,
    shiftName: "夜班",
    shiftType: "工作日",
    startTime: "18:00",
    endTime: "09:00",
    timeRange: "18:00-次日09:00"
  }
];

/** 大屏地图点位 Mock */
export const MOCK_MAP_MARKERS = {
  material: [
    {
      id: 1,
      markerType: "物资站",
      markerName: "园区仓库A",
      latitude: 22.5431,
      longitude: 114.0579,
      contact: "张三",
      phone: "13800001001"
    }
  ],
  fire: [
    {
      id: 1,
      markerType: "消防站",
      markerName: "福田消防站",
      latitude: 22.538,
      longitude: 114.05,
      contact: "李队长",
      phone: "13900002001"
    }
  ],
  shelter: [],
  team: [
    {
      id: 1,
      markerType: "救援队伍",
      markerName: "蓝天救援一队",
      latitude: 22.545,
      longitude: 114.058,
      contact: "队长张三",
      phone: "13800001001"
    }
  ],
  post: [
    {
      id: 1,
      markerType: "值班岗亭",
      markerName: "东门岗亭",
      latitude: 22.54,
      longitude: 114.055,
      contact: "值班员",
      phone: "0755-88880001"
    }
  ]
};

export function genEventCode() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}${String(d.getDate()).padStart(2, "0")}`;
  const seq = String(Math.floor(Math.random() * 900000) + 100000);
  return `EJ${ymd}${seq}`;
}

export function genPlanCode() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}${String(d.getDate()).padStart(2, "0")}`;
  const seq = String(Math.floor(Math.random() * 900) + 100);
  return `YA${ymd}${seq}`;
}

/** Mock 应急事件列表（演示） */
export const MOCK_EVENTS = [
  {
    id: 1,
    eventCode: "EJ20260428000001",
    eventName: "仓储区烟感告警",
    eventType: "火灾",
    eventDescription: "疑似明火烟雾",
    eventTime: "2026-04-28 09:30:00",
    latitude: 22.5431,
    longitude: 114.0579,
    locationDesc: "A栋3层仓库",
    reportTime: "2026-04-28 09:31:00",
    reporter: "张三",
    eventLevel: "一般",
    eventStatus: "待处理",
    alarmTime: "",
    closeTime: ""
  },
  {
    id: 2,
    eventCode: "EJ20260428000002",
    eventName: "危化品泄漏演练",
    eventType: "化学气体泄露",
    eventDescription: "演练事件",
    eventTime: "2026-04-28 10:00:00",
    latitude: 22.55,
    longitude: 114.06,
    locationDesc: "罐区东侧",
    reportTime: "2026-04-28 10:01:00",
    reporter: "李四",
    eventLevel: "较大",
    eventStatus: "响应中",
    alarmTime: "",
    closeTime: ""
  }
];

/** Mock 预案 */
export const MOCK_PLANS = [
  {
    id: 1,
    planCode: "YA20260428001",
    planName: "火灾应急响应预案A",
    planType: "综合应急预案",
    planDesc: "适用于厂区火灾类事件",
    responsiblePerson: "张三",
    status: "启动",
    createTime: "2026-04-01 08:00:00",
    updateTime: "2026-04-20 10:00:00",
    tasks: [
      {
        taskName: "通知应急指挥中心",
        handlerName: "张三",
        orderType: "ORDERED",
        taskDesc: "电话通知"
      },
      {
        taskName: "启动应急广播",
        handlerName: "李四",
        orderType: "ORDERED",
        taskDesc: ""
      }
    ],
    reviewRecords: []
  },
  {
    id: 2,
    planCode: "YA20260428002",
    planName: "危化品泄漏专项预案",
    planType: "专项处置预案",
    planDesc: "危化品泄漏处置",
    responsiblePerson: "李四",
    status: "禁用",
    createTime: "2026-04-10 09:00:00",
    updateTime: "2026-04-15 11:00:00",
    tasks: [],
    reviewRecords: [
      {
        reviewers: "王五,赵六",
        reviewTime: "2026-04-16 10:00:00",
        reviewPurpose: "年度评审",
        reviewDecision: "补充物资条款"
      }
    ]
  }
];

/** Mock 应急物资 */
export const MOCK_MATERIALS = [
  {
    id: 1,
    materialCode: "WZ20260428001",
    materialName: "抗溶性泡沫灭火剂",
    materialType: "动力照明类",
    stationName: "园区仓库A",
    quantity: 10,
    leaderName: "张三",
    phone: "13800001001"
  },
  {
    id: 2,
    materialCode: "WZ20260428002",
    materialName: "防化服",
    materialType: "个体防护装备",
    stationName: "应急物资库",
    quantity: 20,
    leaderName: "李四",
    phone: "13800001002"
  }
];

/** Mock 应急人员列表（界面列表专用，与 MOCK_PERSONS 同步扩展） */
export const MOCK_PERSONNEL_ROWS = JSON.parse(JSON.stringify(MOCK_PERSONS)).map(
  (p, i) => ({
    ...p,
    id: p.id || i + 1
  })
);

/** Mock 救援队伍 */
export const MOCK_TEAMS = [
  {
    id: 1,
    teamName: "蓝天救援一队",
    teamType: "消防救援队",
    memberCount: 3,
    leaderName: "张三",
    leaderPhone: "13800001001",
    longitude: 114.0579,
    latitude: 22.5431,
    members: [
      {
        memberName: "张三",
        position: "队长",
        memberPhone: "13800001001",
        dutyDesc: "指挥",
        isLeader: true
      },
      {
        memberName: "李四",
        position: "副队长",
        memberPhone: "13800001002",
        dutyDesc: "协助",
        isLeader: false
      }
    ]
  }
];

/** Mock 专家 */
export const MOCK_EXPERTS = [
  {
    id: 1,
    expertName: "张教授",
    phone: "13800003001",
    longitude: 114.06,
    latitude: 22.54,
    education: "博士",
    specialty: "化工安全",
    certName: "高级工程师",
    certUrl: ""
  }
];

/** Mock 消防站 */
export const MOCK_FIRE_STATIONS = [
  {
    id: 1,
    stationName: "福田消防站",
    longitude: 114.05,
    latitude: 22.538,
    contact: "张三",
    phone: "13900002001",
    equipments: [
      { equipmentName: "消防水带", quantity: 20, status: "可用" },
      { equipmentName: "灭火器", quantity: 50, status: "可用" }
    ]
  }
];

/** Mock 值班小组 */
export const MOCK_DUTY_GROUPS = [
  {
    id: 1,
    groupName: "第一小组",
    postName: "东门岗亭",
    shiftName: "白班",
    leaderName: "张三",
    memberCount: 5
  }
];

/** Mock 值班表 */
export const MOCK_DUTY_SCHEDULE = [
  {
    id: 1,
    groupName: "第一小组",
    leaderLine: "张三 13800001001",
    deputyLines: ["李四 139xxxx", "王五 137xxxx"],
    shiftName: "白班",
    shiftType: "工作日",
    dutyRange: "09:00-18:00",
    dutyState: "值班中",
    checkDisplay: "5人 / 1人"
  }
];

/** Mock 事件类型配置 */
export const MOCK_EVENT_TYPES_CFG = EVENT_TYPES.map((t, i) => ({
  id: i + 1,
  typeName: t.label,
  typeCode: t.code,
  status: 1,
  sortOrder: i + 1
}));

export function genMaterialCode() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}${String(d.getDate()).padStart(2, "0")}`;
  const seq = String(Math.floor(Math.random() * 900) + 100);
  return `WZ${ymd}${seq}`;
}
