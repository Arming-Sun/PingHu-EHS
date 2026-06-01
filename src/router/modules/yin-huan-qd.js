import Layout from "@/layout";

export default {
  path: "/yin-huan-qd",
  component: Layout,
  redirect: "/yin-huan-qd/index",
  name: "YinHuanQD",
  meta: {
    title: "隐患清单",
    icon: "el-icon-warning"
  },
  children: [
    {
      path: "index",
      name: "YinHuanQDIndex",
      component: () => import("@/views/YinHuanQD/index.vue"),
      meta: {
        title: "隐患清单",
        icon: "el-icon-warning"
      }
    },
    {
      path: "register",
      name: "YinHuanRegister",
      component: () => import("@/views/YinHuanQD/register.vue"),
      meta: {
        title: "隐患登记",
        activeMenu: "/yin-huan-qd/index",
        hidden: true
      }
    },
    {
      path: "global-config",
      name: "GlobalConfig",
      component: () => import("@/views/YinHuanQD/global-config.vue"),
      meta: {
        title: "全局配置",
        icon: "el-icon-setting"
      }
    },
    {
      path: "work-task",
      name: "WorkTask",
      component: () => import("@/views/YinHuanQD/work-task.vue"),
      meta: {
        title: "作业任务",
        icon: "el-icon-document"
      }
    },
    {
      path: "work-task-app",
      name: "WorkTaskApp",
      component: () => import("@/views/YinHuanQD/work-task-app.vue"),
      meta: {
        title: "作业任务(APP)",
        icon: "el-icon-mobile-phone"
      }
    },
    {
      path: "detail/:id",
      name: "HazardDetail",
      component: () => import("@/views/YinHuanQD/detail.vue"),
      meta: {
        title: "隐患详情",
        activeMenu: "/yin-huan-qd/index",
        hidden: true
      }
    }
  ]
};
