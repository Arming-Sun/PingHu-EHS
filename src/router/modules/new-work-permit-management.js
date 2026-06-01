import Layout from "@/layout";

export default {
  path: "/new-work-permit-management",
  component: Layout,
  redirect: "/new-work-permit-management/index",
  name: "NewWorkPermitManagement",
  meta: {
    title: "新作业票管理",
    icon: "el-icon-document"
  },
  children: [
    {
      path: "index",
      name: "NewWorkPermitManagementIndex",
      component: () =>
        import("@/views/New Work Permit Management System/index.vue"),
      meta: {
        title: "新作业票管理",
        icon: "el-icon-document"
      }
    }
  ]
};
