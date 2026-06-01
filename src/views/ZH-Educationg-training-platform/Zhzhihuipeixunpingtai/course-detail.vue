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
        <div class="user-avatar" @click="handleUserMenu">
          <div class="avatar-circle">
            <img :src="userAvatar" alt="用户头像" />
          </div>
          <i class="el-icon-arrow-down"></i>
        </div>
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
          <!-- 课程头部 -->
          <div class="course-header">
            <div class="course-header-left">
              <i class="el-icon-arrow-left back-icon" @click="handleGoBack"></i>
              <span class="course-type">{{ courseInfo.courseType }}</span>
              <div class="course-type-tags">
                <span
                  v-for="tag in courseInfo.typeTags"
                  :key="tag.type"
                  class="type-tag"
                  :class="`type-tag-${tag.type}`"
                >
                  {{ tag.label }}
                </span>
              </div>
            </div>
            <div class="course-header-right">
              <el-button class="action-btn" @click="handleExamRecords">
                <i class="el-icon-document"></i>
                考试记录
              </el-button>
              <el-button class="action-btn" @click="handleWrongQuestions">
                <i class="el-icon-warning-outline"></i>
                错题库
              </el-button>
              <el-button class="action-btn" @click="handleReviewLibrary">
                <i class="el-icon-folder-opened"></i>
                复习库
              </el-button>
              <el-button class="action-btn" @click="handleCourseNotes">
                <i class="el-icon-edit-outline"></i>
                课程笔记
              </el-button>
            </div>
          </div>

          <!-- 课程分类Tab -->
          <div class="course-tabs">
            <div
              v-for="tab in courseTabs"
              :key="tab.key"
              class="course-tab"
              :class="{ active: activeTab === tab.key }"
              @click="handleTabChange(tab.key)"
            >
              {{ tab.label }}
            </div>
          </div>

          <!-- 课件列表区域 -->
          <div class="courseware-section">
            <!-- 显示模式切换 -->
            <div class="display-mode-toggle">
              <div
                class="mode-btn"
                :class="{ active: displayMode === 'list' }"
                @click="displayMode = 'list'"
              >
                <i class="el-icon-menu"></i>
                <span>列表</span>
              </div>
              <div
                class="mode-btn"
                :class="{ active: displayMode === 'card' }"
                @click="displayMode = 'card'"
              >
                <i class="el-icon-grid"></i>
                <span>卡片</span>
              </div>
            </div>

            <!-- 列表模式 -->
            <div v-if="displayMode === 'list'" class="courseware-list">
              <div
                v-for="courseware in currentCoursewareList"
                :key="courseware.id"
                class="courseware-item"
              >
                <div
                  class="courseware-thumbnail"
                  :style="{ backgroundImage: `url(${coursewareCover})` }"
                >
                  <span class="thumbnail-title">{{ courseware.title }}</span>
                </div>
                <div class="courseware-content">
                  <h3 class="courseware-title">{{ courseware.title }}</h3>
                  <div class="courseware-info">
                    <div class="info-item">
                      <span class="info-label">主讲师:</span>
                      <span class="info-value">{{
                        courseware.instructors.join(",")
                      }}</span>
                    </div>
                    <div class="info-item">
                      <span class="info-label">课程介绍:</span>
                      <span class="info-value">{{
                        courseware.introduction
                      }}</span>
                    </div>
                  </div>
                  <div class="courseware-actions">
                    <el-button
                      type="primary"
                      size="small"
                      @click="handleStudy(courseware)"
                    >
                      去学习
                    </el-button>
                    <div class="progress-info">
                      <i class="el-icon-reading"></i>
                      <span>学习进度: {{ courseware.progress }}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 卡片模式 -->
            <div v-else class="courseware-grid">
              <div
                v-for="courseware in currentCoursewareList"
                :key="courseware.id"
                class="courseware-card"
                @click="handleStudy(courseware)"
              >
                <div
                  class="card-thumbnail"
                  :style="{ backgroundImage: `url(${coursewareCover})` }"
                >
                  <span class="card-title">{{ courseware.title }}</span>
                </div>
                <div class="card-content">
                  <h3 class="card-title-text">{{ courseware.title }}</h3>
                  <div class="card-info">
                    <div class="card-instructor">
                      <span class="info-label">主讲师:</span>
                      <span class="info-value">{{
                        courseware.instructors.join(",")
                      }}</span>
                    </div>
                    <div class="card-progress">
                      <i class="el-icon-reading"></i>
                      <span>学习进度: {{ courseware.progress }}%</span>
                    </div>
                  </div>
                  <el-button
                    type="primary"
                    size="small"
                    class="study-btn"
                    @click.stop="handleStudy(courseware)"
                  >
                    去学习
                  </el-button>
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
  name: "CourseDetail",
  data() {
    return {
      userAvatar: require("@/assets/images/user-avatar.png"),
      coursewareCover: require("@/assets/images/courseware-cover.png"),
      activeTab: "should-know", // 当前激活的tab
      displayMode: "list", // 显示模式：list-列表，card-卡片
      courseInfo: {
        courseType: "岗位技术",
        typeTags: [
          { type: "should-know", label: "应知", color: "#ff9800" },
          { type: "should-do", label: "应会", color: "#ffc107" },
          { type: "expand", label: "拓展", color: "#4caf50" }
        ]
      },
      courseTabs: [
        { key: "should-know", label: "应知类" },
        { key: "should-do", label: "应会类" },
        { key: "expand", label: "拓展类" }
      ],
      // Mock数据 - 应知类课件
      shouldKnowList: [
        {
          id: 1,
          title: "原理与目的部分",
          instructors: ["高思琪", "柯洳蓝", "路福乐"],
          introduction:
            "课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建'理论—实践—应用'三位一体的学习路径,三位一体的学习路径..",
          progress: 30
        },
        {
          id: 2,
          title: "工艺流程部分",
          instructors: ["张明", "李华"],
          introduction: "详细介绍岗位工艺流程，包括各环节的操作要点和注意事项",
          progress: 0
        },
        {
          id: 3,
          title: "原料性质和规格部分",
          instructors: ["王强", "赵丽"],
          introduction: "讲解原料的基本性质、规格要求以及质量检测标准",
          progress: 15
        }
      ],
      // Mock数据 - 应会类课件
      shouldDoList: [
        {
          id: 4,
          title: "操作规程部分",
          instructors: ["陈伟", "刘芳"],
          introduction: "详细讲解岗位操作规程，包括标准操作步骤和安全注意事项",
          progress: 45
        },
        {
          id: 5,
          title: "精制岗位事故处理预案和异常情况",
          instructors: ["孙磊", "周敏"],
          introduction: "学习事故处理预案，掌握异常情况的识别和处理方法",
          progress: 20
        }
      ],
      // Mock数据 - 拓展类课件
      expandList: [
        {
          id: 6,
          title: "环保与安全",
          instructors: ["吴刚", "郑红"],
          introduction:
            "深入学习环保法规和安全标准，提升环保意识和安全操作能力",
          progress: 10
        }
      ]
    };
  },
  computed: {
    /**
     * 当前显示的课件列表
     */
    currentCoursewareList() {
      switch (this.activeTab) {
        case "should-know":
          return this.shouldKnowList;
        case "should-do":
          return this.shouldDoList;
        case "expand":
          return this.expandList;
        default:
          return [];
      }
    }
  },
  created() {
    // 根据路由参数初始化课程信息
    this.initCourseInfo();
  },
  methods: {
    /**
     * 初始化课程信息
     */
    initCourseInfo() {
      const courseType = this.$route.params.courseType || "technical";
      const courseTypeMap = {
        law: {
          courseType: "学习法律法规",
          typeTags: [
            { type: "should-know", label: "应知", color: "#ff9800" },
            { type: "expand", label: "拓展", color: "#4caf50" }
          ]
        },
        technical: {
          courseType: "岗位技术",
          typeTags: [
            { type: "should-know", label: "应知", color: "#ff9800" },
            { type: "should-do", label: "应会", color: "#ffc107" },
            { type: "expand", label: "拓展", color: "#4caf50" }
          ]
        }
      };

      this.courseInfo = courseTypeMap[courseType] || courseTypeMap.technical;

      // 根据课程类型设置Tab
      if (courseType === "law") {
        this.courseTabs = [
          { key: "should-know", label: "应知类" },
          { key: "expand", label: "拓展类" }
        ];
      } else {
        this.courseTabs = [
          { key: "should-know", label: "应知类" },
          { key: "should-do", label: "应会类" },
          { key: "expand", label: "拓展类" }
        ];
      }
    },
    /**
     * 处理导航点击
     */
    handleNavClick(navKey) {
      if (navKey === "my-course") {
        this.$router.push("/training-platform");
      } else {
        this.$message.info("功能待开发");
      }
    },
    /**
     * 返回课程列表
     */
    handleGoBack() {
      this.$router.push("/training-platform");
    },
    /**
     * 处理通知点击
     */
    handleNotification() {
      this.$message.info("通知功能待开发");
    },
    /**
     * 处理用户菜单点击
     */
    handleUserMenu() {
      this.$message.info("用户菜单功能待开发");
    },
    /**
     * 处理Tab切换
     */
    handleTabChange(tabKey) {
      this.activeTab = tabKey;
    },
    /**
     * 处理考试记录
     */
    handleExamRecords() {
      this.$message.info("考试记录功能待开发");
    },
    /**
     * 处理错题库
     */
    handleWrongQuestions() {
      this.$message.info("错题库功能待开发");
    },
    /**
     * 处理复习库
     */
    handleReviewLibrary() {
      this.$message.info("复习库功能待开发");
    },
    /**
     * 处理课程笔记
     */
    handleCourseNotes() {
      this.$message.info("课程笔记功能待开发");
    },
    /**
     * 处理学习
     */
    handleStudy(courseware) {
      // 跳转到课件学习页面
      this.$router.push({
        name: "CoursewareStudy",
        params: {
          coursewareId: courseware.id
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

// 课程详情页特有样式
.course-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e4e7ed;

  .course-header-left {
    display: flex;
    align-items: center;
    gap: 16px;

    .back-icon {
      font-size: 20px;
      color: #606266;
      cursor: pointer;
      transition: color 0.3s;

      &:hover {
        color: #409eff;
      }
    }

    .course-type {
      font-size: 18px;
      font-weight: 600;
      color: #303133;
    }

    .course-type-tags {
      display: flex;
      gap: 8px;

      .type-tag {
        padding: 4px 12px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 500;

        &.type-tag-should-know {
          background: #ff9800;
          color: #fff;
        }

        &.type-tag-should-do {
          background: #ffc107;
          color: #fff;
        }

        &.type-tag-expand {
          background: #4caf50;
          color: #fff;
        }
      }
    }
  }

  .course-header-right {
    display: flex;
    gap: 12px;

    .action-btn {
      border: 1px solid #dcdfe6;
      background: #fff;
      color: #606266;
      padding: 8px 16px;
      border-radius: 4px;
      font-size: 14px;

      i {
        margin-right: 4px;
      }

      &:hover {
        border-color: #409eff;
        color: #409eff;
      }
    }
  }
}

// 课程分类Tab
.course-tabs {
  display: flex;
  gap: 0;
  margin-bottom: 24px;
  border-bottom: 2px solid #e4e7ed;

  .course-tab {
    padding: 12px 24px;
    font-size: 14px;
    color: #909399;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    margin-bottom: -2px;
    transition: all 0.3s;

    &:hover {
      color: #409eff;
    }

    &.active {
      color: #409eff;
      border-bottom-color: #409eff;
      font-weight: 500;
    }
  }
}

// 课件列表区域
.courseware-section {
  .display-mode-toggle {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-bottom: 16px;

    .mode-btn {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px;
      border: 1px solid #dcdfe6;
      border-radius: 4px;
      background: #fff;
      color: #909399;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s;

      &:hover {
        border-color: #409eff;
        color: #409eff;
      }

      &.active {
        border-color: #409eff;
        background: #ecf5ff;
        color: #409eff;
      }
    }
  }

  // 列表模式
  .courseware-list {
    display: flex;
    flex-direction: column;
    gap: 16px;

    .courseware-item {
      display: flex;
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
      transition: box-shadow 0.3s;

      &:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
      }

      .courseware-thumbnail {
        width: 200px;
        height: 120px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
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
            rgba(0, 0, 0, 0.3) 0%,
            rgba(0, 0, 0, 0.5) 100%
          );
          z-index: 0;
        }

        .thumbnail-title {
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          padding: 8px;
          text-align: center;
          z-index: 1;
        }
      }

      .courseware-content {
        flex: 1;
        padding: 16px 20px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        .courseware-title {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
          margin: 0 0 12px 0;
        }

        .courseware-info {
          flex: 1;
          margin-bottom: 12px;

          .info-item {
            margin-bottom: 8px;
            font-size: 14px;
            line-height: 1.6;

            .info-label {
              color: #909399;
              margin-right: 8px;
            }

            .info-value {
              color: #606266;
            }
          }
        }

        .courseware-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .progress-info {
            display: flex;
            align-items: center;
            gap: 4px;
            color: #909399;
            font-size: 14px;

            i {
              font-size: 16px;
            }
          }
        }
      }
    }
  }

  // 卡片模式
  .courseware-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;

    .courseware-card {
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
      }

      .card-thumbnail {
        width: 100%;
        height: 160px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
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
            rgba(0, 0, 0, 0.3) 0%,
            rgba(0, 0, 0, 0.5) 100%
          );
          z-index: 0;
        }

        .card-title {
          color: #fff;
          font-size: 16px;
          font-weight: 500;
          padding: 8px;
          text-align: center;
          z-index: 1;
        }
      }

      .card-content {
        padding: 16px;

        .card-title-text {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
          margin: 0 0 12px 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .card-info {
          margin-bottom: 12px;

          .card-instructor {
            font-size: 13px;
            color: #606266;
            margin-bottom: 8px;

            .info-label {
              color: #909399;
              margin-right: 4px;
            }
          }

          .card-progress {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 13px;
            color: #909399;

            i {
              font-size: 14px;
            }
          }
        }

        .study-btn {
          width: 100%;
        }
      }
    }
  }
}
</style>
