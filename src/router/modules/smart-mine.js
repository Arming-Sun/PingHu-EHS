import Layout from "@/layout";

export default {
  path: "/smart-mine",
  name: "SmartMine",
  component: Layout,
  meta: {
    title: "智慧矿山",
    icon: "el-icon-s-platform"
  },
  children: [
    {
      path: "production",
      name: "Production",
      component: () => import("@/views/smart-mine/production/index.vue"),
      meta: {
        title: "产量填报",
        icon: "el-icon-edit"
      }
    },
    {
      path: "safety-facility",
      name: "SafetyFacility",
      component: () => import("@/views/smart-mine/safety-facility/index.vue"),
      meta: {
        title: "安全设施管理",
        icon: "el-icon-warning"
      }
    },
    {
      path: "workticket",
      name: "MineWorkTicket",
      component: () => import("@/views/smart-mine/workticket/index.vue"),
      meta: {
        title: "矿山作业票",
        icon: "el-icon-tickets"
      }
    },
    {
      path: "safety-check",
      name: "SafetyCheck",
      component: () => import("@/views/smart-mine/safety-check/index.vue"),
      meta: {
        title: "安全检查记录",
        icon: "el-icon-document-checked"
      }
    },
    {
      path: "risk-map",
      name: "RiskMap",
      component: () => import("@/views/smart-mine/risk-map/index.vue"),
      meta: {
        title: "风险四色图绘制",
        icon: "el-icon-map-location"
      }
    }
  ]
};
