import Layout from "@/layout";

export default {
  path: "/education-training",
  component: Layout,
  redirect: "/education-training/target-question-list",
  name: "EducationTraining",
  meta: {
    title: "培训考试管理",
    icon: "el-icon-reading",
    menuGroups: [
      {
        title: "课程管理",
        icon: "el-icon-notebook-2",
        paths: ["position-course", "special-course"]
      },
      {
        title: "考试管理",
        icon: "el-icon-edit-outline",
        paths: ["special-exam", "exam-paper-library"]
      }
    ]
  },
  children: [
    {
      path: "target-question-list",
      name: "TargetQuestionList",
      component: () =>
        import("@/views/ZH-Educationg-training-platform/index.vue"),
      meta: {
        title: "目标问题库",
        icon: "el-icon-document"
      }
    },
    {
      path: "target-question-list/create",
      name: "TargetQuestionCreate",
      component: () =>
        import(
          "@/views/ZH-Educationg-training-platform/target-question-create/index.vue"
        ),
      meta: {
        title: "添加目标问题",
        activeMenu: "/education-training/target-question-list",
        hidden: true
      }
    },
    {
      path: "position-course",
      name: "PositionCourse",
      component: () =>
        import(
          "@/views/ZH-Educationg-training-platform/position-course/index.vue"
        ),
      meta: {
        title: "岗位课程",
        icon: "el-icon-reading",
        menuGroup: "课程管理"
      }
    },
    {
      path: "position-course/create",
      name: "PositionCourseCreate",
      component: () =>
        import(
          "@/views/ZH-Educationg-training-platform/position-course/create/index.vue"
        ),
      meta: {
        title: "创建课程",
        activeMenu: "/education-training/position-course",
        hidden: true
      }
    },
    {
      path: "special-course",
      name: "SpecialCourse",
      component: () =>
        import(
          /* webpackChunkName: "special-course" */ "../../views/ZH-Educationg-training-platform/special-course/index.vue"
        ),
      meta: {
        title: "专项课程",
        icon: "el-icon-trophy",
        menuGroup: "课程管理"
      }
    },
    {
      path: "special-course/create",
      name: "SpecialCourseCreate",
      component: () =>
        import(
          /* webpackChunkName: "special-course-create" */ "../../views/ZH-Educationg-training-platform/special-course/create/index.vue"
        ),
      meta: {
        title: "创建专项课程",
        activeMenu: "/education-training/special-course",
        hidden: true
      }
    },
    {
      path: "courseware-library",
      name: "CoursewareLibrary",
      component: () =>
        import(
          "@/views/ZH-Educationg-training-platform/courseware-library/index.vue"
        ),
      meta: {
        title: "课件库",
        icon: "el-icon-folder"
      }
    },
    {
      path: "courseware-library/create",
      name: "CoursewareCreate",
      component: () =>
        import(
          "@/views/ZH-Educationg-training-platform/courseware-library/create/index.vue"
        ),
      meta: {
        title: "创建课件",
        activeMenu: "/education-training/courseware-library",
        hidden: true
      }
    },
    {
      path: "exercise-bank",
      name: "ExerciseBank",
      component: () =>
        import(
          "@/views/ZH-Educationg-training-platform/exercise-bank/index.vue"
        ),
      meta: {
        title: "习题库",
        icon: "el-icon-document-copy"
      }
    },
    {
      path: "exercise-bank/create",
      name: "ExerciseCreate",
      component: () =>
        import(
          "@/views/ZH-Educationg-training-platform/exercise-bank/create/index.vue"
        ),
      meta: {
        title: "创建习题",
        activeMenu: "/education-training/exercise-bank",
        hidden: true
      }
    },
    {
      path: "exam-paper-library",
      name: "ExamPaperLibrary",
      component: () =>
        import(
          "@/views/ZH-Educationg-training-platform/exam-paper-library/index.vue"
        ),
      meta: {
        title: "试卷库",
        icon: "el-icon-folder-opened",
        menuGroup: "考试管理"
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
        title: "专项考试",
        icon: "el-icon-edit-outline",
        menuGroup: "考试管理"
      }
    },
    {
      path: "special-exam/create",
      name: "SpecialExamCreate",
      component: () =>
        import(
          "../../views/Zhonghe Smart Education/admin-management/special-exam-create/index.vue"
        ),
      meta: {
        title: "新增专项考试",
        activeMenu: "/education-training/special-exam",
        hidden: true
      }
    },
    {
      path: "training-platform-link",
      name: "TrainingPlatformLink",
      redirect: "/training-platform",
      meta: {
        title: "众和智慧安全培训平台",
        icon: "el-icon-school"
      }
    },
    {
      path: "system-portal-link",
      name: "SystemPortalLink",
      redirect: "/system-portal",
      meta: {
        title: "智慧化工管理门户",
        icon: "el-icon-user"
      }
    }
  ]
};
