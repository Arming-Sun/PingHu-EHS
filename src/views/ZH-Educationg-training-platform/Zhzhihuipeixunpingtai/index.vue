<template>
  <div class="training-platform">
    <!-- 顶部导航栏 -->
    <header class="platform-header">
      <div class="header-left">
        <div class="logo-container">
          <div class="logo-icon"></div>
          <span class="logo-text">GUANGDONG ZHONGHE</span>
        </div>
        <h1 class="platform-title">众和智能培训平台</h1>
      </div>
      <div class="header-right">
        <div class="notification-icon" @click="handleNotification">
          <i class="el-icon-bell"></i>
          <span class="badge">99+</span>
        </div>
        <el-dropdown trigger="click" @command="handleUserMenuCommand">
          <div class="user-avatar">
            <div class="avatar-circle">
              <img :src="userAvatar" alt="用户头像" />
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
            <div class="user-name">王新胜</div>
            <div class="user-position">精制主操</div>
          </div>
        </div>

        <!-- 导航菜单 -->
        <nav class="sidebar-nav">
          <div class="nav-section">
            <div class="nav-section-title">培训中心</div>
            <div class="nav-item active" @click="handleNavClick('my-course')">
              <i class="el-icon-reading"></i>
              <span>我的课程</span>
            </div>
            <div class="nav-item" @click="handleNavClick('live-course')">
              <i class="el-icon-video-camera"></i>
              <span>直播课</span>
            </div>
            <div class="nav-item" @click="handleNavClick('special-training')">
              <i class="el-icon-trophy"></i>
              <span>专项培训</span>
            </div>
            <div class="nav-item" @click="handleNavClick('review-library')">
              <i class="el-icon-folder-opened"></i>
              <span>复习库</span>
            </div>
            <div class="nav-item" @click="handleNavClick('ai-qa')">
              <i class="el-icon-chat-line-round"></i>
              <span>AI智能问答</span>
            </div>
          </div>

          <div class="nav-section">
            <div class="nav-section-title">考核中心</div>
            <div class="nav-item" @click="handleNavClick('my-exam')">
              <i class="el-icon-edit-outline"></i>
              <span>我的考试</span>
            </div>
            <div class="nav-item" @click="handleNavClick('question-bank')">
              <i class="el-icon-document"></i>
              <span>题库练习</span>
            </div>
            <div class="nav-item" @click="handleNavClick('wrong-questions')">
              <i class="el-icon-warning-outline"></i>
              <span>错题库</span>
            </div>
            <div class="nav-item" @click="handleNavClick('exam-review')">
              <i class="el-icon-folder-opened"></i>
              <span>复习库</span>
            </div>
          </div>

          <div class="nav-section">
            <div class="nav-section-title">文化中心</div>
            <div class="nav-item" @click="handleNavClick('positive-energy')">
              <i class="el-icon-sunny"></i>
              <span>正能量教育</span>
            </div>
            <div class="nav-item" @click="handleNavClick('special-activity')">
              <i class="el-icon-star-on"></i>
              <span>专题活动</span>
            </div>
          </div>

          <div class="nav-section">
            <div class="nav-section-title">个人中心</div>
            <div class="nav-item" @click="handleNavClick('training-archive')">
              <i class="el-icon-files"></i>
              <span>安全培训档案</span>
            </div>
            <div class="nav-item" @click="handleNavClick('ability')">
              <i class="el-icon-data-line"></i>
              <span>安全履职能力</span>
            </div>
            <div class="nav-item" @click="handleNavClick('my-points')">
              <i class="el-icon-coin"></i>
              <span>我的积分</span>
            </div>
          </div>
        </nav>
      </aside>

      <!-- 主内容区域 -->
      <main class="platform-main">
        <div class="main-content">
          <h2 class="content-title">我的课程</h2>

          <div class="course-list">
            <!-- 课程卡片1 -->
            <div class="course-card" @click="handleCourseClick('law')">
              <div
                class="course-card-bg course-card-bg-1"
                :style="{ backgroundImage: `url(${lawCourseCover})` }"
              ></div>
              <div class="course-card-content">
                <h3 class="course-title">学习法律法规</h3>
                <p class="course-subtitle">3月普法宣传</p>
                <div class="course-tags">
                  <span class="tag tag-normal">法律法规</span>
                  <span class="tag tag-highlight">应知</span>
                  <span class="tag tag-highlight">拓展</span>
                </div>
              </div>
            </div>

            <!-- 课程卡片2 -->
            <div class="course-card" @click="handleCourseClick('technical')">
              <div
                class="course-card-bg course-card-bg-2"
                :style="{ backgroundImage: `url(${technicalCourseCover})` }"
              ></div>
              <div class="course-card-content">
                <h3 class="course-title">岗位技术培训</h3>
                <div class="course-tags">
                  <span class="tag tag-normal">岗位技术</span>
                  <span class="tag tag-highlight">应知</span>
                  <span class="tag tag-highlight">应会</span>
                  <span class="tag tag-highlight">拓展</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>

    <!-- AI助手浮窗 -->
    <div class="ai-assistant" @click="handleAIClick">
      <div class="ai-bubble">
        <span>Hi, 我是AI培训助手</span>
      </div>
      <div class="ai-icon">
        <i class="el-icon-robot"></i>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Zhzhihuipeixunpingtai",
  data() {
    return {
      activeNav: "my-course",
      userAvatar: require("@/assets/images/user-avatar.png"),
      lawCourseCover: require("@/assets/images/law-course-cover.png"),
      technicalCourseCover: require("@/assets/images/technical-course-cover.png")
    };
  },
  methods: {
    /**
     * 处理导航点击
     */
    handleNavClick(navKey) {
      this.activeNav = navKey;
      const navItems = document.querySelectorAll(".nav-item");
      navItems.forEach(item => {
        item.classList.remove("active");
      });
      event.currentTarget.classList.add("active");
    },
    /**
     * 处理通知点击
     */
    handleNotification() {
      this.$message.info("通知功能待开发");
    },
    /**
     * 处理用户菜单命令
     */
    handleUserMenuCommand(command) {
      if (command === "userInfo") {
        this.$message.info("个人信息功能待开发");
      } else if (command === "logout") {
        // 跳转到智慧化工管理门户页面
        this.$router.push("/system-portal");
      }
    },
    /**
     * 处理课程点击
     */
    handleCourseClick(courseType) {
      // 跳转到课程详情页
      this.$router.push({
        name: "CourseDetail",
        params: {
          courseType: courseType
        }
      });
    },
    /**
     * 处理AI助手点击
     */
    handleAIClick() {
      this.$message.info("AI助手功能待开发");
    }
  }
};
</script>

<style lang="scss" scoped>
.training-platform {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
  overflow: hidden;
}

// 顶部导航栏
.platform-header {
  height: 64px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  z-index: 1000;

  .header-left {
    display: flex;
    align-items: center;
    gap: 16px;

    .logo-container {
      display: flex;
      flex-direction: column;
      align-items: center;

      .logo-icon {
        width: 32px;
        height: 32px;
        background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
        border-radius: 4px;
        margin-bottom: 2px;
      }

      .logo-text {
        font-size: 10px;
        color: #666;
        font-weight: 500;
        letter-spacing: 0.5px;
      }
    }

    .platform-title {
      font-size: 18px;
      font-weight: 600;
      color: #303133;
      margin: 0;
    }
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 24px;

    .notification-icon {
      position: relative;
      cursor: pointer;
      font-size: 20px;
      color: #606266;

      .badge {
        position: absolute;
        top: -8px;
        right: -8px;
        background: #f56c6c;
        color: #fff;
        font-size: 10px;
        padding: 2px 6px;
        border-radius: 10px;
        min-width: 18px;
        text-align: center;
        line-height: 14px;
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
        background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-size: 18px;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .el-icon-arrow-down {
        font-size: 12px;
        color: #909399;
      }
    }
  }
}

// 主体内容区域
.platform-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

// 左侧边栏
.platform-sidebar {
  width: 240px;
  background: #fff;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.06);
  overflow-y: auto;

  // 用户信息卡片
  .user-card {
    padding: 24px 20px;
    border-bottom: 1px solid #f0f0f0;
    display: flex;
    flex-direction: column;
    align-items: center;

    .user-avatar-large {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: #e4e7ed;
      margin-bottom: 12px;
      overflow: hidden;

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
        color: #303133;
        margin-bottom: 4px;
      }

      .user-position {
        font-size: 12px;
        color: #909399;
      }
    }
  }

  // 导航菜单
  .sidebar-nav {
    flex: 1;
    padding: 16px 0;

    .nav-section {
      margin-bottom: 24px;

      .nav-section-title {
        font-size: 12px;
        color: #909399;
        padding: 0 20px 8px;
        font-weight: 500;
      }

      .nav-item {
        display: flex;
        align-items: center;
        padding: 12px 20px;
        cursor: pointer;
        color: #606266;
        font-size: 14px;
        transition: all 0.3s;
        position: relative;

        i {
          font-size: 16px;
          margin-right: 12px;
          color: #909399;
        }

        &:hover {
          background: #f5f7fa;
          color: #409eff;

          i {
            color: #409eff;
          }
        }

        &.active {
          background: #ecf5ff;
          color: #409eff;
          font-weight: 500;

          i {
            color: #409eff;
          }

          &::before {
            content: "";
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 3px;
            background: #409eff;
          }
        }
      }
    }
  }
}

// 主内容区域
.platform-main {
  flex: 1;
  overflow-y: auto;
  padding: 32px;

  .main-content {
    max-width: 1200px;
    margin: 0 auto;

    .content-title {
      font-size: 24px;
      font-weight: 600;
      color: #303133;
      margin: 0 0 32px 0;
    }

    .course-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
      gap: 24px;

      .course-card {
        position: relative;
        height: 240px;
        border-radius: 12px;
        overflow: hidden;
        cursor: pointer;
        transition: transform 0.3s, box-shadow 0.3s;

        &:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .course-card-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-size: cover;
          background-position: center;
          opacity: 1;

          &.course-card-bg-1 {
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;

            // 添加遮罩层以确保文字可读性
            &::before {
              content: "";
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: linear-gradient(
                to bottom,
                rgba(0, 0, 0, 0.2) 0%,
                rgba(0, 0, 0, 0.4) 100%
              );
              z-index: 0;
            }
          }

          &.course-card-bg-2 {
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;

            // 添加遮罩层以确保文字可读性
            &::before {
              content: "";
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: linear-gradient(
                to bottom,
                rgba(0, 0, 0, 0.2) 0%,
                rgba(0, 0, 0, 0.4) 100%
              );
              z-index: 0;
            }
          }
        }

        .course-card-content {
          position: relative;
          z-index: 1;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px;

          .course-title {
            font-size: 24px;
            font-weight: 600;
            color: #fff;
            margin: 0 0 8px 0;
          }

          .course-subtitle {
            font-size: 14px;
            color: rgba(255, 255, 255, 0.9);
            margin: 0 0 16px 0;
          }

          .course-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;

            .tag {
              padding: 4px 12px;
              border-radius: 12px;
              font-size: 12px;
              font-weight: 500;

              &.tag-normal {
                background: rgba(255, 255, 255, 0.9);
                color: #606266;
                border: 1px solid rgba(255, 255, 255, 0.5);
              }

              &.tag-highlight {
                background: #ff9800;
                color: #fff;
                border: none;
              }
            }
          }
        }
      }
    }
  }
}

// AI助手浮窗
.ai-assistant {
  position: fixed;
  right: 32px;
  bottom: 32px;
  z-index: 1000;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;

  .ai-bubble {
    background: #409eff;
    color: #fff;
    padding: 12px 16px;
    border-radius: 20px;
    font-size: 14px;
    box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
    position: relative;

    &::after {
      content: "";
      position: absolute;
      bottom: -8px;
      right: 24px;
      width: 0;
      height: 0;
      border-left: 8px solid transparent;
      border-right: 8px solid transparent;
      border-top: 8px solid #409eff;
    }
  }

  .ai-icon {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #fff;
    border: 2px dashed #409eff;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

    i {
      font-size: 28px;
      color: #409eff;
    }
  }
}

// 滚动条样式
.platform-sidebar::-webkit-scrollbar,
.platform-main::-webkit-scrollbar {
  width: 6px;
}

.platform-sidebar::-webkit-scrollbar-track,
.platform-main::-webkit-scrollbar-track {
  background: #f5f7fa;
}

.platform-sidebar::-webkit-scrollbar-thumb,
.platform-main::-webkit-scrollbar-thumb {
  background: #dcdfe6;
  border-radius: 3px;

  &:hover {
    background: #c0c4cc;
  }
}
</style>
