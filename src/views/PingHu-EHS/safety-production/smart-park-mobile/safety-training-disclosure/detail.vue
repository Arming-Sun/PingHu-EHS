<template>
  <div class="mobile-safety-training-detail-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">记录详情</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="detailData">
      <div class="m-detail-body">
        <div class="m-detail-head">
          <span
            class="m-detail-head__type"
            :class="`m-detail-head__type--${detailData.recordType}`"
          >
            {{ detailData.typeLabel }}
          </span>
          <span class="m-detail-head__status" :style="{ color: statusColor }">
            {{ detailData.status }}
          </span>
        </div>
        <h2 class="m-detail-title">{{ detailData.title }}</h2>

        <div class="m-info-list">
          <template v-if="detailData.recordType === 'disclosure'">
            <div class="m-info-row">
              <span class="m-info-row__label">交底日期</span>
              <span class="m-info-row__value">{{
                detailData.disclosureDate
              }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">交底地点</span>
              <span class="m-info-row__value">{{ detailData.location }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">交底负责人</span>
              <span class="m-info-row__value">{{ detailData.conductor }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">交底对象</span>
              <span class="m-info-row__value">{{
                detailData.participantsText
              }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">交底人数</span>
              <span class="m-info-row__value"
                >{{ detailData.participantCount }} 人</span
              >
            </div>
          </template>

          <template v-else>
            <div class="m-info-row">
              <span class="m-info-row__label">培训日期</span>
              <span class="m-info-row__value">{{
                detailData.trainingDate
              }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">培训地点</span>
              <span class="m-info-row__value">{{ detailData.location }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">培训讲师</span>
              <span class="m-info-row__value">{{ detailData.trainer }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">参训人员</span>
              <span class="m-info-row__value">{{
                detailData.participantsText
              }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">参训人数</span>
              <span class="m-info-row__value"
                >{{ detailData.participantCount }} 人</span
              >
            </div>
          </template>

          <div v-if="detailData.remarks" class="m-info-row">
            <span class="m-info-row__label">备注</span>
            <span class="m-info-row__value">{{ detailData.remarks }}</span>
          </div>
        </div>

        <div v-if="attachmentList.length" class="m-attach-section">
          <h3 class="m-attach-section__title">附件信息</h3>
          <div
            v-for="file in attachmentList"
            :key="file.key"
            class="m-attach-item"
            @click="handlePreviewFile(file)"
          >
            <i class="el-icon-document" />
            <span class="m-attach-item__name">{{ file.name }}</span>
            <i class="el-icon-arrow-right m-attach-item__arrow" />
          </div>
        </div>
      </div>
    </template>

    <div v-else class="m-empty-page">
      <p>未找到记录信息</p>
      <button type="button" class="m-empty-page__btn" @click="handleGoBack">
        返回列表
      </button>
    </div>
  </div>
</template>

<script>
import {
  getRecordById,
  RECORD_STATUS_OPTIONS,
  RECORD_TYPE
} from "./mock/safety-training-mock";

export default {
  name: "PhEhsMobileSafetyTrainingDetail",
  data() {
    return {
      detailData: null
    };
  },
  computed: {
    /**
     * 状态颜色
     */
    statusColor() {
      if (!this.detailData) {
        return "#303133";
      }
      const item = RECORD_STATUS_OPTIONS.find(
        o => o.value === this.detailData.status
      );
      return item ? item.color : "#303133";
    },
    /**
     * 附件列表
     */
    attachmentList() {
      if (!this.detailData || !this.detailData.fileNames) {
        return [];
      }
      const names = this.detailData.fileNames;
      if (this.detailData.recordType === RECORD_TYPE.DISCLOSURE) {
        const list = [];
        if (names.disclosureFile) {
          list.push({
            key: "disclosureFile",
            name: names.disclosureFile,
            label: "交底内容"
          });
        }
        if (names.signFile) {
          list.push({
            key: "signFile",
            name: names.signFile,
            label: "签字确认"
          });
        }
        if (names.otherAttachmentFile) {
          list.push({
            key: "otherAttachmentFile",
            name: names.otherAttachmentFile,
            label: "其他附件"
          });
        }
        return list;
      }
      const list = [];
      if (names.trainingRecordFile) {
        list.push({
          key: "trainingRecordFile",
          name: names.trainingRecordFile,
          label: "培训记录"
        });
      }
      if (names.assessmentRecordFile) {
        list.push({
          key: "assessmentRecordFile",
          name: names.assessmentRecordFile,
          label: "考核记录"
        });
      }
      if (names.otherAttachmentFile) {
        list.push({
          key: "otherAttachmentFile",
          name: names.otherAttachmentFile,
          label: "其他附件"
        });
      }
      return list;
    }
  },
  mounted() {
    this.loadDetail();
  },
  methods: {
    /**
     * 加载记录详情
     */
    loadDetail() {
      const id = this.$route.params.id;
      this.detailData = getRecordById(id);
    },
    /**
     * 预览附件（演示）
     * @param {Object} file - 附件信息
     */
    handlePreviewFile(file) {
      this.$message.info(`预览「${file.name}」（演示）`);
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsMobileSafetyTraining" });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-safety-training-detail-page {
  min-height: 100vh;
  background: #f5f6f8;
}

.m-app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  background: #409eff;
  color: #fff;

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;

    i {
      font-size: 20px;
    }
  }

  &__title {
    flex: 1;
    margin: 0;
    font-size: 17px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-detail-body {
  margin-top: 44px;
  padding: 16px;
}

.m-detail-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;

  &__type {
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;

    &--disclosure {
      color: #e6a23c;
      background: #fdf6ec;
      border: 1px solid #f5dab1;
    }

    &--training {
      color: #409eff;
      background: #ecf5ff;
      border: 1px solid #b3d8ff;
    }
  }

  &__status {
    font-size: 13px;
    font-weight: 500;
  }
}

.m-detail-title {
  margin: 0 0 16px;
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  line-height: 1.4;
}

.m-info-list {
  padding: 4px 16px;
  background: #fff;
  border-radius: 8px;
  margin-bottom: 12px;

  .m-info-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 14px 0;
    border-bottom: 1px solid #f0f2f5;
    font-size: 14px;
    line-height: 1.5;

    &:last-child {
      border-bottom: none;
    }

    &__label {
      flex-shrink: 0;
      max-width: 40%;
      color: #606266;
      padding-right: 12px;
    }

    &__value {
      flex: 1;
      color: #303133;
      text-align: right;
      word-break: break-all;
    }
  }
}

.m-attach-section {
  padding: 16px;
  background: #fff;
  border-radius: 8px;

  &__title {
    margin: 0 0 12px;
    font-size: 15px;
    font-weight: 600;
    color: #303133;
  }
}

.m-attach-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f2f5;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    opacity: 0.8;
  }

  > .el-icon-document {
    flex-shrink: 0;
    font-size: 20px;
    color: #409eff;
    margin-right: 10px;
  }

  &__name {
    flex: 1;
    font-size: 14px;
    color: #303133;
    word-break: break-all;
  }

  &__arrow {
    flex-shrink: 0;
    font-size: 12px;
    color: #c0c4cc;
  }
}

.m-empty-page {
  padding: 140px 16px;
  text-align: center;
  color: #909399;

  &__btn {
    margin-top: 16px;
    padding: 8px 24px;
    border: 1px solid #409eff;
    border-radius: 4px;
    background: #fff;
    color: #409eff;
    font-size: 14px;
    cursor: pointer;
  }
}

@media (min-width: 769px) {
  .mobile-safety-training-detail-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
