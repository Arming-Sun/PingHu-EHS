export default {
  path: "safety-letter",
  name: "SafetyLetter",
  component: () => import("@/views/team/safety-letter/index.vue"),
  meta: {
    title: "人员安全责任书"
  },
  children: [
    {
      path: "sign/:id",
      name: "SafetyLetterSign",
      component: () => import("@/views/team/safety-letter/sign.vue"),
      meta: {
        title: "签署安全责任书"
      }
    }
  ]
};
