<template>
  <page-card
    v-if="detailReady"
    title="试卷预览"
    border
    :go-back="handleGoBack"
    class="paper-preview-page"
  >
    <div class="m-paper-header">
      <h2 class="m-paper-header__title">{{ detailData.paperName }}</h2>
      <div class="m-paper-header__meta">
        <span>适用培训类型：{{ detailData.trainingType }}</span>
        <span>组卷方式：{{ detailData.assemblyMethod }}</span>
        <span>创建时间：{{ detailData.createTime }}</span>
        <span
          >共 {{ detailData.questionCount }} 题，总分
          {{ detailData.totalScore }} 分</span
        >
      </div>
      <div class="m-paper-header__actions">
        <el-button size="small" icon="el-icon-download" @click="handleDownload"
          >下载试卷</el-button
        >
      </div>
    </div>

    <div class="m-question-list">
      <div
        v-for="item in detailData.detailQuestions"
        :key="item.questionId + '-' + item.sortOrder"
        class="m-question-item"
      >
        <div class="m-question-item__head">
          <span class="u-index">{{ item.sortOrder }}</span>
          <el-tag size="mini" effect="plain">{{ item.questionType }}</el-tag>
          <span class="u-score">{{ item.score }} 分</span>
        </div>
        <p class="m-question-item__content">{{ item.questionContent }}</p>
        <div
          v-if="item.options && item.options.length"
          class="m-question-item__options"
        >
          <div v-for="opt in item.options" :key="opt.key" class="m-option-row">
            <span class="u-option-key">{{ opt.key }}.</span>
            <span>{{ opt.text }}</span>
          </div>
        </div>
        <div class="m-question-item__answer">
          正确答案：{{ item.correctAnswer }}
        </div>
      </div>
      <el-empty
        v-if="!detailData.detailQuestions.length"
        description="试卷暂无试题"
        :image-size="80"
      />
    </div>
  </page-card>
</template>

<script>
import { getPaperDetailById } from "./mock/paper-detail-mock";

export default {
  name: "PhEhsPtPaperPreview",
  data() {
    return {
      detailReady: false,
      detailData: null
    };
  },
  watch: {
    "$route.params.id"() {
      this.initPage();
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化
     */
    initPage() {
      const id =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!id) {
        this.$message.error("缺少试卷参数");
        this.handleGoBack();
        return;
      }
      const detail = getPaperDetailById(id);
      if (!detail) {
        this.$message.error("未找到该试卷");
        this.handleGoBack();
        return;
      }
      this.detailData = detail;
      this.detailReady = true;
    },
    /**
     * 下载
     */
    handleDownload() {
      this.$message.success(`「${this.detailData.paperName}」下载成功（mock）`);
    },
    /**
     * 返回
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsPtQuestionCenter",
        query: { bankType: "paper" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.paper-preview-page {
  .m-paper-header {
    margin-bottom: 20px;
    padding: 20px 24px;
    background: linear-gradient(90deg, #ecf5ff 0%, #f5faff 100%);
    border: 1px solid #dce8f5;
    border-radius: 4px;

    &__title {
      margin: 0 0 12px;
      font-size: 18px;
      font-weight: 600;
      color: #303133;
      text-align: center;
    }

    &__meta {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 16px 24px;
      font-size: 13px;
      color: #606266;
    }

    &__actions {
      margin-top: 16px;
      text-align: center;
    }
  }

  .m-question-item {
    margin-bottom: 16px;
    padding: 16px 20px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background: #fff;

    &__head {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
    }

    &__content {
      margin: 0 0 12px;
      font-size: 14px;
      color: #303133;
      line-height: 1.7;
    }

    &__options {
      margin-bottom: 10px;
    }

    &__answer {
      padding-top: 10px;
      border-top: 1px dashed #ebeef5;
      font-size: 13px;
      color: #67c23a;
      font-weight: 500;
    }
  }

  .u-index {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 24px;
    height: 24px;
    padding: 0 6px;
    font-size: 13px;
    font-weight: 600;
    color: #fff;
    background: #409eff;
    border-radius: 2px;
  }

  .u-score {
    margin-left: auto;
    font-size: 13px;
    color: #e6a23c;
    font-weight: 500;
  }

  .m-option-row {
    margin-bottom: 6px;
    font-size: 13px;
    color: #606266;

    .u-option-key {
      margin-right: 6px;
      font-weight: 500;
      color: #409eff;
    }
  }
}
</style>
