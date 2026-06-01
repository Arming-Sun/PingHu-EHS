export default {
  path: "/canvas-board",
  name: "CanvasBoard",
  component: () => import("@/layout"),
  meta: {
    title: "画板",
    icon: "el-icon-edit",
    group: "main"
  },
  children: [
    {
      path: "index",
      name: "CanvasBoardIndex",
      component: () => import("@/views/canvas-board"),
      meta: {
        title: "画板",
        icon: "el-icon-edit"
      }
    }
  ]
};
