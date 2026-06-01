<template>
  <div class="mobile-my-courses-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">{{ cpPageTitle }}</h1>
      <div class="m-app-header__right" />
    </header>

    <div class="m-page-tabs">
      <button
        v-for="tab in pageTabs"
        :key="tab.key"
        type="button"
        class="m-page-tabs__item"
        :class="{ 'is-active': activePageTab === tab.key }"
        @click="handlePageTabChange(tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="m-search-panel">
      <div class="m-search-row">
        <i class="el-icon-search m-search-row__icon" />
        <input
          v-model="searchForm.keyword"
          type="search"
          class="m-search-row__input"
          placeholder="请输入课程名称关键词"
          @keyup.enter="handleSearch"
        />
      </div>
      <div class="m-filter-row">
        <div class="m-filter-item">
          <span class="m-filter-item__label">课程分类</span>
          <el-select
            v-model="searchForm.mainType"
            placeholder="全部分类"
            clearable
            size="small"
            class="m-filter-item__select"
            @change="handleSearch"
          >
            <el-option
              v-for="item in categoryOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
        <div v-if="cpIsMyCourses" class="m-filter-item">
          <span class="m-filter-item__label">学习状态</span>
          <el-select
            v-model="searchForm.learnStatus"
            placeholder="全部状态"
            clearable
            size="small"
            class="m-filter-item__select"
            @change="handleSearch"
          >
            <el-option
              v-for="item in statusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
      </div>
    </div>

    <div v-if="!cpIsMyCourses" class="m-tab-bar">
      <button
        v-for="tab in categoryTabs"
        :key="tab.key"
        type="button"
        class="m-tab-bar__item"
        :class="{ 'is-active': activeCategory === tab.key }"
        @click="handleCategoryTabChange(tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="m-app-body" :class="{ 'm-app-body--center': !cpIsMyCourses }">
      <template v-if="courseList.length">
        <div
          v-for="item in courseList"
          :key="item.id"
          class="m-course-card"
          @click="handleCourseClick(item)"
        >
          <span
            v-if="item.learnStatus === '学习中'"
            class="m-course-card__badge"
            >学</span
          >
          <div
            class="m-course-card__cover"
            :style="{ background: getCoverTheme(item.coverTheme).gradient }"
          >
            <i
              :class="getCoverTheme(item.coverTheme).icon"
              class="m-course-card__cover-icon"
            />
            <span class="m-course-card__cover-text">{{
              getCoverTheme(item.coverTheme).shortText
            }}</span>
          </div>
          <div class="m-course-card__content">
            <h3 class="m-course-card__title">{{ item.courseName }}</h3>
            <p class="m-course-card__category">课程分类：{{ item.typeTag }}</p>
            <p class="m-course-card__summary">
              共{{ item.lessonCount }}节课 | {{ item.passCount }}人已通过 |
              {{ item.learningCount }}人正在学
            </p>
            <div class="m-course-card__meta">
              <span class="m-course-card__meta-item">
                <i class="el-icon-document" />{{ item.lessonCount }}节
              </span>
              <span class="m-course-card__meta-item">
                <i class="el-icon-success" />{{ item.passCount }}人通过
              </span>
              <span class="m-course-card__meta-item">
                <i class="el-icon-user" />{{ item.learningCount }}人在学
              </span>
              <button
                v-if="cpIsMyCourses && item.learnStatus"
                type="button"
                class="m-course-card__status-btn"
                :style="getStatusBtnStyle(item.learnStatus)"
                @click.stop="handleQuickLearn(item)"
              >
                {{ getStatusLabel(item.learnStatus) }}
              </button>
              <span
                v-else-if="!cpIsMyCourses"
                class="m-course-card__join-tag"
                :class="{ 'is-joined': item.enrolled }"
              >
                {{ item.enrolled ? "已加入" : "可加入" }}
              </span>
            </div>
          </div>
        </div>
      </template>

      <div v-else class="m-empty">
        <div class="m-empty__illus">
          <i class="el-icon-reading" />
        </div>
        <p class="m-empty__text">{{ cpEmptyText }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import {
  filterMyCourseList,
  filterCourseCenterList,
  COURSE_MAIN_TAB_LIST,
  PAGE_TAB_LIST,
  CATEGORY_FILTER_OPTIONS,
  MOBILE_STATUS_OPTIONS,
  getCoverTheme,
  getStatusLabel,
  getStatusBtnStyle
} from "./mock/my-courses-mock";

export default {
  name: "PhEhsMobileMyCourses",
  data() {
    return {
      activePageTab: "my",
      pageTabs: PAGE_TAB_LIST,
      activeCategory: "party",
      categoryTabs: COURSE_MAIN_TAB_LIST,
      categoryOptions: CATEGORY_FILTER_OPTIONS,
      statusOptions: MOBILE_STATUS_OPTIONS,
      searchForm: {
        keyword: "",
        mainType: "",
        learnStatus: ""
      },
      courseList: []
    };
  },
  computed: {
    /**
     * 是否为我的课程 Tab
     */
    cpIsMyCourses() {
      return this.activePageTab === "my";
    },
    /**
     * 页面标题
     */
    cpPageTitle() {
      return this.cpIsMyCourses ? "我的课程" : "课程中心";
    },
    /**
     * 空状态文案
     */
    cpEmptyText() {
      return this.cpIsMyCourses ? "暂无已加入的学习课程" : "暂无符合条件的课程";
    }
  },
  mounted() {
    this.initFromRoute();
    this.handleSearch();
  },
  activated() {
    this.initFromRoute();
    this.handleSearch();
  },
  methods: {
    getCoverTheme,
    getStatusLabel,
    getStatusBtnStyle,
    /**
     * 从路由初始化 Tab
     */
    initFromRoute() {
      const tab = this.$route.query.tab;
      if (tab === "center" || tab === "my") {
        this.activePageTab = tab;
      }
    },
    /**
     * 检索课程列表
     */
    handleSearch() {
      if (this.cpIsMyCourses) {
        this.courseList = filterMyCourseList({
          mainType: this.searchForm.mainType,
          keyword: this.searchForm.keyword,
          learnStatus: this.searchForm.learnStatus
        });
      } else {
        const mainType = this.searchForm.mainType || this.activeCategory;
        this.courseList = filterCourseCenterList({
          mainType,
          keyword: this.searchForm.keyword
        });
      }
    },
    /**
     * 切换顶部页面 Tab
     * @param {string} key - Tab key
     */
    handlePageTabChange(key) {
      this.activePageTab = key;
      if (key === "center" && !this.searchForm.mainType) {
        this.activeCategory = "party";
      }
      this.handleSearch();
    },
    /**
     * 切换课程中心分类 Tab
     * @param {string} key - 分类 key
     */
    handleCategoryTabChange(key) {
      this.activeCategory = key;
      this.searchForm.mainType = "";
      this.handleSearch();
    },
    /**
     * 跳转课程详情
     * @param {Object} item - 课程数据
     */
    handleCourseClick(item) {
      const id = this.cpIsMyCourses ? item.id : item.enrolledId || item.id;
      this.$router.push({
        name: "PingHuEhsMobileMyCourseDetail",
        params: { id: String(id) },
        query: { from: this.activePageTab }
      });
    },
    /**
     * 快捷开始学习
     * @param {Object} item - 课程数据
     */
    handleQuickLearn(item) {
      if (item.learnStatus === "已完成") {
        this.handleCourseClick(item);
        return;
      }
      this.$router.push({
        name: "PingHuEhsMobileMyCourseLearn",
        params: { id: String(item.id) }
      });
    },
    /**
     * 返回上一页
     */
    handleGoBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-my-courses-page {
  min-height: 100vh;
  background: #f0f2f5;
  padding-bottom: 24px;
}

.m-app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1001;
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

.m-page-tabs {
  position: fixed;
  top: 44px;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  height: 44px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;

  &__item {
    flex: 1;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    font-size: 15px;
    color: #606266;
    cursor: pointer;
    position: relative;

    &.is-active {
      color: #409eff;
      font-weight: 600;

      &::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: 0;
        width: 48px;
        height: 3px;
        margin-left: -24px;
        background: #409eff;
        border-radius: 2px;
      }
    }
  }
}

.m-search-panel {
  position: fixed;
  top: 88px;
  left: 0;
  right: 0;
  z-index: 999;
  padding: 10px 12px 0;
  background: #fff;
}

.m-search-row {
  display: flex;
  align-items: center;
  padding: 0 14px;
  height: 36px;
  background: #f5f7fa;
  border-radius: 18px;

  &__icon {
    flex-shrink: 0;
    font-size: 16px;
    color: #c0c4cc;
    margin-right: 8px;
  }

  &__input {
    flex: 1;
    border: none;
    outline: none;
    font-size: 14px;
    color: #303133;
    background: transparent;

    &::placeholder {
      color: #c0c4cc;
    }
  }
}

.m-filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 0 12px;
}

.m-filter-item {
  flex: 1;
  min-width: calc(50% - 4px);
  display: flex;
  align-items: center;

  &__label {
    flex-shrink: 0;
    margin-right: 8px;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  &__select {
    flex: 1;
    min-width: 0;
  }
}

.m-tab-bar {
  position: fixed;
  top: 186px;
  left: 0;
  right: 0;
  z-index: 998;
  display: flex;
  align-items: flex-end;
  height: 44px;
  padding: 0 12px;
  background: #fff;
  border-bottom: 1px solid #f0f2f5;

  &__item {
    flex: 1;
    height: 40px;
    margin: 0;
    padding: 0 4px;
    border: none;
    background: transparent;
    font-size: 14px;
    color: #909399;
    cursor: pointer;
    position: relative;

    &.is-active {
      color: #409eff;
      font-weight: 600;

      &::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: 0;
        width: 28px;
        height: 3px;
        margin-left: -14px;
        background: #409eff;
        border-radius: 2px;
      }
    }
  }
}

.m-app-body {
  margin-top: 186px;
  padding: 12px;

  &--center {
    margin-top: 230px;
  }
}

.m-course-card {
  position: relative;
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  padding: 14px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  cursor: pointer;

  &:active {
    background: #fafafa;
  }

  &__badge {
    position: absolute;
    top: 0;
    right: 0;
    width: 28px;
    height: 28px;
    line-height: 28px;
    text-align: center;
    font-size: 12px;
    color: #fff;
    background: linear-gradient(135deg, #409eff, #66b1ff);
    border-radius: 0 10px 0 10px;
  }

  &__cover {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 72px;
    height: 72px;
    border-radius: 10px;
    color: #fff;
  }

  &__cover-icon {
    font-size: 24px;
    margin-bottom: 4px;
  }

  &__cover-text {
    font-size: 12px;
    font-weight: 500;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__title {
    margin: 0 0 6px;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
    padding-right: 20px;
  }

  &__category {
    margin: 0 0 4px;
    font-size: 13px;
    color: #909399;
  }

  &__summary {
    margin: 0 0 10px;
    font-size: 12px;
    color: #606266;
    line-height: 1.5;
  }

  &__meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__meta-item {
    display: flex;
    align-items: center;
    gap: 3px;
    font-size: 11px;
    color: #909399;

    i {
      font-size: 13px;
    }
  }

  &__status-btn {
    margin-left: auto;
    padding: 4px 12px;
    border: none;
    border-radius: 14px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
  }

  &__join-tag {
    margin-left: auto;
    padding: 2px 10px;
    font-size: 11px;
    color: #409eff;
    background: #ecf5ff;
    border-radius: 10px;

    &.is-joined {
      color: #67c23a;
      background: #f0f9eb;
    }
  }
}

.m-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 16px;

  &__illus {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 120px;
    height: 100px;
    margin-bottom: 16px;
    background: linear-gradient(145deg, #eef1f6 0%, #e4e7ed 100%);
    border-radius: 12px;

    i {
      font-size: 48px;
      color: #c0c4cc;
    }
  }

  &__text {
    margin: 0;
    font-size: 14px;
    color: #c0c4cc;
  }
}

@media (min-width: 769px) {
  .mobile-my-courses-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header,
  .m-page-tabs,
  .m-search-panel,
  .m-tab-bar {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
