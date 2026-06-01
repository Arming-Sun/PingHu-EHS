import {
  getRectificationById,
  loadRectificationList,
  saveRectificationList,
  checkOverdue,
  syncOverdueStatus
} from "./rectification-measures-mock";

const DETAIL_EXTEND_MAP = {
  "rm-001": {
    progressRecords: [
      {
        id: "pr-1",
        updateTime: "2026-05-12 09:30:00",
        operator: "张建国",
        progressDesc: "完成园区12台叉车倒车声光报警安装调试",
        attachments: [
          { name: "叉车报警安装照片1.jpg" },
          { name: "叉车报警安装照片2.jpg" }
        ]
      },
      {
        id: "pr-2",
        updateTime: "2026-05-18 14:20:00",
        operator: "张建国",
        progressDesc: "装卸区人车分流警示标识及物理隔离栏已设置完成",
        attachments: [{ name: "隔离栏设置照片.jpg" }]
      }
    ],
    acceptanceInfo: null,
    supervisionRecords: []
  },
  "rm-002": {
    progressRecords: [
      {
        id: "pr-1",
        updateTime: "2026-05-08 10:00:00",
        operator: "王志强",
        progressDesc: "完成配电室老化电缆更换及端子修复",
        attachments: [{ name: "电缆更换照片.jpg" }]
      },
      {
        id: "pr-2",
        updateTime: "2026-05-15 16:40:00",
        operator: "王志强",
        progressDesc: "温度监测与烟雾报警联动装置安装调试完成",
        attachments: [{ name: "监测装置调试记录.pdf" }]
      }
    ],
    acceptanceInfo: {
      acceptor: "陈卫东",
      acceptResult: "通过",
      acceptTime: "2026-05-18 11:00:00",
      acceptOpinion: "整改措施落实到位，现场核查合格，同意闭环。"
    },
    supervisionRecords: []
  },
  "rm-003": {
    progressRecords: [
      {
        id: "pr-1",
        updateTime: "2026-05-20 09:15:00",
        operator: "赵磊",
        progressDesc: "全区货架稳固性排查完成，问题货架已全部加固",
        attachments: [{ name: "货架加固照片.jpg" }]
      },
      {
        id: "pr-2",
        updateTime: "2026-05-23 15:30:00",
        operator: "赵磊",
        progressDesc: "货物堆放限高线划定完成，已提交验收申请",
        attachments: [{ name: "限高标识照片.jpg" }]
      }
    ],
    acceptanceInfo: null,
    supervisionRecords: []
  },
  "rm-004": {
    progressRecords: [
      {
        id: "pr-1",
        updateTime: "2026-05-08 11:00:00",
        operator: "张建国",
        progressDesc: "高处作业区域安全带挂点增设完成50%",
        attachments: [{ name: "挂点施工照片.jpg" }]
      }
    ],
    acceptanceInfo: null,
    supervisionRecords: [
      {
        id: "sv-1",
        warnLevel: "黄色预警",
        notifyTime: "2026-05-11 09:00:00",
        notifyTarget: "张建国（责任人）",
        content: "整改任务临近期限，请加快整改进度并及时更新。"
      },
      {
        id: "sv-2",
        warnLevel: "橙色预警",
        notifyTime: "2026-05-12 09:00:00",
        notifyTarget: "张建国（责任人）、设备保障部负责人",
        content: "整改任务已超期，请立即组织整改并说明原因。"
      },
      {
        id: "sv-3",
        warnLevel: "红色预警",
        notifyTime: "2026-05-15 09:00:00",
        notifyTarget: "张建国（责任人）、设备保障部负责人、安全生产管理部",
        content: "整改任务严重超期，已升级至管理层督办，请每日报送整改进展。"
      }
    ]
  }
};

/**
 * 根据 ID 获取整改措施详情
 * @param {string} id - 整改措施 ID
 */
export function getRectificationDetailById(id) {
  let item = getRectificationById(id);
  if (!item) {
    return null;
  }
  item = syncOverdueStatus({ ...item });
  const extend = DETAIL_EXTEND_MAP[id] || {
    progressRecords: [],
    acceptanceInfo: null,
    supervisionRecords: []
  };
  const isOverdue = checkOverdue(item);
  return {
    ...item,
    measureCode: `ZG-2026-${String(id)
      .replace("rm-", "")
      .padStart(4, "0")}`,
    dutyUnit: item.dutyDept || item.dutyUnit,
    isOverdue,
    progressRecords: item.progressRecords || extend.progressRecords || [],
    acceptanceInfo: item.acceptanceInfo || extend.acceptanceInfo,
    supervisionRecords:
      isOverdue || item.rectifyStatus === "已超期"
        ? item.supervisionRecords || extend.supervisionRecords || []
        : item.supervisionRecords || extend.supervisionRecords || [],
    relatedReport: {
      reportId: item.relatedReportId || "",
      reportCode: item.relatedReportCode || "--",
      eventName: item.eventName,
      orgName: item.orgName,
      eventType:
        item.eventType ||
        (String(item.relatedReportCode || "").startsWith("WS")
          ? "未遂事件"
          : "安全生产事故"),
      occurTime: item.occurTime || "2026-05-08 14:30:00"
    }
  };
}

/**
 * 更新整改进度
 * @param {string} id - 整改措施 ID
 * @param {Object} payload - 进度数据
 */
export function updateRectificationProgress(id, payload) {
  const list = loadRectificationList();
  const idx = list.findIndex(item => String(item.id) === String(id));
  if (idx < 0) {
    return false;
  }
  const row = list[idx];
  const extend = DETAIL_EXTEND_MAP[id] || { progressRecords: [] };
  const records = row.progressRecords || extend.progressRecords || [];
  const newRecord = {
    id: `pr-${Date.now()}`,
    updateTime: formatNowTime(),
    operator: row.dutyPerson || "当前用户",
    progressDesc: payload.progressDesc,
    attachments: (payload.attachments || []).map(name => ({ name }))
  };
  const nextRecords = [...records, newRecord];
  let nextStatus = row.rectifyStatus;
  let completeStatus = row.completeStatus || "进行中";
  if (payload.submitAccept) {
    nextStatus = "待验收";
    completeStatus = "待验收";
  } else if (nextStatus === "待整改" || nextStatus === "已超期") {
    nextStatus = "整改中";
    completeStatus = "进行中";
  }
  list[idx] = {
    ...row,
    currentProgress: payload.progressDesc,
    completeStatus,
    rectifyStatus: nextStatus,
    progressRecords: nextRecords
  };
  saveRectificationList(list);
  DETAIL_EXTEND_MAP[id] = {
    ...(DETAIL_EXTEND_MAP[id] || {}),
    progressRecords: nextRecords
  };
  return true;
}

/**
 * 提交整改验收
 * @param {string} id - 整改措施 ID
 * @param {Object} payload - 验收数据
 */
export function submitRectificationAcceptance(id, payload) {
  const list = loadRectificationList();
  const idx = list.findIndex(item => String(item.id) === String(id));
  if (idx < 0) {
    return false;
  }
  const row = list[idx];
  if (payload.result === "pass") {
    list[idx] = {
      ...row,
      rectifyStatus: "已完成",
      completeStatus: "已完成",
      completeTime: formatNowTime().split(" ")[0],
      acceptanceInfo: {
        acceptor: row.acceptPerson || "验收人",
        acceptResult: "通过",
        acceptTime: formatNowTime(),
        acceptOpinion: payload.remark || "验收通过，同意闭环。"
      }
    };
  } else {
    list[idx] = {
      ...row,
      rectifyStatus: "整改中",
      completeStatus: "进行中",
      acceptanceInfo: {
        acceptor: row.acceptPerson || "验收人",
        acceptResult: "不通过",
        acceptTime: formatNowTime(),
        acceptOpinion: payload.remark
      }
    };
  }
  saveRectificationList(list);
  return true;
}

/**
 * 格式化当前时间
 */
function formatNowTime() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  return `${y}-${m}-${day} ${h}:${min}:${s}`;
}
