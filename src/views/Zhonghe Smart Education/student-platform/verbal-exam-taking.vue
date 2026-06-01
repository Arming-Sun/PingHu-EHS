<template>
  <div class="verbal-exam-taking-page">
    <!-- 顶部导航栏 -->
    <div class="exam-header">
      <div class="header-left">
        <span class="back-link" @click="handleBack">
          <i class="el-icon-arrow-left"></i>
          <span>{{ examName }}</span>
        </span>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="exam-container">
      <!-- 题目展示区 -->
      <div class="question-section">
        <div class="question-card">
          <div class="question-type-tag type-verbal">手指口述</div>
          <div class="question-content">
            <div class="question-label">考题内容</div>
            <div class="question-text">{{ questionContent }}</div>
          </div>
        </div>

        <!-- 答题区域 -->
        <div class="answer-section">
          <div class="answer-label">操作内容</div>
          <div class="answer-actions">
            <el-button
              type="primary"
              icon="el-icon-video-camera"
              :loading="recording"
              :disabled="!!videoFile"
              @click="handleRecordVideo"
            >
              {{ recording ? "录制中... 点击结束" : "拍摄上传" }}
            </el-button>
            <el-button
              icon="el-icon-upload2"
              :disabled="!!videoFile"
              @click="triggerFileUpload"
            >
              上传视频
            </el-button>
            <input
              ref="fileInput"
              type="file"
              accept=".mp4,.mov,.avi"
              style="display: none;"
              @change="handleFileSelect"
            />
          </div>

          <!-- 视频预览区 -->
          <div v-if="videoFile || videoPreviewUrl" class="video-preview-area">
            <div class="video-wrapper">
              <video
                v-if="videoPreviewUrl"
                :src="videoPreviewUrl"
                controls
                class="answer-video"
              ></video>
              <div class="video-actions">
                <span class="video-name">{{ videoFileName }}</span>
                <el-button type="text" size="small" @click="removeVideo">
                  重新拍摄/上传
                </el-button>
              </div>
            </div>
          </div>
          <div v-else class="video-placeholder">
            <i class="el-icon-video-camera"></i>
            <p>请点击「拍摄上传」或「上传视频」完成答题</p>
            <p class="tip">支持 mp4、mov、avi 格式，文件大小不超过 10GB</p>
          </div>
        </div>

        <!-- 提交按钮 -->
        <div class="submit-area">
          <el-button
            type="primary"
            size="medium"
            :loading="submitLoading"
            :disabled="!videoFile && !videoPreviewUrl"
            @click="handleSubmit"
          >
            提交考试
          </el-button>
        </div>
      </div>
    </div>

    <!-- 录制预览弹窗（用于录制时显示摄像头画面） -->
    <el-dialog
      :visible.sync="recordDialogVisible"
      title="视频录制"
      width="640px"
      :close-on-click-modal="false"
      :show-close="!recording"
      @close="handleRecordDialogClose"
    >
      <div class="record-dialog-content">
        <video
          ref="recordPreview"
          class="record-preview"
          autoplay
          muted
          playsinline
        ></video>
        <div v-if="recording" class="record-status">
          <span class="record-dot"></span>
          正在录制...
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button v-if="!recording" @click="recordDialogVisible = false"
          >取消</el-button
        >
        <el-button v-if="recording" type="danger" @click="stopRecording"
          >结束录制</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
const MAX_FILE_SIZE = 10 * 1024 * 1024 * 1024; // 10GB

export default {
  name: "VerbalExamTaking",
  data() {
    return {
      examId: null,
      examName: "",
      questionContent: "",
      videoFile: null,
      videoPreviewUrl: "",
      videoFileName: "",
      recording: false,
      recordDialogVisible: false,
      mediaStream: null,
      mediaRecorder: null,
      recordedChunks: [],
      submitLoading: false
    };
  },
  created() {
    this.examId = this.$route.query.examId;
    this.examName = this.$route.query.examName || "手指口述考试";
    // Mock: 考题内容来自后台配置，此处使用 mock 数据
    this.questionContent =
      this.$route.query.questionContent ||
      "苯乙烯、丁二烯、异戊二烯的收料、卸车如何操作？";

    if (!this.examId) {
      this.$message.error("缺少考试ID参数");
      this.goBack();
    }
  },
  beforeDestroy() {
    this.cleanupRecording();
    if (this.videoPreviewUrl && this.videoPreviewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(this.videoPreviewUrl);
    }
  },
  methods: {
    /**
     * 返回
     */
    handleBack() {
      this.$confirm("确定要退出考试吗？未保存的视频将丢失。", "提示", {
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
     * 返回我的考试页面
     */
    goBack() {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/my-exam"
      });
    },
    /**
     * 触发文件选择
     */
    triggerFileUpload() {
      this.$refs.fileInput?.click();
    },
    /**
     * 文件选择
     */
    handleFileSelect(e) {
      const file = e.target.files?.[0];
      if (!file) return;

      if (file.size > MAX_FILE_SIZE) {
        this.$message.warning("文件大小不能超过 10GB");
        e.target.value = "";
        return;
      }

      const acceptTypes = [".mp4", ".mov", ".avi"];
      const ext = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();
      if (!acceptTypes.includes(ext)) {
        this.$message.warning("仅支持 mp4、mov、avi 格式");
        e.target.value = "";
        return;
      }

      this.setVideoFile(file);
      e.target.value = "";
    },
    /**
     * 拍摄上传 - 打开录制弹窗
     */
    async handleRecordVideo() {
      if (this.recording) return;
      if (this.videoFile) return;

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720 },
          audio: true
        });
        this.mediaStream = stream;
        this.recordDialogVisible = true;
        this.$nextTick(() => {
          const video = this.$refs.recordPreview;
          if (video) {
            video.srcObject = stream;
          }
          this.startRecording(stream);
        });
      } catch (err) {
        console.error("getUserMedia error:", err);
        this.$message.error("无法获取摄像头，请使用上传视频方式");
      }
    },
    /**
     * 开始录制
     */
    startRecording(stream) {
      const options = { mimeType: "video/webm;codecs=vp9" };
      if (!MediaRecorder.isTypeSupported(options.mimeType)) {
        options.mimeType = "video/webm";
      }
      if (!MediaRecorder.isTypeSupported(options.mimeType)) {
        options.mimeType = "";
      }

      this.mediaRecorder = new MediaRecorder(stream, options);
      this.recordedChunks = [];
      this.mediaRecorder.ondataavailable = e => {
        if (e.data.size > 0) {
          this.recordedChunks.push(e.data);
        }
      };
      this.mediaRecorder.onstop = () => {
        this.finishRecording();
      };
      this.mediaRecorder.start();
      this.recording = true;
    },
    /**
     * 结束录制
     */
    stopRecording() {
      if (this.mediaRecorder && this.recording) {
        this.mediaRecorder.stop();
        this.recording = false;
      }
    },
    /**
     * 录制完成，生成视频文件
     */
    finishRecording() {
      this.recordDialogVisible = false;
      this.cleanupRecording();

      if (this.recordedChunks.length === 0) {
        this.$message.warning("录制失败，请重试");
        return;
      }

      const blob = new Blob(this.recordedChunks, { type: "video/webm" });
      const file = new File([blob], `录制_${Date.now()}.webm`, {
        type: blob.type
      });
      this.setVideoFile(file);
      this.$message.success("录制完成，已保存到答题区");
    },
    /**
     * 设置视频文件
     */
    setVideoFile(file) {
      if (this.videoPreviewUrl && this.videoPreviewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(this.videoPreviewUrl);
      }
      this.videoFile = file;
      this.videoPreviewUrl = URL.createObjectURL(file);
      this.videoFileName = file.name;
    },
    /**
     * 移除视频
     */
    removeVideo() {
      if (this.videoPreviewUrl && this.videoPreviewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(this.videoPreviewUrl);
      }
      this.videoFile = null;
      this.videoPreviewUrl = "";
      this.videoFileName = "";
    },
    /**
     * 清理录制资源
     */
    cleanupRecording() {
      if (this.mediaStream) {
        this.mediaStream.getTracks().forEach(track => track.stop());
        this.mediaStream = null;
      }
      this.mediaRecorder = null;
      this.recordedChunks = [];
    },
    /**
     * 录制弹窗关闭
     */
    handleRecordDialogClose() {
      if (this.recording) {
        this.stopRecording();
      }
      this.cleanupRecording();
    },
    /**
     * 提交考试
     */
    handleSubmit() {
      if (!this.videoFile && !this.videoPreviewUrl) {
        this.$message.warning("请先拍摄或上传操作视频");
        return;
      }

      this.$confirm("确定提交考试吗？提交后将进行自动判分。", "提示", {
        confirmButtonText: "确定提交",
        cancelButtonText: "取消",
        type: "info"
      })
        .then(() => {
          this.submitLoading = true;
          // Mock: 模拟提交和判分
          setTimeout(() => {
            this.submitLoading = false;
            this.$message.success("提交成功，正在判分...");
            this.$router.push({
              path: "/zhonghe-smart-education/student-platform/exam-result",
              query: {
                examId: this.examId,
                recordType: "专项考试",
                examSubType: "手指口述"
              }
            });
          }, 800);
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.verbal-exam-taking-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.exam-header {
  background: #fff;
  padding: 16px 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;

  .header-left .back-link {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #606266;
    cursor: pointer;
    font-size: 16px;
    transition: color 0.3s;

    &:hover {
      color: #409eff;
    }

    i {
      font-size: 20px;
    }
  }
}

.exam-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 24px 24px;
}

.question-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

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

    &.type-verbal {
      background: #e6a23c;
    }
  }

  .question-content {
    margin-top: 40px;

    .question-label {
      font-size: 14px;
      color: #909399;
      margin-bottom: 8px;
    }

    .question-text {
      font-size: 18px;
      line-height: 1.6;
      color: #303133;
    }
  }
}

.answer-section {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  .answer-label {
    font-size: 14px;
    font-weight: 500;
    color: #303133;
    margin-bottom: 16px;
  }

  .answer-actions {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
  }

  .video-preview-area {
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    overflow: hidden;
    background: #000;

    .video-wrapper {
      .answer-video {
        width: 100%;
        max-height: 400px;
        display: block;
      }

      .video-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        background: #f5f7fa;

        .video-name {
          font-size: 14px;
          color: #606266;
        }
      }
    }
  }

  .video-placeholder {
    border: 1px dashed #dcdfe6;
    border-radius: 6px;
    padding: 48px 24px;
    text-align: center;
    background: #fafafa;

    .el-icon-video-camera {
      font-size: 48px;
      color: #c0c4cc;
      display: block;
      margin-bottom: 16px;
    }

    p {
      font-size: 14px;
      color: #909399;
      margin: 0 0 8px 0;
    }

    .tip {
      font-size: 12px;
      color: #c0c4cc;
    }
  }
}

.submit-area {
  padding: 20px 0;
  text-align: center;
}

.record-dialog-content {
  position: relative;

  .record-preview {
    width: 100%;
    max-height: 400px;
    background: #000;
    border-radius: 4px;
    display: block;
  }

  .record-status {
    position: absolute;
    bottom: 16px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    border-radius: 4px;
    font-size: 14px;

    .record-dot {
      width: 8px;
      height: 8px;
      background: #f56c6c;
      border-radius: 50%;
      animation: record-blink 1s infinite;
    }
  }
}

@keyframes record-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}
</style>
