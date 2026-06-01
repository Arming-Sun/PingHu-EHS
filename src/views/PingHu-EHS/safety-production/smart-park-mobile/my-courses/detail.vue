<template>
  <div class="mobile-my-course-detail-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">课程详情</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="courseData">
      <div class="m-detail-body">
        <div
          class="m-course-cover"
          :style="{ background: coverTheme.gradient }"
        >
          <i :class="coverTheme.icon" class="m-course-cover__icon" />
          <span class="m-course-cover__text">{{ coverTheme.shortText }}</span>
        </div>

        <div class="m-course-info">
          <h2 class="m-course-info__title">{{ courseData.courseName }}</h2>
          <div class="m-info-list">
            <div class="m-info-row">
              <span class="m-info-row__label">课程分类</span>
              <span class="m-info-row__value">{{ courseData.typeTag }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">课时数</span>
              <span class="m-info-row__value"
                >共 {{ courseData.lessonCount }} 节课</span
              >
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">通过人数</span>
              <span class="m-info-row__value"
                >{{ courseData.passCount }} 人</span
              >
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">当前学习人数</span>
              <span class="m-info-row__value"
                >{{ courseData.learningCount }} 人</span
              >
            </div>
            <div v-if="cpShowLearnStatus" class="m-info-row">
              <span class="m-info-row__label">学习状态</span>
              <span class="m-info-row__value">
                <span class="m-status-tag" :style="statusTagStyle">{{
                  statusLabel
                }}</span>
              </span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">课程时长</span>
              <span class="m-info-row__value">{{ courseData.duration }}</span>
            </div>
            <div v-if="courseData.learnProgress > 0" class="m-info-row">
              <span class="m-info-row__label">学习进度</span>
              <span class="m-info-row__value"
                >{{ courseData.learnProgress }}%</span
              >
            </div>
          </div>
          <p v-if="courseData.description" class="m-course-desc">
            {{ courseData.description }}
          </p>
        </div>

        <div class="m-action-section">
          <button type="button" class="m-action-item" @click="handlePlay">
            <i class="el-icon-video-play" />
            <span>课程播放</span>
            <i class="el-icon-arrow-right m-action-item__arrow" />
          </button>
          <button type="button" class="m-action-item" @click="handleMaterials">
            <i class="el-icon-folder-opened" />
            <span>资料（{{ courseData.materialCount }}条）</span>
            <i class="el-icon-arrow-right m-action-item__arrow" />
          </button>
        </div>
      </div>

      <footer class="m-app-footer">
        <button
          type="button"
          class="m-app-footer__btn"
          @click="handleStartLearn"
        >
          {{ startLearnText }}
        </button>
      </footer>
    </template>

    <div v-else class="m-empty-page">
      <p>未找到课程信息</p>
      <button type="button" class="m-empty-page__btn" @click="handleGoBack">
        返回列表
      </button>
    </div>
  </div>
</template>

<script>
import {
  getMyCourseById,
  getCoverTheme,
  getStatusLabel,
  getStatusBtnStyle,
  updateCourseLearnStatus,
  joinCourse,
  isCourseEnrolled
} from "./mock/my-courses-mock";

export default {
  name: "PhEhsMobileMyCourseDetail",
  data() {
    return {
      courseData: null
    };
  },
  computed: {
    /**
     * 封面主题
     */
    coverTheme() {
      return getCoverTheme(this.courseData?.coverTheme);
    },
    /**
     * 状态文案
     */
    statusLabel() {
      return getStatusLabel(this.courseData?.learnStatus);
    },
    /**
     * 状态标签样式
     */
    statusTagStyle() {
      const style = getStatusBtnStyle(this.courseData?.learnStatus);
      return {
        background: style.background,
        color: style.color
      };
    },
    /**
     * 是否展示学习状态
     */
    cpShowLearnStatus() {
      return (
        this.courseData &&
        this.courseData.enrolled !== false &&
        this.courseData.learnStatus
      );
    },
    /**
     * 是否已加入学习
     */
    cpIsEnrolled() {
      if (!this.courseData) {
        return false;
      }
      if (this.courseData.enrolled === false) {
        return false;
      }
      return (
        this.courseData.enrolled !== false ||
        isCourseEnrolled(this.courseData.courseName)
      );
    },
    /**
     * 开始学习按钮文案
     */
    startLearnText() {
      if (!this.courseData) {
        return "开始学习";
      }
      if (!this.cpIsEnrolled) {
        return "加入学习";
      }
      if (this.courseData.learnStatus === "已完成") {
        return "复习课程";
      }
      if (this.courseData.learnStatus === "学习中") {
        return "继续学习";
      }
      return "开始学习";
    }
  },
  mounted() {
    this.loadDetail();
  },
  methods: {
    /**
     * 加载课程详情
     */
    loadDetail() {
      const id = this.$route.params.id;
      this.courseData = getMyCourseById(id);
    },
    /**
     * 课程播放
     */
    handlePlay() {
      this.$router.push({
        name: "PingHuEhsMobileMyCourseLearn",
        params: { id: String(this.$route.params.id) }
      });
    },
    /**
     * 查看资料
     */
    handleMaterials() {
      this.$router.push({
        name: "PingHuEhsMobileMyCourseMaterials",
        params: { id: String(this.$route.params.id) }
      });
    },
    /**
     * 开始学习 / 加入学习
     */
    handleStartLearn() {
      let courseId = this.$route.params.id;
      if (!this.cpIsEnrolled) {
        const sourceId = this.courseData.sourceId || courseId;
        const joined = joinCourse(sourceId);
        if (!joined) {
          this.$message.error("加入学习失败");
          return;
        }
        courseId = joined.id;
        this.courseData = getMyCourseById(courseId);
        this.$message.success("已加入学习");
      }
      if (this.courseData.learnStatus === "未开始") {
        updateCourseLearnStatus(courseId, "学习中", 5);
        this.courseData.learnStatus = "学习中";
        this.courseData.learnProgress = 5;
      }
      this.$router.push({
        name: "PingHuEhsMobileMyCourseLearn",
        params: { id: String(courseId) }
      });
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      const from = this.$route.query.from || "my";
      this.$router.push({
        name: "PingHuEhsMobileMyCourses",
        query: { tab: from }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-my-course-detail-page {
  min-height: 100vh;
  background: #f5f6f8;
  padding-bottom: 88px;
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

.m-detail-body {
  padding-top: 44px;
}

.m-course-cover {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 180px;
  color: #fff;

  &__icon {
    font-size: 48px;
    margin-bottom: 8px;
  }

  &__text {
    font-size: 16px;
    font-weight: 500;
  }
}

.m-course-info {
  margin: -20px 12px 12px;
  padding: 20px 16px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

  &__title {
    margin: 0 0 16px;
    font-size: 20px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
  }
}

.m-info-list {
  .m-info-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid #f0f2f5;
    font-size: 14px;

    &:last-child {
      border-bottom: none;
    }

    &__label {
      color: #909399;
    }

    &__value {
      color: #303133;
      text-align: right;
    }
  }
}

.m-status-tag {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.m-course-desc {
  margin: 16px 0 0;
  padding-top: 16px;
  border-top: 1px solid #f0f2f5;
  font-size: 14px;
  color: #606266;
  line-height: 1.6;
}

.m-action-section {
  margin: 0 12px;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
}

.m-action-item {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 16px;
  border: none;
  border-bottom: 1px solid #f0f2f5;
  background: #fff;
  font-size: 15px;
  color: #303133;
  cursor: pointer;
  text-align: left;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background: #f5f7fa;
  }

  > .el-icon-video-play,
  > .el-icon-folder-opened {
    flex-shrink: 0;
    font-size: 20px;
    color: #409eff;
    margin-right: 12px;
  }

  &__arrow {
    margin-left: auto;
    font-size: 14px;
    color: #c0c4cc;
  }
}

.m-app-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 12px 16px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);

  &__btn {
    width: 100%;
    height: 44px;
    border: none;
    border-radius: 22px;
    background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
    color: #fff;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;

    &:active {
      opacity: 0.9;
    }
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
  .mobile-my-course-detail-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header,
  .m-app-footer {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
