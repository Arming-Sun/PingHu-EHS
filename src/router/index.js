import Vue from "vue";
import VueRouter from "vue-router";
import Layout from "@/layout";
// 导入培训考试管理路由
import educationTraining from "./modules/education-training";
// 导入隐患清单路由
import yinHuanQD from "./modules/yin-huan-qd";
// 导入新作业票管理路由
import newWorkPermitManagement from "./modules/new-work-permit-management";
// 导入应急管理路由
import smartEmergencyResponse from "./modules/smart-emergency-response";
// 导入平湖 EHS 路由
import pinghuEhsRoutes from "./modules/pinghu-ehs";

Vue.use(VueRouter);

export const constantRoutes = [
  {
    path: "/",
    component: Layout,
    redirect: "/education-training/target-question-list",
    meta: {
      title: "首页",
      icon: "el-icon-s-home"
    },
    children: [
      {
        path: "home",
        name: "Home",
        component: () => import("@/views/home/index.vue"),
        meta: {
          title: "首页概览",
          icon: "el-icon-s-data",
          affix: true,
          hidden: true
        }
      }
    ]
  },
  // 添加培训考试管理路由
  educationTraining,
  // 添加隐患清单路由
  yinHuanQD,
  // 添加新作业票管理路由
  newWorkPermitManagement,
  // 添加应急管理路由
  smartEmergencyResponse,
  // 平湖 EHS（安全生产、应急与事故管理、宣传培训、统计分析）
  ...pinghuEhsRoutes,
  // 应急大屏全屏页（无 Layout，供新标签打开）
  {
    path: "/emergency-screen",
    name: "EmergencyScreenStandalone",
    component: () =>
      import(
        "@/views/Smart Emergency Response/emergency-management/emergency-screen/index.vue"
      ),
    meta: {
      title: "应急大屏",
      hidden: true
    }
  },
  // 应急事件详情（无 Layout，新标签打开）
  {
    path: "/emergency-event-view/:id",
    name: "EmergencyEventDetailStandalone",
    component: () =>
      import(
        "@/views/Smart Emergency Response/emergency-management/emergency-event/detail.vue"
      ),
    meta: {
      title: "应急事件详情",
      hidden: true
    }
  },
  // 应急预案详情（无 Layout，新标签打开）
  {
    path: "/emergency-plan-view/:id",
    name: "EmergencyPlanDetailStandalone",
    component: () =>
      import(
        "@/views/Smart Emergency Response/emergency-management/emergency-plan/detail.vue"
      ),
    meta: {
      title: "应急预案详情",
      hidden: true
    }
  },
  // 学员学习端独立路由（不使用Layout）
  {
    path: "/zhonghe-smart-education/student-platform",
    name: "StudentPlatform",
    component: () =>
      import("@/views/Zhonghe Smart Education/student-platform/index.vue"),
    redirect: "/zhonghe-smart-education/student-platform/my-course",
    meta: {
      title: "众和智慧安全培训平台",
      icon: "el-icon-reading"
    },
    children: [
      {
        path: "my-course",
        name: "MyCourse",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/my-course.vue"
          ),
        meta: {
          title: "我的课程"
        }
      },
      {
        path: "live-course",
        name: "LiveCourse",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/live-course.vue"
          ),
        meta: {
          title: "直播课"
        }
      },
      {
        path: "special-training",
        name: "SpecialTraining",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/special-training.vue"
          ),
        meta: {
          title: "专项培训"
        }
      },
      {
        path: "review-library",
        name: "ReviewLibrary",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/review-library.vue"
          ),
        meta: {
          title: "复习库"
        }
      },
      {
        path: "ai-qa",
        name: "AIQA",
        component: () =>
          import("@/views/Zhonghe Smart Education/student-platform/ai-qa.vue"),
        meta: {
          title: "AI培训助手"
        }
      },
      {
        path: "my-exam",
        name: "MyExam",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/my-exam.vue"
          ),
        meta: {
          title: "我的考试"
        }
      },
      {
        path: "question-bank",
        name: "QuestionBank",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/question-bank.vue"
          ),
        meta: {
          title: "题库练习"
        }
      },
      {
        path: "wrong-questions",
        name: "WrongQuestions",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/wrong-questions.vue"
          ),
        meta: {
          title: "错题库"
        }
      },
      {
        path: "positive-education",
        name: "PositiveEducation",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/positive-education.vue"
          ),
        meta: {
          title: "正能量教育"
        }
      },
      {
        path: "special-activity",
        name: "SpecialActivity",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/special-activity.vue"
          ),
        meta: {
          title: "专题活动"
        }
      },
      {
        path: "my-archive",
        name: "MyArchive",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/my-archive.vue"
          ),
        meta: {
          title: "培训档案"
        }
      },
      {
        path: "my-ability",
        name: "MyAbility",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/my-ability.vue"
          ),
        meta: {
          title: "履职能力"
        }
      },
      {
        path: "my-points",
        name: "MyPoints",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/my-points.vue"
          ),
        meta: {
          title: "我的积分"
        }
      },
      {
        path: "messages",
        name: "Messages",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/messages.vue"
          ),
        meta: {
          title: "消息中心"
        }
      },
      {
        path: "course-detail",
        name: "CourseDetail",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/course-detail.vue"
          ),
        meta: {
          title: "课程详情",
          hidden: true
        }
      },
      {
        path: "course-study",
        name: "CourseStudy",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/course-study.vue"
          ),
        meta: {
          title: "课程学习",
          hidden: true
        }
      },
      {
        path: "exam-taking",
        name: "ExamTaking",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/exam-taking.vue"
          ),
        meta: {
          title: "参加考试",
          hidden: true
        }
      },
      {
        path: "verbal-exam-taking",
        name: "VerbalExamTaking",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/verbal-exam-taking.vue"
          ),
        meta: {
          title: "手指口述考试",
          hidden: true
        }
      },
      {
        path: "exam-result",
        name: "ExamResult",
        component: () =>
          import(
            "@/views/Zhonghe Smart Education/student-platform/exam-result.vue"
          ),
        meta: {
          title: "考试结果",
          hidden: true
        }
      }
    ]
  },
  // 添加用户管理路由
  {
    path: "/user-management",
    component: Layout,
    redirect: "/user-management/index",
    name: "UserManagement",
    meta: {
      title: "用户管理",
      icon: "el-icon-user"
    },
    children: [
      {
        path: "index",
        name: "UserManagementIndex",
        component: () => import("@/views/home/index.vue"),
        meta: {
          title: "用户管理",
          icon: "el-icon-user"
        }
      }
    ]
  },
  // 添加众和智慧安全培训平台独立路由（学员学习端）
  {
    path: "/training-platform",
    name: "TrainingPlatform",
    component: () =>
      import(
        "@/views/ZH-Educationg-training-platform/Zhzhihuipeixunpingtai/index.vue"
      ),
    meta: {
      title: "众和智慧安全培训平台",
      icon: "el-icon-school"
    }
  },
  {
    path: "/training-platform/course-detail/:courseType",
    name: "CourseDetail",
    component: () =>
      import(
        "@/views/ZH-Educationg-training-platform/Zhzhihuipeixunpingtai/course-detail.vue"
      ),
    meta: {
      title: "课程详情",
      activeMenu: "/training-platform"
    }
  },
  {
    path: "/training-platform/courseware-study/:coursewareId",
    name: "CoursewareStudy",
    component: () =>
      import(
        "@/views/ZH-Educationg-training-platform/Zhzhihuipeixunpingtai/courseware-study.vue"
      ),
    meta: {
      title: "课件学习",
      activeMenu: "/training-platform"
    }
  },
  {
    path: "/training-platform/quiz/:chapterId",
    name: "QuizPage",
    component: () =>
      import(
        "@/views/ZH-Educationg-training-platform/Zhzhihuipeixunpingtai/quiz-page.vue"
      ),
    meta: {
      title: "随堂测评",
      activeMenu: "/training-platform"
    }
  },
  {
    path: "/system-portal",
    name: "SystemPortal",
    component: () =>
      import(
        "@/views/ZH-Educationg-training-platform/System-Login-page/index.vue"
      ),
    meta: {
      title: "智慧化工管理门户"
    }
  }
];

// 确保不再引入旧的隐患排查管理路由
// constantRoutes.push(...hazardRoutes)

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes: constantRoutes
});

// 重置路由
export function resetRouter() {
  const newRouter = new VueRouter({
    mode: "history",
    base: process.env.BASE_URL,
    routes: constantRoutes
  });
  router.matcher = newRouter.matcher;
}

export default router;
