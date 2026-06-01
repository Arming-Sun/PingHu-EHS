<template>
  <page-card
    v-if="examReady"
    :title="examData.examName"
    border
    :go-back="handleGoBack"
    class="online-exam-page"
  >
    <template #header>
      <div class="m-exam-toolbar">
        <span v-if="courseName" class="u-course-name">{{ courseName }}</span>
        <span class="u-timer" :class="{ 'is-warning': remainSeconds <= 300 }">
          <i class="el-icon-time" /> 剩余 {{ cpRemainTimeText }}
        </span>
        <el-button
          type="primary"
          size="small"
          :loading="submitLoading"
          @click="handleSubmit"
          >交卷</el-button
        >
      </div>
    </template>

    <div class="m-exam-meta">
      <span>考试时长 {{ examData.duration }} 分钟</span>
      <span>最多 {{ examData.maxAttempts }} 次</span>
      <span>评估方法：{{ examData.evaluateMethod }}</span>
      <span
        >共 {{ examData.questionCount }} 题，满分
        {{ examData.totalScore }} 分</span
      >
    </div>

    <div class="m-question-list">
      <div
        v-for="item in examData.questions"
        :key="item.questionId"
        class="m-question-item"
      >
        <div class="m-question-item__head">
          <span class="u-index">{{ item.sortOrder }}</span>
          <el-tag size="mini" effect="plain">{{ item.questionType }}</el-tag>
          <span class="u-score">{{ item.score }} 分</span>
        </div>
        <p class="m-question-item__content">{{ item.questionContent }}</p>

        <el-radio-group
          v-if="
            item.questionType === '单选题' || item.questionType === '判断题'
          "
          v-model="item.userAnswer"
          class="m-answer-group"
        >
          <el-radio
            v-for="opt in item.options"
            :key="opt.key"
            :label="opt.key"
            class="m-answer-option"
          >
            {{ opt.key }}. {{ opt.text }}
          </el-radio>
        </el-radio-group>

        <el-checkbox-group
          v-else-if="item.questionType === '多选题'"
          v-model="item.userAnswer"
          class="m-answer-group"
        >
          <el-checkbox
            v-for="opt in item.options"
            :key="opt.key"
            :label="opt.key"
            class="m-answer-option"
          >
            {{ opt.key }}. {{ opt.text }}
          </el-checkbox>
        </el-checkbox-group>

        <el-input
          v-else
          v-model="item.userAnswer"
          type="textarea"
          :rows="2"
          placeholder="请输入答案"
        />
      </div>
    </div>
  </page-card>
</template>

<script>
import { getOnlineExamData } from "./mock/online-exam-mock";
import { addExamRecord, buildQuestionSnapshots } from "./mock/my-course-mock";

export default {
  name: "PhEhsPtOnlineExam",
  data() {
    return {
      examReady: false,
      examData: null,
      courseName: "",
      courseId: "",
      remainSeconds: 0,
      timerId: null,
      submitLoading: false
    };
  },
  computed: {
    cpRemainTimeText() {
      const m = Math.floor(this.remainSeconds / 60);
      const s = this.remainSeconds % 60;
      return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
  },
  beforeDestroy() {
    this.clearTimer();
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化考试
     */
    initPage() {
      const paperId = this.$route.query.paperId;
      if (!paperId) {
        this.$message.error("缺少试卷参数");
        this.handleGoBack();
        return;
      }
      this.courseId = this.$route.params.courseId || "";
      this.courseName = this.$route.query.courseName || "";
      const examMeta = {
        examName: this.$route.query.paperName,
        courseName: this.courseName,
        duration: Number(this.$route.query.duration) || 60,
        maxAttempts: Number(this.$route.query.maxAttempts) || 3,
        evaluateMethod: this.$route.query.evaluateMethod || "最高分"
      };
      const data = getOnlineExamData(paperId, examMeta);
      if (!data) {
        this.$message.error("未找到试卷或试题");
        this.handleGoBack();
        return;
      }
      this.examData = data;
      this.remainSeconds = data.duration * 60;
      this.examReady = true;
      this.startTimer();
    },
    startTimer() {
      this.clearTimer();
      this.timerId = setInterval(() => {
        if (this.remainSeconds <= 0) {
          this.clearTimer();
          this.$message.warning("考试时间到，系统将自动交卷");
          this.doSubmit(true);
          return;
        }
        this.remainSeconds -= 1;
      }, 1000);
    },
    clearTimer() {
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
    },
    /**
     * 交卷确认
     */
    handleSubmit() {
      const unanswered = this.examData.questions.filter(q => {
        if (q.questionType === "多选题")
          return !q.userAnswer || !q.userAnswer.length;
        return !String(q.userAnswer || "").trim();
      });
      const msg = unanswered.length
        ? `还有 ${unanswered.length} 题未作答，确定交卷吗？`
        : "确定提交试卷吗？";
      this.$confirm(msg, "交卷确认", { type: "warning" })
        .then(() => this.doSubmit(false))
        .catch(() => {});
    },
    /**
     * 提交并计分
     */
    doSubmit(auto) {
      if (this.submitLoading) return;
      this.submitLoading = true;
      this.clearTimer();
      let score = 0;
      this.examData.questions.forEach(q => {
        const user =
          q.questionType === "多选题"
            ? [...(q.userAnswer || [])].sort().join("")
            : String(q.userAnswer || "").trim();
        const correct =
          q.questionType === "多选题"
            ? String(q.correctAnswer || "")
                .split(/[,，、]/)
                .map(s => s.trim())
                .sort()
                .join("")
            : String(q.correctAnswer || "").trim();
        if (user && user === correct) {
          score += Number(q.score) || 0;
        }
      });
      const passScore = Math.ceil(this.examData.totalScore * 0.6);
      const passed = score >= passScore;
      const usedDuration = Math.max(
        1,
        Math.ceil((this.examData.duration * 60 - this.remainSeconds) / 60)
      );
      addExamRecord({
        courseId: this.courseId,
        courseName: this.courseName,
        examId: this.$route.params.examId || "",
        paperId: this.examData.paperId,
        paperName: this.examData.examName,
        usedDuration,
        score,
        totalScore: this.examData.totalScore,
        passed,
        resultText: passed ? "通过" : "未及格",
        questions: buildQuestionSnapshots(this.examData.questions)
      });
      setTimeout(() => {
        this.submitLoading = false;
        this.$alert(
          `本次得分 ${score} / ${this.examData.totalScore}，${
            passed ? "考试通过" : "未及格"
          }${auto ? "（超时自动交卷）" : ""}`,
          "考试结果",
          {
            confirmButtonText: "返回课程",
            callback: () => this.handleGoBack()
          }
        );
      }, 500);
    },
    handleGoBack() {
      if (this.courseId) {
        this.$router.push({
          name: "PingHuEhsPtCourseLearn",
          params: { id: this.courseId }
        });
      } else {
        this.$router.push({ name: "PingHuEhsPtCourseCenter" });
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.online-exam-page {
  .m-exam-toolbar {
    display: flex;
    align-items: center;
    gap: 16px;
    .u-course-name {
      font-size: 13px;
      color: #909399;
    }
    .u-timer {
      font-size: 14px;
      font-weight: 600;
      color: #409eff;
      &.is-warning {
        color: #f56c6c;
      }
    }
  }
  .m-exam-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 20px;
    padding: 12px 16px;
    background: #f5f7fa;
    border-radius: 4px;
    font-size: 13px;
    color: #606266;
  }
  .m-question-item {
    margin-bottom: 20px;
    padding: 16px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    &__head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
      .u-index {
        font-weight: 600;
        color: #409eff;
      }
      .u-score {
        margin-left: auto;
        font-size: 12px;
        color: #909399;
      }
    }
    &__content {
      margin: 0 0 12px;
      line-height: 1.6;
      color: #303133;
    }
  }
  .m-answer-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .m-answer-option {
    margin: 0;
    line-height: 1.5;
  }
}
</style>
