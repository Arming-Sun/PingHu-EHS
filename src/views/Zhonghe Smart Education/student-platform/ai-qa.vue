<template>
  <div class="ai-training-assistant-page">
    <!-- 面包屑导航 -->
    <div class="breadcrumb-bar">
      <span class="back-link" @click="handleBack">
        <i class="el-icon-arrow-left"></i>
        返回
      </span>
      <span class="breadcrumb-sep">安全培训中心</span>
      <span class="breadcrumb-current">Ai培训助手</span>
    </div>

    <!-- 聊天区域 -->
    <div class="chat-container">
      <div ref="chatMessages" class="chat-messages">
        <div
          v-for="(msg, index) in messages"
          :key="index"
          :class="['message-item', msg.type]"
        >
          <div class="message-avatar">
            <span v-if="msg.type === 'ai'" class="avatar-text">S</span>
            <span v-else class="avatar-text">我</span>
          </div>
          <div class="message-body">
            <div class="message-content">{{ msg.content }}</div>
            <div v-if="msg.type === 'ai'" class="message-disclaimer">
              <span class="disclaimer-text">如上为Ai回答,内容仅供参考</span>
              <i class="el-icon-thumb-tack disclaimer-icon"></i>
            </div>
            <div class="message-time">{{ msg.time }}</div>
          </div>
        </div>
      </div>

      <!-- 输入区域 -->
      <div class="input-area">
        <div class="upload-tip">
          <i class="el-icon-paperclip"></i>
          <span>上传图片</span>
        </div>
        <div class="input-row">
          <el-input
            v-model="inputText"
            type="textarea"
            :rows="4"
            placeholder="请在此处输入您的疑问"
            class="question-input"
            resize="none"
            @keydown.ctrl.enter.native="handleSend"
          />
          <el-button
            type="primary"
            circle
            class="send-btn"
            size="medium"
            :loading="sending"
            @click="handleSend"
          >
            <i class="el-icon-s-promotion"></i>
          </el-button>
        </div>
      </div>
    </div>

    <!-- 页脚 -->
    <div class="page-footer">
      深圳思倍云科技有限公司 版权所有 备案--
    </div>
  </div>
</template>

<script>
export default {
  name: "AIQA",
  data() {
    return {
      inputText: "",
      sending: false,
      messages: [
        {
          type: "ai",
          content:
            "嗨~同学,我是您的Ai助教,有什么不懂的问题,可在下方输入框中向我提问哦!",
          time: ""
        }
      ]
    };
  },
  created() {
    this.formatMessageTime();
  },
  methods: {
    /**
     * 返回上一页
     */
    handleBack() {
      this.$router.push("/zhonghe-smart-education/student-platform/my-course");
    },
    /**
     * 发送消息
     */
    handleSend() {
      if (!this.inputText.trim()) {
        this.$message.warning("请输入您的问题");
        return;
      }

      const question = this.inputText.trim();
      this.inputText = "";

      // 添加用户消息
      this.messages.push({
        type: "user",
        content: question,
        time: this.formatTime(new Date())
      });

      this.sending = true;
      this.$nextTick(() => {
        this.scrollToBottom();
      });

      // 模拟AI回复
      setTimeout(() => {
        const aiReply = this.getSimulatedReply(question);
        this.messages.push({
          type: "ai",
          content: aiReply,
          time: this.formatTime(new Date())
        });
        this.sending = false;
        this.$nextTick(() => {
          this.scrollToBottom();
        });
      }, 800);
    },
    /**
     * 模拟AI回复（简单关键词匹配）
     */
    getSimulatedReply(question) {
      const q = question.toLowerCase();
      // 安全生产责任制
      if (
        q.includes("安全生产责任制") ||
        q.includes("责任") ||
        q.includes("涵义")
      ) {
        return `好的,您问的问题,在课程《建立健全全员安全生产责任制》中有提到过哦,具体内容如下: 一是指分内应该做好的事,如履行职责、尽到责任、完成任务等。二是指如果没有做好自己工作,而应承担的不利后果或强制性义务,如担负责任、承担后果等。`;
      }
      // 培训相关
      if (q.includes("培训") || q.includes("学习")) {
        return "您可以在【我的课程】中查看岗位相关课程，在【复习库】中复习重难点和未掌握的问题。如有具体问题，欢迎继续提问。";
      }
      // 考试相关
      if (q.includes("考试") || q.includes("测评")) {
        return "您可以在【我的考试】中参加专项考试，在【复习库-随堂测评】中重新参加未通过的随堂测评。";
      }
      // 默认回复
      return `关于"${question}"的问题，AI助手正在为您解答。建议您也可以在课程资料和知识库中查阅相关内容。如有其他疑问，欢迎继续提问。`;
    },
    /**
     * 格式化消息时间
     */
    formatMessageTime() {
      this.messages.forEach(msg => {
        if (!msg.time && msg.type === "ai") {
          msg.time = this.formatTime(new Date());
        }
      });
    },
    /**
     * 格式化时间
     */
    formatTime(date) {
      const hours = date
        .getHours()
        .toString()
        .padStart(2, "0");
      const minutes = date
        .getMinutes()
        .toString()
        .padStart(2, "0");
      return `${hours}:${minutes}`;
    },
    /**
     * 滚动到底部
     */
    scrollToBottom() {
      this.$nextTick(() => {
        const el = this.$refs.chatMessages;
        if (el) {
          el.scrollTop = el.scrollHeight;
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.ai-training-assistant-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 500px;
  background: #fff;

  .breadcrumb-bar {
    padding: 16px 24px;
    border-bottom: 1px solid #e4e7ed;
    background: #fff;
    font-size: 14px;
    color: #606266;

    .back-link {
      cursor: pointer;
      color: #409eff;
      margin-right: 8px;

      &:hover {
        color: #66b1ff;
      }

      i {
        margin-right: 4px;
      }
    }

    .breadcrumb-sep {
      color: #909399;
      margin: 0 8px;
    }

    .breadcrumb-current {
      color: #303133;
      font-weight: 600;
    }
  }

  .chat-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
    background: linear-gradient(180deg, #ecf5ff 0%, #f5f7fa 30%, #fff 100%);
  }

  .chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 24px;
    padding-bottom: 16px;

    .message-item {
      display: flex;
      margin-bottom: 24px;
      align-items: flex-start;

      &.user {
        flex-direction: row-reverse;

        .message-body {
          align-items: flex-end;
          margin-right: 12px;
          margin-left: 0;
        }

        .message-content {
          background: #409eff;
          color: #fff;
          border-radius: 12px 12px 4px 12px;
        }

        .message-time {
          text-align: right;
        }
      }

      &.ai {
        .message-body {
          margin-left: 12px;
          margin-right: 0;
        }

        .message-content {
          background: #fff;
          color: #303133;
          border: 1px solid #e4e7ed;
          border-radius: 12px 12px 12px 4px;
          box-shadow: 0 1px 8px rgba(0, 0, 0, 0.06);
        }
      }

      .message-avatar {
        flex-shrink: 0;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);

        .avatar-text {
          width: 40px;
          height: 40px;
          line-height: 40px;
          text-align: center;
          color: #fff;
          font-size: 16px;
          font-weight: 600;
        }
      }

      .message-body {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
      }

      .message-content {
        padding: 12px 16px;
        font-size: 15px;
        line-height: 1.6;
        max-width: 70%;
        word-wrap: break-word;
      }

      .message-disclaimer {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        font-size: 12px;
        color: #909399;

        .disclaimer-icon {
          font-size: 14px;
        }
      }

      .message-time {
        font-size: 12px;
        color: #909399;
        margin-top: 4px;
      }
    }
  }

  .input-area {
    padding: 16px 24px 24px;
    background: #fff;
    border-top: 1px solid #e4e7ed;

    .upload-tip {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      color: #909399;
      margin-bottom: 12px;
      cursor: pointer;

      &:hover {
        color: #409eff;
      }

      i {
        font-size: 16px;
      }
    }

    .input-row {
      display: flex;
      align-items: flex-end;
      gap: 12px;

      .question-input {
        flex: 1;

        ::v-deep .el-textarea__inner {
          border-radius: 8px;
          border: 1px solid #dcdfe6;
          font-size: 15px;
          padding: 12px 16px;
          resize: none;

          &:focus {
            border-color: #409eff;
          }
        }
      }

      .send-btn {
        width: 48px;
        height: 48px;
        flex-shrink: 0;
        font-size: 20px;
      }
    }
  }

  .page-footer {
    padding: 12px 24px;
    background: #303133;
    color: #fff;
    font-size: 12px;
    text-align: center;
  }
}
</style>
