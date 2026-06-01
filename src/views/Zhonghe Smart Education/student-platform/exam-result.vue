<template>
  <div class="exam-result-page">
    <!-- 顶部导航栏 -->
    <div class="result-header">
      <div class="header-left">
        <span class="back-link" @click="handleBack">
          <i class="el-icon-arrow-left"></i>
          <span>考试结果</span>
        </span>
      </div>
    </div>

    <!-- 标签页 -->
    <div class="result-tabs">
      <div
        :class="['tab-item', { active: activeTab === 'basic' }]"
        @click="activeTab = 'basic'"
      >
        基本信息
      </div>
      <div
        :class="['tab-item', { active: activeTab === 'analysis' }]"
        @click="activeTab = 'analysis'"
      >
        答题分析
      </div>
    </div>

    <!-- 基本信息标签页 -->
    <div v-if="activeTab === 'basic'" class="tab-content basic-info-content">
      <!-- 手指口述类型 - 基本信息 -->
      <template v-if="isVerbalExam">
        <div class="verbal-basic-info">
          <div
            class="verbal-result-icon"
            :class="verbalExamData.isPassed ? 'passed' : 'failed'"
          >
            <i
              :class="
                verbalExamData.isPassed ? 'el-icon-success' : 'el-icon-warning'
              "
            ></i>
          </div>
          <div class="verbal-info-table">
            <div class="info-row">
              <span class="info-label">考题总分</span>
              <span class="info-value">{{ verbalExamData.totalScore }} 分</span>
            </div>
            <div class="info-row">
              <span class="info-label">考试得分</span>
              <span class="info-value highlight"
                >{{ verbalExamData.score }} 分</span
              >
            </div>
            <div class="info-row">
              <span class="info-label">考试结果</span>
              <span
                :class="[
                  'info-value',
                  'result-tag',
                  verbalExamData.isPassed ? 'tag-passed' : 'tag-failed'
                ]"
              >
                {{ verbalExamData.isPassed ? "合格" : "不合格" }}
              </span>
            </div>
          </div>
          <div v-if="verbalExamData.allowRetake" class="retest-button-wrapper">
            <el-button type="primary" size="medium" @click="handleRetest">
              重新考试
            </el-button>
          </div>
        </div>
      </template>
      <!-- 线上答题类型 - 基本信息 -->
      <template v-else>
        <!-- 庆祝图标 -->
        <div class="celebration-icon">
          <i
            class="el-icon-success"
            style="font-size: 120px; color: #9c27b0;"
          ></i>
        </div>

        <!-- 正确率显示 -->
        <div class="correct-rate-display">
          <span class="rate-label">正确率: </span>
          <span class="rate-value">{{ correctRate }}%</span>
        </div>

        <!-- 恭喜信息 -->
        <div class="congratulation-message">
          {{ congratulationMessage }}
        </div>

        <!-- 统计表格 -->
        <div class="summary-table">
          <table>
            <thead>
              <tr>
                <th>总题数</th>
                <th>正确题数</th>
                <th>错题数</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{{ totalQuestions }}</td>
                <td>{{ correctQuestions }}</td>
                <td>{{ wrongQuestions }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 重新测评按钮 -->
        <div class="retest-button-wrapper">
          <el-button type="primary" size="medium" @click="handleRetest">
            重新测评
          </el-button>
        </div>
      </template>
    </div>

    <!-- 答题分析标签页 -->
    <div v-if="activeTab === 'analysis'" class="tab-content analysis-content">
      <!-- 手指口述类型 - 答题分析 -->
      <div v-if="isVerbalExam" class="verbal-analysis-container">
        <!-- 考题展示 -->
        <div class="verbal-section">
          <div class="section-title">考题</div>
          <div class="section-content question-text">
            {{ verbalExamData.questionContent }}
          </div>
        </div>

        <!-- 标准操作视频及关键考点 -->
        <div class="verbal-section">
          <div class="section-title">标准操作视频及关键考点</div>
          <div class="section-content">
            <div v-if="verbalExamData.standardVideoUrl" class="video-block">
              <video
                :src="verbalExamData.standardVideoUrl"
                controls
                class="analysis-video"
              ></video>
              <span class="video-label">标准操作视频</span>
            </div>
            <div class="key-points-list">
              <div class="points-label">关键考点：</div>
              <div
                v-for="(kp, idx) in verbalExamData.keyPoints"
                :key="idx"
                class="key-point-item"
              >
                <span class="point-content">{{ kp.content }}</span>
                <span class="point-meta"
                  >分值：{{ kp.score }}分 |
                  {{ kp.matchType === "exact" ? "精确匹配" : "语义匹配" }}</span
                >
              </div>
            </div>
          </div>
        </div>

        <!-- 学生上传视频及得分考点 -->
        <div class="verbal-section">
          <div class="section-title">学生上传视频及得分考点</div>
          <div class="section-content">
            <div v-if="verbalExamData.studentVideoUrl" class="video-block">
              <video
                :src="verbalExamData.studentVideoUrl"
                controls
                class="analysis-video"
              ></video>
              <span class="video-label">实际操作视频</span>
            </div>
            <div class="scored-points-list">
              <div class="points-label">口述得分的考点：</div>
              <div
                v-for="(kp, idx) in verbalExamData.scoredPoints"
                :key="idx"
                class="scored-point-item"
              >
                <i class="el-icon-success"></i>
                <span>{{ kp.content }}</span>
                <span class="point-score">+{{ kp.score }}分</span>
              </div>
              <div v-if="!verbalExamData.scoredPoints.length" class="empty-tip">
                无
              </div>
            </div>
          </div>
        </div>

        <!-- 丢分关键考点 -->
        <div class="verbal-section missed-section">
          <div class="section-title">丢分关键考点</div>
          <div class="section-content">
            <div class="points-desc">
              以下考点未在答题视频中口述，导致丢分：
            </div>
            <div
              v-for="(kp, idx) in verbalExamData.missedPoints"
              :key="idx"
              class="missed-point-item"
            >
              <i class="el-icon-warning-outline"></i>
              <span>{{ kp.content }}</span>
              <span class="point-score lost">-{{ kp.score }}分</span>
            </div>
            <div
              v-if="!verbalExamData.missedPoints.length"
              class="empty-tip success"
            >
              全部考点均已口述
            </div>
          </div>
        </div>
      </div>

      <!-- 线上答题类型 - 答题分析 -->
      <div v-else class="analysis-container">
        <!-- 左侧题目分析区域 -->
        <div class="question-analysis-section">
          <!-- 只看错题开关 -->
          <div class="filter-switch">
            <span class="switch-label">只看错题:</span>
            <el-switch
              v-model="onlyShowWrong"
              active-color="#f56c6c"
              inactive-color="#dcdfe6"
            />
          </div>

          <!-- 题目列表 -->
          <div class="question-list">
            <div
              v-for="(question, index) in filteredQuestionList"
              :key="question.id"
              class="question-analysis-item"
            >
              <!-- 题目类型和编号 -->
              <div class="question-type-header">
                <span
                  :class="[
                    'question-type-tag',
                    getQuestionTypeClass(question.type)
                  ]"
                >
                  {{ getQuestionTypeText(question.type) }}
                </span>
                <span class="question-number">{{ question.index + 1 }}、</span>
              </div>

              <!-- 题目内容 -->
              <div class="question-text">
                {{ question.question }}
                <span class="question-score">({{ question.score }}分)</span>
              </div>

              <!-- 选项列表 -->
              <div class="question-options-analysis">
                <div
                  v-for="(option, optIndex) in question.options"
                  :key="optIndex"
                  :class="[
                    'option-item-analysis',
                    {
                      'user-answer-wrong':
                        question.userAnswer &&
                        isUserAnswer(question, option.value) &&
                        !isCorrectAnswer(question, option.value),
                      'correct-answer': isCorrectAnswer(question, option.value),
                      'user-answer-correct':
                        question.userAnswer &&
                        isUserAnswer(question, option.value) &&
                        isCorrectAnswer(question, option.value)
                    }
                  ]"
                >
                  <span class="option-label">{{ option.label }}.</span>
                  <span class="option-text">{{ option.text }}</span>
                  <span
                    v-if="
                      isUserAnswer(question, option.value) &&
                        !isCorrectAnswer(question, option.value)
                    "
                    class="answer-icon wrong-icon"
                  >
                    <i class="el-icon-close"></i>
                  </span>
                  <span
                    v-if="isCorrectAnswer(question, option.value)"
                    class="answer-icon correct-icon"
                  >
                    <i class="el-icon-check"></i>
                  </span>
                </div>
              </div>

              <!-- 判断题选项 -->
              <div
                v-if="question.type === 'judge'"
                class="question-options-analysis"
              >
                <div
                  :class="[
                    'option-item-analysis',
                    {
                      'user-answer-wrong':
                        question.userAnswer === 'correct' &&
                        question.correctAnswer === 'incorrect',
                      'correct-answer': question.correctAnswer === 'correct',
                      'user-answer-correct':
                        question.userAnswer === 'correct' &&
                        question.correctAnswer === 'correct'
                    }
                  ]"
                >
                  <span class="option-label">A.</span>
                  <span class="option-text">正确</span>
                  <span
                    v-if="
                      question.userAnswer === 'correct' &&
                        question.correctAnswer === 'incorrect'
                    "
                    class="answer-icon wrong-icon"
                  >
                    <i class="el-icon-close"></i>
                  </span>
                  <span
                    v-if="question.correctAnswer === 'correct'"
                    class="answer-icon correct-icon"
                  >
                    <i class="el-icon-check"></i>
                  </span>
                </div>
                <div
                  :class="[
                    'option-item-analysis',
                    {
                      'user-answer-wrong':
                        question.userAnswer === 'incorrect' &&
                        question.correctAnswer === 'correct',
                      'correct-answer': question.correctAnswer === 'incorrect',
                      'user-answer-correct':
                        question.userAnswer === 'incorrect' &&
                        question.correctAnswer === 'incorrect'
                    }
                  ]"
                >
                  <span class="option-label">B.</span>
                  <span class="option-text">错误</span>
                  <span
                    v-if="
                      question.userAnswer === 'incorrect' &&
                        question.correctAnswer === 'correct'
                    "
                    class="answer-icon wrong-icon"
                  >
                    <i class="el-icon-close"></i>
                  </span>
                  <span
                    v-if="question.correctAnswer === 'incorrect'"
                    class="answer-icon correct-icon"
                  >
                    <i class="el-icon-check"></i>
                  </span>
                </div>
              </div>

              <!-- 简答题答案 -->
              <div
                v-if="question.type === 'essay'"
                class="essay-answer-analysis"
              >
                <div class="user-answer-section">
                  <div class="answer-label">你的答案:</div>
                  <div class="answer-content">
                    {{ question.userAnswer || "未作答" }}
                  </div>
                </div>
                <div class="correct-answer-section">
                  <div class="answer-label">正确答案:</div>
                  <div class="answer-content">{{ question.correctAnswer }}</div>
                </div>
              </div>

              <!-- 答题结果反馈 -->
              <div
                :class="[
                  'answer-result-feedback',
                  question.isCorrect ? 'result-correct' : 'result-wrong'
                ]"
              >
                <i
                  :class="
                    question.isCorrect ? 'el-icon-success' : 'el-icon-error'
                  "
                ></i>
                <span>{{ question.isCorrect ? "回答正确" : "回答错误" }}</span>
              </div>

              <!-- 正确答案和用户答案显示 -->
              <div class="answer-comparison">
                <span class="correct-answer-label"
                  >正确答案:
                  {{
                    formatAnswer(question.correctAnswer, question.type)
                  }}</span
                >
                <span class="user-answer-label"
                  >你的答案:
                  {{ formatAnswer(question.userAnswer, question.type) }}</span
                >
              </div>

              <!-- 答案解析 -->
              <div class="answer-analysis">
                <div class="analysis-label">答案解析:</div>
                <div class="analysis-content-text">
                  {{ question.analysis || "暂无解析" }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧答题详情栏 -->
        <div class="answer-details-sidebar">
          <div class="sidebar-header">
            <span class="sidebar-title">答题详情</span>
            <div class="summary-icons">
              <div class="summary-icon correct-icon">
                <span class="icon-number">{{ correctQuestions }}题</span>
              </div>
              <div class="summary-icon wrong-icon">
                <span class="icon-number">{{ wrongQuestions }}题</span>
              </div>
            </div>
          </div>

          <!-- 按题型分类的答题卡 -->
          <div class="answer-sheet">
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
                  v-for="q in singleChoiceQuestions"
                  :key="q.id"
                  :class="[
                    'answer-btn',
                    q.isCorrect ? 'btn-correct' : 'btn-wrong',
                    { current: q.index === currentQuestionIndex }
                  ]"
                  @click="scrollToQuestion(q.index)"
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
                  v-for="q in multipleChoiceQuestions"
                  :key="q.id"
                  :class="[
                    'answer-btn',
                    q.isCorrect ? 'btn-correct' : 'btn-wrong',
                    { current: q.index === currentQuestionIndex }
                  ]"
                  @click="scrollToQuestion(q.index)"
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
                  v-for="q in judgeQuestions"
                  :key="q.id"
                  :class="[
                    'answer-btn',
                    q.isCorrect ? 'btn-correct' : 'btn-wrong',
                    { current: q.index === currentQuestionIndex }
                  ]"
                  @click="scrollToQuestion(q.index)"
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
                  v-for="q in essayQuestions"
                  :key="q.id"
                  :class="[
                    'answer-btn',
                    q.isCorrect ? 'btn-correct' : 'btn-wrong',
                    { current: q.index === currentQuestionIndex }
                  ]"
                  @click="scrollToQuestion(q.index)"
                >
                  {{ q.index + 1 }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ExamResult",
  data() {
    return {
      examId: null,
      examName: "",
      activeTab: "basic", // 当前激活的标签页：basic, analysis
      onlyShowWrong: false, // 只看错题开关
      currentQuestionIndex: 0, // 当前查看的题目索引
      questionList: [], // 题目列表（包含用户答案和正确答案）
      totalQuestions: 0,
      correctQuestions: 0,
      wrongQuestions: 0,
      correctRate: 0,
      // 手指口述考试结果数据
      verbalExamData: {
        totalScore: 100,
        score: 75,
        passScore: 80,
        isPassed: false,
        allowRetake: true,
        questionContent: "苯乙烯、丁二烯、异戊二烯的收料、卸车如何操作？",
        standardVideoUrl: "", // Mock 可填视频 URL
        keyPoints: [
          {
            content: "第一步，检查设备运行状态。",
            score: 25,
            matchType: "exact"
          },
          {
            content: "第二步，确认安全防护措施到位。",
            score: 25,
            matchType: "exact"
          },
          {
            content: "第三步，按照操作规程执行。",
            score: 25,
            matchType: "exact"
          },
          { content: "第四步，记录操作数据。", score: 25, matchType: "exact" }
        ],
        studentVideoUrl: "", // Mock 可填视频 URL
        scoredPoints: [
          { content: "第一步，检查设备运行状态。", score: 25 },
          { content: "第二步，确认安全防护措施到位。", score: 25 },
          { content: "第三步，按照操作规程执行。", score: 25 }
        ],
        missedPoints: [{ content: "第四步，记录操作数据。", score: 25 }]
      }
    };
  },
  computed: {
    /**
     * 是否为手指口述类型考试
     */
    isVerbalExam() {
      return this.$route.query.examSubType === "手指口述";
    },
    /**
     * 过滤后的题目列表
     */
    filteredQuestionList() {
      let list = this.questionList.map((q, index) => ({
        ...q,
        index
      }));

      if (this.onlyShowWrong) {
        list = list.filter(q => !q.isCorrect);
      }

      return list;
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
     * 恭喜信息
     */
    congratulationMessage() {
      if (this.correctRate === 100) {
        return "恭喜你,本节培训内容知识掌握程度很优秀,继续加油!";
      } else if (this.correctRate >= 90) {
        return "恭喜你,本节培训内容知识掌握程度良好,继续努力!";
      } else if (this.correctRate >= 60) {
        return "你已经掌握了大部分内容,还有提升空间,继续加油!";
      } else {
        return "需要加强学习,建议重新学习相关内容后再进行测评!";
      }
    }
  },
  created() {
    this.examId = this.$route.query.examId;
    if (!this.examId) {
      this.$message.error("缺少考试ID参数");
      this.handleBack();
      return;
    }
    this.loadExamResult();
  },
  methods: {
    /**
     * 加载考试结果
     */
    loadExamResult() {
      // TODO: 调用接口获取考试结果
      // Mock数据
      if (this.isVerbalExam) {
        this.examName = "苯乙烯、丁二烯、异戊二烯收料卸车操作考核";
        // verbalExamData 已在 data 中初始化，此处可按 examId 从接口获取后覆盖
        return;
      }

      this.examName = "精制岗公用工程系统考试";

      // Mock题目数据（包含用户答案和正确答案）
      // 根据图片，显示100%正确率，100题全对
      const mockQuestions = [];

      // 添加一些示例题目（包含错题用于演示）
      mockQuestions.push(
        {
          id: 1,
          type: "single",
          question:
            "某企业有员工1000人，发生事故15起，其中重伤事故3起，死亡1人，直接经济损失500万元。根据安全生产事故统计指标，计算千人重伤率。",
          score: 10,
          options: [
            { label: "A", value: "A", text: "千人重伤率0.025" },
            { label: "B", value: "B", text: "千人重伤率0.015" },
            { label: "C", value: "C", text: "百万人火灾死亡率15.66" },
            { label: "D", value: "D", text: "重大事故率0.6" }
          ],
          correctAnswer: "C",
          userAnswer: "C", // 改为正确
          isCorrect: true,
          analysis:
            "根据安全生产事故统计指标计算公式，千人重伤率 = (重伤人数 / 企业员工总数) × 1000 = (3 / 1000) × 1000 = 3。正确答案是C。"
        },
        {
          id: 2,
          type: "multiple",
          question: "安全生产事故统计指标包括哪些？",
          score: 10,
          options: [
            { label: "A", value: "A", text: "千人重伤率0.025" },
            { label: "B", value: "B", text: "千人重伤率0.015" },
            { label: "C", value: "C", text: "百万人火灾死亡率15.66" },
            { label: "D", value: "D", text: "重大事故率0.6" }
          ],
          correctAnswer: ["C", "D"],
          userAnswer: ["C", "D"],
          isCorrect: true,
          analysis:
            "安全生产事故统计指标主要包括：千人死亡率、千人重伤率、百万人火灾死亡率、重大事故率等。选项C和D都是正确的统计指标。"
        }
      );

      // 添加更多题目以达到100题，全部正确
      for (let i = 3; i <= 100; i++) {
        const types = ["single", "multiple", "judge"];
        const type = types[(i - 3) % 3];

        mockQuestions.push({
          id: i,
          type: type,
          question: `这是第${i}道题目，用于演示答题分析功能。题目内容描述安全生产相关知识点，包括安全管理制度、操作规程、应急预案等内容。`,
          score: 10,
          options:
            type !== "judge"
              ? [
                  { label: "A", value: "A", text: "选项A内容" },
                  { label: "B", value: "B", text: "选项B内容" },
                  { label: "C", value: "C", text: "选项C内容" },
                  { label: "D", value: "D", text: "选项D内容" }
                ]
              : [],
          correctAnswer:
            type === "multiple"
              ? ["C", "D"]
              : type === "judge"
              ? "correct"
              : "C",
          userAnswer:
            type === "multiple"
              ? ["C", "D"]
              : type === "judge"
              ? "correct"
              : "C",
          isCorrect: true, // 全部正确
          analysis: `这是第${i}道题目的答案解析，详细说明了为什么选择该答案，包括相关法规依据和实际应用场景。`
        });
      }

      // 为题目添加索引
      this.questionList = mockQuestions.map((q, index) => ({
        ...q,
        index
      }));

      // 计算统计数据
      this.totalQuestions = this.questionList.length;
      this.correctQuestions = this.questionList.filter(q => q.isCorrect).length;
      this.wrongQuestions = this.totalQuestions - this.correctQuestions;
      this.correctRate =
        this.totalQuestions > 0
          ? Math.round((this.correctQuestions / this.totalQuestions) * 100)
          : 0;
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
     * 判断是否是用户答案
     */
    isUserAnswer(question, value) {
      if (question.type === "multiple") {
        return (
          Array.isArray(question.userAnswer) &&
          question.userAnswer.includes(value)
        );
      }
      return question.userAnswer === value;
    },
    /**
     * 判断是否是正确答案
     */
    isCorrectAnswer(question, value) {
      if (question.type === "multiple") {
        return (
          Array.isArray(question.correctAnswer) &&
          question.correctAnswer.includes(value)
        );
      }
      return question.correctAnswer === value;
    },
    /**
     * 格式化答案显示
     */
    formatAnswer(answer, type) {
      if (!answer) return "未作答";
      if (type === "multiple" && Array.isArray(answer)) {
        return answer.sort().join("");
      }
      if (type === "judge") {
        return answer === "correct" ? "正确" : "错误";
      }
      return answer;
    },
    /**
     * 滚动到指定题目
     */
    scrollToQuestion(index) {
      this.currentQuestionIndex = index;
      // 如果当前在"只看错题"模式，需要先关闭
      if (this.onlyShowWrong) {
        const question = this.questionList[index];
        if (question.isCorrect) {
          this.onlyShowWrong = false;
        }
      }
      this.$nextTick(() => {
        // 切换到答题分析标签页
        if (this.activeTab !== "analysis") {
          this.activeTab = "analysis";
        }
        this.$nextTick(() => {
          const questionElement = document.querySelector(
            `.question-analysis-item:nth-child(${this.filteredQuestionList.findIndex(
              q => q.index === index
            ) + 1})`
          );
          if (questionElement) {
            questionElement.scrollIntoView({
              behavior: "smooth",
              block: "start"
            });
          }
        });
      });
    },
    /**
     * 返回
     */
    handleBack() {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/my-exam"
      });
    },
    /**
     * 重新测评/重新考试
     */
    handleRetest() {
      this.$confirm(
        this.isVerbalExam ? "确定要重新考试吗？" : "确定要重新测评吗？",
        "提示",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }
      )
        .then(() => {
          const path = this.isVerbalExam
            ? "/zhonghe-smart-education/student-platform/verbal-exam-taking"
            : "/zhonghe-smart-education/student-platform/exam-taking";
          this.$router.push({
            path,
            query: {
              examId: this.examId,
              examType: "专项考试",
              examName: this.examName,
              ...(this.isVerbalExam && {
                questionContent: this.verbalExamData.questionContent
              })
            }
          });
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.exam-result-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 24px;

  // 顶部导航栏
  .result-header {
    background: #fff;
    padding: 16px 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    margin-bottom: 20px;

    .header-left {
      .back-link {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #909399;
        cursor: pointer;
        font-size: 16px;
        transition: color 0.3s;

        &:hover {
          color: #409eff;
        }

        i {
          font-size: 18px;
        }
      }
    }
  }

  // 标签页
  .result-tabs {
    display: flex;
    gap: 0;
    padding: 0 24px;
    border-bottom: 2px solid #e4e7ed;
    margin-bottom: 24px;

    .tab-item {
      padding: 12px 24px;
      font-size: 16px;
      color: #909399;
      cursor: pointer;
      position: relative;
      transition: color 0.3s;

      &:hover {
        color: #409eff;
      }

      &.active {
        color: #409eff;
        font-weight: 600;

        &::after {
          content: "";
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #409eff 0%, #66b1ff 100%);
          border-radius: 2px 2px 0 0;
        }
      }
    }
  }

  .tab-content {
    padding: 0 24px;
  }

  // 基本信息内容
  .basic-info-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 24px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    max-width: 800px;
    margin: 0 auto;

    .celebration-icon {
      margin-bottom: 24px;
      animation: bounce 1s ease-in-out;
    }

    .correct-rate-display {
      margin-bottom: 16px;
      text-align: center;

      .rate-label {
        font-size: 18px;
        color: #303133;
        margin-right: 8px;
      }

      .rate-value {
        font-size: 48px;
        font-weight: 700;
        color: #409eff;
        letter-spacing: 2px;
      }
    }

    .congratulation-message {
      font-size: 16px;
      color: #606266;
      text-align: center;
      margin-bottom: 32px;
      line-height: 1.6;
    }

    .summary-table {
      width: 100%;
      max-width: 500px;
      margin-bottom: 32px;

      table {
        width: 100%;
        border-collapse: collapse;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

        thead {
          background: #f5f7fa;

          th {
            padding: 16px;
            font-size: 16px;
            font-weight: 600;
            color: #303133;
            text-align: center;
            border-right: 1px solid #e4e7ed;

            &:last-child {
              border-right: none;
            }
          }
        }

        tbody {
          background: #fff;

          td {
            padding: 20px;
            font-size: 20px;
            font-weight: 600;
            color: #409eff;
            text-align: center;
            border-right: 1px solid #e4e7ed;

            &:last-child {
              border-right: none;
            }
          }
        }
      }
    }

    // 手指口述 - 基本信息
    .verbal-basic-info {
      width: 100%;
      max-width: 400px;
      text-align: center;

      .verbal-result-icon {
        width: 80px;
        height: 80px;
        margin: 0 auto 24px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 48px;
        color: #fff;

        &.passed {
          background: #67c23a;
        }

        &.failed {
          background: #e6a23c;
        }
      }

      .verbal-info-table {
        background: #f5f7fa;
        border-radius: 8px;
        padding: 20px;
        margin-bottom: 24px;
        text-align: left;

        .info-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #e4e7ed;

          &:last-child {
            border-bottom: none;
          }

          .info-label {
            font-size: 14px;
            color: #606266;
          }

          .info-value {
            font-size: 16px;
            font-weight: 500;
            color: #303133;

            &.highlight {
              color: #409eff;
              font-size: 18px;
            }

            &.result-tag {
              padding: 4px 12px;
              border-radius: 4px;
              font-size: 14px;

              &.tag-passed {
                background: #f0f9eb;
                color: #67c23a;
              }

              &.tag-failed {
                background: #fdf6ec;
                color: #e6a23c;
              }
            }
          }
        }
      }
    }

    .retest-button-wrapper {
      width: 100%;
      max-width: 200px;

      ::v-deep .el-button {
        width: 100%;
        padding: 12px 24px;
        font-size: 16px;
        border-radius: 6px;
        background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
        border: none;
        box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
        transition: all 0.3s;

        &:hover {
          box-shadow: 0 6px 16px rgba(64, 158, 255, 0.4);
          transform: translateY(-2px);
        }
      }
    }
  }

  // 答题分析内容
  .analysis-content {
    // 手指口述 - 答题分析
    .verbal-analysis-container {
      max-width: 900px;
      margin: 0 auto;
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }

    .verbal-section {
      margin-bottom: 32px;
      padding-bottom: 24px;
      border-bottom: 1px solid #e4e7ed;

      &:last-child {
        border-bottom: none;
        margin-bottom: 0;
      }

      .section-title {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
        margin-bottom: 16px;
      }

      .section-content {
        .question-text {
          font-size: 16px;
          line-height: 1.6;
          color: #606266;
        }

        .video-block {
          margin-bottom: 16px;

          .analysis-video {
            width: 100%;
            max-height: 360px;
            border-radius: 8px;
            background: #000;
          }

          .video-label {
            display: block;
            font-size: 12px;
            color: #909399;
            margin-top: 8px;
          }
        }

        .key-points-list,
        .scored-points-list {
          .points-label {
            font-size: 14px;
            color: #606266;
            margin-bottom: 12px;
          }

          .key-point-item {
            padding: 12px 16px;
            background: #f5f7fa;
            border-radius: 6px;
            margin-bottom: 8px;
            font-size: 14px;

            .point-content {
              display: block;
              color: #303133;
              margin-bottom: 4px;
            }

            .point-meta {
              font-size: 12px;
              color: #909399;
            }
          }

          .scored-point-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 10px 16px;
            background: #f0f9eb;
            border-radius: 6px;
            margin-bottom: 8px;
            font-size: 14px;
            color: #67c23a;

            .el-icon-success {
              font-size: 18px;
            }

            .point-score {
              margin-left: auto;
              color: #67c23a;
              font-weight: 500;
            }
          }
        }

        .points-desc {
          font-size: 14px;
          color: #606266;
          margin-bottom: 12px;
        }

        .empty-tip {
          font-size: 14px;
          color: #909399;
          padding: 16px;

          &.success {
            color: #67c23a;
          }
        }

        .missed-point-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          background: #fdf6ec;
          border-radius: 6px;
          margin-bottom: 8px;
          font-size: 14px;
          color: #e6a23c;

          .el-icon-warning-outline {
            font-size: 18px;
          }

          .point-score.lost {
            margin-left: auto;
            color: #e6a23c;
            font-weight: 500;
          }
        }
      }
    }

    .analysis-container {
      display: flex;
      gap: 20px;
      align-items: flex-start;
    }

    // 左侧题目分析区域
    .question-analysis-section {
      flex: 1;
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);

      .filter-switch {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 24px;
        padding-bottom: 16px;
        border-bottom: 1px solid #e4e7ed;

        .switch-label {
          font-size: 16px;
          color: #606266;
          font-weight: 500;
        }
      }

      .question-list {
        .question-analysis-item {
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 1px solid #f0f0f0;

          &:last-child {
            border-bottom: none;
            margin-bottom: 0;
          }

          .question-type-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 16px;

            .question-type-tag {
              padding: 4px 12px;
              border-radius: 6px;
              font-size: 14px;
              font-weight: 600;
              color: #fff;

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

            .question-number {
              font-size: 16px;
              font-weight: 600;
              color: #303133;
            }
          }

          .question-text {
            font-size: 16px;
            color: #606266;
            line-height: 1.8;
            margin-bottom: 16px;

            .question-score {
              color: #909399;
              margin-left: 8px;
            }
          }

          .question-options-analysis {
            margin-bottom: 16px;

            .option-item-analysis {
              display: flex;
              align-items: center;
              padding: 12px 16px;
              margin-bottom: 8px;
              border-radius: 6px;
              background: #fff;
              border: 1px solid #e4e7ed;
              transition: all 0.3s;
              position: relative;

              .option-label {
                font-weight: 600;
                color: #606266;
                margin-right: 8px;
                min-width: 24px;
              }

              .option-text {
                flex: 1;
                color: #606266;
                font-size: 15px;
              }

              .answer-icon {
                width: 20px;
                height: 20px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                margin-left: 8px;

                &.wrong-icon {
                  background: #f56c6c;
                  color: #fff;
                }

                &.correct-icon {
                  background: #67c23a;
                  color: #fff;
                }
              }

              &.user-answer-wrong {
                background: #fef0f0;
                border-color: #f56c6c;
                color: #f56c6c;

                .option-label,
                .option-text {
                  color: #f56c6c;
                }
              }

              &.correct-answer {
                background: #f0f9ff;
                border-color: #67c23a;
                color: #67c23a;

                .option-label,
                .option-text {
                  color: #67c23a;
                }
              }

              &.user-answer-correct {
                background: #f0f9ff;
                border-color: #67c23a;
                color: #67c23a;

                .option-label,
                .option-text {
                  color: #67c23a;
                }
              }
            }
          }

          .essay-answer-analysis {
            margin-bottom: 16px;

            .user-answer-section,
            .correct-answer-section {
              margin-bottom: 12px;
              padding: 12px;
              border-radius: 6px;

              .answer-label {
                font-size: 14px;
                font-weight: 600;
                color: #606266;
                margin-bottom: 8px;
              }

              .answer-content {
                font-size: 15px;
                color: #303133;
                line-height: 1.6;
                padding: 12px;
                background: #f5f7fa;
                border-radius: 4px;
              }
            }

            .user-answer-section {
              background: #fef0f0;
              border: 1px solid #f56c6c;
            }

            .correct-answer-section {
              background: #f0f9ff;
              border: 1px solid #67c23a;
            }
          }

          .answer-result-feedback {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 12px;

            i {
              font-size: 16px;
            }

            &.result-correct {
              background: #f0f9ff;
              color: #67c23a;
              border: 1px solid #67c23a;
            }

            &.result-wrong {
              background: #fef0f0;
              color: #f56c6c;
              border: 1px solid #f56c6c;
            }
          }

          .answer-comparison {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 16px;
            padding: 12px;
            background: #f5f7fa;
            border-radius: 6px;

            .correct-answer-label {
              font-size: 14px;
              color: #67c23a;
              font-weight: 600;
            }

            .user-answer-label {
              font-size: 14px;
              color: #f56c6c;
              font-weight: 600;
            }
          }

          .answer-analysis {
            padding: 16px;
            background: #f8fbff;
            border-left: 4px solid #409eff;
            border-radius: 4px;

            .analysis-label {
              font-size: 14px;
              font-weight: 600;
              color: #303133;
              margin-bottom: 8px;
            }

            .analysis-content-text {
              font-size: 15px;
              color: #606266;
              line-height: 1.8;
            }
          }
        }
      }
    }

    // 右侧答题详情栏
    .answer-details-sidebar {
      width: 320px;
      flex-shrink: 0;
      background: #fff;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      position: sticky;
      top: 20px;
      max-height: calc(100vh - 100px);
      overflow-y: auto;

      .sidebar-header {
        margin-bottom: 20px;
        padding-bottom: 16px;
        border-bottom: 1px solid #e4e7ed;

        .sidebar-title {
          font-size: 18px;
          font-weight: 600;
          color: #303133;
          display: block;
          margin-bottom: 12px;
        }

        .summary-icons {
          display: flex;
          gap: 12px;

          .summary-icon {
            flex: 1;
            padding: 12px;
            border-radius: 8px;
            text-align: center;

            .icon-number {
              font-size: 16px;
              font-weight: 600;
            }

            &.correct-icon {
              background: #f0f9ff;
              border: 1px solid #67c23a;

              .icon-number {
                color: #67c23a;
              }
            }

            &.wrong-icon {
              background: #fef0f0;
              border: 1px solid #f56c6c;

              .icon-number {
                color: #f56c6c;
              }
            }
          }
        }
      }

      .answer-sheet {
        .question-type-group {
          margin-bottom: 24px;

          .type-label {
            font-size: 16px;
            font-weight: 600;
            color: #303133;
            margin-bottom: 12px;
          }

          .question-buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;

            .answer-btn {
              width: 40px;
              height: 40px;
              border: 1px solid #dcdfe6;
              border-radius: 6px;
              background: #fff;
              color: #606266;
              font-size: 16px;
              font-weight: 500;
              cursor: pointer;
              transition: all 0.3s;

              &:hover {
                transform: translateY(-2px);
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
              }

              &.btn-correct {
                background: linear-gradient(135deg, #67c23a 0%, #85ce61 100%);
                border-color: #67c23a;
                color: #fff;
                box-shadow: 0 2px 8px rgba(103, 194, 58, 0.3);
              }

              &.btn-wrong {
                background: linear-gradient(135deg, #f56c6c 0%, #f78989 100%);
                border-color: #f56c6c;
                color: #fff;
                box-shadow: 0 2px 8px rgba(245, 108, 108, 0.3);
              }

              &.current {
                border-width: 2px;
                border-color: #409eff;
                transform: scale(1.1);
                box-shadow: 0 4px 12px rgba(64, 158, 255, 0.4);
              }
            }
          }
        }
      }
    }
  }
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}
</style>
