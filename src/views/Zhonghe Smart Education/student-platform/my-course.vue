<template>
  <div class="my-course-page">
    <div class="page-title">我的课程</div>
    <!-- 顶部 Banner -->
    <div class="top-banner">
      <img
        src="/众和培训平台视图文件/ZHlogo.jpg"
        alt="人和家和幸福众和"
        class="banner-img"
      />
    </div>
    <!-- 课程列表 -->
    <div class="course-list">
      <div
        v-for="course in courseList"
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
          <p v-if="course.subtitle" class="course-subtitle">
            {{ course.subtitle }}
          </p>
          <div class="course-tags">
            <span
              v-for="tag in course.tags"
              :key="tag"
              :class="['tag', getTagClass(tag)]"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "MyCourse",
  data() {
    return {
      courseList: []
    };
  },
  created() {
    this.loadCourseList();
  },
  methods: {
    /**
     * 获取标签样式类：法律法规、岗位技术为灰色，应知/应会/拓展为橙色
     */
    getTagClass(tag) {
      return ["法律法规", "岗位技术"].includes(tag)
        ? "tag-normal"
        : "tag-highlight";
    },
    /**
     * 加载课程列表
     */
    loadCourseList() {
      // TODO: 调用接口获取课程列表
      // Mock数据
      this.courseList = [
        {
          id: 1,
          courseName: "学习法律法规",
          subtitle: "3月普法宣传",
          tags: ["法律法规", "应知", "拓展"],
          courseCover: require("@/assets/images/law-course-cover.png")
        },
        {
          id: 2,
          courseName: "岗位技术培训",
          tags: ["岗位技术", "应知", "应会", "拓展"],
          courseCover: require("@/assets/images/technical-course-cover.png")
        }
      ];
    },
    /**
     * 处理课程详情
     */
    handleCourseDetail(course) {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/course-detail",
        query: { id: course.id }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.my-course-page {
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

        .course-subtitle {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.9);
          margin: 0 0 16px 0;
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

            &.tag-highlight {
              background: #ff9800;
              color: #fff;
              border: none;
            }
          }
        }
      }
    }
  }
}
</style>
