<template>
  <page-card
    v-if="previewReady"
    title="课件预览"
    border
    :go-back="handleGoBack"
    class="courseware-preview-page"
  >
    <div class="m-preview-layout">
      <!-- 课件信息 -->
      <div class="m-info-panel">
        <div class="m-info-panel__header">
          <i :class="cpFileIconClass" />
          <div class="m-info-panel__title">
            <h3 class="u-courseware-name" :title="previewData.coursewareName">
              {{ previewData.coursewareName }}
            </h3>
            <el-tag size="mini" effect="plain">{{ previewData.format }}</el-tag>
          </div>
        </div>
        <detail-table
          :data="previewData"
          :props="infoProps"
          label-width="100px"
        />
        <div class="m-info-panel__actions">
          <el-button
            v-if="previewData.allowDownload === '是'"
            type="primary"
            size="small"
            icon="el-icon-download"
            @click="handleDownload"
          >
            下载课件
          </el-button>
          <el-button size="small" icon="el-icon-edit" @click="handleEdit"
            >编辑</el-button
          >
        </div>
      </div>

      <!-- 预览区域 -->
      <div class="m-viewer-panel">
        <div class="m-viewer-panel__toolbar">
          <span class="u-toolbar-title">在线预览</span>
          <span class="u-toolbar-tip">{{ previewData.previewSummary }}</span>
        </div>

        <!-- 视频预览 -->
        <div
          v-if="previewData.previewType === 'video'"
          class="m-viewer m-viewer--video"
        >
          <div class="m-video-wrap">
            <video
              ref="videoPlayer"
              class="m-video-player"
              controls
              controlslist="nodownload"
              @timeupdate="handleVideoTimeUpdate"
            >
              您的浏览器不支持视频播放
            </video>
            <div
              v-if="!videoPlaying"
              class="m-video-overlay"
              @click="handleVideoPlay"
            >
              <i class="el-icon-video-play" />
              <p>点击播放（演示环境展示播放界面）</p>
            </div>
          </div>
          <div class="m-video-progress">
            <span>学习时长：{{ previewData.learnDuration }}</span>
            <span v-if="videoProgress > 0">已播放：{{ videoProgress }}%</span>
          </div>
        </div>

        <!-- PDF 预览 -->
        <div
          v-else-if="previewData.previewType === 'pdf'"
          class="m-viewer m-viewer--pdf"
        >
          <div class="m-pdf-toolbar">
            <el-button-group>
              <el-button
                size="mini"
                icon="el-icon-arrow-left"
                :disabled="pdfPage <= 1"
                @click="pdfPrevPage"
              />
              <el-button size="mini"
                >{{ pdfPage }} / {{ pdfTotalPages }}</el-button
              >
              <el-button
                size="mini"
                icon="el-icon-arrow-right"
                :disabled="pdfPage >= pdfTotalPages"
                @click="pdfNextPage"
              />
            </el-button-group>
            <el-button-group class="m-pdf-zoom">
              <el-button
                size="mini"
                icon="el-icon-zoom-out"
                @click="pdfZoomOut"
              />
              <el-button size="mini">{{ pdfZoom }}%</el-button>
              <el-button
                size="mini"
                icon="el-icon-zoom-in"
                @click="pdfZoomIn"
              />
            </el-button-group>
          </div>
          <div
            class="m-pdf-pages"
            :style="{ transform: `scale(${pdfZoom / 100})` }"
          >
            <div
              v-for="(page, index) in previewData.previewPages"
              v-show="pdfPage === index + 1"
              :key="index"
              class="m-pdf-page"
            >
              <h4 class="m-pdf-page__title">{{ page.title }}</h4>
              <p class="m-pdf-page__content">{{ page.content }}</p>
              <div class="m-pdf-page__footer">— {{ index + 1 }} —</div>
            </div>
          </div>
        </div>

        <!-- PPT 预览 -->
        <div
          v-else-if="previewData.previewType === 'ppt'"
          class="m-viewer m-viewer--ppt"
        >
          <div class="m-ppt-main">
            <div class="m-ppt-slide">
              <div class="m-ppt-slide__index">
                {{ pptIndex + 1 }} / {{ pptTotal }}
              </div>
              <p class="m-ppt-slide__text">{{ cpCurrentSlide }}</p>
            </div>
          </div>
          <div class="m-ppt-thumbs">
            <div
              v-for="(slide, index) in previewData.previewSlides"
              :key="index"
              class="m-ppt-thumb"
              :class="{ 'is-active': pptIndex === index }"
              @click="pptIndex = index"
            >
              <span class="m-ppt-thumb__num">{{ index + 1 }}</span>
              <span class="m-ppt-thumb__text">{{ slide }}</span>
            </div>
          </div>
          <div class="m-ppt-nav">
            <el-button size="small" :disabled="pptIndex <= 0" @click="pptPrev"
              >上一页</el-button
            >
            <el-button
              size="small"
              :disabled="pptIndex >= pptTotal - 1"
              @click="pptNext"
              >下一页</el-button
            >
          </div>
        </div>

        <!-- DOC 预览 -->
        <div v-else class="m-viewer m-viewer--doc">
          <div class="m-doc-paper">
            <h3 class="m-doc-paper__title">{{ previewData.coursewareName }}</h3>
            <div
              v-for="(para, index) in previewData.previewParagraphs"
              :key="index"
              class="m-doc-paper__para"
            >
              {{ para }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </page-card>
</template>

<script>
import { getCoursewarePreviewById } from "./mock/courseware-preview-mock";

export default {
  name: "PhEhsPtCoursewarePreview",
  data() {
    return {
      previewReady: false,
      previewData: null,
      videoPlaying: false,
      videoProgress: 0,
      videoProgressTimer: null,
      pdfPage: 1,
      pdfZoom: 100,
      pptIndex: 0
    };
  },
  computed: {
    infoProps() {
      return [
        { label: "课件库", prop: "libraryTypeLabel", span: 24 },
        { label: "所属目录", prop: "categoryLabel", span: 24 },
        { label: "文件大小", prop: "fileSize", span: 24 },
        { label: "学习时长", prop: "learnDuration", span: 24 },
        { label: "允许下载", prop: "allowDownload", span: 24 },
        { label: "上传人", prop: "uploader", span: 24 },
        { label: "上传时间", prop: "uploadTime", span: 24 }
      ];
    },
    cpFileIconClass() {
      const f = (this.previewData && this.previewData.format) || "";
      if (f === "MP4") {
        return "el-icon-video-play u-file-icon u-file-icon--video";
      }
      if (f === "PDF") {
        return "el-icon-document u-file-icon u-file-icon--pdf";
      }
      return "el-icon-document u-file-icon";
    },
    pdfTotalPages() {
      return (this.previewData && this.previewData.previewPages.length) || 1;
    },
    pptTotal() {
      return (this.previewData && this.previewData.previewSlides.length) || 1;
    },
    cpCurrentSlide() {
      if (!this.previewData || !this.previewData.previewSlides.length) {
        return "";
      }
      return this.previewData.previewSlides[this.pptIndex];
    }
  },
  watch: {
    "$route.params.id"() {
      this.initPage();
    }
  },
  mounted() {
    this.initPage();
  },
  beforeDestroy() {
    this.clearVideoTimer();
  },
  methods: {
    /**
     * 初始化页面
     */
    initPage() {
      const id =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!id) {
        this.$message.error("缺少课件参数");
        this.handleGoBack();
        return;
      }
      const data = getCoursewarePreviewById(id);
      if (!data) {
        this.$message.error("未找到该课件");
        this.handleGoBack();
        return;
      }
      this.previewData = data;
      this.previewReady = true;
      this.resetViewerState();
    },
    /**
     * 重置预览器状态
     */
    resetViewerState() {
      this.clearVideoTimer();
      this.videoPlaying = false;
      this.videoProgress = 0;
      this.pdfPage = 1;
      this.pdfZoom = 100;
      this.pptIndex = 0;
    },
    /**
     * 清除视频进度定时器
     */
    clearVideoTimer() {
      if (this.videoProgressTimer) {
        clearInterval(this.videoProgressTimer);
        this.videoProgressTimer = null;
      }
    },
    /**
     * 模拟视频播放
     */
    handleVideoPlay() {
      this.videoPlaying = true;
      this.clearVideoTimer();
      let progress = 0;
      this.videoProgressTimer = setInterval(() => {
        progress += 2;
        this.videoProgress = Math.min(progress, 100);
        if (progress >= 100) {
          this.clearVideoTimer();
        }
      }, 200);
    },
    /**
     * 视频进度更新
     */
    handleVideoTimeUpdate() {
      const video = this.$refs.videoPlayer;
      if (!video || !video.duration || isNaN(video.duration)) {
        return;
      }
      this.videoProgress = Math.min(
        100,
        Math.round((video.currentTime / video.duration) * 100)
      );
    },
    /**
     * PDF 上一页
     */
    pdfPrevPage() {
      if (this.pdfPage > 1) {
        this.pdfPage -= 1;
      }
    },
    /**
     * PDF 下一页
     */
    pdfNextPage() {
      if (this.pdfPage < this.pdfTotalPages) {
        this.pdfPage += 1;
      }
    },
    /**
     * PDF 缩小
     */
    pdfZoomOut() {
      if (this.pdfZoom > 80) {
        this.pdfZoom -= 10;
      }
    },
    /**
     * PDF 放大
     */
    pdfZoomIn() {
      if (this.pdfZoom < 150) {
        this.pdfZoom += 10;
      }
    },
    /**
     * PPT 上一页
     */
    pptPrev() {
      if (this.pptIndex > 0) {
        this.pptIndex -= 1;
      }
    },
    /**
     * PPT 下一页
     */
    pptNext() {
      if (this.pptIndex < this.pptTotal - 1) {
        this.pptIndex += 1;
      }
    },
    /**
     * 下载课件
     */
    handleDownload() {
      this.$message.success(
        `「${this.previewData.coursewareName}」下载已开始（mock）`
      );
    },
    /**
     * 编辑课件
     */
    handleEdit() {
      this.$router.push({
        name: "PingHuEhsPtCoursewareUpload",
        query: {
          id: this.previewData.id,
          libraryType: this.previewData.libraryType,
          categoryId: this.previewData.categoryId
        }
      });
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      const q = {};
      if (this.previewData) {
        q.libraryType = this.previewData.libraryType;
        q.categoryId = this.previewData.categoryId;
      }
      this.$router.push({
        name: "PingHuEhsPtCoursewareLibrary",
        query: q
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.courseware-preview-page {
  .m-preview-layout {
    display: flex;
    gap: 16px;
    min-height: 560px;
  }

  .m-info-panel {
    flex-shrink: 0;
    width: 300px;
    padding: 16px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &__header {
      display: flex;
      gap: 12px;
      margin-bottom: 16px;
      padding-bottom: 16px;
      border-bottom: 1px solid #ebeef5;
    }

    &__title {
      flex: 1;
      min-width: 0;
    }

    &__actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 16px;
    }
  }

  .u-courseware-name {
    margin: 0 0 8px;
    font-size: 15px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
    word-break: break-all;
  }

  .u-file-icon {
    flex-shrink: 0;
    font-size: 36px;
    color: #909399;

    &--video {
      color: #f56c6c;
    }

    &--pdf {
      color: #e6a23c;
    }
  }

  .m-viewer-panel {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background: #fff;
    overflow: hidden;

    &__toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 16px;
      background: #f5f7fa;
      border-bottom: 1px solid #ebeef5;
    }
  }

  .u-toolbar-title {
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }

  .u-toolbar-tip {
    font-size: 12px;
    color: #909399;
  }

  .m-viewer {
    flex: 1;
    padding: 16px;
    overflow: auto;
    background: #eef1f6;
  }

  .m-viewer--video {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .m-video-wrap {
    position: relative;
    width: 100%;
    max-width: 900px;
    background: #000;
    border-radius: 4px;
    overflow: hidden;
  }

  .m-video-player {
    display: block;
    width: 100%;
    min-height: 360px;
    background: #1a1a1a;
  }

  .m-video-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.55);
    cursor: pointer;
    color: #fff;

    i {
      font-size: 64px;
      margin-bottom: 12px;
    }

    p {
      margin: 0;
      font-size: 14px;
      opacity: 0.9;
    }
  }

  .m-video-progress {
    display: flex;
    gap: 24px;
    margin-top: 12px;
    font-size: 13px;
    color: #606266;
  }

  .m-pdf-toolbar {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 16px;
  }

  .m-pdf-pages {
    transform-origin: top center;
    transition: transform 0.2s;
  }

  .m-pdf-page {
    max-width: 720px;
    margin: 0 auto;
    padding: 40px 48px;
    background: #fff;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.12);
    min-height: 480px;

    &__title {
      margin: 0 0 20px;
      font-size: 18px;
      font-weight: 600;
      color: #303133;
      text-align: center;
    }

    &__content {
      margin: 0;
      font-size: 14px;
      line-height: 2;
      color: #606266;
      text-indent: 2em;
    }

    &__footer {
      margin-top: 40px;
      text-align: center;
      font-size: 12px;
      color: #c0c4cc;
    }
  }

  .m-ppt-main {
    margin-bottom: 16px;
  }

  .m-ppt-slide {
    position: relative;
    max-width: 800px;
    margin: 0 auto;
    min-height: 360px;
    padding: 48px;
    background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
    border-radius: 4px;
    box-shadow: 0 4px 16px rgba(64, 158, 255, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;

    &__index {
      position: absolute;
      top: 12px;
      right: 16px;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.85);
    }

    &__text {
      margin: 0;
      font-size: 22px;
      font-weight: 600;
      color: #fff;
      text-align: center;
      line-height: 1.6;
    }
  }

  .m-ppt-thumbs {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 12px;
  }

  .m-ppt-thumb {
    width: calc(20% - 7px);
    min-width: 120px;
    padding: 8px;
    background: #fff;
    border: 2px solid transparent;
    border-radius: 4px;
    cursor: pointer;
    transition: border-color 0.2s;

    &.is-active {
      border-color: #409eff;
    }

    &__num {
      display: block;
      font-size: 12px;
      color: #909399;
      margin-bottom: 4px;
    }

    &__text {
      display: block;
      font-size: 12px;
      color: #606266;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .m-ppt-nav {
    text-align: center;
  }

  .m-doc-paper {
    max-width: 720px;
    margin: 0 auto;
    padding: 48px 56px;
    background: #fff;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    min-height: 480px;

    &__title {
      margin: 0 0 32px;
      font-size: 20px;
      font-weight: 600;
      text-align: center;
      color: #303133;
    }

    &__para {
      margin: 0 0 16px;
      font-size: 14px;
      line-height: 2;
      color: #606266;
      text-indent: 2em;
    }
  }
}
</style>
