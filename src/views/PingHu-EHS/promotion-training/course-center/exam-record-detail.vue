<template>
  <page-card
    v-if="detailReady"
    title="考试记录详情"
    border
    :go-back="handleGoBack"
    class="exam-record-detail-page"
  >
    <detail-table
      title="考试信息"
      label-width="120px"
      :data="examInfo"
      :props="examInfoProps"
    />

    <div class="m-section">
      <div class="m-section__title">答题情况</div>
      <div
        v-for="item in recordData.questions"
        :key="item.questionId + '-' + item.sortOrder"
        class="m-question-item"
      >
        <div class="m-question-item__head">
          <span class="u-index">{{ item.sortOrder }}</span>
          <el-tag size="mini" effect="plain">{{ item.questionType }}</el-tag>
          <el-tag
            size="mini"
            :type="item.isCorrect ? 'success' : 'danger'"
            effect="plain"
          >
            {{ item.isCorrect ? "正确" : "错误" }}
          </el-tag>
          <span class="u-score"
            >得分 {{ item.earnedScore }} / {{ item.score }}</span
          >
        </div>
        <p class="m-question-item__content">{{ item.questionContent }}</p>
        <div
          v-if="item.options && item.options.length"
          class="m-question-item__options"
        >
          <div
            v-for="opt in item.options"
            :key="opt.key"
            class="m-option-row"
            :class="cpOptionClass(item, opt.key)"
          >
            <span class="u-option-key">{{ opt.key }}.</span>
            <span>{{ opt.text }}</span>
          </div>
        </div>
        <div class="m-question-item__answer">
          <span
            >我的答案：<strong>{{
              cpFormatAnswer(item.userAnswer)
            }}</strong></span
          >
          <span class="u-correct"
            >正确答案：{{ cpFormatAnswer(item.correctAnswer) }}</span
          >
        </div>
      </div>
      <el-empty
        v-if="!recordData.questions || !recordData.questions.length"
        description="暂无答题明细（该记录为历史 mock 数据）"
        :image-size="80"
      />
    </div>
  </page-card>
</template>

<script>
import {
  getExamRecordById,
  buildQuestionSnapshots
} from "./mock/my-course-mock";
import { getOnlineExamData } from "./mock/online-exam-mock";

export default {
  name: "PhEhsPtExamRecordDetail",
  data() {
    return {
      detailReady: false,
      recordData: null,
      examInfoProps: [
        { label: "所属课程", prop: "courseName", span: 12 },
        { label: "试卷名称", prop: "paperName", span: 12 },
        { label: "考试时间", prop: "submitTime", span: 12 },
        { label: "考试用时", prop: "usedDurationText", span: 12 },
        { label: "得分", prop: "scoreText", span: 12 },
        { label: "考试结果", prop: "resultText", span: 12 },
        { label: "考试次数", prop: "attemptNoText", span: 12 }
      ]
    };
  },
  computed: {
    examInfo() {
      if (!this.recordData) return {};
      const r = this.recordData;
      return {
        courseName: r.courseName,
        paperName: r.paperName,
        submitTime: r.submitTime,
        usedDurationText: `${r.usedDuration || 0} 分钟`,
        scoreText: `${r.score} / ${r.totalScore} 分`,
        resultText: r.resultText,
        attemptNoText: `第 ${r.attemptNo} 次`
      };
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化详情
     */
    initPage() {
      const id = this.$route.params.id;
      let record = getExamRecordById(id);
      if (!record) {
        this.$message.error("未找到考试记录");
        this.handleGoBack();
        return;
      }
      if (!record.questions || !record.questions.length) {
        const examData = getOnlineExamData(record.paperId, {
          examName: record.paperName,
          duration: record.usedDuration || 60
        });
        if (examData && examData.questions.length) {
          const mockQuestions = examData.questions.map((q, i) => ({
            ...q,
            userAnswer:
              i % 2 === 0
                ? q.correctAnswer
                : q.questionType === "多选题"
                ? []
                : "",
            sortOrder: i + 1
          }));
          record = {
            ...record,
            questions: buildQuestionSnapshots(mockQuestions)
          };
        }
      }
      this.recordData = record;
      this.detailReady = true;
    },
    cpFormatAnswer(val) {
      if (Array.isArray(val)) return val.length ? val.join("、") : "未作答";
      return val || "未作答";
    },
    cpOptionClass(item, optKey) {
      const user = Array.isArray(item.userAnswer)
        ? item.userAnswer
        : [item.userAnswer];
      const correct = String(item.correctAnswer || "")
        .split(/[,，、]/)
        .map(s => s.trim());
      const classes = [];
      if (user.includes(optKey)) classes.push("is-user");
      if (correct.includes(optKey)) classes.push("is-correct");
      return classes;
    },
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsPtMyCourses",
        query: { tab: "exam" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.exam-record-detail-page {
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
  .m-question-item {
    margin-bottom: 16px;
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
      margin: 0 0 10px;
      line-height: 1.6;
    }
    &__options {
      margin-bottom: 10px;
    }
    &__answer {
      display: flex;
      flex-wrap: wrap;
      gap: 24px;
      font-size: 13px;
      color: #606266;
      .u-correct {
        color: #67c23a;
      }
    }
  }
  .m-option-row {
    padding: 4px 8px;
    margin-bottom: 4px;
    border-radius: 2px;
    &.is-user {
      background: #ecf5ff;
    }
    &.is-correct {
      border-left: 3px solid #67c23a;
    }
    &.is-user.is-correct {
      background: #f0f9eb;
    }
  }
}
</style>
