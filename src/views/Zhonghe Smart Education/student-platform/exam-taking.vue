<template>
  <div class="exam-taking-page">
    <!-- 顶部导航栏 -->
    <div class="exam-header">
      <div class="header-left">
        <span class="back-link" @click="handleBack">
          <i class="el-icon-arrow-left"></i>
          <span>{{ examType === "专项考试" ? examName : "随堂测试" }}</span>
        </span>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="exam-container">
      <!-- 左侧题目区域 -->
      <div class="question-section">
        <div v-if="currentQuestion" class="question-card">
          <!-- 题目类型标签 -->
          <div
            class="question-type-tag"
            :class="getQuestionTypeClass(currentQuestion.type)"
          >
            {{ getQuestionTypeText(currentQuestion.type) }}
          </div>

          <!-- 题目内容 -->
          <div class="question-content">
            <div class="question-header">
              <span class="question-number"
                >{{ currentQuestionIndex + 1 }}、</span
              >
              <span class="question-text">{{ currentQuestion.question }}</span>
              <span class="question-score"
                >({{ currentQuestion.score }}分)</span
              >
            </div>

            <!-- 单选题 -->
            <div
              v-if="currentQuestion.type === 'single'"
              class="question-options"
            >
              <el-radio-group v-model="answers[currentQuestionIndex]">
                <el-radio
                  v-for="(option, index) in currentQuestion.options"
                  :key="index"
                  :label="option.value"
                  class="option-item"
                >
                  {{ option.label }}. {{ option.text }}
                </el-radio>
              </el-radio-group>
            </div>

            <!-- 多选题 -->
            <div
              v-else-if="currentQuestion.type === 'multiple'"
              class="question-options"
            >
              <el-checkbox-group v-model="answers[currentQuestionIndex]">
                <el-checkbox
                  v-for="(option, index) in currentQuestion.options"
                  :key="index"
                  :label="option.value"
                  class="option-item"
                >
                  {{ option.label }}. {{ option.text }}
                </el-checkbox>
              </el-checkbox-group>
            </div>

            <!-- 判断题 -->
            <div
              v-else-if="currentQuestion.type === 'judge'"
              class="question-options"
            >
              <el-radio-group v-model="answers[currentQuestionIndex]">
                <el-radio label="correct" class="option-item">A. 正确</el-radio>
                <el-radio label="incorrect" class="option-item"
                  >B. 错误</el-radio
                >
              </el-radio-group>
            </div>

            <!-- 简答题 -->
            <div
              v-else-if="currentQuestion.type === 'essay'"
              class="question-answer"
            >
              <el-input
                v-model="answers[currentQuestionIndex]"
                type="textarea"
                :rows="6"
                placeholder="请输入..."
                :maxlength="200"
                show-word-limit
              />
            </div>
          </div>
        </div>

        <!-- 分页导航 -->
        <div class="question-pagination">
          <el-button
            :disabled="currentQuestionIndex === 0"
            icon="el-icon-arrow-left"
            @click="handlePrevQuestion"
          />
          <span class="pagination-info"
            >{{ currentQuestionIndex + 1 }} / {{ questionList.length }}</span
          >
          <el-button
            :disabled="currentQuestionIndex === questionList.length - 1"
            icon="el-icon-arrow-right"
            @click="handleNextQuestion"
          />
        </div>
      </div>

      <!-- 右侧答题详情栏 -->
      <div class="answer-details-section">
        <div class="answer-details-card">
          <div class="details-header">
            <span class="details-title">答题详情</span>
            <div class="timer">
              <i class="el-icon-time"></i>
              <span>{{ formatTime(remainingTime) }}</span>
            </div>
          </div>

          <!-- 按题型分类的题目导航 -->
          <div class="question-navigation">
            <!-- 单选题 -->
            <div
              v-if="singleChoiceQuestions.length > 0"
              class="question-type-group"
            >
              <div class="type-label">
                单选题 (共{{ singleChoiceQuestions.length }}题)
              </div>
              <div class="question-buttons">
                <button
                  v-for="(q, index) in singleChoiceQuestions"
                  :key="q.id"
                  :class="[
                    'question-btn',
                    {
                      answered: isAnswered(q.index),
                      current: q.index === currentQuestionIndex
                    }
                  ]"
                  @click="goToQuestion(q.index)"
                >
                  {{ q.index + 1 }}
                </button>
              </div>
            </div>

            <!-- 多选题 -->
            <div
              v-if="multipleChoiceQuestions.length > 0"
              class="question-type-group"
            >
              <div class="type-label">
                多选题 (共{{ multipleChoiceQuestions.length }}题)
              </div>
              <div class="question-buttons">
                <button
                  v-for="(q, index) in multipleChoiceQuestions"
                  :key="q.id"
                  :class="[
                    'question-btn',
                    {
                      answered: isAnswered(q.index),
                      current: q.index === currentQuestionIndex
                    }
                  ]"
                  @click="goToQuestion(q.index)"
                >
                  {{ q.index + 1 }}
                </button>
              </div>
            </div>

            <!-- 判断题 -->
            <div v-if="judgeQuestions.length > 0" class="question-type-group">
              <div class="type-label">
                判断题 (共{{ judgeQuestions.length }}题)
              </div>
              <div class="question-buttons">
                <button
                  v-for="(q, index) in judgeQuestions"
                  :key="q.id"
                  :class="[
                    'question-btn',
                    {
                      answered: isAnswered(q.index),
                      current: q.index === currentQuestionIndex
                    }
                  ]"
                  @click="goToQuestion(q.index)"
                >
                  {{ q.index + 1 }}
                </button>
              </div>
            </div>

            <!-- 简答题 -->
            <div v-if="essayQuestions.length > 0" class="question-type-group">
              <div class="type-label">
                简答题 (共{{ essayQuestions.length }}题)
              </div>
              <div class="question-buttons">
                <button
                  v-for="(q, index) in essayQuestions"
                  :key="q.id"
                  :class="[
                    'question-btn',
                    {
                      answered: isAnswered(q.index),
                      current: q.index === currentQuestionIndex
                    }
                  ]"
                  @click="goToQuestion(q.index)"
                >
                  {{ q.index + 1 }}
                </button>
              </div>
            </div>
          </div>

          <!-- 交卷按钮 -->
          <div class="submit-section">
            <el-button
              type="primary"
              size="large"
              style="width: 100%;"
              @click="handleSubmit"
            >
              交卷
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <!-- 交卷确认对话框 -->
    <el-dialog
      title="确认交卷"
      :visible.sync="submitDialogVisible"
      width="400px"
    >
      <div class="submit-confirm">
        <p>
          您还有
          <strong>{{ unansweredCount }}</strong> 道题未作答，确定要交卷吗？
        </p>
      </div>
      <div slot="footer">
        <el-button @click="submitDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmSubmit">确定交卷</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "ExamTaking",
  data() {
    return {
      examId: null, // 专项考试ID
      examName: "", // 专项考试名称
      examType: "", // 考试类型：专项考试/随堂测评
      lessonId: null,
      courseId: null,
      coursewareId: null,
      questionList: [],
      answers: [],
      currentQuestionIndex: 0,
      remainingTime: 3600, // 默认60分钟，单位：秒
      timer: null,
      submitDialogVisible: false
    };
  },
  computed: {
    /**
     * 当前题目
     */
    currentQuestion() {
      return this.questionList[this.currentQuestionIndex] || null;
    },
    /**
     * 单选题列表
     */
    singleChoiceQuestions() {
      return this.questionList
        .map((q, index) => ({ ...q, index }))
        .filter(q => q.type === "single");
    },
    /**
     * 多选题列表
     */
    multipleChoiceQuestions() {
      return this.questionList
        .map((q, index) => ({ ...q, index }))
        .filter(q => q.type === "multiple");
    },
    /**
     * 判断题列表
     */
    judgeQuestions() {
      return this.questionList
        .map((q, index) => ({ ...q, index }))
        .filter(q => q.type === "judge");
    },
    /**
     * 简答题列表
     */
    essayQuestions() {
      return this.questionList
        .map((q, index) => ({ ...q, index }))
        .filter(q => q.type === "essay");
    },
    /**
     * 未答题数量
     */
    unansweredCount() {
      return this.answers.filter(answer => {
        if (Array.isArray(answer)) {
          return answer.length === 0;
        }
        return answer === null || answer === undefined || answer === "";
      }).length;
    }
  },
  created() {
    // 获取路由参数
    this.examId = this.$route.query.examId;
    this.examType = this.$route.query.examType || "随堂测评";
    this.examName = this.$route.query.examName || "";
    this.lessonId = this.$route.query.lessonId;
    this.courseId = this.$route.query.courseId;
    this.coursewareId = this.$route.query.coursewareId;

    console.log("ExamTaking created with params:", {
      examId: this.examId,
      examType: this.examType,
      examName: this.examName,
      lessonId: this.lessonId,
      courseId: this.courseId,
      coursewareId: this.coursewareId,
      query: this.$route.query
    });

    // 如果是专项考试，需要examId；如果是随堂测评，需要lessonId
    if (this.examType === "专项考试") {
      if (!this.examId) {
        this.$message.error("缺少考试ID参数");
        this.goBack();
        return;
      }
      // TODO: 调用接口获取专项考试信息（包括考试名称、考试时长等）
      if (!this.examName) {
        this.examName = "精制岗公用工程系统考试"; // Mock数据，如果没有传递则使用默认值
      }
      this.remainingTime = 3600; // 60分钟
    } else {
      if (!this.lessonId) {
        this.$message.error("缺少课节ID参数");
        this.goBackToStudy();
        return;
      }
      this.remainingTime = 1449; // 24分09秒
    }

    this.loadQuestions();
    this.startTimer();
  },
  beforeDestroy() {
    this.clearTimer();
  },
  methods: {
    /**
     * 返回
     */
    handleBack() {
      this.$confirm("确定要退出考试吗？未保存的答案将丢失。", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.goBack();
        })
        .catch(() => {});
    },
    /**
     * 返回（根据考试类型决定返回页面）
     */
    goBack() {
      if (this.examType === "专项考试") {
        // 返回我的考试页面
        this.$router.push({
          path: "/zhonghe-smart-education/student-platform/my-exam"
        });
      } else {
        // 返回课件学习页面
        this.goBackToStudy();
      }
    },
    /**
     * 返回课件学习页面
     */
    goBackToStudy() {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/course-study",
        query: {
          courseId: this.courseId,
          coursewareId: this.coursewareId,
          lessonId: this.lessonId
        }
      });
    },
    /**
     * 加载题目列表
     */
    loadQuestions() {
      // TODO: 调用接口获取题目列表
      // Mock数据
      this.questionList = [
        {
          id: 1,
          type: "single",
          question: "安全生产事故统计指标中，千人重伤率是多少？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "千人重伤率0.01" },
            { label: "B", value: "B", text: "千人重伤率0.015" },
            { label: "C", value: "C", text: "千人重伤率0.02" },
            { label: "D", value: "D", text: "千人重伤率0.025" }
          ]
        },
        {
          id: 2,
          type: "multiple",
          question: "安全生产事故统计指标包括哪些？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "千人死亡率0.015" },
            { label: "B", value: "B", text: "千人重伤率0.015" },
            { label: "C", value: "C", text: "百万人火灾死亡率15.66" },
            { label: "D", value: "D", text: "百万人火灾死亡率20.66" }
          ]
        },
        {
          id: 3,
          type: "judge",
          question:
            "安全生产法规定，生产经营单位的主要负责人对本单位的安全生产工作全面负责。",
          score: 10
        },
        {
          id: 4,
          type: "essay",
          question: "请简述安全生产的基本原则。",
          score: 20
        },
        {
          id: 5,
          type: "single",
          question: "安全生产事故统计指标中，千人死亡率是多少？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "千人死亡率0.01" },
            { label: "B", value: "B", text: "千人死亡率0.015" },
            { label: "C", value: "C", text: "千人死亡率0.02" },
            { label: "D", value: "D", text: "千人死亡率0.025" }
          ]
        },
        {
          id: 6,
          type: "multiple",
          question: "安全生产管理的基本原则包括哪些？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "安全第一" },
            { label: "B", value: "B", text: "预防为主" },
            { label: "C", value: "C", text: "综合治理" },
            { label: "D", value: "D", text: "责任到人" }
          ]
        },
        {
          id: 7,
          type: "single",
          question: "安全生产事故统计指标中，百万人火灾死亡率是多少？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "百万人火灾死亡率10.66" },
            { label: "B", value: "B", text: "百万人火灾死亡率15.66" },
            { label: "C", value: "C", text: "百万人火灾死亡率20.66" },
            { label: "D", value: "D", text: "百万人火灾死亡率25.66" }
          ]
        },
        {
          id: 8,
          type: "judge",
          question:
            "生产经营单位应当建立安全生产责任制，明确各岗位的责任人员、责任范围和考核标准。",
          score: 10
        },
        {
          id: 9,
          type: "multiple",
          question: "安全生产事故的类型包括哪些？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "火灾事故" },
            { label: "B", value: "B", text: "爆炸事故" },
            { label: "C", value: "C", text: "中毒事故" },
            { label: "D", value: "D", text: "机械伤害事故" }
          ]
        },
        {
          id: 10,
          type: "judge",
          question:
            "安全生产法规定，生产经营单位必须为从业人员提供符合国家标准或者行业标准的劳动防护用品。",
          score: 10
        },
        {
          id: 11,
          type: "single",
          question: "安全生产事故统计指标中，千人重伤率是多少？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "千人重伤率0.01" },
            { label: "B", value: "B", text: "千人重伤率0.015" },
            { label: "C", value: "C", text: "千人重伤率0.02" },
            { label: "D", value: "D", text: "千人重伤率0.025" }
          ]
        },
        {
          id: 12,
          type: "multiple",
          question: "安全生产事故统计指标包括哪些？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "千人死亡率0.015" },
            { label: "B", value: "B", text: "千人重伤率0.015" },
            { label: "C", value: "C", text: "百万人火灾死亡率15.66" },
            { label: "D", value: "D", text: "百万人火灾死亡率20.66" }
          ]
        },
        {
          id: 13,
          type: "judge",
          question:
            "安全生产法规定，生产经营单位的主要负责人对本单位的安全生产工作全面负责。",
          score: 10
        },
        {
          id: 14,
          type: "essay",
          question: "请简述安全生产事故的预防措施。",
          score: 20
        },
        {
          id: 15,
          type: "single",
          question: "安全生产事故统计指标中，千人死亡率是多少？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "千人死亡率0.01" },
            { label: "B", value: "B", text: "千人死亡率0.015" },
            { label: "C", value: "C", text: "千人死亡率0.02" },
            { label: "D", value: "D", text: "千人死亡率0.025" }
          ]
        },
        {
          id: 16,
          type: "multiple",
          question: "安全生产管理的基本原则包括哪些？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "安全第一" },
            { label: "B", value: "B", text: "预防为主" },
            { label: "C", value: "C", text: "综合治理" },
            { label: "D", value: "D", text: "责任到人" }
          ]
        },
        {
          id: 17,
          type: "single",
          question: "安全生产事故统计指标中，百万人火灾死亡率是多少？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "百万人火灾死亡率10.66" },
            { label: "B", value: "B", text: "百万人火灾死亡率15.66" },
            { label: "C", value: "C", text: "百万人火灾死亡率20.66" },
            { label: "D", value: "D", text: "百万人火灾死亡率25.66" }
          ]
        },
        {
          id: 18,
          type: "judge",
          question:
            "生产经营单位应当建立安全生产责任制，明确各岗位的责任人员、责任范围和考核标准。",
          score: 10
        },
        {
          id: 19,
          type: "multiple",
          question: "安全生产事故的类型包括哪些？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "火灾事故" },
            { label: "B", value: "B", text: "爆炸事故" },
            { label: "C", value: "C", text: "中毒事故" },
            { label: "D", value: "D", text: "机械伤害事故" }
          ]
        },
        {
          id: 20,
          type: "judge",
          question:
            "安全生产法规定，生产经营单位必须为从业人员提供符合国家标准或者行业标准的劳动防护用品。",
          score: 10
        }
      ];

      // 初始化答案数组
      this.answers = this.questionList.map(q => {
        // 多选题初始化为空数组
        if (q.type === "multiple") {
          return [];
        }
        return null;
      });
    },
    /**
     * 开始倒计时
     */
    startTimer() {
      this.timer = setInterval(() => {
        if (this.remainingTime > 0) {
          this.remainingTime--;
        } else {
          this.clearTimer();
          this.$message.warning("考试时间已到，自动交卷");
          this.confirmSubmit();
        }
      }, 1000);
    },
    /**
     * 清除定时器
     */
    clearTimer() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },
    /**
     * 格式化时间
     */
    formatTime(seconds) {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;
      return `${hours
        .toString()
        .padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    },
    /**
     * 获取题目类型文本
     */
    getQuestionTypeText(type) {
      const typeMap = {
        single: "单选",
        multiple: "多选",
        judge: "判断",
        essay: "简答"
      };
      return typeMap[type] || "";
    },
    /**
     * 获取题目类型样式类
     */
    getQuestionTypeClass(type) {
      const classMap = {
        single: "type-single",
        multiple: "type-multiple",
        judge: "type-judge",
        essay: "type-essay"
      };
      return classMap[type] || "";
    },
    /**
     * 判断题目是否已答
     */
    isAnswered(index) {
      const answer = this.answers[index];
      if (Array.isArray(answer)) {
        return answer.length > 0;
      }
      return answer !== null && answer !== undefined && answer !== "";
    },
    /**
     * 跳转到指定题目
     */
    goToQuestion(index) {
      if (index >= 0 && index < this.questionList.length) {
        this.currentQuestionIndex = index;
      }
    },
    /**
     * 上一题
     */
    handlePrevQuestion() {
      if (this.currentQuestionIndex > 0) {
        this.currentQuestionIndex--;
      }
    },
    /**
     * 下一题
     */
    handleNextQuestion() {
      if (this.currentQuestionIndex < this.questionList.length - 1) {
        this.currentQuestionIndex++;
      }
    },
    /**
     * 处理交卷
     */
    handleSubmit() {
      if (this.unansweredCount > 0) {
        this.submitDialogVisible = true;
      } else {
        this.confirmSubmit();
      }
    },
    /**
     * 确认交卷
     */
    confirmSubmit() {
      this.submitDialogVisible = false;
      this.clearTimer();

      // TODO: 调用接口提交答案
      this.$message.success("交卷成功");

      // 跳转到考试结果页面或返回课件学习页面
      setTimeout(() => {
        this.goBackToStudy();
      }, 1000);
    }
  }
};
</script>

<style lang="scss" scoped>
.exam-taking-page {
  min-height: 100vh;
  background: #f5f7fa;

  .exam-header {
    background: #fff;
    padding: 16px 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    margin-bottom: 20px;

    .header-left {
      .back-link {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #606266;
        cursor: pointer;
        font-size: 18px;
        transition: color 0.3s;

        &:hover {
          color: #409eff;
        }

        i {
          font-size: 20px;
        }
      }
    }
  }

  .exam-container {
    display: flex;
    gap: 20px;
    padding: 0 24px 24px;
    max-width: 1400px;
    margin: 0 auto;
  }

  // 左侧题目区域
  .question-section {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 20px;

    .question-card {
      background: #fff;
      border-radius: 8px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      position: relative;

      .question-type-tag {
        position: absolute;
        top: 16px;
        left: 16px;
        padding: 6px 14px;
        border-radius: 6px;
        font-size: 14px;
        font-weight: 600;
        color: #fff;
        letter-spacing: 0.5px;

        &.type-single {
          background: #409eff;
        }

        &.type-multiple {
          background: #67c23a;
        }

        &.type-judge {
          background: #e6a23c;
        }

        &.type-essay {
          background: #9c27b0;
        }
      }

      .question-content {
        margin-top: 32px;

        .question-header {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          margin-bottom: 24px;
          font-size: 18px;
          line-height: 1.6;

          .question-number {
            font-weight: 600;
            color: #303133;
          }

          .question-text {
            flex: 1;
            color: #606266;
          }

          .question-score {
            color: #909399;
            font-size: 18px;
          }
        }

        .question-options {
          .option-item {
            display: block;
            margin-bottom: 16px;
            font-size: 18px;
            color: #606266;
            line-height: 1.6;
          }
        }

        .question-answer {
          margin-top: 16px;
        }
      }
    }

    .question-pagination {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      padding: 16px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

      .pagination-info {
        font-size: 18px;
        color: #606266;
        min-width: 80px;
        text-align: center;
      }
    }
  }

  // 右侧答题详情栏
  .answer-details-section {
    width: 320px;
    flex-shrink: 0;

    .answer-details-card {
      background: #fff;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      border-left: 4px solid #409eff;
      display: flex;
      flex-direction: column;
      height: calc(100vh - 200px);
      position: sticky;
      top: 20px;

      .details-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20px;
        padding-bottom: 16px;
        border-bottom: 1px solid #e4e7ed;

        .details-title {
          font-size: 18px;
          font-weight: 600;
          color: #303133;
        }

        .timer {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 18px;
          color: #409eff;
          font-weight: 600;

          i {
            font-size: 18px;
          }
        }
      }

      .question-navigation {
        flex: 1;
        overflow-y: auto;
        margin-bottom: 20px;

        .question-type-group {
          margin-bottom: 24px;

          .type-label {
            font-size: 18px;
            font-weight: 600;
            color: #303133;
            margin-bottom: 12px;
          }

          .question-buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;

            .question-btn {
              width: 40px;
              height: 40px;
              border: 1px solid #dcdfe6;
              border-radius: 6px;
              background: #fff;
              color: #606266;
              font-size: 16px;
              font-weight: 500;
              cursor: pointer;
              transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

              &:hover {
                border-color: #409eff;
                color: #409eff;
                transform: translateY(-2px);
                box-shadow: 0 2px 8px rgba(64, 158, 255, 0.2);
              }

              &.answered {
                background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
                border-color: #409eff;
                color: #fff;
                box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
              }

              &.current {
                border-color: #409eff;
                border-width: 2px;
                font-weight: 600;
                background: rgba(64, 158, 255, 0.1);
                color: #409eff;
              }
            }
          }
        }
      }

      .submit-section {
        padding-top: 16px;
        border-top: 1px solid #e4e7ed;
      }
    }
  }

  .submit-confirm {
    padding: 20px 0;
    text-align: center;
    font-size: 18px;
    color: #606266;

    strong {
      color: #f56c6c;
      font-size: 18px;
    }
  }
}
</style>
