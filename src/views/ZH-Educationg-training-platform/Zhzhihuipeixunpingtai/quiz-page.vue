<template>
  <div class="quiz-page">
    <!-- 顶部导航栏 -->
    <header class="platform-header">
      <div class="header-left">
        <div class="logo-container">
          <div class="logo-icon"></div>
          <span class="logo-text">GUANGDONG ZHONGHE</span>
        </div>
        <h1 class="platform-title">众和智能培训平台</h1>
      </div>
      <div class="header-right">
        <div class="notification-icon" @click="handleNotification">
          <i class="el-icon-bell"></i>
          <span class="badge">30+</span>
        </div>
        <div class="user-avatar" @click="handleUserMenu">
          <div class="avatar-circle">
            <img :src="userAvatar" alt="用户头像" />
          </div>
        </div>
      </div>
    </header>

    <!-- 标题栏 -->
    <div class="quiz-header-bar">
      <i class="el-icon-arrow-left back-icon" @click="handleGoBack"></i>
      <span class="quiz-title">随堂测试</span>
    </div>

    <!-- 主体内容区域 -->
    <div class="quiz-content">
      <!-- 左侧题目区域 -->
      <div class="questions-panel">
        <div class="questions-list">
          <div
            v-for="(question, index) in questionList"
            :id="`question-${question.id}`"
            :key="question.id"
            class="question-item"
          >
            <!-- 题目类型标签 -->
            <div class="question-type-tag" :class="`type-${question.type}`">
              {{ question.typeLabel }}
            </div>

            <!-- 题目内容 -->
            <div class="question-content">
              <div class="question-header">
                <span class="question-number"
                  >{{ getQuestionNumber(question) }}、</span
                >
                <span class="question-text">{{ question.text }}</span>
                <span class="question-points">({{ question.points }}分)</span>
              </div>

              <!-- 单选题 -->
              <div v-if="question.type === 'single'" class="question-options">
                <el-radio-group
                  v-model="question.answer"
                  @change="handleAnswerChange(question)"
                >
                  <div
                    v-for="option in question.options"
                    :key="option.key"
                    class="option-item"
                  >
                    <el-radio :label="option.key"
                      >{{ option.key }}、{{ option.text }}</el-radio
                    >
                  </div>
                </el-radio-group>
              </div>

              <!-- 多选题 -->
              <div v-if="question.type === 'multiple'" class="question-options">
                <el-checkbox-group
                  v-model="question.answer"
                  @change="handleAnswerChange(question)"
                >
                  <div
                    v-for="option in question.options"
                    :key="option.key"
                    class="option-item"
                  >
                    <el-checkbox :label="option.key"
                      >{{ option.key }}、{{ option.text }}</el-checkbox
                    >
                  </div>
                </el-checkbox-group>
              </div>

              <!-- 判断题 -->
              <div v-if="question.type === 'judge'" class="question-options">
                <el-radio-group
                  v-model="question.answer"
                  @change="handleAnswerChange(question)"
                >
                  <div class="option-item">
                    <el-radio label="A">A、正确</el-radio>
                  </div>
                  <div class="option-item">
                    <el-radio label="B">B、错误</el-radio>
                  </div>
                </el-radio-group>
              </div>

              <!-- 简答题 -->
              <div v-if="question.type === 'short'" class="question-options">
                <el-input
                  v-model="question.answer"
                  type="textarea"
                  :rows="4"
                  placeholder="请输入..."
                  :maxlength="200"
                  show-word-limit
                  @input="handleAnswerChange(question)"
                ></el-input>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧答题详情栏（固定） -->
      <div class="answer-details-panel">
        <div class="details-header">
          <div class="details-title">
            <span class="title-bar"></span>
            <span class="title-text">答题详情</span>
          </div>
          <div class="timer">
            <i class="el-icon-time"></i>
            <span class="time-text">{{ formatTime(remainingTime) }}</span>
          </div>
        </div>

        <div class="answer-card">
          <!-- 单选题答题卡 -->
          <div class="card-section">
            <div class="section-title">
              单选题（共{{ singleChoiceCount }}题）
            </div>
            <div class="card-buttons">
              <div
                v-for="q in singleChoiceQuestions"
                :key="q.id"
                class="card-button"
                :class="{
                  answered: q.answer,
                  active: currentQuestionId === q.id
                }"
                @click="scrollToQuestion(q.id)"
              >
                {{ q.number }}
              </div>
            </div>
          </div>

          <!-- 多选题答题卡 -->
          <div class="card-section">
            <div class="section-title">
              多选题（共{{ multipleChoiceCount }}题）
            </div>
            <div class="card-buttons">
              <div
                v-for="q in multipleChoiceQuestions"
                :key="q.id"
                class="card-button"
                :class="{
                  answered: q.answer && q.answer.length > 0,
                  active: currentQuestionId === q.id
                }"
                @click="scrollToQuestion(q.id)"
              >
                {{ q.number }}
              </div>
            </div>
          </div>

          <!-- 判断题答题卡 -->
          <div class="card-section">
            <div class="section-title">判断题（共{{ judgeCount }}题）</div>
            <div class="card-buttons">
              <div
                v-for="q in judgeQuestions"
                :key="q.id"
                class="card-button"
                :class="{
                  answered: q.answer,
                  active: currentQuestionId === q.id
                }"
                @click="scrollToQuestion(q.id)"
              >
                {{ q.number }}
              </div>
            </div>
          </div>
        </div>

        <!-- 交卷按钮 -->
        <div class="submit-section">
          <el-button type="primary" class="submit-btn" @click="handleSubmit">
            交卷
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "QuizPage",
  data() {
    return {
      userAvatar: require("@/assets/images/user-avatar.png"),
      remainingTime: 1449, // 剩余时间（秒），24分09秒 = 1449秒
      currentQuestionId: 1, // 当前查看的题目ID
      // Mock数据 - 题目列表
      questionList: [
        {
          id: 1,
          type: "single",
          typeLabel: "单选",
          text: "精制岗位的主要生产目的是什么?",
          points: 10,
          options: [
            { key: "A", text: "生产高质量产品" },
            { key: "B", text: "提高生产效率" },
            { key: "C", text: "降低生产成本" },
            { key: "D", text: "确保安全生产" }
          ],
          answer: "B"
        },
        {
          id: 2,
          type: "single",
          typeLabel: "单选",
          text: "精馏塔的操作压力一般控制在多少?",
          points: 10,
          options: [
            { key: "A", text: "0.1-0.3MPa" },
            { key: "B", text: "0.3-0.5MPa" },
            { key: "C", text: "0.5-0.8MPa" },
            { key: "D", text: "0.8-1.0MPa" }
          ],
          answer: ""
        },
        {
          id: 3,
          type: "single",
          typeLabel: "单选",
          text: "精制岗位的主要原料是什么?",
          points: 10,
          options: [
            { key: "A", text: "溶剂" },
            { key: "B", text: "原料油" },
            { key: "C", text: "催化剂" },
            { key: "D", text: "添加剂" }
          ],
          answer: ""
        },
        {
          id: 4,
          type: "multiple",
          typeLabel: "多选",
          text: "溶剂精馏过程中需要注意哪些安全事项?",
          points: 10,
          options: [
            { key: "A", text: "防止溶剂泄漏" },
            { key: "B", text: "控制操作温度" },
            { key: "C", text: "定期检查设备" },
            { key: "D", text: "保持通风良好" }
          ],
          answer: ["B", "C"]
        },
        {
          id: 5,
          type: "multiple",
          typeLabel: "多选",
          text: "精制岗位的主要设备包括哪些?",
          points: 10,
          options: [
            { key: "A", text: "精馏塔" },
            { key: "B", text: "冷凝器" },
            { key: "C", text: "再沸器" },
            { key: "D", text: "循环泵" }
          ],
          answer: []
        },
        {
          id: 6,
          type: "multiple",
          typeLabel: "多选",
          text: "精制岗位操作人员需要掌握哪些技能?",
          points: 10,
          options: [
            { key: "A", text: "设备操作" },
            { key: "B", text: "安全知识" },
            { key: "C", text: "应急处理" },
            { key: "D", text: "质量检测" }
          ],
          answer: []
        },
        {
          id: 7,
          type: "multiple",
          typeLabel: "多选",
          text: "精制过程中需要监控哪些参数?",
          points: 10,
          options: [
            { key: "A", text: "温度" },
            { key: "B", text: "压力" },
            { key: "C", text: "流量" },
            { key: "D", text: "液位" }
          ],
          answer: []
        },
        {
          id: 8,
          type: "multiple",
          typeLabel: "多选",
          text: "精制岗位的安全防护措施包括哪些?",
          points: 10,
          options: [
            { key: "A", text: "佩戴防护用品" },
            { key: "B", text: "遵守操作规程" },
            { key: "C", text: "定期安全检查" },
            { key: "D", text: "应急演练" }
          ],
          answer: []
        },
        {
          id: 9,
          type: "multiple",
          typeLabel: "多选",
          text: "精制岗位常见的异常情况有哪些?",
          points: 10,
          options: [
            { key: "A", text: "设备故障" },
            { key: "B", text: "参数异常" },
            { key: "C", text: "泄漏事故" },
            { key: "D", text: "停电停水" }
          ],
          answer: []
        },
        {
          id: 10,
          type: "multiple",
          typeLabel: "多选",
          text: "精制岗位的质量控制要点包括哪些?",
          points: 10,
          options: [
            { key: "A", text: "原料质量" },
            { key: "B", text: "操作参数" },
            { key: "C", text: "产品检测" },
            { key: "D", text: "记录管理" }
          ],
          answer: []
        },
        {
          id: 11,
          type: "multiple",
          typeLabel: "多选",
          text: "精制岗位的环境保护措施包括哪些?",
          points: 10,
          options: [
            { key: "A", text: "废气处理" },
            { key: "B", text: "废水处理" },
            { key: "C", text: "固废管理" },
            { key: "D", text: "噪声控制" }
          ],
          answer: []
        },
        {
          id: 12,
          type: "multiple",
          typeLabel: "多选",
          text: "精制岗位的节能措施包括哪些?",
          points: 10,
          options: [
            { key: "A", text: "优化操作" },
            { key: "B", text: "设备维护" },
            { key: "C", text: "余热回收" },
            { key: "D", text: "能源管理" }
          ],
          answer: []
        },
        {
          id: 13,
          type: "multiple",
          typeLabel: "多选",
          text: "精制岗位的培训内容包括哪些?",
          points: 10,
          options: [
            { key: "A", text: "理论知识" },
            { key: "B", text: "操作技能" },
            { key: "C", text: "安全知识" },
            { key: "D", text: "应急处理" }
          ],
          answer: []
        },
        {
          id: 14,
          type: "judge",
          typeLabel: "判断",
          text: "精制岗位操作人员必须持证上岗。",
          points: 10,
          answer: "A"
        },
        {
          id: 15,
          type: "judge",
          typeLabel: "判断",
          text: "精制过程中可以随意调整操作参数。",
          points: 10,
          answer: ""
        },
        {
          id: 16,
          type: "judge",
          typeLabel: "判断",
          text: "精制岗位需要定期进行安全培训。",
          points: 10,
          answer: ""
        },
        {
          id: 17,
          type: "judge",
          typeLabel: "判断",
          text: "精制岗位操作人员可以单独作业。",
          points: 10,
          answer: ""
        },
        {
          id: 18,
          type: "judge",
          typeLabel: "判断",
          text: "精制岗位需要建立完善的操作记录。",
          points: 10,
          answer: ""
        },
        {
          id: 19,
          type: "short",
          typeLabel: "简答",
          text: "请简述溶剂精馏的原理和目的。",
          points: 10,
          answer: ""
        },
        {
          id: 20,
          type: "short",
          typeLabel: "简答",
          text: "请说明精制岗位异常情况的处理方法。",
          points: 10,
          answer: ""
        }
      ],
      timer: null // 计时器
    };
  },
  computed: {
    /**
     * 单选题列表
     */
    singleChoiceQuestions() {
      return this.questionList
        .filter(q => q.type === "single")
        .map((q, index) => ({
          ...q,
          number: index + 1
        }));
    },
    /**
     * 多选题列表
     */
    multipleChoiceQuestions() {
      return this.questionList
        .filter(q => q.type === "multiple")
        .map((q, index) => ({
          ...q,
          number: index + 1
        }));
    },
    /**
     * 判断题列表
     */
    judgeQuestions() {
      return this.questionList
        .filter(q => q.type === "judge")
        .map((q, index) => ({
          ...q,
          number: index + 1
        }));
    },
    /**
     * 单选题数量
     */
    singleChoiceCount() {
      return this.singleChoiceQuestions.length;
    },
    /**
     * 多选题数量
     */
    multipleChoiceCount() {
      return this.multipleChoiceQuestions.length;
    },
    /**
     * 判断题数量
     */
    judgeCount() {
      return this.judgeQuestions.length;
    }
  },
  mounted() {
    // 启动计时器
    this.startTimer();
    // 监听滚动，更新当前题目
    this.handleScroll();
  },
  beforeDestroy() {
    // 清理计时器
    if (this.timer) {
      clearInterval(this.timer);
    }
  },
  methods: {
    /**
     * 获取题目编号（按题型分别编号）
     */
    getQuestionNumber(question) {
      const sameTypeQuestions = this.questionList.filter(
        q => q.type === question.type
      );
      const index = sameTypeQuestions.findIndex(q => q.id === question.id);
      return index + 1;
    },
    /**
     * 启动计时器
     */
    startTimer() {
      this.timer = setInterval(() => {
        if (this.remainingTime > 0) {
          this.remainingTime--;
        } else {
          // 时间到，自动交卷
          clearInterval(this.timer);
          this.handleSubmit();
        }
      }, 1000);
    },
    /**
     * 格式化时间显示
     */
    formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${String(mins).padStart(2, "0")}:${String(secs).padStart(
        2,
        "0"
      )}`;
    },
    /**
     * 处理答案变化
     */
    handleAnswerChange(question) {
      // 触发答题卡更新
      this.$forceUpdate();
    },
    /**
     * 滚动到指定题目
     */
    scrollToQuestion(questionId) {
      this.currentQuestionId = questionId;
      const questionElement = document.getElementById(`question-${questionId}`);
      if (questionElement) {
        const questionsPanel = document.querySelector(".questions-panel");
        const offsetTop = questionElement.offsetTop - questionsPanel.offsetTop;
        questionsPanel.scrollTo({
          top: offsetTop - 20,
          behavior: "smooth"
        });
      }
    },
    /**
     * 处理滚动，更新当前题目
     */
    handleScroll() {
      const questionsPanel = document.querySelector(".questions-panel");
      if (questionsPanel) {
        questionsPanel.addEventListener("scroll", () => {
          const scrollTop = questionsPanel.scrollTop;
          const panelTop = questionsPanel.offsetTop;

          // 找到当前可见的题目
          for (let i = 0; i < this.questionList.length; i++) {
            const questionElement = document.getElementById(
              `question-${this.questionList[i].id}`
            );
            if (questionElement) {
              const questionTop = questionElement.offsetTop - panelTop;
              const questionBottom = questionTop + questionElement.offsetHeight;

              if (
                scrollTop >= questionTop - 100 &&
                scrollTop < questionBottom
              ) {
                this.currentQuestionId = this.questionList[i].id;
                break;
              }
            }
          }
        });
      }
    },
    /**
     * 返回课件学习页面
     */
    handleGoBack() {
      this.$router.go(-1);
    },
    /**
     * 处理通知点击
     */
    handleNotification() {
      this.$message.info("通知功能待开发");
    },
    /**
     * 处理用户菜单点击
     */
    handleUserMenu() {
      this.$message.info("用户菜单功能待开发");
    },
    /**
     * 处理交卷
     */
    handleSubmit() {
      this.$confirm("确定要交卷吗？交卷后将无法修改答案。", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          // 停止计时器
          if (this.timer) {
            clearInterval(this.timer);
          }
          // TODO: 提交答案
          this.$message.success("交卷成功");
          // 返回课件学习页面
          this.$router.go(-1);
        })
        .catch(() => {
          // 取消交卷
        });
    }
  }
};
</script>

<style lang="scss" scoped>
.quiz-page {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
  overflow: hidden;
}

// 顶部导航栏
.platform-header {
  height: 64px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  z-index: 1000;
  flex-shrink: 0;

  .header-left {
    display: flex;
    align-items: center;
    gap: 16px;

    .logo-container {
      display: flex;
      flex-direction: column;
      align-items: center;

      .logo-icon {
        width: 32px;
        height: 32px;
        background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
        border-radius: 4px;
        margin-bottom: 2px;
      }

      .logo-text {
        font-size: 10px;
        color: #666;
        font-weight: 500;
        letter-spacing: 0.5px;
      }
    }

    .platform-title {
      font-size: 18px;
      font-weight: 600;
      color: #303133;
      margin: 0;
    }
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 24px;

    .notification-icon {
      position: relative;
      cursor: pointer;
      font-size: 20px;
      color: #606266;

      .badge {
        position: absolute;
        top: -8px;
        right: -8px;
        background: #f56c6c;
        color: #fff;
        font-size: 10px;
        padding: 2px 6px;
        border-radius: 10px;
        min-width: 18px;
        text-align: center;
        line-height: 14px;
      }
    }

    .user-avatar {
      cursor: pointer;

      .avatar-circle {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-size: 18px;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
    }
  }
}

// 标题栏
.quiz-header-bar {
  height: 56px;
  background: #ecf5ff;
  display: flex;
  align-items: center;
  padding: 0 24px;
  flex-shrink: 0;

  .back-icon {
    font-size: 20px;
    color: #606266;
    cursor: pointer;
    margin-right: 12px;
    transition: color 0.3s;

    &:hover {
      color: #409eff;
    }
  }

  .quiz-title {
    font-size: 16px;
    font-weight: 500;
    color: #303133;
  }
}

// 主体内容区域
.quiz-content {
  flex: 1;
  display: flex;
  overflow: hidden;
  gap: 0;
}

// 左侧题目区域
.questions-panel {
  flex: 1;
  background: #fff;
  overflow-y: auto;
  padding: 24px;

  .questions-list {
    max-width: 900px;
    margin: 0 auto;

    .question-item {
      margin-bottom: 32px;
      padding: 20px;
      background: #fff;
      border-radius: 8px;
      position: relative;

      .question-type-tag {
        position: absolute;
        top: 20px;
        right: 20px;
        padding: 4px 12px;
        border-radius: 4px;
        font-size: 12px;
        font-weight: 500;
        color: #fff;

        &.type-single {
          background: #409eff;
        }

        &.type-multiple {
          background: #67c23a;
        }

        &.type-judge {
          background: #ff9800;
        }

        &.type-short {
          background: #9c27b0;
        }
      }

      .question-content {
        .question-header {
          margin-bottom: 16px;
          font-size: 16px;
          line-height: 1.6;
          color: #303133;

          .question-number {
            font-weight: 500;
          }

          .question-text {
            margin: 0 4px;
          }

          .question-points {
            color: #909399;
            font-size: 14px;
          }
        }

        .question-options {
          .option-item {
            margin-bottom: 12px;
            padding-left: 8px;

            ::v-deep .el-radio,
            ::v-deep .el-checkbox {
              margin-right: 0;
              width: 100%;

              .el-radio__label,
              .el-checkbox__label {
                font-size: 14px;
                color: #606266;
                padding-left: 8px;
              }
            }

            ::v-deep .el-radio__input.is-checked .el-radio__inner,
            ::v-deep .el-checkbox__input.is-checked .el-checkbox__inner {
              background-color: #409eff;
              border-color: #409eff;
            }
          }

          ::v-deep .el-textarea {
            .el-textarea__inner {
              font-size: 14px;
              line-height: 1.6;
            }
          }
        }
      }
    }
  }
}

// 右侧答题详情栏（固定）
.answer-details-panel {
  width: 320px;
  background: #fff;
  border-left: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;

  .details-header {
    padding: 20px;
    border-bottom: 1px solid #e4e7ed;

    .details-title {
      display: flex;
      align-items: center;
      margin-bottom: 16px;

      .title-bar {
        width: 4px;
        height: 16px;
        background: #409eff;
        margin-right: 8px;
        border-radius: 2px;
      }

      .title-text {
        font-size: 16px;
        font-weight: 500;
        color: #303133;
      }
    }

    .timer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      color: #409eff;
      font-size: 16px;
      font-weight: 500;

      i {
        font-size: 18px;
        margin-right: 6px;
      }
    }
  }

  .answer-card {
    flex: 1;
    overflow-y: auto;
    padding: 20px;

    .card-section {
      margin-bottom: 24px;

      .section-title {
        font-size: 14px;
        color: #606266;
        margin-bottom: 12px;
      }

      .card-buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;

        .card-button {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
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

          &.answered {
            background: #409eff;
            border-color: #409eff;
            color: #fff;
          }

          &.active {
            border-color: #409eff;
            border-width: 2px;
            box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
          }
        }
      }
    }
  }

  .submit-section {
    padding: 20px;
    border-top: 1px solid #e4e7ed;

    .submit-btn {
      width: 100%;
      height: 44px;
      font-size: 16px;
    }
  }
}

// 滚动条样式
.questions-panel::-webkit-scrollbar,
.answer-card::-webkit-scrollbar {
  width: 6px;
}

.questions-panel::-webkit-scrollbar-track,
.answer-card::-webkit-scrollbar-track {
  background: #f5f7fa;
}

.questions-panel::-webkit-scrollbar-thumb,
.answer-card::-webkit-scrollbar-thumb {
  background: #dcdfe6;
  border-radius: 3px;

  &:hover {
    background: #c0c4cc;
  }
}
</style>
