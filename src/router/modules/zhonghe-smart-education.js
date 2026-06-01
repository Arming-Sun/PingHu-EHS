import Layout from "@/layout";

export default {
  path: "/zhonghe-smart-education",
  component: Layout,
  redirect: "/zhonghe-smart-education/admin-management/index",
  name: "ZhongheSmartEducation",
  meta: {
    title: "众和智慧教育培训系统",
    icon: "el-icon-school"
  },
  children: [
    // 后台管理端路由
    {
      path: "admin-management",
      name: "AdminManagement",
      component: Layout,
      redirect: "/zhonghe-smart-education/admin-management/index",
      meta: {
        title: "众和智慧安全培训管理",
        icon: "el-icon-setting"
      },
      children: [
        {
          path: "index",
          name: "AdminManagementIndex",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/index.vue"
            ),
          meta: {
            title: "管理首页"
          }
        },
        {
          path: "target-question",
          name: "TargetQuestion",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/target-question.vue"
            ),
          meta: {
            title: "目标问题库"
          }
        },
        {
          path: "position-course",
          name: "PositionCourse",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/position-course.vue"
            ),
          meta: {
            title: "岗位课程"
          }
        },
        {
          path: "live-course",
          name: "LiveCourseManagement",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/live-course.vue"
            ),
          meta: {
            title: "直播课程"
          }
        },
        {
          path: "special-course",
          name: "SpecialCourse",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/special-course.vue"
            ),
          meta: {
            title: "专项课程"
          }
        },
        {
          path: "courseware-library",
          name: "CoursewareLibrary",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/courseware-library.vue"
            ),
          meta: {
            title: "课件库"
          }
        },
        {
          path: "special-exam",
          name: "SpecialExam",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/special-exam.vue"
            ),
          meta: {
            title: "专项考试"
          }
        },
        {
          path: "exam-paper-library",
          name: "ExamPaperLibrary",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/exam-paper-library.vue"
            ),
          meta: {
            title: "试卷库"
          }
        },
        {
          path: "question-bank",
          name: "QuestionBankManagement",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/question-bank.vue"
            ),
          meta: {
            title: "题库管理"
          }
        },
        {
          path: "knowledge-base",
          name: "KnowledgeBase",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/knowledge-base.vue"
            ),
          meta: {
            title: "知识库管理"
          }
        },
        {
          path: "safety-culture",
          name: "SafetyCulture",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/safety-culture.vue"
            ),
          meta: {
            title: "安全文化管理"
          }
        },
        {
          path: "points-management",
          name: "PointsManagement",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/points-management.vue"
            ),
          meta: {
            title: "积分管理"
          }
        },
        {
          path: "data-report",
          name: "DataReport",
          component: () =>
            import(
              "@/views/Zhonghe Smart Education/admin-management/data-report.vue"
            ),
          meta: {
            title: "数据报表"
          }
        }
      ]
    }
  ]
};
