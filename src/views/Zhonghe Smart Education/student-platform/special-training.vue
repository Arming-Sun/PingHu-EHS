<template>
  <div class="special-training-page">
    <div class="page-title">专项课程</div>
    <!-- 顶部 Banner -->
    <div class="top-banner">
      <img
        src="/众和培训平台视图文件/ZHlogo.jpg"
        alt="人和家和幸福众和"
        class="banner-img"
      />
    </div>
    <!-- 培训对象筛选 -->
    <div class="training-target-filter">
      <div
        v-for="item in trainingTargetOptions"
        :key="item.value"
        :class="['filter-item', { active: activeTarget === item.value }]"
        @click="handleTargetChange(item.value)"
      >
        {{ item.label }}
      </div>
    </div>
    <!-- 课程列表（与"我的课程"图片样式一致） -->
    <div class="course-list">
      <div
        v-for="course in filteredCourseList"
        :key="course.id"
        class="course-card"
        @click="handleCourseDetail(course)"
      >
        <div
          class="course-card-bg"
          :style="{ backgroundImage: `url(${course.courseCover})` }"
        ></div>
        <div class="course-card-content">
          <h3 class="course-title">{{ course.courseName }}</h3>
          <div class="course-tags">
            <span class="tag tag-normal">{{ course.trainingTarget }}</span>
          </div>
        </div>
      </div>
    </div>
    <el-empty
      v-if="filteredCourseList.length === 0 && !loading"
      description="暂无专项培训课程"
    />
  </div>
</template>

<script>
export default {
  name: "SpecialTraining",
  data() {
    return {
      loading: false,
      activeTarget: "all",
      trainingTargetOptions: [
        { label: "全部", value: "all" },
        { label: "新员工", value: "新员工" },
        { label: "转岗", value: "转岗" },
        { label: "复岗", value: "复岗" }
      ],
      courseList: []
    };
  },
  computed: {
    /**
     * 根据选中的培训对象筛选课程列表
     */
    filteredCourseList() {
      if (this.activeTarget === "all") {
        return this.courseList;
      }
      return this.courseList.filter(
        item => item.trainingTarget === this.activeTarget
      );
    }
  },
  created() {
    this.loadCourseList();
  },
  methods: {
    /**
     * 加载专项课程列表
     * 数据来源：后台专项课程管理创建的课程
     */
    loadCourseList() {
      this.loading = true;
      // TODO: 调用接口获取专项课程列表
      // Mock数据 - 与后台专项课程管理数据结构一致
      setTimeout(() => {
        const lawCover = require("@/assets/images/law-course-cover.png");
        const technicalCover = require("@/assets/images/technical-course-cover.png");
        this.courseList = [
          {
            id: 1,
            courseName: "新员工岗位技术入门培训",
            trainingTarget: "新员工",
            trainingType: "岗位技术",
            courseCover: technicalCover,
            creator: "张三",
            createTime: "2024-01-15 10:30:00"
          },
          {
            id: 2,
            courseName: "新员工安全法律法规培训",
            trainingTarget: "新员工",
            trainingType: "法律法规",
            courseCover: lawCover,
            creator: "李四",
            createTime: "2024-01-16 09:15:00"
          },
          {
            id: 3,
            courseName: "转岗安全生产法律法规培训",
            trainingTarget: "转岗",
            trainingType: "法律法规",
            courseCover: lawCover,
            creator: "李四",
            createTime: "2024-01-16 14:20:00"
          },
          {
            id: 4,
            courseName: "转岗岗位技能培训",
            trainingTarget: "转岗",
            trainingType: "岗位技术",
            courseCover: technicalCover,
            creator: "王五",
            createTime: "2024-01-17 14:20:00"
          },
          {
            id: 5,
            courseName: "复岗安全技能 refresher 课程",
            trainingTarget: "复岗",
            trainingType: "岗位技术",
            courseCover: technicalCover,
            creator: "王五",
            createTime: "2024-01-17 09:00:00"
          },
          {
            id: 6,
            courseName: "复岗法律法规复习",
            trainingTarget: "复岗",
            trainingType: "法律法规",
            courseCover: lawCover,
            creator: "赵六",
            createTime: "2024-01-18 11:00:00"
          }
        ];
        this.loading = false;
      }, 300);
    },
    /**
     * 切换培训对象筛选
     * @param {String} value - 培训对象值
     */
    handleTargetChange(value) {
      this.activeTarget = value;
    },
    /**
     * 处理课程详情/进入学习
     * @param {Object} course - 课程数据
     */
    handleCourseDetail(course) {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/course-detail",
        query: { id: course.id, type: "special" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.special-training-page {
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

  .training-target-filter {
    display: flex;
    gap: 12px;
    margin-bottom: 24px;

    .filter-item {
      padding: 8px 20px;
      border-radius: 4px;
      font-size: 14px;
      color: #606266;
      background: #fff;
      border: 1px solid #dcdfe6;
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        color: #409eff;
        border-color: #409eff;
      }

      &.active {
        color: #fff;
        background: #409eff;
        border-color: #409eff;
      }
    }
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
        background-repeat: no-repeat;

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
          }
        }
      }
    }
  }
}
</style>
