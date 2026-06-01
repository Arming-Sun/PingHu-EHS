<template>
  <div class="student-platform">
    <!-- 顶部导航栏 -->
    <header class="platform-header">
      <div class="header-left">
        <div class="logo-container">
          <div class="logo-icon">广</div>
          <span class="logo-text">广东众和</span>
        </div>
        <h1 class="platform-title">众和智能培训平台</h1>
      </div>
      <div class="header-right">
        <div class="notification-icon" @click="handleNotification">
          <i class="el-icon-bell"></i>
          <span v-if="unreadCount > 0" class="badge">{{
            unreadCount > 99 ? "99+" : unreadCount
          }}</span>
        </div>
        <el-dropdown trigger="click" @command="handleUserMenuCommand">
          <div class="user-avatar">
            <div class="avatar-circle">
              <i class="el-icon-user-solid"></i>
            </div>
            <i class="el-icon-arrow-down"></i>
          </div>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="userInfo">
              <i class="el-icon-user"></i>
              个人信息
            </el-dropdown-item>
            <el-dropdown-item command="logout" divided>
              <i class="el-icon-switch-button"></i>
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </header>

    <!-- 主体内容区域 -->
    <div class="platform-body">
      <!-- 左侧边栏 -->
      <aside class="platform-sidebar">
        <!-- 用户信息卡片 -->
        <div class="user-card">
          <div class="user-avatar-large">
            <img :src="userAvatar" alt="用户头像" />
          </div>
          <div class="user-info">
            <div class="user-name">{{ userInfo.name || "王新胜" }}</div>
            <div class="user-position">
              {{ userInfo.position || "精制主操" }}
            </div>
          </div>
        </div>

        <!-- 导航菜单 -->
        <nav class="sidebar-nav">
          <div class="nav-section">
            <div class="nav-section-title">培训中心</div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'my-course' }"
              @click="handleNavClick('my-course')"
            >
              <i class="el-icon-reading"></i>
              <span>我的课程</span>
            </div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'live-course' }"
              @click="handleNavClick('live-course')"
            >
              <i class="el-icon-video-camera"></i>
              <span>直播课</span>
            </div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'special-training' }"
              @click="handleNavClick('special-training')"
            >
              <i class="el-icon-trophy"></i>
              <span>专项培训</span>
            </div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'review-library' }"
              @click="handleNavClick('review-library')"
            >
              <i class="el-icon-folder-opened"></i>
              <span>复习库</span>
            </div>
          </div>

          <div class="nav-section">
            <div class="nav-section-title">考核中心</div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'my-exam' }"
              @click="handleNavClick('my-exam')"
            >
              <i class="el-icon-edit-outline"></i>
              <span>我的考试</span>
            </div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'question-bank' }"
              @click="handleNavClick('question-bank')"
            >
              <i class="el-icon-document"></i>
              <span>题库练习</span>
            </div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'wrong-questions' }"
              @click="handleNavClick('wrong-questions')"
            >
              <i class="el-icon-warning-outline"></i>
              <span>错题库</span>
            </div>
          </div>

          <div class="nav-section">
            <div class="nav-section-title">文化中心</div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'positive-education' }"
              @click="handleNavClick('positive-education')"
            >
              <i class="el-icon-star-on"></i>
              <span>正能量教育</span>
            </div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'special-activity' }"
              @click="handleNavClick('special-activity')"
            >
              <i class="el-icon-s-flag"></i>
              <span>专题活动</span>
            </div>
          </div>

          <div class="nav-section">
            <div class="nav-section-title">个人中心</div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'my-archive' }"
              @click="handleNavClick('my-archive')"
            >
              <i class="el-icon-folder"></i>
              <span>培训档案</span>
            </div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'my-ability' }"
              @click="handleNavClick('my-ability')"
            >
              <i class="el-icon-data-line"></i>
              <span>履职能力</span>
            </div>
            <div
              class="nav-item"
              :class="{ active: activeNav === 'my-points' }"
              @click="handleNavClick('my-points')"
            >
              <i class="el-icon-coin"></i>
              <span>我的积分</span>
            </div>
          </div>
        </nav>
      </aside>

      <!-- 主内容区 -->
      <main class="platform-main">
        <router-view
          v-if="$route.path !== '/zhonghe-smart-education/student-platform'"
        />
        <div v-else class="default-content">
          <el-empty description="请选择左侧菜单" />
        </div>
      </main>
    </div>

    <!-- AI培训助手浮动按钮（仅非AI页面时显示） -->
    <div v-show="!isOnAIPage" class="ai-assistant-float" @click="handleAIClick">
      <div class="ai-bubble">
        <span>Hi, 我是AI培训助手</span>
      </div>
      <div class="ai-robot-icon">
        <img :src="aiRobotIcon" alt="AI助手" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentPlatform",
  data() {
    return {
      activeNav: "my-course",
      unreadCount: 99,
      userInfo: {
        name: "王新胜",
        position: "精制主操"
      },
      userAvatar: "/images/touxiang.webp",
      aiRobotIcon: "/images/pg1.jpg"
    };
  },
  computed: {
    /**
     * 是否在AI培训助手页面（用于隐藏浮动按钮）
     */
    isOnAIPage() {
      return this.$route.path.includes("ai-qa");
    }
  },
  watch: {
    $route: {
      handler() {
        this.setActiveNav();
      },
      immediate: true
    }
  },
  created() {
    this.initUserInfo();
    this.loadUnreadCount();
    this.setActiveNav();
  },
  methods: {
    /**
     * 初始化用户信息
     */
    initUserInfo() {
      // TODO: 从接口获取用户信息
      this.userInfo = {
        name: "王新胜",
        position: "精制主操"
      };
    },
    /**
     * 加载未读消息数
     */
    loadUnreadCount() {
      // TODO: 从接口获取未读消息数
      this.unreadCount = 99;
    },
    /**
     * 设置活动导航
     */
    setActiveNav() {
      const path = this.$route.path;
      if (path.includes("my-course")) {
        this.activeNav = "my-course";
      } else if (path.includes("live-course")) {
        this.activeNav = "live-course";
      } else if (path.includes("special-training")) {
        this.activeNav = "special-training";
      } else if (path.includes("review-library")) {
        this.activeNav = "review-library";
      } else if (path.includes("ai-qa")) {
        this.activeNav = "";
      } else if (
        path.includes("my-exam") ||
        path.includes("exam-taking") ||
        path.includes("verbal-exam-taking") ||
        path.includes("exam-result")
      ) {
        this.activeNav = "my-exam";
      } else if (path.includes("question-bank")) {
        this.activeNav = "question-bank";
      } else if (path.includes("wrong-questions")) {
        this.activeNav = "wrong-questions";
      } else if (path.includes("positive-education")) {
        this.activeNav = "positive-education";
      } else if (path.includes("special-activity")) {
        this.activeNav = "special-activity";
      } else if (path.includes("my-archive")) {
        this.activeNav = "my-archive";
      } else if (path.includes("my-ability")) {
        this.activeNav = "my-ability";
      } else if (path.includes("my-points")) {
        this.activeNav = "my-points";
      } else {
        this.activeNav = "my-course";
      }
    },
    /**
     * 处理导航点击
     */
    handleNavClick(nav) {
      this.activeNav = nav;
      const routeMap = {
        "my-course": "/zhonghe-smart-education/student-platform/my-course",
        "live-course": "/zhonghe-smart-education/student-platform/live-course",
        "special-training":
          "/zhonghe-smart-education/student-platform/special-training",
        "review-library":
          "/zhonghe-smart-education/student-platform/review-library",
        "my-exam": "/zhonghe-smart-education/student-platform/my-exam",
        "question-bank":
          "/zhonghe-smart-education/student-platform/question-bank",
        "wrong-questions":
          "/zhonghe-smart-education/student-platform/wrong-questions",
        "positive-education":
          "/zhonghe-smart-education/student-platform/positive-education",
        "special-activity":
          "/zhonghe-smart-education/student-platform/special-activity",
        "my-archive": "/zhonghe-smart-education/student-platform/my-archive",
        "my-ability": "/zhonghe-smart-education/student-platform/my-ability",
        "my-points": "/zhonghe-smart-education/student-platform/my-points"
      };
      if (routeMap[nav]) {
        this.$router.push(routeMap[nav]);
      }
    },
    /**
     * 处理通知点击
     */
    handleNotification() {
      this.$router
        .push("/zhonghe-smart-education/student-platform/messages")
        .catch(() => {});
    },
    /**
     * 处理用户菜单命令
     */
    handleUserMenuCommand(command) {
      if (command === "userInfo") {
        this.$router.push(
          "/zhonghe-smart-education/student-platform/my-archive"
        );
      } else if (command === "logout") {
        this.$confirm("确定要退出登录吗？", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            // TODO: 调用退出登录接口
            this.$router.push("/system-portal").catch(() => {});
          })
          .catch(() => {});
      }
    },
    /**
     * 处理AI助教点击
     */
    /**
     * 处理AI培训助手浮动按钮点击：跳转到AI培训助手页面
     */
    handleAIClick() {
      this.$router.push("/zhonghe-smart-education/student-platform/ai-qa");
    },
    /**
     * 格式化时间
     */
    formatTime(date) {
      const hours = date
        .getHours()
        .toString()
        .padStart(2, "0");
      const minutes = date
        .getMinutes()
        .toString()
        .padStart(2, "0");
      return `${hours}:${minutes}`;
    }
  }
};
</script>

<style lang="scss" scoped>
.student-platform {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;

  .platform-header {
    height: 60px;
    background: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    z-index: 1000;

    .header-left {
      display: flex;
      align-items: center;
      gap: 16px;

      .logo-container {
        display: flex;
        align-items: center;
        gap: 8px;

        .logo-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 16px;
          font-weight: bold;
        }

        .logo-text {
          font-size: 14px;
          font-weight: 600;
          color: #333;
        }
      }

      .platform-title {
        font-size: 20px;
        font-weight: 600;
        color: #333;
        margin: 0;
      }
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 20px;

      .notification-icon {
        position: relative;
        cursor: pointer;
        font-size: 20px;
        color: #666;
        padding: 8px;

        .badge {
          position: absolute;
          top: 4px;
          right: 4px;
          background: #f56c6c;
          color: #fff;
          font-size: 12px;
          padding: 2px 6px;
          border-radius: 10px;
          min-width: 18px;
          text-align: center;
        }
      }

      .user-avatar {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;

        .avatar-circle {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #e4e7ed;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #666;
          font-size: 18px;
        }
      }
    }
  }

  .platform-body {
    flex: 1;
    display: flex;
    overflow: hidden;

    .platform-sidebar {
      width: 240px;
      background: #fff;
      border-right: 1px solid #e4e7ed;
      display: flex;
      flex-direction: column;
      overflow-y: auto;

      .user-card {
        padding: 20px;
        border-bottom: 1px solid #e4e7ed;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;

        .user-avatar-large {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #e4e7ed;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }

        .user-info {
          text-align: center;

          .user-name {
            font-size: 16px;
            font-weight: 600;
            color: #333;
            margin-bottom: 4px;
          }

          .user-position {
            font-size: 14px;
            color: #666;
          }
        }
      }

      .sidebar-nav {
        flex: 1;
        padding: 16px 0;

        .nav-section {
          margin-bottom: 24px;

          .nav-section-title {
            padding: 0 20px;
            font-size: 12px;
            color: #909399;
            margin-bottom: 8px;
            font-weight: 600;
          }

          .nav-item {
            padding: 12px 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            cursor: pointer;
            color: #606266;
            transition: all 0.3s;

            i {
              font-size: 18px;
            }

            &:hover {
              background: #f5f7fa;
              color: #409eff;
            }

            &.active {
              background: #ecf5ff;
              color: #409eff;
              border-right: 3px solid #409eff;
            }
          }
        }
      }
    }

    .platform-main {
      flex: 1;
      overflow-y: auto;
      padding: 0;
      background: #f5f7fa;

      .default-content {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }

  .ai-assistant-float {
    position: fixed;
    right: 24px;
    bottom: 24px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 12px;
    cursor: pointer;
    z-index: 999;

    .ai-bubble {
      background: #fff;
      padding: 12px 16px;
      border-radius: 20px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      font-size: 14px;
      color: #333;
      white-space: nowrap;
      position: relative;

      &::after {
        content: "";
        position: absolute;
        bottom: -8px;
        right: 20px;
        width: 0;
        height: 0;
        border-left: 8px solid transparent;
        border-right: 8px solid transparent;
        border-top: 8px solid #fff;
      }
    }

    .ai-robot-icon {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      overflow: hidden;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
      transition: all 0.3s;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      &:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 16px rgba(102, 126, 234, 0.6);
      }
    }
  }
}

.ai-assistant-content {
  .ai-messages {
    height: 400px;
    overflow-y: auto;
    padding: 16px;
    background: #f5f7fa;
    border-radius: 4px;
    margin-bottom: 16px;

    .message {
      margin-bottom: 16px;

      &.user {
        text-align: right;

        .message-content {
          display: inline-block;
          background: #409eff;
          color: #fff;
          padding: 8px 12px;
          border-radius: 8px;
          max-width: 70%;
        }
      }

      &.ai {
        text-align: left;

        .message-content {
          display: inline-block;
          background: #fff;
          color: #333;
          padding: 8px 12px;
          border-radius: 8px;
          max-width: 70%;
        }
      }

      .message-time {
        font-size: 12px;
        color: #909399;
        margin-top: 4px;
      }
    }
  }

  .ai-input-area {
    .ai-input-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 8px;
    }
  }
}
</style>
