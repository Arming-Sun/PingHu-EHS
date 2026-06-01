<template>
  <page-card border class="course-center-page" title="课程中心">
    <template #header>
      <el-button
        type="primary"
        icon="el-icon-plus"
        size="small"
        @click="handleCreateCourse"
      >
        创建课程
      </el-button>
    </template>

    <!-- Banner -->
    <div class="m-banner" />

    <!-- 主分类 + 我的课程 -->
    <div class="m-main-tab-row">
      <div class="m-main-tabs">
        <button
          v-for="tab in mainTabList"
          :key="tab.key"
          type="button"
          class="m-main-tabs__item"
          :class="{ 'is-active': activeMainTab === tab.key }"
          @click="handleMainTabChange(tab.key)"
        >
          {{ tab.label }}
        </button>
      </div>
      <el-button type="primary" plain size="small" @click="handleMyCourses"
        >我的课程</el-button
      >
    </div>

    <!-- 二级分类 -->
    <div class="m-sub-tab-bar">
      <button
        v-for="sub in cpSubCategoryList"
        :key="sub.key"
        type="button"
        class="m-sub-tab-bar__item"
        :class="{ 'is-active': activeSubCategory === sub.key }"
        @click="handleSubCategoryChange(sub.key)"
      >
        {{ sub.label }}
      </button>
    </div>

    <!-- 搜索筛选 -->
    <div class="m-filter-bar">
      <el-input
        v-model="searchForm.keyword"
        placeholder="请输入课程名称搜索"
        clearable
        prefix-icon="el-icon-search"
        class="f-search-input"
        @keyup.enter.native="handleFilterChange"
        @clear="handleFilterChange"
      />
      <span v-if="cpShowPostFilter" class="u-filter-label">适用岗位</span>
      <el-select
        v-if="cpShowPostFilter"
        v-model="searchForm.applicablePost"
        placeholder="请选择适用岗位"
        clearable
        class="f-filter-select"
        @change="handleFilterChange"
      >
        <el-option
          v-for="item in applicablePostOptions"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <span class="u-filter-label">学习状态</span>
      <el-select
        v-model="searchForm.learnStatus"
        placeholder="请选择学习状态"
        clearable
        class="f-filter-select"
        @change="handleFilterChange"
      >
        <el-option
          v-for="item in learnStatusOptions"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-button size="small" @click="handleResetFilter">重置</el-button>
      <span v-if="activeMainTab === 'safety'" class="m-required-stat">
        必修课完成率：<strong>{{ cpRequiredCompletionRate }}%</strong>
      </span>
    </div>

    <!-- 课程卡片列表 -->
    <div v-loading="listLoading" class="m-course-grid">
      <course-card
        v-for="item in displayCourseList"
        :key="item.id"
        :course="item"
        :is-admin="isAdmin"
        :show-applicable-post="cpShowPostFilter"
        @click="handleCourseClick"
        @command="handleCourseCommand"
      />
    </div>
    <div v-if="!listLoading && !displayCourseList.length" class="m-empty">
      <i class="el-icon-document" />
      <p>暂无课程数据</p>
    </div>

    <!-- 分页 -->
    <div v-if="filteredList.length" class="m-pagination">
      <el-pagination
        background
        layout="total, prev, pager, next, sizes, jumper"
        :total="filteredList.length"
        :current-page.sync="pageProps.currentPage"
        :page-size.sync="pageProps.pageSize"
        :page-sizes="[10, 15, 20]"
        @current-change="handlePageChange"
        @size-change="handleSizeChange"
      />
    </div>
  </page-card>
</template>

<script>
import CourseCard from "./components/CourseCard.vue";
import {
  COURSE_MAIN_TAB_LIST,
  COURSE_SUB_CATEGORY_MAP,
  LEARN_STATUS_OPTIONS,
  APPLICABLE_POST_OPTIONS
} from "./mock/course-center-mock";
import { loadCourseList, saveCourseList } from "./mock/course-detail-mock";

export default {
  name: "PhEhsPtCourseCenter",
  components: { CourseCard },
  data() {
    return {
      isAdmin: true,
      listLoading: false,
      activeMainTab: "party",
      activeSubCategory: "all",
      mainTabList: COURSE_MAIN_TAB_LIST,
      learnStatusOptions: LEARN_STATUS_OPTIONS,
      applicablePostOptions: APPLICABLE_POST_OPTIONS,
      allCourseList: [],
      displayCourseList: [],
      searchForm: {
        keyword: "",
        learnStatus: "",
        applicablePost: ""
      },
      pageProps: {
        currentPage: 1,
        pageSize: 10
      }
    };
  },
  computed: {
    cpSubCategoryList() {
      return COURSE_SUB_CATEGORY_MAP[this.activeMainTab] || [];
    },
    cpShowPostFilter() {
      return (
        this.activeMainTab === "safety" || this.activeMainTab === "logistics"
      );
    },
    filteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const learnStatus = this.searchForm.learnStatus;
      const post = this.searchForm.applicablePost;
      return this.allCourseList.filter(item => {
        if (item.mainType !== this.activeMainTab) {
          return false;
        }
        if (
          this.activeSubCategory !== "all" &&
          item.subCategory !== this.activeSubCategory
        ) {
          return false;
        }
        if (item.publishStatus === "已下架" && !this.isAdmin) {
          return false;
        }
        if (!this.isAdmin && item.publishStatus !== "已发布") {
          return false;
        }
        const matchKw =
          !kw ||
          String(item.courseName || "")
            .toLowerCase()
            .includes(kw);
        const matchLearn = !learnStatus || item.learnStatus === learnStatus;
        const matchPost =
          !post ||
          item.applicablePost === post ||
          item.applicablePost === "全员";
        return matchKw && matchLearn && matchPost;
      });
    },
    cpRequiredCompletionRate() {
      const required = this.allCourseList.filter(
        c =>
          c.mainType === "safety" && c.required && c.publishStatus === "已发布"
      );
      if (!required.length) {
        return 0;
      }
      const completed = required.filter(c => c.learnStatus === "已完成").length;
      return Math.round((completed / required.length) * 100);
    }
  },
  mounted() {
    this.loadList();
  },
  activated() {
    this.loadList();
  },
  methods: {
    /**
     * 加载课程列表
     */
    loadList() {
      this.allCourseList = loadCourseList();
      this.refreshDisplayList();
    },
    /**
     * 刷新展示列表（分页切片）
     */
    refreshDisplayList() {
      this.listLoading = true;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.displayCourseList = this.filteredList.slice(
        start,
        start + this.pageProps.pageSize
      );
      this.$nextTick(() => {
        this.listLoading = false;
      });
    },
    /**
     * 筛选变更
     */
    handleFilterChange() {
      this.pageProps.currentPage = 1;
      this.refreshDisplayList();
    },
    /**
     * 重置筛选
     */
    handleResetFilter() {
      this.searchForm = { keyword: "", learnStatus: "", applicablePost: "" };
      this.pageProps.currentPage = 1;
      this.refreshDisplayList();
    },
    /**
     * 切换主分类
     * @param {string} key - 主分类
     */
    handleMainTabChange(key) {
      if (this.activeMainTab === key) {
        return;
      }
      this.activeMainTab = key;
      this.activeSubCategory = "all";
      this.searchForm.applicablePost = "";
      this.pageProps.currentPage = 1;
      this.refreshDisplayList();
    },
    /**
     * 切换二级分类
     * @param {string} key - 二级分类
     */
    handleSubCategoryChange(key) {
      if (this.activeSubCategory === key) {
        return;
      }
      this.activeSubCategory = key;
      this.pageProps.currentPage = 1;
      this.refreshDisplayList();
    },
    handlePageChange() {
      this.refreshDisplayList();
    },
    handleSizeChange() {
      this.pageProps.currentPage = 1;
      this.refreshDisplayList();
    },
    /**
     * 创建课程
     */
    handleCreateCourse() {
      this.$router.push({ name: "PingHuEhsPtCourseCreate" });
    },
    /**
     * 我的课程
     */
    handleMyCourses() {
      this.$router.push({ name: "PingHuEhsPtMyCourses" });
    },
    /**
     * 点击课程卡片
     * @param {Object} course - 课程
     */
    handleCourseClick(course) {
      if (course.publishStatus !== "已发布") {
        this.$message.warning("该课程尚未发布，暂不可学习");
        return;
      }
      this.$router.push({
        name: "PingHuEhsPtCourseLearn",
        params: { id: course.id }
      });
    },
    /**
     * 课程卡片操作
     * @param {Object} payload - 操作参数
     */
    handleCourseCommand({ command, course }) {
      const map = {
        learn: () => this.handleCourseClick(course),
        detail: () =>
          this.$router.push({
            name: "PingHuEhsPtCourseDetail",
            params: { id: course.id }
          }),
        edit: () =>
          this.$router.push({
            name: "PingHuEhsPtCourseEdit",
            params: { id: course.id }
          }),
        publish: () => this.handlePublishCourse(course),
        offline: () => this.handleOfflineCourse(course),
        online: () => this.handlePublishCourse(course, true),
        draft: () => this.handleRevertToDraft(course),
        delete: () => this.handleDeleteCourse(course)
      };
      const fn = map[command];
      if (fn) fn();
    },
    /**
     * 发布课程（草稿 → 已发布）
     */
    handlePublishCourse(course, isRepublish) {
      const tip = isRepublish
        ? "确定重新发布该课程吗？"
        : "发布后员工可在课程中心学习，确定发布吗？";
      this.$confirm(tip, "课程发布", { type: "warning" })
        .then(() => {
          this.updateCourseField(course.id, { publishStatus: "已发布" });
          this.$message.success("课程已发布");
        })
        .catch(() => {});
    },
    /**
     * 下架课程（已发布 → 已下架，保留学习记录）
     */
    handleOfflineCourse(course) {
      this.$confirm(
        "下架后员工不可见，但学习记录将保留。确定下架吗？",
        "课程下架",
        { type: "warning" }
      )
        .then(() => {
          this.updateCourseField(course.id, { publishStatus: "已下架" });
          this.$message.success("课程已下架");
        })
        .catch(() => {});
    },
    /**
     * 转为草稿（已发布/已下架 → 草稿，便于删除）
     */
    handleRevertToDraft(course) {
      this.$confirm(
        "转为草稿后将不在课程中心展示。确定转为草稿吗？",
        "转为草稿",
        { type: "warning" }
      )
        .then(() => {
          this.updateCourseField(course.id, { publishStatus: "草稿" });
          this.$message.success("已转为草稿");
        })
        .catch(() => {});
    },
    /**
     * 删除课程（仅草稿可直接删除）
     */
    handleDeleteCourse(course) {
      if (course.publishStatus !== "草稿") {
        this.$message.warning(
          "仅草稿状态可直接删除；已发布或已下架课程请先转为草稿"
        );
        return;
      }
      this.$confirm(`确定删除课程「${course.courseName}」吗？`, "删除确认", {
        type: "warning"
      })
        .then(() => {
          const list = loadCourseList().filter(c => c.id !== course.id);
          saveCourseList(list);
          this.loadList();
          this.$message.success("课程已删除");
        })
        .catch(() => {});
    },
    /**
     * 更新课程字段并持久化
     */
    updateCourseField(id, fields) {
      const list = loadCourseList();
      const idx = list.findIndex(c => c.id === id);
      if (idx > -1) {
        list[idx] = { ...list[idx], ...fields };
        saveCourseList(list);
        this.loadList();
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.course-center-page {
  ::v-deep .page-card__header {
    justify-content: flex-start;
    padding-bottom: 0;

    .card-title {
      flex: none;
      font-size: 16px;
      font-weight: 600;
      color: #303133;
    }

    .card-control-groups {
      margin-left: auto;
    }
  }

  .m-banner {
    height: 180px;
    margin: 0 -20px 16px;
    background: url("~@/assets/images/pinghu-ehs/course-center-banner.png")
      center / cover no-repeat;
    overflow: hidden;
  }

  .m-main-tab-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0;
  }

  .m-main-tabs {
    display: flex;
    border-bottom: 2px solid #e8eef5;

    &__item {
      padding: 0 24px;
      height: 44px;
      border: none;
      background: transparent;
      font-size: 14px;
      color: #606266;
      cursor: pointer;
      transition: all 0.2s;
      border-bottom: 2px solid transparent;
      margin-bottom: -2px;

      &:hover {
        color: #409eff;
      }

      &.is-active {
        color: #409eff;
        font-weight: 500;
        background: #ecf5ff;
        border-bottom-color: #409eff;
      }
    }
  }

  .m-sub-tab-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 0;
    padding: 0 16px;
    margin: 0 -20px 16px;
    background: linear-gradient(90deg, #e8f4ff 0%, #f0f7ff 100%);
    border-bottom: 1px solid #dce8f5;

    &__item {
      padding: 10px 20px;
      border: none;
      background: transparent;
      font-size: 13px;
      color: #606266;
      cursor: pointer;
      transition: all 0.2s;

      &:hover {
        color: #409eff;
      }

      &.is-active {
        color: #409eff;
        font-weight: 500;
        background: rgba(255, 255, 255, 0.7);
      }
    }
  }

  .m-filter-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 20px;
    padding: 12px 16px;
    background: #fafbfc;
    border-radius: 4px;
    border: 1px solid #ebeef5;
  }

  .f-search-input {
    width: 240px;
  }

  .f-filter-select {
    width: 150px;
  }

  .u-filter-label {
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  .m-required-stat {
    margin-left: auto;
    font-size: 13px;
    color: #606266;

    strong {
      color: #409eff;
      font-size: 16px;
    }
  }

  .m-course-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 16px;
    min-height: 200px;

    @media (max-width: 1600px) {
      grid-template-columns: repeat(4, 1fr);
    }
    @media (max-width: 1200px) {
      grid-template-columns: repeat(3, 1fr);
    }
    @media (max-width: 900px) {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  .m-empty {
    padding: 60px 0;
    text-align: center;
    color: #c0c4cc;

    i {
      font-size: 48px;
      margin-bottom: 12px;
    }

    p {
      margin: 0;
      font-size: 14px;
    }
  }

  .m-pagination {
    margin-top: 24px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
