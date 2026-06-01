<template>
  <div class="mobile-my-course-materials-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">课程资料</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="courseData">
      <div class="m-materials-body">
        <div class="m-course-brief">
          <h2 class="m-course-brief__title">{{ courseData.courseName }}</h2>
          <p class="m-course-brief__meta">
            共 {{ materialList.length }} 条资料
          </p>
        </div>

        <div v-if="materialList.length" class="m-material-list">
          <div
            v-for="item in materialList"
            :key="item.id"
            class="m-material-item"
            @click="handlePreview(item)"
          >
            <div class="m-material-item__icon">
              <i class="el-icon-document" />
            </div>
            <div class="m-material-item__info">
              <p class="m-material-item__name">{{ item.name }}</p>
              <p class="m-material-item__size">{{ item.size }}</p>
            </div>
            <i class="el-icon-arrow-right m-material-item__arrow" />
          </div>
        </div>

        <div v-else class="m-empty">
          <i class="el-icon-folder-opened" />
          <p>暂无课程资料</p>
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
import { getMyCourseById } from "./mock/my-courses-mock";

export default {
  name: "PhEhsMobileMyCourseMaterials",
  data() {
    return {
      courseData: null
    };
  },
  computed: {
    /**
     * 资料列表
     */
    materialList() {
      return (this.courseData && this.courseData.materials) || [];
    }
  },
  mounted() {
    this.loadCourse();
  },
  methods: {
    /**
     * 加载课程资料
     */
    loadCourse() {
      const id = this.$route.params.id;
      this.courseData = getMyCourseById(id);
    },
    /**
     * 预览资料（演示）
     * @param {Object} item - 资料项
     */
    handlePreview(item) {
      this.$message.info(`预览「${item.name}」（演示）`);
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
.mobile-my-course-materials-page {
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

.m-materials-body {
  padding: 56px 12px 24px;
}

.m-course-brief {
  margin-bottom: 12px;
  padding: 16px;
  background: #fff;
  border-radius: 8px;

  &__title {
    margin: 0 0 6px;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
  }

  &__meta {
    margin: 0;
    font-size: 13px;
    color: #909399;
  }
}

.m-material-list {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.m-material-item {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid #f0f2f5;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background: #f5f7fa;
  }

  &__icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin-right: 12px;
    background: #ecf5ff;
    border-radius: 8px;

    i {
      font-size: 20px;
      color: #409eff;
    }
  }

  &__info {
    flex: 1;
    min-width: 0;
  }

  &__name {
    margin: 0 0 4px;
    font-size: 14px;
    color: #303133;
    word-break: break-all;
  }

  &__size {
    margin: 0;
    font-size: 12px;
    color: #c0c4cc;
  }

  &__arrow {
    flex-shrink: 0;
    font-size: 14px;
    color: #c0c4cc;
  }
}

.m-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 16px;
  background: #fff;
  border-radius: 8px;
  color: #c0c4cc;

  i {
    font-size: 48px;
    margin-bottom: 12px;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: #909399;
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
  .mobile-my-course-materials-page {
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
