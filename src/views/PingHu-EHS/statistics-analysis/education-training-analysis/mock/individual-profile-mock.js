import { TRAINING_LIST } from "./education-training-analysis-mock";

/** 安全水平样式 */
export const SAFETY_LEVEL_STYLE = {
  优秀: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  良好: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" },
  一般: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  待提升: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" }
};

/**
 * 获取安全水平标签样式
 * @param {string} level - 安全水平
 */
export function getSafetyLevelStyle(level) {
  const style = SAFETY_LEVEL_STYLE[level];
  if (!style) {
    return {};
  }
  return {
    color: style.color,
    backgroundColor: style.bg,
    borderColor: style.border
  };
}

/** 培训通过结果样式 */
export const PASS_RESULT_STYLE = {
  通过: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  未通过: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  免考: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" }
};

/**
 * 获取培训通过结果样式
 * @param {string} result - 通过结果
 */
export function getPassResultStyle(result) {
  const style = PASS_RESULT_STYLE[result];
  if (!style) {
    return {};
  }
  return {
    color: style.color,
    backgroundColor: style.bg,
    borderColor: style.border
  };
}

/** 人员扩展信息 */
const PROFILE_EXTEND_MAP = {
  1: {
    enterprise: "东坑净化厂",
    safetyLevel: "优秀",
    evaluationSuggestion:
      "该员工本年度培训参与积极，考试通过率100%，建议继续保持并参与高级安全技能培训。",
    totalClassHours: 26,
    trainingTasks: [
      {
        id: "tt-1",
        taskName: "2026年度入场安全教育培训",
        trainingTime: "2026-01-15 09:00:00",
        duration: 120,
        implementer: "安全管理部-王芳",
        signInTime: "2026-01-15 08:55:32",
        hasExam: true,
        examScore: 92,
        passResult: "通过"
      },
      {
        id: "tt-2",
        taskName: "电气作业安全专项培训",
        trainingTime: "2026-02-20 14:00:00",
        duration: 90,
        implementer: "设备保障部-李强",
        signInTime: "2026-02-20 13:58:10",
        hasExam: true,
        examScore: 88,
        passResult: "通过"
      },
      {
        id: "tt-3",
        taskName: "叉车操作安全再培训",
        trainingTime: "2026-03-10 10:00:00",
        duration: 60,
        implementer: "外包服务商-张教练",
        signInTime: "2026-03-10 09:52:45",
        hasExam: true,
        examScore: 95,
        passResult: "通过"
      },
      {
        id: "tt-4",
        taskName: "春季消防应急演练培训",
        trainingTime: "2026-04-05 15:30:00",
        duration: 45,
        implementer: "安全生产管理部-陈卫东",
        signInTime: "2026-04-05 15:28:00",
        hasExam: false,
        examScore: "--",
        passResult: "免考"
      }
    ]
  },
  2: {
    enterprise: "延长气田采气六厂",
    safetyLevel: "待提升",
    evaluationSuggestion:
      "该员工本年度尚未参加任何培训，建议尽快安排入场安全教育培训并纳入重点跟踪名单。",
    totalClassHours: 0,
    trainingTasks: []
  },
  3: {
    enterprise: "东坑净化厂",
    safetyLevel: "良好",
    evaluationSuggestion: "培训完成情况良好，建议加强应急演练类培训参与。",
    totalClassHours: 3,
    trainingTasks: [
      {
        id: "tt-1",
        taskName: "班组长安全管理培训",
        trainingTime: "2026-02-08 09:00:00",
        duration: 180,
        implementer: "安全管理部-王芳",
        signInTime: "2026-02-08 08:50:20",
        hasExam: true,
        examScore: 85,
        passResult: "通过"
      }
    ]
  },
  8: {
    enterprise: "延长气田采气三厂",
    safetyLevel: "优秀",
    evaluationSuggestion:
      "消气防专业技能培训完成度高，建议作为班组安全培训示范人员。",
    totalClassHours: 42,
    trainingTasks: [
      {
        id: "tt-1",
        taskName: "消气防专业技能培训",
        trainingTime: "2026-01-20 08:30:00",
        duration: 240,
        implementer: "消气防队-刘队长",
        signInTime: "2026-01-20 08:25:00",
        hasExam: true,
        examScore: 96,
        passResult: "通过"
      },
      {
        id: "tt-2",
        taskName: "危险化学品应急处置培训",
        trainingTime: "2026-03-15 14:00:00",
        duration: 120,
        implementer: "安全生产管理部-李明华",
        signInTime: "2026-03-15 13:55:30",
        hasExam: true,
        examScore: 90,
        passResult: "通过"
      }
    ]
  }
};

/**
 * 根据员工 ID 获取一人一档详情
 * @param {string} id - 员工记录 ID
 */
export function getIndividualProfileById(id) {
  const base = TRAINING_LIST.find(item => String(item.id) === String(id));
  if (!base) {
    return null;
  }
  const extend = PROFILE_EXTEND_MAP[id] || {};
  const trainingTasks = extend.trainingTasks || buildDefaultTasks(base);
  const totalClassHours =
    extend.totalClassHours != null
      ? extend.totalClassHours
      : trainingTasks
          .reduce((sum, t) => sum + (t.duration || 0) / 60, 0)
          .toFixed(1);
  return {
    id: base.id,
    name: base.employeeName,
    enterprise: extend.enterprise || base.unitName,
    department: base.department,
    position: base.position,
    employeeCategory: base.employeeCategory,
    safetyLevel:
      extend.safetyLevel || (base.examPassedCount > 0 ? "良好" : "一般"),
    evaluationSuggestion:
      extend.evaluationSuggestion ||
      `该员工计划学时${base.plannedHours}学时，已完成培训${base.totalDuration}分钟，请结合岗位风险持续跟进培训完成情况。`,
    stat: {
      totalClassHours: Number(totalClassHours),
      signInCount: base.signInCount,
      passCount: base.examPassedCount
    },
    trainingTasks
  };
}

/**
 * 构建默认培训任务列表
 * @param {Object} base - 基础员工信息
 */
function buildDefaultTasks(base) {
  if (!base.signInCount) {
    return [];
  }
  return [
    {
      id: "tt-default-1",
      taskName: "岗位安全教育培训",
      trainingTime: "2026-03-01 09:00:00",
      duration: 90,
      implementer: "安全管理部",
      signInTime: "2026-03-01 08:58:00",
      hasExam: true,
      examScore: 80,
      passResult: "通过"
    }
  ];
}
