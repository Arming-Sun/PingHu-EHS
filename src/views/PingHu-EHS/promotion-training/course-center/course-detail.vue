<template>
  <page-card
    v-if="detailReady"
    title="课程详情"
    border
    :go-back="handleGoBack"
    class="course-detail-page"
  >
    <template #header>
      <el-button v-if="isAdmin" size="small" @click="handleEdit"
        >编辑课程</el-button
      >
    </template>

    <detail-table
      title="基本信息"
      label-width="120px"
      :data="baseInfo"
      :props="baseProps"
    />

    <div class="m-section">
      <div class="m-section__title">课程目录</div>
      <el-collapse v-model="activeChapters">
        <el-collapse-item
          v-for="ch in courseData.chapters"
          :key="ch.id"
          :title="ch.title"
          :name="ch.id"
        >
          <el-table :data="ch.lessons || []" border size="small" stripe>
            <el-table-column
              type="index"
              label="序号"
              width="55"
              align="center"
            />
            <el-table-column prop="title" label="课时名称" min-width="200" />
            <el-table-column
              prop="format"
              label="格式"
              width="80"
              align="center"
            />
            <el-table-column
              prop="duration"
              label="时长"
              width="100"
              align="center"
            />
          </el-table>
          <div v-if="ch.exam" class="m-exam-block">
            <i class="el-icon-edit-outline" />
            <span>关联考试：{{ ch.exam.paperName }}</span>
            <span class="u-meta"
              >时长 {{ ch.exam.duration }} 分钟 · 最多
              {{ ch.exam.maxAttempts }} 次 · {{ ch.exam.evaluateMethod }}</span
            >
          </div>
          <el-empty
            v-if="!(ch.lessons || []).length && !ch.exam"
            description="暂无课时"
            :image-size="50"
          />
        </el-collapse-item>
      </el-collapse>
    </div>

    <detail-table
      v-if="courseData.examConfig && courseData.examConfig.enabled"
      title="考试配置"
      label-width="120px"
      :data="examInfo"
      :props="examProps"
      class="m-section"
    />
  </page-card>
</template>

<script>
import { getCourseById } from "./mock/course-detail-mock";

export default {
  name: "PhEhsPtCourseDetail",
  data() {
    return {
      detailReady: false,
      isAdmin: true,
      courseData: null,
      activeChapters: [],
      baseProps: [
        { label: "课程名称", prop: "courseName", span: 12 },
        { label: "课程分类", prop: "categoryLabel", span: 12 },
        { label: "适用岗位", prop: "applicablePost", span: 12 },
        { label: "是否必修", prop: "requiredText", span: 12 },
        { label: "发布状态", prop: "publishStatus", span: 12 },
        { label: "学习状态", prop: "learnStatus", span: 12 },
        { label: "课时数", prop: "lessonCount", span: 12 },
        { label: "创建时间", prop: "createTime", span: 12 },
        { label: "课程说明", prop: "description", span: 24 }
      ],
      examProps: [
        { label: "关联试卷", prop: "paperName", span: 24 },
        { label: "考试时长", prop: "durationText", span: 8 },
        { label: "最多次数", prop: "maxAttemptsText", span: 8 },
        { label: "评估方法", prop: "evaluateMethod", span: 8 }
      ]
    };
  },
  computed: {
    baseInfo() {
      if (!this.courseData) return {};
      const c = this.courseData;
      return {
        courseName: c.courseName,
        categoryLabel: `${c.typeTag || ""} / ${c.categoryLabel || ""}`,
        applicablePost: c.applicablePost,
        requiredText: c.required ? "必修" : "选修",
        publishStatus: c.publishStatus,
        learnStatus: c.learnStatus,
        lessonCount: `${c.lessonCount} 课时`,
        createTime: c.createTime,
        description: c.description
      };
    },
    examInfo() {
      const cfg = this.courseData?.examConfig || {};
      return {
        paperName: cfg.paperName || "--",
        durationText: `${cfg.duration || 0} 分钟`,
        maxAttemptsText: `${cfg.maxAttempts || 0} 次`,
        evaluateMethod: cfg.evaluateMethod || "--"
      };
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    initPage() {
      const id = this.$route.params.id;
      const course = getCourseById(id);
      if (!course) {
        this.$message.error("未找到课程");
        this.handleGoBack();
        return;
      }
      this.courseData = course;
      this.activeChapters = (course.chapters || []).map(ch => ch.id);
      this.detailReady = true;
    },
    handleEdit() {
      this.$router.push({
        name: "PingHuEhsPtCourseEdit",
        params: { id: this.courseData.id }
      });
    },
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsPtCourseCenter" });
    }
  }
};
</script>

<style lang="scss" scoped>
.course-detail-page {
  .m-section {
    margin-top: 20px;
    &__title {
      margin-bottom: 12px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      border-left: 3px solid #409eff;
    }
  }
  .m-exam-block {
    margin-top: 12px;
    padding: 12px;
    background: #fdf6ec;
    border-radius: 4px;
    font-size: 13px;
    color: #e6a23c;
    .u-meta {
      margin-left: 12px;
      color: #909399;
    }
  }
}
</style>
