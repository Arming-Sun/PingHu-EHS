export default {
  path: "/job-transfer",
  name: "JobTransfer",
  component: () => import("@/layout"),
  meta: {
    title: "转岗管理",
    icon: "el-icon-refresh",
    group: "main"
  },
  redirect: "/job-transfer/transfer-application",
  children: [
    {
      path: "transfer-application",
      name: "TransferApplication",
      component: () =>
        import("@/views/job-transfer/transfer-application/index"),
      meta: {
        title: "转岗申请",
        icon: "el-icon-edit-outline"
      }
    },
    {
      path: "transfer-application/detail",
      name: "TransferApplicationDetail",
      component: () =>
        import("@/views/job-transfer/transfer-application/detail"),
      meta: {
        title: "转岗申请详情",
        icon: "el-icon-document",
        activeMenu: "/job-transfer/transfer-application",
        hidden: true
      }
    },
    {
      path: "transfer-approval",
      name: "TransferApproval",
      component: () => import("@/views/job-transfer/transfer-approval/index"),
      meta: {
        title: "转岗审批",
        icon: "el-icon-check"
      }
    },
    {
      path: "transfer-approval/detail",
      name: "TransferApprovalDetail",
      component: () => import("@/views/job-transfer/transfer-approval/detail"),
      meta: {
        title: "转岗审批详情",
        icon: "el-icon-document",
        activeMenu: "/job-transfer/transfer-approval",
        hidden: true
      }
    }
  ]
};
