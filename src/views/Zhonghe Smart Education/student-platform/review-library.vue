<template>
  <div class="review-library-page">
    <!-- 页面标题 -->
    <div class="page-title">复习库</div>

    <!-- 顶部 Banner -->
    <div class="top-banner">
      <img :src="bannerImage" alt="人和家和幸福众和" class="banner-img" />
    </div>

    <!-- 主 Tab 导航 -->
    <div class="main-tabs">
      <div
        v-for="tab in mainTabs"
        :key="tab.key"
        :class="['tab-item', { active: activeTab === tab.key }]"
        @click="handleTabChange(tab.key)"
      >
        <span class="tab-label">{{ tab.label }}</span>
        <el-badge v-if="tab.count > 0" :value="tab.count" class="tab-badge" />
      </div>
    </div>

    <!-- 课节学习内容区 -->
    <div v-show="activeTab === 'courseware'" class="courseware-content">
      <!-- 筛选区域 -->
      <div class="filter-section">
        <div class="filter-group">
          <button
            v-for="type in trainingTypes"
            :key="type.value"
            :class="[
              'filter-btn',
              { active: trainingTypeFilter === type.value }
            ]"
            @click="handleTrainingTypeFilter(type.value)"
          >
            {{ type.label }}
          </button>
        </div>
        <div class="filter-dropdown">
          <el-select
            v-model="problemTypeFilter"
            placeholder="重点问题"
            size="small"
            class="problem-type-select"
            @change="handleProblemTypeFilterChange"
          >
            <el-option
              v-for="opt in problemTypeOptions"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
            />
          </el-select>
        </div>
      </div>

      <!-- 课件列表 -->
      <div class="courseware-list">
        <div
          v-for="item in pagedCoursewareList"
          :key="item.id"
          class="courseware-item"
        >
          <div class="item-thumbnail">
            <img :src="coursewareCover" :alt="item.coursewareName" />
          </div>
          <div class="item-content">
            <div class="item-title">{{ item.coursewareName }}</div>
            <el-tag size="small" type="warning" class="item-type-tag">
              {{ item.trainingType }}
            </el-tag>
            <div class="item-description">
              课节: {{ item.lessonDescription }}
            </div>
            <div v-if="item.problemTags.length > 0" class="item-problem-tags">
              <span
                v-for="tag in item.problemTags"
                :key="tag"
                :class="['problem-tag', tag]"
              >
                <i
                  :class="
                    tag === '重点问题' ? 'el-icon-star-on' : 'el-icon-warning'
                  "
                ></i>
                {{ tag }}
              </span>
            </div>
          </div>
          <div class="item-action">
            <div class="item-progress">
              已学: <span class="progress-value">{{ item.progress }}%</span>
            </div>
            <el-button
              type="primary"
              size="small"
              class="study-btn"
              @click="handleGoToStudy(item)"
            >
              前往学习
            </el-button>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <el-empty
        v-if="filteredCoursewareList.length === 0"
        description="暂无复习内容"
        class="empty-state"
      />

      <!-- 分页 -->
      <div v-if="filteredCoursewareList.length > 0" class="pagination-wrap">
        <el-pagination
          :current-page="pageProps.currentPage"
          :page-size="pageProps.pageSize"
          :total="filteredCoursewareList.length"
          layout="prev, pager, next"
          prev-text="<"
          next-text=">"
          @current-change="handlePageChange"
        />
      </div>
    </div>

    <!-- 随堂测评 Tab 内容 -->
    <div v-show="activeTab === 'assessment'" class="assessment-content">
      <!-- 搜索栏 -->
      <div class="assessment-search">
        <el-input
          v-model="assessmentSearchKeyword"
          placeholder="输入课节名称查找"
          size="medium"
          class="search-input"
          clearable
          @keyup.enter.native="handleAssessmentSearch"
        >
          <el-button
            slot="append"
            icon="el-icon-search"
            @click="handleAssessmentSearch"
          />
        </el-input>
      </div>
      <!-- 随堂测评列表 -->
      <div class="assessment-list">
        <div
          v-for="item in pagedAssessmentList"
          :key="item.id"
          class="assessment-item"
        >
          <div class="assessment-info">
            <span class="assessment-type">随堂测评</span>
            <span class="assessment-source"
              >来自课节: {{ item.lessonName }}</span
            >
            <el-button
              type="text"
              class="go-study-link"
              @click="handleGoToStudy(item)"
            >
              前往学习
            </el-button>
            <el-tag size="small" type="info" class="assessment-status"
              >未通过</el-tag
            >
          </div>
          <el-button
            type="primary"
            size="small"
            class="go-exam-btn"
            @click="handleGoToExam(item)"
          >
            前往考试
          </el-button>
        </div>
      </div>
      <!-- 空状态 -->
      <el-empty
        v-if="filteredAssessmentList.length === 0"
        description="暂无未通过的随堂测评"
        class="empty-state"
      />
      <!-- 分页 -->
      <div v-if="filteredAssessmentList.length > 0" class="pagination-wrap">
        <el-pagination
          :current-page="assessmentPageProps.currentPage"
          :page-size="assessmentPageProps.pageSize"
          :total="filteredAssessmentList.length"
          layout="prev, pager, next"
          prev-text="<"
          next-text=">"
          @current-change="handleAssessmentPageChange"
        />
      </div>
    </div>
    <div v-show="activeTab === 'exam'" class="empty-tab-content">
      <el-empty description="考试习题功能开发中" />
    </div>
  </div>
</template>

<script>
export default {
  name: "ReviewLibrary",
  data() {
    return {
      activeTab: "courseware",
      mainTabs: [
        { key: "courseware", label: "课节学习", count: 5 },
        { key: "assessment", label: "随堂测评", count: 2 }
        // { key: "exam", label: "考试习题", count: 23 } 暂不开发，已隐藏
      ],
      trainingTypeFilter: "all",
      trainingTypes: [
        { value: "all", label: "全部" },
        { value: "应知", label: "应知类" },
        { value: "应会", label: "应会类" },
        { value: "拓展", label: "拓展类" }
      ],
      problemTypeFilter: "all",
      problemTypeOptions: [
        { value: "all", label: "全部标记类型" },
        { value: "重点问题", label: "重点问题" },
        { value: "难点问题", label: "难点问题" }
      ],
      pageProps: {
        currentPage: 1,
        pageSize: 10,
        total: 5
      },
      coursewareList: [],
      bannerImage: "/众和培训平台视图文件/ZHlogo.jpg",
      coursewareCover: "/众和培训平台视图文件/pg2.jpg",
      // 随堂测评
      assessmentList: [],
      assessmentSearchKeyword: "",
      assessmentPageProps: {
        currentPage: 1,
        pageSize: 10,
        total: 0
      }
    };
  },
  computed: {
    /**
     * 过滤后的课件列表（培训类型 + 问题类型）
     */
    filteredCoursewareList() {
      let list = [...this.coursewareList];

      // 培训类型筛选
      if (this.trainingTypeFilter !== "all") {
        list = list.filter(
          item => item.trainingType === this.trainingTypeFilter
        );
      }

      // 问题类型筛选（重点问题/难点问题）
      if (this.problemTypeFilter !== "all") {
        list = list.filter(item =>
          item.problemTags.includes(this.problemTypeFilter)
        );
      }

      return list;
    },
    /**
     * 分页后的课件列表
     */
    pagedCoursewareList() {
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      const end = start + this.pageProps.pageSize;
      return this.filteredCoursewareList.slice(start, end);
    },
    /**
     * 过滤后的随堂测评列表（按课节名称搜索）
     */
    filteredAssessmentList() {
      let list = [...this.assessmentList];
      if (this.assessmentSearchKeyword.trim()) {
        const keyword = this.assessmentSearchKeyword.trim().toLowerCase();
        list = list.filter(item =>
          (item.lessonName || "").toLowerCase().includes(keyword)
        );
      }
      return list;
    },
    /**
     * 分页后的随堂测评列表
     */
    pagedAssessmentList() {
      const start =
        (this.assessmentPageProps.currentPage - 1) *
        this.assessmentPageProps.pageSize;
      const end = start + this.assessmentPageProps.pageSize;
      return this.filteredAssessmentList.slice(start, end);
    }
  },
  created() {
    this.loadCoursewareList();
    this.loadAssessmentList();
  },
  methods: {
    /**
     * 加载课件学习列表（Mock 数据）
     */
    loadCoursewareList() {
      this.coursewareList = [
        {
          id: 1,
          courseId: 1,
          coursewareId: 1,
          lessonId: 3,
          coursewareName: "法律法规课件",
          trainingType: "应知",
          lessonDescription: "简述循环水生产原理和目的",
          progress: 10.5,
          problemTags: ["重点问题", "难点问题"]
        },
        {
          id: 2,
          courseId: 1,
          coursewareId: 1,
          lessonId: 5,
          coursewareName: "原理与目的",
          trainingType: "应知",
          lessonDescription: "简述溶剂精馏原理和目的",
          progress: 90,
          problemTags: ["重点问题"]
        },
        {
          id: 3,
          courseId: 1,
          coursewareId: 2,
          lessonId: 7,
          coursewareName: "工艺流程部分",
          trainingType: "应知",
          lessonDescription: "简述吸附干燥原理和目的",
          progress: 100,
          problemTags: ["难点问题"]
        },
        {
          id: 4,
          courseId: 1,
          coursewareId: 1,
          lessonId: 1,
          coursewareName: "操作规程部分",
          trainingType: "应会",
          lessonDescription: "精制岗位的主要生产目的是什么?",
          progress: 65,
          problemTags: []
        },
        {
          id: 5,
          courseId: 1,
          coursewareId: 3,
          lessonId: 9,
          coursewareName: "环保与安全",
          trainingType: "拓展",
          lessonDescription: "简述吸附塔再生原理和目的",
          progress: 45,
          problemTags: ["重点问题", "难点问题"]
        }
      ];
      this.pageProps.total = this.coursewareList.length;
    },
    /**
     * 切换主 Tab
     */
    handleTabChange(tabKey) {
      this.activeTab = tabKey;
      if (tabKey === "assessment") {
        this.assessmentPageProps.currentPage = 1;
      }
    },
    /**
     * 培训类型筛选
     */
    handleTrainingTypeFilter(value) {
      this.trainingTypeFilter = value;
      this.pageProps.currentPage = 1;
    },
    /**
     * 问题类型下拉筛选
     */
    handleProblemTypeFilterChange() {
      this.pageProps.currentPage = 1;
    },
    /**
     * 分页切换
     */
    handlePageChange(page) {
      this.pageProps.currentPage = page;
    },
    /**
     * 前往学习：跳转到课程学习页面，并自动选中对应课节
     */
    handleGoToStudy(item) {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/course-study",
        query: {
          courseId: item.courseId,
          coursewareId: item.coursewareId,
          lessonId: item.lessonId
        }
      });
    },
    /**
     * 加载随堂测评列表（未通过的随堂测评，系统自动推送）
     * 数据来源：我的课程-课件学习-随堂测评未通过的考试
     */
    loadAssessmentList() {
      // TODO: 调用接口获取未通过的随堂测评列表
      // Mock数据 - 模拟从课件学习中未通过的随堂测评
      this.assessmentList = [
        {
          id: 1,
          courseId: 1,
          coursewareId: 1,
          lessonId: 3,
          lessonName: "精制岗公用工程系统考试",
          coursewareName: "原理与目的部分",
          status: "未通过"
        },
        {
          id: 2,
          courseId: 1,
          coursewareId: 1,
          lessonId: 5,
          lessonName: "精制岗公用工程系统考试",
          coursewareName: "原理与目的部分",
          status: "未通过"
        }
      ];
      this.mainTabs[1].count = this.assessmentList.length;
    },
    /**
     * 随堂测评搜索
     */
    handleAssessmentSearch() {
      this.assessmentPageProps.currentPage = 1;
    },
    /**
     * 随堂测评分页切换
     */
    handleAssessmentPageChange(page) {
      this.assessmentPageProps.currentPage = page;
    },
    /**
     * 前往考试：跳转到该课节关联的随堂测评考试页面
     */
    handleGoToExam(item) {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/exam-taking",
        query: {
          lessonId: item.lessonId,
          courseId: item.courseId,
          coursewareId: item.coursewareId,
          type: "lesson-test"
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.review-library-page {
  padding: 24px;
  background: #f5f7fa;
  min-height: calc(100vh - 60px);

  .page-title {
    font-size: 24px;
    font-weight: 600;
    color: #333;
    margin-bottom: 24px;
  }

  .top-banner {
    position: relative;
    width: 100%;
    height: 180px;
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 24px;
    background: #e4e7ed;

    .banner-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .main-tabs {
    display: flex;
    gap: 0;
    background: #fff;
    border-radius: 8px 8px 0 0;
    padding: 0 24px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    .tab-item {
      position: relative;
      padding: 16px 24px;
      font-size: 16px;
      color: #606266;
      cursor: pointer;
      transition: all 0.3s;
      border-bottom: 3px solid transparent;

      &:hover {
        color: #409eff;
      }

      &.active {
        color: #409eff;
        font-weight: 600;
        border-bottom-color: #409eff;
      }

      .tab-badge {
        position: absolute;
        top: 8px;
        right: 8px;

        ::v-deep .el-badge__content {
          background-color: #f56c6c;
          border: none;
        }
      }
    }
  }

  .courseware-content {
    background: #fff;
    border-radius: 0 0 8px 8px;
    padding: 24px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    min-height: 400px;
  }

  .filter-section {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid #e4e7ed;

    .filter-group {
      display: flex;
      gap: 8px;

      .filter-btn {
        padding: 8px 20px;
        border: 1px solid #dcdfe6;
        border-radius: 4px;
        background: #fff;
        color: #606266;
        font-size: 14px;
        cursor: pointer;
        transition: all 0.3s;

        &:hover {
          border-color: #409eff;
          color: #409eff;
        }

        &.active {
          background: #409eff;
          border-color: #409eff;
          color: #fff;
        }
      }
    }

    .filter-dropdown {
      .problem-type-select {
        width: 160px;
      }
    }
  }

  .courseware-list {
    display: flex;
    flex-direction: column;
    gap: 16px;

    .courseware-item {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 16px;
      background: #fafafa;
      border-radius: 8px;
      border: 1px solid #e4e7ed;
      transition: all 0.3s;

      &:hover {
        background: #f5f7fa;
        border-color: #c0c4cc;
      }

      .item-thumbnail {
        flex-shrink: 0;
        width: 120px;
        height: 90px;
        border-radius: 6px;
        overflow: hidden;
        background: #e4e7ed;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .item-content {
        flex: 1;
        min-width: 0;

        .item-title {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
          margin-bottom: 8px;
        }

        .item-type-tag {
          margin-bottom: 8px;
        }

        .item-description {
          font-size: 14px;
          color: #606266;
          line-height: 1.5;
          margin-bottom: 8px;
        }

        .item-problem-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;

          .problem-tag {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            padding: 2px 10px;
            border: 1px solid #dcdfe6;
            border-radius: 12px;
            font-size: 12px;
            color: #606266;
            background: #fff;

            i {
              font-size: 12px;
            }

            &.重点问题 i {
              color: #ff9800;
            }

            &.难点问题 i {
              color: #f56c6c;
            }
          }
        }
      }

      .item-action {
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 12px;

        .item-progress {
          font-size: 14px;
          color: #606266;

          .progress-value {
            color: #409eff;
            font-weight: 600;
          }
        }

        .study-btn {
          min-width: 100px;
        }
      }
    }
  }

  .empty-state {
    padding: 60px 0;
  }

  .assessment-content {
    background: #fff;
    border-radius: 0 0 8px 8px;
    padding: 24px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    min-height: 400px;
  }

  .assessment-search {
    margin-bottom: 24px;

    .search-input {
      max-width: 400px;

      ::v-deep .el-input-group__append {
        background: #409eff;
        border-color: #409eff;
        padding: 0 15px;

        .el-button {
          color: #fff;
        }
      }
    }
  }

  .assessment-list {
    display: flex;
    flex-direction: column;
    gap: 16px;

    .assessment-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      background: #fafafa;
      border-radius: 8px;
      border: 1px solid #e4e7ed;
      transition: all 0.3s;

      &:hover {
        background: #f5f7fa;
        border-color: #c0c4cc;
      }

      .assessment-info {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
        flex: 1;
        min-width: 0;

        .assessment-type {
          font-size: 14px;
          color: #606266;
          flex-shrink: 0;
        }

        .assessment-source {
          font-size: 14px;
          color: #303133;
        }

        .go-study-link {
          padding: 0 4px;
          font-size: 14px;
        }

        .assessment-status {
          color: #909399;
          border-color: #e4e7ed;
          background: #f4f4f5;
        }
      }

      .go-exam-btn {
        flex-shrink: 0;
        min-width: 100px;
      }
    }
  }

  .empty-tab-content {
    background: #fff;
    border-radius: 0 0 8px 8px;
    padding: 80px 24px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }

  .pagination-wrap {
    display: flex;
    justify-content: center;
    margin-top: 24px;
    padding-top: 24px;
    border-top: 1px solid #e4e7ed;
  }
}
</style>
