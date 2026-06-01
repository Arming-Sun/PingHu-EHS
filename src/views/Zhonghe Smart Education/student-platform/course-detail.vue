<template>
  <div class="course-detail-page">
    <!-- 顶部导航/操作区 -->
    <div class="top-nav-bar">
      <div class="nav-left">
        <span class="back-link" @click="goBack">
          <i class="el-icon-arrow-left"></i>
          <span>{{ (courseInfo && courseInfo.courseType) || "岗位技术" }}</span>
        </span>
      </div>
      <div class="nav-right">
        <el-button icon="el-icon-date" size="small" @click="handleExamRecord"
          >考试记录</el-button
        >
        <el-button
          icon="el-icon-lock"
          size="small"
          @click="handleWrongQuestions"
          >错题库</el-button
        >
        <el-button
          icon="el-icon-folder-opened"
          size="small"
          @click="handleReviewLibrary"
          >复习库</el-button
        >
        <el-button
          icon="el-icon-edit-outline"
          size="small"
          @click="handleCourseNotes"
          >课程笔记</el-button
        >
      </div>
    </div>

    <!-- 二级导航/显示模式选择区 -->
    <div class="secondary-nav-bar">
      <div class="secondary-nav-left">
        <el-button
          :type="activeCategory === '应知类' ? 'primary' : ''"
          :class="{ 'active-category': activeCategory === '应知类' }"
          size="small"
          @click="handleCategoryChange('应知类')"
        >
          应知类
        </el-button>
        <el-button
          :type="activeCategory === '应会类' ? 'primary' : ''"
          :class="{ 'active-category': activeCategory === '应会类' }"
          size="small"
          @click="handleCategoryChange('应会类')"
        >
          应会类
        </el-button>
        <el-button
          :type="activeCategory === '拓展类' ? 'primary' : ''"
          :class="{ 'active-category': activeCategory === '拓展类' }"
          size="small"
          @click="handleCategoryChange('拓展类')"
        >
          拓展类
        </el-button>
      </div>
      <div class="secondary-nav-right">
        <el-button
          :type="viewMode === 'list' ? 'primary' : ''"
          :class="{ 'active-view': viewMode === 'list' }"
          icon="el-icon-menu"
          size="small"
          @click="viewMode = 'list'"
        >
          列表
        </el-button>
        <el-button
          :type="viewMode === 'card' ? 'primary' : ''"
          :class="{ 'active-view': viewMode === 'card' }"
          icon="el-icon-s-grid"
          size="small"
          @click="viewMode = 'card'"
        >
          卡片
        </el-button>
      </div>
    </div>

    <!-- 课程列表区 -->
    <div
      class="course-list-container"
      :class="{ 'card-view': viewMode === 'card' }"
    >
      <!-- 列表视图 -->
      <template v-if="viewMode === 'list'">
        <div
          v-for="item in filteredCoursewareList"
          :key="item.id"
          class="course-item course-item-list"
          @click="handleStartStudy(item)"
        >
          <div class="course-thumbnail">
            <div class="thumbnail-content">
              {{ item.coursewareName }}
            </div>
          </div>
          <div class="course-info">
            <div class="course-title">{{ item.coursewareName }}</div>
            <div class="course-description">
              {{
                item.description ||
                  '课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建"理论-实践—应用"三位一体的学习路径...'
              }}
            </div>
            <div class="course-meta-info">
              <span class="instructor-info">
                主讲师: {{ item.instructors || "高思琪, 柯洳蓝, 路福乐" }}
              </span>
              <span class="progress-info">
                学习进度: {{ item.progress }}%
              </span>
            </div>
          </div>
          <div class="course-action">
            <el-button
              type="primary"
              size="small"
              @click.stop="handleStartStudy(item)"
            >
              {{ item.progress > 0 ? "继续学习" : "去学习" }}
            </el-button>
          </div>
        </div>
      </template>

      <!-- 卡片视图 -->
      <template v-else>
        <div class="course-card-grid">
          <div
            v-for="item in filteredCoursewareList"
            :key="item.id"
            class="course-card"
            @click="handleStartStudy(item)"
          >
            <div class="card-cover">
              <img :src="courseCoverImage" :alt="item.coursewareName" />
              <div class="cover-overlay">
                <div class="cover-title">{{ item.coursewareName }}</div>
              </div>
            </div>
            <div class="card-content">
              <div class="card-title">{{ item.coursewareName }}</div>
              <div class="card-description">
                {{
                  item.description ||
                    '课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建"理论-实践—应用"三位一体的学习路径...'
                }}
              </div>
              <div class="card-instructor">
                <i class="el-icon-user"></i>
                <span>{{ item.instructors || "高思琪, 柯洳蓝, 路福乐" }}</span>
              </div>
              <div class="card-progress">
                <div v-if="item.progress > 0" class="progress-section">
                  <div class="progress-text">学习进度 {{ item.progress }}%</div>
                  <el-progress
                    :percentage="item.progress"
                    :show-text="false"
                    :stroke-width="6"
                  />
                </div>
                <div v-else class="progress-text">学习进度: 未开始</div>
              </div>
              <div class="card-action">
                <el-button
                  type="primary"
                  size="small"
                  @click.stop="handleStartStudy(item)"
                >
                  {{ item.progress > 0 ? "继续学习" : "去学习" }}
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
export default {
  name: "CourseDetail",
  data() {
    return {
      courseId: null,
      courseInfo: null,
      activeCategory: "应知类",
      viewMode: "list",
      coursewareList: [],
      courseCoverImage: "/images/pg2.jpg"
    };
  },
  computed: {
    /**
     * 过滤后的课件列表
     */
    filteredCoursewareList() {
      return this.coursewareList.filter(item => {
        // 根据 activeCategory 过滤
        if (
          this.activeCategory === "应知类" &&
          item.targetQuestionType !== "应知类"
        ) {
          return false;
        }
        if (
          this.activeCategory === "应会类" &&
          item.targetQuestionType !== "应会类"
        ) {
          return false;
        }
        if (
          this.activeCategory === "拓展类" &&
          item.targetQuestionType !== "拓展类"
        ) {
          return false;
        }
        return true;
      });
    }
  },
  created() {
    this.courseId = this.$route.query.id;
    this.loadCourseDetail();
  },
  methods: {
    /**
     * 返回
     */
    goBack() {
      this.$router.push("/zhonghe-smart-education/student-platform/my-course");
    },
    /**
     * 加载课程详情
     */
    loadCourseDetail() {
      // TODO: 调用接口获取课程详情
      // Mock数据
      this.courseInfo = {
        id: this.courseId,
        courseName: "岗位技术",
        courseType: "岗位技术",
        position: "精制主操",
        totalHours: 120,
        progress: 45
      };
      this.loadCourseware();
    },
    /**
     * 加载课件列表
     */
    loadCourseware() {
      // TODO: 调用接口获取课件列表
      // Mock数据
      this.coursewareList = [
        {
          id: 1,
          coursewareName: "原理与目的部分",
          targetQuestionType: "应知类",
          progress: 0,
          instructors: "高思琪, 柯洳蓝, 路福乐",
          description:
            '课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建"理论-实践—应用"三位一体的学习路径...'
        },
        {
          id: 2,
          coursewareName: "工艺流程部分",
          targetQuestionType: "应知类",
          progress: 70,
          instructors: "高思琪, 柯洳蓝, 路福乐",
          description:
            '课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建"理论-实践—应用"三位一体的学习路径...'
        },
        {
          id: 3,
          coursewareName: "原料性质和规格部分",
          targetQuestionType: "应知类",
          progress: 10,
          instructors: "高思琪, 柯洳蓝, 路福乐",
          description:
            '课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建"理论-实践—应用"三位一体的学习路径...'
        },
        {
          id: 4,
          coursewareName: "操作规程部分",
          targetQuestionType: "应会类",
          progress: 91,
          instructors: "高思琪, 柯洳蓝, 路福乐",
          description:
            '课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建"理论-实践—应用"三位一体的学习路径...'
        },
        {
          id: 5,
          coursewareName: "精制岗位事故处理预案和异常情况处理",
          targetQuestionType: "应会类",
          progress: 0,
          instructors: "高思琪, 柯洳蓝, 路福乐",
          description:
            '课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建"理论-实践—应用"三位一体的学习路径...'
        },
        {
          id: 6,
          coursewareName: "环保与安全",
          targetQuestionType: "拓展类",
          progress: 45,
          instructors: "高思琪, 柯洳蓝, 路福乐",
          description:
            '课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建"理论-实践—应用"三位一体的学习路径...'
        },
        {
          id: 7,
          coursewareName: "设备维护与保养",
          targetQuestionType: "应知类",
          progress: 60,
          instructors: "高思琪, 柯洳蓝, 路福乐",
          description:
            '课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建"理论-实践—应用"三位一体的学习路径...'
        },
        {
          id: 8,
          coursewareName: "质量控制与检测",
          targetQuestionType: "拓展类",
          progress: 0,
          instructors: "高思琪, 柯洳蓝, 路福乐",
          description:
            '课程覆盖从研发设计、工艺工程、生产运营到安全环保、设备管理、质量控制的完整产业链关键技术环节,构建"理论-实践—应用"三位一体的学习路径...'
        }
      ];
    },
    /**
     * 处理分类切换
     */
    handleCategoryChange(category) {
      this.activeCategory = category;
    },
    /**
     * 开始学习
     */
    handleStartStudy(item) {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/course-study",
        query: {
          courseId: this.courseId,
          coursewareId: item.id
        }
      });
    },
    /**
     * 处理考试记录
     */
    handleExamRecord() {
      // TODO: 跳转到考试记录页面或显示弹窗
      this.$message.info("考试记录功能");
    },
    /**
     * 处理错题库
     */
    handleWrongQuestions() {
      // TODO: 跳转到错题库页面或显示弹窗
      this.$message.info("错题库功能");
    },
    /**
     * 处理复习库
     */
    handleReviewLibrary() {
      // TODO: 跳转到复习库页面或显示弹窗
      this.$message.info("复习库功能");
    },
    /**
     * 处理课程笔记
     */
    handleCourseNotes() {
      // TODO: 跳转到课程笔记页面或显示弹窗
      this.$message.info("课程笔记功能");
    }
  }
};
</script>

<style lang="scss" scoped>
.course-detail-page {
  padding: 24px;
  background: #f5f7fa;
  min-height: calc(100vh - 60px);

  .top-nav-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    background: #fff;
    border-radius: 8px;
    margin-bottom: 16px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    .nav-left {
      .back-link {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #606266;
        cursor: pointer;
        font-size: 14px;
        transition: color 0.3s;

        &:hover {
          color: #409eff;
        }

        i {
          font-size: 16px;
        }
      }
    }

    .nav-right {
      display: flex;
      gap: 8px;
    }
  }

  .secondary-nav-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    background: #fff;
    border-radius: 8px;
    margin-bottom: 16px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    .secondary-nav-left {
      display: flex;
      gap: 8px;

      .el-button {
        min-width: 80px;
        border-radius: 4px;

        &.active-category {
          background: #409eff;
          border-color: #409eff;
          color: #fff;
          font-weight: 600;
        }

        &:not(.active-category) {
          background: #fff;
          border-color: #dcdfe6;
          color: #606266;

          &:hover {
            background: #f5f7fa;
            border-color: #c0c4cc;
          }
        }
      }
    }

    .secondary-nav-right {
      display: flex;
      gap: 8px;

      .el-button {
        min-width: 80px;
        border-radius: 4px;

        &.active-view {
          background: #409eff;
          border-color: #409eff;
          color: #fff;
          font-weight: 600;
        }

        &:not(.active-view) {
          background: #fff;
          border-color: #dcdfe6;
          color: #606266;

          &:hover {
            background: #f5f7fa;
            border-color: #c0c4cc;
          }
        }
      }
    }
  }

  .course-list-container {
    background: #fff;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    // 列表视图样式
    .course-item-list {
      display: flex;
      align-items: flex-start;
      padding: 20px;
      border-bottom: 1px solid #e4e7ed;
      cursor: pointer;
      transition: background-color 0.3s;

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background: #f5f7fa;
      }

      .course-thumbnail {
        width: 140px;
        height: 90px;
        margin-right: 20px;
        flex-shrink: 0;
        border-radius: 4px;
        overflow: hidden;
        background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
        box-shadow: 0 2px 8px rgba(64, 158, 255, 0.2);

        .thumbnail-content {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          text-align: center;
          padding: 8px;
          line-height: 1.4;
        }
      }

      .course-info {
        flex: 1;
        min-width: 0;

        .course-title {
          font-size: 18px;
          font-weight: 600;
          color: #303133;
          margin-bottom: 12px;
        }

        .course-description {
          font-size: 14px;
          color: #606266;
          line-height: 1.6;
          margin-bottom: 12px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .course-meta-info {
          display: flex;
          gap: 24px;
          font-size: 14px;
          color: #909399;

          .instructor-info {
            flex-shrink: 0;
          }

          .progress-info {
            flex-shrink: 0;
          }
        }
      }

      .course-action {
        margin-left: 20px;
        flex-shrink: 0;
      }
    }

    // 卡片视图样式
    &.card-view {
      padding: 20px;
    }

    .course-card-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;

      .course-card {
        background: #fff;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        cursor: pointer;
        transition: all 0.3s;
        display: flex;
        flex-direction: column;

        &:hover {
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
          transform: translateY(-2px);
        }

        .card-cover {
          width: 100%;
          height: 160px;
          position: relative;
          overflow: hidden;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .cover-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(
              to bottom,
              rgba(0, 0, 0, 0.2),
              rgba(0, 0, 0, 0.5)
            );
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;

            .cover-title {
              color: #fff;
              font-size: 16px;
              font-weight: 600;
              text-align: center;
              line-height: 1.4;
              word-break: break-word;
              text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
            }
          }
        }

        .card-content {
          padding: 16px;
          flex: 1;
          display: flex;
          flex-direction: column;

          .card-title {
            font-size: 16px;
            font-weight: 600;
            color: #303133;
            margin-bottom: 8px;
            line-height: 1.4;
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .card-description {
            font-size: 12px;
            color: #909399;
            line-height: 1.5;
            margin-bottom: 12px;
            flex: 1;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .card-instructor {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 12px;
            color: #606266;
            margin-bottom: 12px;

            i {
              color: #909399;
              font-size: 14px;
            }

            span {
              flex: 1;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }

          .card-progress {
            margin-bottom: 12px;

            .progress-section {
              .progress-text {
                font-size: 12px;
                color: #606266;
                margin-bottom: 6px;
              }
            }

            .progress-text {
              font-size: 12px;
              color: #909399;
            }
          }

          .card-action {
            margin-top: auto;

            .el-button {
              width: 100%;
            }
          }
        }
      }
    }
  }

  // 响应式调整
  @media (max-width: 1600px) {
    .course-list-container .course-card-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (max-width: 1200px) {
    .course-list-container .course-card-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 768px) {
    .course-list-container .course-card-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
