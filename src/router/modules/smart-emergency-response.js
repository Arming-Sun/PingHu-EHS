import Layout from "@/layout";

export default {
  path: "/smart-emergency-response",
  component: Layout,
  redirect: "/smart-emergency-response/emergency-dashboard",
  name: "SmartEmergencyResponse",
  meta: {
    title: "应急管理",
    icon: "el-icon-first-aid-kit"
  },
  children: [
    {
      path: "emergency-dashboard",
      name: "EmergencyDashboard",
      component: () =>
        import(
          "@/views/Smart Emergency Response/emergency-management/emergency-dashboard/index.vue"
        ),
      meta: {
        title: "应急大屏",
        icon: "el-icon-monitor"
      }
    },
    {
      path: "emergency-event",
      name: "EmergencyEvent",
      component: () =>
        import(
          "@/views/Smart Emergency Response/emergency-management/emergency-event/index.vue"
        ),
      meta: {
        title: "应急事件",
        icon: "el-icon-warning-outline"
      }
    },
    {
      path: "emergency-plan",
      name: "EmergencyPlan",
      component: () =>
        import(
          "@/views/Smart Emergency Response/emergency-management/emergency-plan/index.vue"
        ),
      meta: {
        title: "应急预案",
        icon: "el-icon-document"
      }
    },
    {
      path: "emergency-supplies",
      name: "EmergencySupplies",
      component: () =>
        import(
          "@/views/Smart Emergency Response/emergency-management/emergency-supplies/index.vue"
        ),
      meta: {
        title: "应急物资",
        icon: "el-icon-box"
      }
    },
    {
      path: "emergency-personnel",
      name: "EmergencyPersonnel",
      component: () =>
        import(
          "@/views/Smart Emergency Response/emergency-management/emergency-personnel/index.vue"
        ),
      meta: {
        title: "应急人员",
        icon: "el-icon-user"
      }
    },
    {
      path: "emergency-rescue-team",
      name: "EmergencyRescueTeam",
      component: () =>
        import(
          "@/views/Smart Emergency Response/emergency-management/emergency-rescue-team/index.vue"
        ),
      meta: {
        title: "应急救援队伍",
        icon: "el-icon-s-custom"
      }
    },
    {
      path: "emergency-rescue-expert",
      name: "EmergencyRescueExpert",
      component: () =>
        import(
          "@/views/Smart Emergency Response/emergency-management/emergency-rescue-expert/index.vue"
        ),
      meta: {
        title: "应急救援专家",
        icon: "el-icon-s-check"
      }
    },
    {
      path: "fire-station-management",
      name: "FireStationManagement",
      component: () =>
        import(
          "@/views/Smart Emergency Response/emergency-management/fire-station-management/index.vue"
        ),
      meta: {
        title: "消防站管理",
        icon: "el-icon-office-building"
      }
    },
    {
      path: "emergency-duty",
      name: "EmergencyDuty",
      component: () =>
        import(
          "@/views/Smart Emergency Response/emergency-management/emergency-duty/index.vue"
        ),
      meta: {
        title: "应急值班",
        icon: "el-icon-date"
      }
    },
    {
      path: "basic-settings",
      name: "EmergencyBasicSettings",
      component: () =>
        import(
          "@/views/Smart Emergency Response/emergency-management/basic-settings/index.vue"
        ),
      meta: {
        title: "基础设置",
        icon: "el-icon-setting"
      }
    }
  ]
};
