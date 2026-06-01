export default {
  path: "/maoshihua",
  component: () => import("@/layout"),
  redirect: "/maoshihua/refining-dashboard",
  name: "Maoshihua",
  meta: {
    title: "茂石化项目",
    icon: "el-icon-s-platform"
  },
  children: [
    {
      path: "refining-dashboard",
      name: "RefiningDashboard",
      component: () => import("@/views/maoshihua/refining-dashboard/index.vue"),
      meta: {
        title: "炼油生产操作岗工作台",
        icon: "el-icon-monitor"
      }
    },
    {
      path: "hazardous-materials",
      name: "HazardousMaterials",
      component: () =>
        import("@/views/maoshihua/hazardous-materials/index.vue"),
      meta: {
        title: "危险物质管理",
        icon: "el-icon-warning"
      }
    },
    {
      path: "production-units",
      name: "ProductionUnits",
      component: () => import("@/views/maoshihua/production-units/index.vue"),
      meta: {
        title: "生产装置管理",
        icon: "el-icon-s-platform"
      }
    },
    {
      path: "process-info",
      name: "ProcessInfo",
      component: () => import("@/views/maoshihua/process-info/index.vue"),
      meta: {
        title: "工艺信息管理",
        icon: "el-icon-s-operation"
      }
    },
    {
      path: "equipment-maintenance",
      name: "EquipmentMaintenance",
      component: () =>
        import("@/views/maoshihua/equipment-maintenance/index.vue"),
      meta: {
        title: "设备运维检修岗工作台",
        icon: "el-icon-s-tools"
      }
    },
    {
      path: "safety-env-management",
      name: "SafetyEnvManagement",
      component: () =>
        import("@/views/maoshihua/safety-env-management/index.vue"),
      meta: {
        title: "安全环保管理岗工作台",
        icon: "el-icon-warning-outline"
      },
      children: [
        {
          path: "safety-monitoring",
          name: "SafetyMonitoring",
          component: () =>
            import(
              "@/views/maoshihua/safety-env-management/safety-monitoring/index.vue"
            ),
          meta: {
            title: "安全监控",
            icon: "el-icon-video-camera"
          }
        },
        {
          path: "env-data",
          name: "EnvData",
          component: () =>
            import(
              "@/views/maoshihua/safety-env-management/env-data/index.vue"
            ),
          meta: {
            title: "环保数据管理",
            icon: "el-icon-data-line"
          }
        },
        {
          path: "work-ticket",
          name: "WorkTicket",
          component: () =>
            import(
              "@/views/maoshihua/safety-env-management/work-ticket/index.vue"
            ),
          meta: {
            title: "作业票管理",
            icon: "el-icon-tickets"
          }
        },
        {
          path: "double-prevention",
          name: "DoublePrevention",
          component: () =>
            import(
              "@/views/maoshihua/safety-env-management/double-prevention/index.vue"
            ),
          meta: {
            title: "双重预防机制",
            icon: "el-icon-umbrella"
          }
        },
        {
          path: "hazard-source",
          name: "HazardSource",
          component: () =>
            import(
              "@/views/maoshihua/safety-env-management/hazard-source/index.vue"
            ),
          meta: {
            title: "重大危险源管理",
            icon: "el-icon-warning"
          }
        }
      ]
    },
    {
      path: "tank-info",
      name: "TankInfo",
      component: () => import("@/views/maoshihua/tank-info/index.vue"),
      meta: {
        title: "储罐基本信息",
        icon: "el-icon-oil-can"
      }
    },
    {
      path: "warehouse-info",
      name: "WarehouseInfo",
      component: () => import("@/views/maoshihua/warehouse-info/index.vue"),
      meta: {
        title: "库房基本信息",
        icon: "el-icon-office-building"
      }
    },
    {
      path: "loading-area",
      name: "LoadingArea",
      component: () => import("@/views/maoshihua/loading-area/index.vue"),
      meta: {
        title: "危化品装卸区管理",
        icon: "el-icon-warning-outline"
      }
    },
    {
      path: "sales-marketing",
      name: "SalesMarketing",
      component: () => import("@/views/maoshihua/sales-marketing/index.vue"),
      meta: {
        title: "销售营销岗工作台",
        icon: "el-icon-s-marketing"
      },
      children: [
        {
          path: "customer-center",
          name: "CustomerCenter",
          component: () =>
            import(
              "@/views/maoshihua/sales-marketing/customer-center/index.vue"
            ),
          meta: {
            title: "客户管理中心",
            icon: "el-icon-user"
          }
        },
        {
          path: "order-management",
          name: "OrderManagement",
          component: () =>
            import(
              "@/views/maoshihua/sales-marketing/order-management/index.vue"
            ),
          meta: {
            title: "订单管理",
            icon: "el-icon-s-order"
          }
        },
        {
          path: "inventory-delivery",
          name: "InventoryDelivery",
          component: () =>
            import(
              "@/views/maoshihua/sales-marketing/inventory-delivery/index.vue"
            ),
          meta: {
            title: "库存与配送",
            icon: "el-icon-truck"
          }
        },
        {
          path: "sales-analysis",
          name: "SalesAnalysis",
          component: () =>
            import(
              "@/views/maoshihua/sales-marketing/sales-analysis/index.vue"
            ),
          meta: {
            title: "销售分析",
            icon: "el-icon-data-analysis"
          }
        },
        {
          path: "culture-building",
          name: "CultureBuilding",
          component: () =>
            import(
              "@/views/maoshihua/sales-marketing/culture-building/index.vue"
            ),
          meta: {
            title: "文化建设",
            icon: "el-icon-trophy"
          }
        }
      ]
    }
  ]
};
