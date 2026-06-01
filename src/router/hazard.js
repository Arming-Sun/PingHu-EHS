// 隐患排查管理路由配置
export default [
  {
    path: "/emergency/hazard",
    name: "hazardIndex",
    component: () => import("@/views/emergency/hazard/index"),
    meta: {
      title: "隐患排查管理"
    }
  },
  {
    path: "/emergency/hazard/list",
    name: "hazardList",
    component: () => import("@/views/emergency/hazard/list/index"),
    meta: {
      title: "隐患列表"
    }
  },
  {
    path: "/emergency/hazard/register",
    name: "hazardRegister",
    component: () => import("@/views/emergency/hazard/register/index"),
    meta: {
      title: "隐患登记"
    }
  },
  {
    path: "/emergency/hazard/rectify",
    name: "hazardRectify",
    component: () => import("@/views/emergency/hazard/rectify/index"),
    meta: {
      title: "隐患整改"
    }
  },
  {
    path: "/emergency/hazard/review",
    name: "hazardReview",
    component: () => import("@/views/emergency/hazard/review/index"),
    meta: {
      title: "隐患复查"
    }
  },
  {
    path: "/emergency/hazard/verification",
    name: "hazardVerification",
    component: () => import("@/views/emergency/hazard/verification/index"),
    meta: {
      title: "隐患核销"
    }
  },
  {
    path: "/emergency/hazard/detail",
    name: "hazardDetail",
    component: () => import("@/views/emergency/hazard/detail/index"),
    meta: {
      title: "隐患详情"
    }
  },
  // 新增统计分析相关路由
  {
    path: "/emergency/hazard/statistics",
    name: "hazardStatistics",
    component: () => import("@/views/emergency/hazard/statistics/index"),
    meta: {
      title: "隐患数据分析"
    }
  },
  {
    path: "/emergency/hazard/statistics/analysis",
    name: "hazardCaseAnalysis",
    component: () => import("@/views/emergency/hazard/statistics/analysis"),
    meta: {
      title: "隐患案例分析"
    }
  }
];
