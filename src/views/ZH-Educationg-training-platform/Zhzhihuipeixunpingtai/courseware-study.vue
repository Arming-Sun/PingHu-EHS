<template>
  <div class="courseware-study">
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
        <span class="main-instructor"
          >主讲师: {{ coursewareInfo.mainInstructor }}</span
        >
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

    <!-- 课时标题和标签区域 -->
    <div class="courseware-header-bar">
      <div class="courseware-header-content">
        <i class="el-icon-arrow-left back-icon" @click="handleGoBack"></i>
        <span class="course-title">{{ coursewareInfo.title }}</span>
        <div class="course-tags">
          <span
            v-for="tag in coursewareInfo.tags"
            :key="tag.type"
            class="course-tag"
            :class="`course-tag-${tag.type}`"
          >
            {{ tag.label }}
          </span>
        </div>
      </div>
    </div>

    <!-- 主体内容区域 -->
    <div class="study-content">
      <!-- 左侧视频播放区域 -->
      <div class="video-section">
        <div class="video-player-container">
          <video
            ref="videoPlayer"
            class="video-player"
            :src="encodedVideoSrc"
            @loadedmetadata="handleVideoLoaded"
            @timeupdate="handleTimeUpdate"
            @ended="handleVideoEnded"
          ></video>
          <!-- 视频播放控制条 -->
          <div class="video-controls">
            <div class="control-left">
              <i
                :class="
                  isPlaying ? 'el-icon-video-pause' : 'el-icon-video-play'
                "
                class="control-btn"
                @click="togglePlay"
              ></i>
              <span class="time-display"
                >{{ formatTime(currentTime) }} /
                {{ formatTime(totalTime) }}</span
              >
            </div>
            <div class="control-center">
              <el-slider
                v-model="playProgress"
                :max="100"
                :show-tooltip="false"
                @change="handleProgressChange"
                @input="handleProgressInput"
              ></el-slider>
            </div>
            <div class="control-right">
              <el-select
                v-model="playSpeed"
                size="mini"
                class="speed-select"
                @change="handleSpeedChange"
              >
                <el-option label="0.5x" value="0.5"></el-option>
                <el-option label="1.0x" value="1.0"></el-option>
                <el-option label="1.5x" value="1.5"></el-option>
                <el-option label="2.0x" value="2.0"></el-option>
              </el-select>
              <i class="el-icon-microphone control-btn" @click="toggleMute"></i>
              <i
                class="el-icon-full-screen control-btn"
                @click="toggleFullscreen"
              ></i>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧课程详情区域 -->
      <div class="course-info-section">
        <!-- 课程标题与简介 -->
        <div class="course-header-info">
          <h3 class="section-title">{{ coursewareInfo.sectionTitle }}</h3>
          <p class="course-intro">{{ coursewareInfo.introduction }}</p>
        </div>

        <!-- Tab页签导航 -->
        <div class="info-tabs">
          <div
            v-for="tab in infoTabs"
            :key="tab.key"
            class="info-tab"
            :class="{ active: activeInfoTab === tab.key }"
            @click="handleInfoTabChange(tab.key)"
          >
            <i :class="tab.icon"></i>
            <span>{{ tab.label }}</span>
          </div>
        </div>

        <!-- Tab内容区域 -->
        <div class="tab-content">
          <!-- 章节Tab内容 -->
          <div v-if="activeInfoTab === 'chapters'" class="chapters-content">
            <div
              v-for="chapter in chapterList"
              :key="chapter.id"
              class="chapter-item"
              :class="{ active: currentChapterId === chapter.id }"
            >
              <div class="chapter-header" @click="handleChapterClick(chapter)">
                <div class="chapter-title-row">
                  <span class="chapter-title">{{ chapter.title }}</span>
                  <span class="chapter-type">{{ chapter.type }}</span>
                </div>
                <div class="chapter-progress-row">
                  <el-progress
                    :percentage="chapter.progress"
                    :status="chapter.progress === 100 ? 'success' : ''"
                    :stroke-width="6"
                    class="chapter-progress"
                  ></el-progress>
                  <span
                    v-if="chapter.progress === 100"
                    class="progress-status completed"
                    >已完成</span
                  >
                  <span v-else class="progress-status"
                    >{{ chapter.progress }}%</span
                  >
                </div>
              </div>
              <div
                v-if="chapter.hasQuiz"
                class="quiz-link"
                @click.stop="handleQuizClick(chapter)"
              >
                <i class="el-icon-edit-outline"></i>
                <span>随堂测试</span>
                <span v-if="chapter.quizCompleted" class="quiz-status completed"
                  >已完成</span
                >
              </div>
            </div>
          </div>

          <!-- 讲师答疑Tab内容 -->
          <div v-if="activeInfoTab === 'qa'" class="qa-content">
            <div class="empty-placeholder">
              <i class="el-icon-chat-line-round"></i>
              <p>暂无答疑内容</p>
            </div>
          </div>

          <!-- 课时资料Tab内容 -->
          <div v-if="activeInfoTab === 'materials'" class="materials-content">
            <div class="empty-placeholder">
              <i class="el-icon-folder-opened"></i>
              <p>暂无课时资料</p>
            </div>
          </div>

          <!-- 评论Tab内容 -->
          <div v-if="activeInfoTab === 'comments'" class="comments-content">
            <div class="empty-placeholder">
              <i class="el-icon-chat-dot-round"></i>
              <p>暂无评论</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 悬浮AI助教入口 -->
    <div class="ai-assistant" @click="handleAIClick">
      <div class="ai-bubble">
        <span>Hi, 我是AI助教</span>
      </div>
      <div class="ai-icon">
        <i class="el-icon-robot"></i>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CoursewareStudy",
  data() {
    return {
      userAvatar: require("@/assets/images/user-avatar.png"),
      videoSrc: "/产品设计/众和培训平台视图文件/mv2.mp4",
      currentTime: 0,
      totalTime: 0,
      playProgress: 0,
      playSpeed: "1.0",
      isPlaying: false,
      isMuted: false,
      activeInfoTab: "chapters", // 当前激活的Tab
      currentChapterId: 2, // 当前选中的章节ID
      coursewareInfo: {
        title: "简述溶剂精馏原理和目的",
        mainInstructor: "高思琪",
        sectionTitle: "原理与目的部分",
        introduction:
          "这里有一段课程介绍这里有一段课程介绍,这里有一段课程介绍这里有一段课程介绍",
        tags: [
          { type: "key-point", label: "重点问题" },
          { type: "difficulty", label: "难点问题" }
        ]
      },
      infoTabs: [
        { key: "chapters", label: "章节", icon: "el-icon-menu" },
        { key: "qa", label: "讲师答疑", icon: "el-icon-chat-line-round" },
        { key: "materials", label: "课时资料", icon: "el-icon-folder-opened" },
        { key: "comments", label: "评论", icon: "el-icon-chat-dot-round" }
      ],
      // Mock数据 - 章节列表（根据用户学习进度）
      // 所有课时均使用同一个视频文件：产品设计/众和培训平台视图文件/mv2.mp4
      chapterList: [
        {
          id: 1,
          title: "精制岗位的主要生产目的是什么?",
          type: "视频",
          progress: 100,
          hasQuiz: true,
          quizCompleted: true,
          videoUrl: "/产品设计/众和培训平台视图文件/mv2.mp4"
        },
        {
          id: 2,
          title: "简述溶剂精馏原理和目的",
          type: "数字人视频",
          progress: 75,
          hasQuiz: true,
          quizCompleted: false,
          videoUrl: "/产品设计/众和培训平台视图文件/mv2.mp4"
        },
        {
          id: 3,
          title: "简述吸附干燥原理和目的",
          type: "数字人视频",
          progress: 12,
          hasQuiz: true,
          quizCompleted: false,
          videoUrl: "/产品设计/众和培训平台视图文件/mv2.mp4"
        },
        {
          id: 4,
          title: "简述吸附塔再生原理和目的",
          type: "数字人视频",
          progress: 68,
          hasQuiz: true,
          quizCompleted: false,
          videoUrl: "/产品设计/众和培训平台视图文件/mv2.mp4"
        },
        {
          id: 5,
          title: "简述循环水生产原理和目的",
          type: "数字人视频",
          progress: 47,
          hasQuiz: true,
          quizCompleted: false,
          videoUrl: "/产品设计/众和培训平台视图文件/mv2.mp4"
        },
        {
          id: 6,
          title: "简述冰机原理和目的",
          type: "数字人视频",
          progress: 75,
          hasQuiz: true,
          quizCompleted: false,
          videoUrl: "/产品设计/众和培训平台视图文件/mv2.mp4"
        }
      ]
    };
  },
  computed: {
    /**
     * 获取编码后的视频URL
     */
    encodedVideoSrc() {
      return this.getVideoUrl(this.videoSrc);
    }
  },
  created() {
    // 根据路由参数初始化课件信息
    this.initCoursewareInfo();
  },
  mounted() {
    // 初始化视频播放器
    this.initVideoPlayer();
  },
  beforeDestroy() {
    // 清理视频资源
    if (this.$refs.videoPlayer) {
      this.$refs.videoPlayer.pause();
      this.$refs.videoPlayer.src = "";
    }
  },
  methods: {
    /**
     * 初始化课件信息
     */
    initCoursewareInfo() {
      // 从路由参数获取课件ID，这里使用Mock数据
      const coursewareId = this.$route.params.coursewareId;
      // TODO: 根据coursewareId获取课件详情和学习进度
    },
    /**
     * 返回课程详情页
     */
    handleGoBack() {
      this.$router.go(-1);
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
     * 初始化视频播放器
     */
    initVideoPlayer() {
      this.$nextTick(() => {
        const video = this.$refs.videoPlayer;
        if (video) {
          console.log("初始化视频播放器，视频路径:", this.videoSrc);
          video.playbackRate = parseFloat(this.playSpeed);
          // 设置视频源，使用完整URL确保正确加载
          const videoUrl = this.getVideoUrl(this.videoSrc);
          video.src = videoUrl;
          console.log("设置视频源:", videoUrl);
          // 监听视频加载错误
          video.addEventListener("error", e => {
            console.error(
              "视频加载错误:",
              e,
              "视频路径:",
              video.src,
              "错误代码:",
              video.error?.code
            );
            this.$message.error(
              "视频加载失败，请检查视频文件路径: " + video.src
            );
          });
          // 监听视频加载成功
          video.addEventListener("loadeddata", () => {
            console.log("视频加载成功，时长:", video.duration);
          });
        }
      });
    },
    /**
     * 获取视频URL（处理中文路径）
     */
    getVideoUrl(path) {
      if (!path) {
        return "";
      }
      // 如果路径已经是完整URL，直接返回
      if (path.startsWith("http://") || path.startsWith("https://")) {
        return path;
      }
      // 处理相对路径，确保中文路径正确编码
      // 移除开头的斜杠（如果有），然后分段编码
      const cleanPath = path.startsWith("/") ? path.substring(1) : path;
      const pathParts = cleanPath.split("/").filter(p => p);
      // 对每个路径段进行编码，保留斜杠
      const encodedPath =
        "/" +
        pathParts
          .map(part => {
            // 对每个部分进行URL编码
            return encodeURIComponent(part);
          })
          .join("/");
      console.log("路径编码 - 原始:", path, "编码后:", encodedPath);
      return encodedPath;
    },
    /**
     * 视频元数据加载完成
     */
    handleVideoLoaded() {
      const video = this.$refs.videoPlayer;
      if (video) {
        this.totalTime = video.duration || 0;
      }
    },
    /**
     * 视频播放时间更新
     */
    handleTimeUpdate() {
      const video = this.$refs.videoPlayer;
      if (video) {
        this.currentTime = video.currentTime;
        this.playProgress = (video.currentTime / video.duration) * 100;
      }
    },
    /**
     * 视频播放结束
     */
    handleVideoEnded() {
      this.isPlaying = false;
      this.currentTime = 0;
      this.playProgress = 0;
    },
    /**
     * 格式化时间显示
     */
    formatTime(seconds) {
      if (!seconds || isNaN(seconds)) {
        return "00:00";
      }
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${String(mins).padStart(2, "0")}:${String(secs).padStart(
        2,
        "0"
      )}`;
    },
    /**
     * 切换播放/暂停
     */
    togglePlay() {
      const video = this.$refs.videoPlayer;
      if (video) {
        if (this.isPlaying) {
          video.pause();
          this.isPlaying = false;
        } else {
          // 如果视频还没有加载，先加载
          if (!video.src) {
            const videoUrl = this.getVideoUrl(this.videoSrc);
            video.src = videoUrl;
            video.load();
          }
          // 播放视频
          video
            .play()
            .then(() => {
              this.isPlaying = true;
            })
            .catch(error => {
              console.error("播放失败:", error);
              this.$message.error("视频播放失败，请检查视频文件");
              this.isPlaying = false;
            });
        }
      }
    },
    /**
     * 处理进度条变化（拖拽结束）
     */
    handleProgressChange(value) {
      const video = this.$refs.videoPlayer;
      if (video) {
        const newTime = (value / 100) * video.duration;
        video.currentTime = newTime;
        this.currentTime = newTime;
      }
    },
    /**
     * 处理进度条输入（拖拽中）
     */
    handleProgressInput(value) {
      // 拖拽过程中不更新视频时间，只在change时更新
    },
    /**
     * 处理倍速变化
     */
    handleSpeedChange(value) {
      const video = this.$refs.videoPlayer;
      if (video) {
        video.playbackRate = parseFloat(value);
      }
    },
    /**
     * 切换静音
     */
    toggleMute() {
      const video = this.$refs.videoPlayer;
      if (video) {
        video.muted = !video.muted;
        this.isMuted = video.muted;
      }
    },
    /**
     * 切换全屏
     */
    toggleFullscreen() {
      const video = this.$refs.videoPlayer;
      if (video) {
        if (!document.fullscreenElement) {
          if (video.requestFullscreen) {
            video.requestFullscreen();
          } else if (video.webkitRequestFullscreen) {
            video.webkitRequestFullscreen();
          } else if (video.mozRequestFullScreen) {
            video.mozRequestFullScreen();
          } else if (video.msRequestFullscreen) {
            video.msRequestFullscreen();
          }
        } else {
          if (document.exitFullscreen) {
            document.exitFullscreen();
          } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
          } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
          } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
          }
        }
      }
    },
    /**
     * 处理Tab切换
     */
    handleInfoTabChange(tabKey) {
      this.activeInfoTab = tabKey;
    },
    /**
     * 处理章节点击
     */
    handleChapterClick(chapter) {
      this.currentChapterId = chapter.id;
      // 切换播放对应章节的视频（所有课时使用同一个视频文件：产品设计/众和培训平台视图文件/mv2.mp4）
      this.$nextTick(() => {
        const video = this.$refs.videoPlayer;
        if (video) {
          // 更新视频源（虽然所有章节使用同一个视频，但为了确保正确加载，重新设置）
          const videoPath = chapter.videoUrl || this.videoSrc;
          const videoUrl = this.getVideoUrl(videoPath);

          console.log(
            "切换章节视频，原始路径:",
            videoPath,
            "编码后路径:",
            videoUrl
          );

          // 先暂停当前播放
          video.pause();
          this.isPlaying = false;

          // 重置播放进度
          this.currentTime = 0;
          this.playProgress = 0;

          // 设置视频源
          if (video.src !== videoUrl) {
            video.src = videoUrl;
          }

          // 重新加载视频
          video.load();

          // 监听视频加载完成事件
          const onLoadedData = () => {
            // 视频加载完成后，等待用户点击播放按钮
            this.$message.success(
              `已切换到章节：${chapter.title}，请点击播放按钮开始学习`
            );
            video.removeEventListener("loadeddata", onLoadedData);
          };

          // 监听视频加载错误
          const onError = e => {
            console.error(
              "视频加载错误:",
              e,
              "视频路径:",
              video.src,
              "错误代码:",
              video.error?.code
            );
            this.$message.error(
              "视频加载失败，请检查视频文件路径: " + video.src
            );
            video.removeEventListener("error", onError);
          };

          video.addEventListener("loadeddata", onLoadedData, { once: true });
          video.addEventListener("error", onError, { once: true });
        }
      });
    },
    /**
     * 处理随堂测评点击
     */
    handleQuizClick(chapter) {
      // 跳转到随堂测评页面
      this.$router.push({
        name: "QuizPage",
        params: {
          chapterId: chapter.id
        }
      });
    },
    /**
     * 处理AI助手点击
     */
    handleAIClick() {
      this.$message.info("AI助教功能待开发");
    }
  }
};
</script>

<style lang="scss" scoped>
.courseware-study {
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
    flex: 1;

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

    .main-instructor {
      font-size: 14px;
      color: #606266;
    }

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

// 课时标题和标签区域
.courseware-header-bar {
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  padding: 0 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);

  .courseware-header-content {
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

    .course-title {
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }

    .course-tags {
      display: flex;
      gap: 8px;

      .course-tag {
        padding: 4px 12px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 500;

        &.course-tag-key-point {
          background: #ff9800;
          color: #fff;
        }

        &.course-tag-difficulty {
          background: #f56c6c;
          color: #fff;
        }
      }
    }
  }
}

// 主体内容区域
.study-content {
  flex: 1;
  display: flex;
  overflow: hidden;
  padding: 24px;
  gap: 24px;
}

// 左侧视频播放区域
.video-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #000;
  border-radius: 8px;
  overflow: hidden;

  .video-player-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    position: relative;

    .video-player {
      flex: 1;
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: #000;
    }

    .video-controls {
      height: 60px;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      padding: 0 16px;
      gap: 16px;

      .control-left {
        display: flex;
        align-items: center;
        gap: 12px;

        .control-btn {
          font-size: 24px;
          color: #fff;
          cursor: pointer;
          transition: color 0.3s;

          &:hover {
            color: #409eff;
          }
        }

        .time-display {
          color: #fff;
          font-size: 14px;
          min-width: 80px;
        }
      }

      .control-center {
        flex: 1;

        ::v-deep .el-slider {
          .el-slider__runway {
            background-color: rgba(255, 255, 255, 0.3);
          }

          .el-slider__bar {
            background-color: #409eff;
          }

          .el-slider__button {
            border-color: #409eff;
          }
        }
      }

      .control-right {
        display: flex;
        align-items: center;
        gap: 12px;

        .speed-select {
          width: 80px;

          ::v-deep .el-input__inner {
            background: rgba(255, 255, 255, 0.1);
            border-color: rgba(255, 255, 255, 0.3);
            color: #fff;
          }
        }

        .control-btn {
          font-size: 20px;
          color: #fff;
          cursor: pointer;
          transition: color 0.3s;

          &:hover {
            color: #409eff;
          }
        }
      }
    }
  }
}

// 右侧课程详情区域
.course-info-section {
  width: 400px;
  background: #fff;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .course-header-info {
    padding: 20px;
    border-bottom: 1px solid #f0f0f0;

    .section-title {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      margin: 0 0 12px 0;
    }

    .course-intro {
      font-size: 14px;
      color: #606266;
      line-height: 1.6;
      margin: 0;
    }
  }

  .info-tabs {
    display: flex;
    border-bottom: 1px solid #f0f0f0;

    .info-tab {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 12px 8px;
      cursor: pointer;
      transition: all 0.3s;
      color: #909399;
      font-size: 12px;

      i {
        font-size: 20px;
        margin-bottom: 4px;
      }

      &:hover {
        color: #409eff;
        background: #f5f7fa;

        i {
          color: #409eff;
        }
      }

      &.active {
        color: #409eff;
        background: #ecf5ff;
        border-bottom: 2px solid #409eff;

        i {
          color: #409eff;
        }
      }
    }
  }

  .tab-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px;

    .chapters-content {
      .chapter-item {
        margin-bottom: 16px;
        border: 1px solid #e4e7ed;
        border-radius: 8px;
        overflow: hidden;
        transition: all 0.3s;

        &:hover {
          border-color: #409eff;
          box-shadow: 0 2px 8px rgba(64, 158, 255, 0.1);
        }

        &.active {
          border-color: #409eff;
          background: #ecf5ff;
        }

        .chapter-header {
          padding: 12px;
          cursor: pointer;

          .chapter-title-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;

            .chapter-title {
              font-size: 14px;
              font-weight: 500;
              color: #303133;
              flex: 1;
            }

            .chapter-type {
              font-size: 12px;
              color: #909399;
              padding: 2px 8px;
              background: #f5f7fa;
              border-radius: 4px;
            }
          }

          .chapter-progress-row {
            display: flex;
            align-items: center;
            gap: 8px;

            .chapter-progress {
              flex: 1;

              ::v-deep .el-progress-bar__outer {
                background-color: #e4e7ed;
              }
            }

            .progress-status {
              font-size: 12px;
              color: #909399;
              min-width: 50px;
              text-align: right;

              &.completed {
                color: #67c23a;
              }
            }
          }
        }

        .quiz-link {
          padding: 8px 12px;
          background: #f5f7fa;
          border-top: 1px solid #e4e7ed;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-size: 13px;
          color: #606266;
          transition: all 0.3s;

          &:hover {
            background: #ecf5ff;
            color: #409eff;
          }

          i {
            font-size: 16px;
          }

          .quiz-status {
            margin-left: auto;
            font-size: 12px;
            color: #909399;

            &.completed {
              color: #67c23a;
            }
          }
        }
      }
    }

    .qa-content,
    .materials-content,
    .comments-content {
      .empty-placeholder {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 60px 20px;
        color: #909399;

        i {
          font-size: 48px;
          margin-bottom: 16px;
        }

        p {
          font-size: 14px;
          margin: 0;
        }
      }
    }
  }
}

// 悬浮AI助教入口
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
.course-info-section .tab-content::-webkit-scrollbar {
  width: 6px;
}

.course-info-section .tab-content::-webkit-scrollbar-track {
  background: #f5f7fa;
}

.course-info-section .tab-content::-webkit-scrollbar-thumb {
  background: #dcdfe6;
  border-radius: 3px;

  &:hover {
    background: #c0c4cc;
  }
}
</style>
