<template>
  <div class="mobile-my-course-learn-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">课程播放</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="courseData">
      <div class="m-video-panel">
        <div class="m-video-placeholder">
          <i class="el-icon-video-play" />
          <p>{{ currentLesson.title }}</p>
          <span class="m-video-placeholder__tip">演示模式 · 视频播放区域</span>
        </div>
      </div>

      <div class="m-lesson-panel">
        <h3 class="m-lesson-panel__title">{{ courseData.courseName }}</h3>
        <p class="m-lesson-panel__meta">
          课时 {{ currentLessonIndex + 1 }}/{{ lessonList.length }} ·
          {{ currentLesson.duration }}
        </p>

        <div class="m-progress-bar">
          <div class="m-progress-bar__track">
            <div
              class="m-progress-bar__fill"
              :style="{ width: `${learnProgress}%` }"
            />
          </div>
          <span class="m-progress-bar__text"
            >学习进度 {{ learnProgress }}%</span
          >
        </div>

        <div class="m-lesson-list">
          <div
            v-for="(lesson, index) in lessonList"
            :key="lesson.id"
            class="m-lesson-item"
            :class="{ 'is-active': index === currentLessonIndex }"
            @click="handleSwitchLesson(index)"
          >
            <i
              :class="
                lesson.type === 'video'
                  ? 'el-icon-video-camera'
                  : 'el-icon-document'
              "
            />
            <span class="m-lesson-item__title">{{ lesson.title }}</span>
            <span class="m-lesson-item__duration">{{ lesson.duration }}</span>
          </div>
        </div>
      </div>
    </template>

    <div v-else class="m-empty-page">
      <p>未找到课程信息</p>
      <button type="button" class="m-empty-page__btn" @click="handleGoBack">
        返回
      </button>
    </div>
  </div>
</template>

<script>
import {
  getMyCourseById,
  updateCourseLearnStatus
} from "./mock/my-courses-mock";

export default {
  name: "PhEhsMobileMyCourseLearn",
  data() {
    return {
      courseData: null,
      currentLessonIndex: 0,
      learnProgress: 0
    };
  },
  computed: {
    /**
     * 课时列表
     */
    lessonList() {
      if (!this.courseData || !this.courseData.chapters) {
        return [];
      }
      return this.courseData.chapters.reduce((acc, chapter) => {
        return acc.concat(chapter.lessons || []);
      }, []);
    },
    /**
     * 当前课时
     */
    currentLesson() {
      return (
        this.lessonList[this.currentLessonIndex] || {
          title: "—",
          duration: "—"
        }
      );
    }
  },
  mounted() {
    this.loadCourse();
  },
  methods: {
    /**
     * 加载课程数据
     */
    loadCourse() {
      const id = this.$route.params.id;
      this.courseData = getMyCourseById(id);
      if (this.courseData) {
        this.learnProgress = this.courseData.learnProgress || 0;
        if (this.courseData.learnStatus === "未开始") {
          updateCourseLearnStatus(id, "学习中", 10);
          this.learnProgress = 10;
        }
      }
    },
    /**
     * 切换课时
     * @param {number} index - 课时索引
     */
    handleSwitchLesson(index) {
      this.currentLessonIndex = index;
      const progress = Math.min(
        100,
        Math.round(((index + 1) / this.lessonList.length) * 100)
      );
      this.learnProgress = progress;
      const id = this.$route.params.id;
      const status = progress >= 100 ? "已完成" : "学习中";
      updateCourseLearnStatus(id, status, progress);
    },
    /**
     * 返回详情
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsMobileMyCourseDetail",
        params: { id: String(this.$route.params.id) }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-my-course-learn-page {
  min-height: 100vh;
  background: #f5f6f8;
}

.m-app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  background: #409eff;
  color: #fff;

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;

    i {
      font-size: 20px;
    }
  }

  &__title {
    flex: 1;
    margin: 0;
    font-size: 17px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-video-panel {
  margin-top: 44px;
  background: #000;
}

.m-video-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 210px;
  color: #fff;
  text-align: center;

  > .el-icon-video-play {
    font-size: 48px;
    margin-bottom: 12px;
    opacity: 0.8;
  }

  p {
    margin: 0 0 8px;
    padding: 0 16px;
    font-size: 15px;
  }

  &__tip {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.6);
  }
}

.m-lesson-panel {
  padding: 16px;

  &__title {
    margin: 0 0 6px;
    font-size: 17px;
    font-weight: 600;
    color: #303133;
  }

  &__meta {
    margin: 0 0 16px;
    font-size: 13px;
    color: #909399;
  }
}

.m-progress-bar {
  margin-bottom: 16px;
  padding: 12px 16px;
  background: #fff;
  border-radius: 8px;

  &__track {
    height: 6px;
    margin-bottom: 8px;
    background: #ebeef5;
    border-radius: 3px;
    overflow: hidden;
  }

  &__fill {
    height: 100%;
    background: linear-gradient(90deg, #409eff, #66b1ff);
    border-radius: 3px;
    transition: width 0.3s;
  }

  &__text {
    font-size: 12px;
    color: #909399;
  }
}

.m-lesson-list {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.m-lesson-item {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid #f0f2f5;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &.is-active {
    background: #ecf5ff;

    > i {
      color: #409eff;
    }

    .m-lesson-item__title {
      color: #409eff;
      font-weight: 500;
    }
  }

  > i {
    flex-shrink: 0;
    font-size: 18px;
    color: #909399;
    margin-right: 10px;
  }

  &__title {
    flex: 1;
    font-size: 14px;
    color: #303133;
  }

  &__duration {
    flex-shrink: 0;
    font-size: 12px;
    color: #c0c4cc;
  }
}

.m-empty-page {
  padding: 140px 16px;
  text-align: center;
  color: #909399;

  &__btn {
    margin-top: 16px;
    padding: 8px 24px;
    border: 1px solid #409eff;
    border-radius: 4px;
    background: #fff;
    color: #409eff;
    font-size: 14px;
    cursor: pointer;
  }
}

@media (min-width: 769px) {
  .mobile-my-course-learn-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
