<template>
  <div class="mobile-safety-training-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">安全交底与培训</h1>
      <div class="m-app-header__right" />
    </header>

    <div class="m-tab-bar">
      <button
        v-for="tab in tabList"
        :key="tab.value"
        type="button"
        class="m-tab-bar__item"
        :class="{ 'is-active': activeTab === tab.value }"
        @click="handleTabChange(tab.value)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="m-app-body">
      <template v-if="recordList.length">
        <div
          v-for="item in recordList"
          :key="`${item.recordType}-${item.id}`"
          class="m-record-card"
          @click="handleCardClick(item)"
        >
          <div class="m-record-card__head">
            <span
              class="m-record-card__type"
              :class="`m-record-card__type--${item.recordType}`"
            >
              {{ item.typeLabel }}
            </span>
            <span
              class="m-record-card__status"
              :style="{ color: getStatusColor(item.status) }"
            >
              {{ item.status }}
            </span>
          </div>
          <div class="m-record-card__title">{{ item.title }}</div>

          <template v-if="item.recordType === 'disclosure'">
            <div class="m-record-card__row">
              <span class="m-record-card__label">交底日期：</span>
              <span class="m-record-card__value">{{
                item.disclosureDate
              }}</span>
            </div>
            <div class="m-record-card__row">
              <span class="m-record-card__label">交底地点：</span>
              <span class="m-record-card__value">{{ item.location }}</span>
            </div>
            <div class="m-record-card__row">
              <span class="m-record-card__label">交底人员：</span>
              <span class="m-record-card__value">{{
                item.participantsText
              }}</span>
            </div>
            <div class="m-record-card__row">
              <span class="m-record-card__label">交底负责人：</span>
              <span class="m-record-card__value">{{ item.conductor }}</span>
            </div>
          </template>

          <template v-else>
            <div class="m-record-card__row">
              <span class="m-record-card__label">培训日期：</span>
              <span class="m-record-card__value">{{ item.trainingDate }}</span>
            </div>
            <div class="m-record-card__row">
              <span class="m-record-card__label">培训地点：</span>
              <span class="m-record-card__value">{{ item.location }}</span>
            </div>
            <div class="m-record-card__row">
              <span class="m-record-card__label">参训人员：</span>
              <span class="m-record-card__value">{{
                item.participantsText
              }}</span>
            </div>
            <div class="m-record-card__row">
              <span class="m-record-card__label">参训人数：</span>
              <span class="m-record-card__value"
                >{{ item.participantCount }} 人</span
              >
            </div>
            <div class="m-record-card__row">
              <span class="m-record-card__label">培训讲师：</span>
              <span class="m-record-card__value">{{ item.trainer }}</span>
            </div>
          </template>

          <div v-if="item.remarks" class="m-record-card__row">
            <span class="m-record-card__label">备注：</span>
            <span class="m-record-card__value">{{ item.remarks }}</span>
          </div>

          <div class="m-record-card__attach">
            <template v-if="item.recordType === 'disclosure'">
              <span
                v-if="item.hasDisclosureFile"
                class="m-record-card__attach-item"
                >交底内容</span
              >
              <span v-if="item.hasSignFile" class="m-record-card__attach-item"
                >签字确认</span
              >
              <span
                v-if="item.hasOtherAttachments"
                class="m-record-card__attach-item"
                >其他附件</span
              >
            </template>
            <template v-else>
              <span
                v-if="item.hasTrainingRecord"
                class="m-record-card__attach-item"
                >培训记录</span
              >
              <span
                v-if="item.hasAssessmentRecord"
                class="m-record-card__attach-item"
                >考核记录</span
              >
              <span
                v-if="item.hasOtherAttachments"
                class="m-record-card__attach-item"
                >其他附件</span
              >
            </template>
          </div>
        </div>
      </template>

      <div v-else class="m-empty">
        <div class="m-empty__illus">
          <i class="el-icon-document" />
        </div>
        <p class="m-empty__text">暂无交底与培训记录</p>
      </div>
    </div>

    <footer class="m-app-footer m-app-footer--double">
      <button
        type="button"
        class="m-app-footer__btn m-app-footer__btn--outline"
        @click="handleDisclosureUpload"
      >
        安全交底上传
      </button>
      <button
        type="button"
        class="m-app-footer__btn"
        @click="handleTrainingUpload"
      >
        培训记录上传
      </button>
    </footer>
  </div>
</template>

<script>
import {
  getRecordList,
  RECORD_TYPE_OPTIONS,
  RECORD_STATUS_OPTIONS
} from "./mock/safety-training-mock";

export default {
  name: "PhEhsMobileSafetyTraining",
  data() {
    return {
      activeTab: "all",
      tabList: RECORD_TYPE_OPTIONS,
      recordList: []
    };
  },
  mounted() {
    this.loadData();
  },
  activated() {
    this.loadData();
  },
  methods: {
    /**
     * 加载记录列表
     */
    loadData() {
      this.recordList = getRecordList(this.activeTab);
    },
    /**
     * 切换 Tab 筛选
     * @param {string} tab - Tab 值
     */
    handleTabChange(tab) {
      this.activeTab = tab;
      this.loadData();
    },
    /**
     * 状态颜色
     * @param {string} status - 状态
     */
    getStatusColor(status) {
      const item = RECORD_STATUS_OPTIONS.find(o => o.value === status);
      return item ? item.color : "#303133";
    },
    /**
     * 跳转安全交底上传
     */
    handleDisclosureUpload() {
      this.$router.push({ name: "PingHuEhsMobileSafetyDisclosureUpload" });
    },
    /**
     * 跳转培训记录上传
     */
    handleTrainingUpload() {
      this.$router.push({ name: "PingHuEhsMobileSafetyTrainingUpload" });
    },
    /**
     * 查看记录详情
     * @param {Object} item - 记录数据
     */
    handleCardClick(item) {
      this.$router.push({
        name: "PingHuEhsMobileSafetyTrainingDetail",
        params: { id: String(item.id) }
      });
    },
    /**
     * 返回上一页
     */
    handleGoBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-safety-training-page {
  min-height: 100vh;
  background: #e8ecf1;
  padding-bottom: 88px;
}

.m-app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1001;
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
    padding: 0 40px;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-tab-bar {
  position: fixed;
  top: 44px;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  height: 44px;
  padding: 0 8px;
  background: #e8ecf1;
  gap: 4px;

  &__item {
    flex: 1;
    height: 40px;
    margin: 0;
    padding: 0 4px;
    border: none;
    border-radius: 8px 8px 0 0;
    background: #dce3eb;
    font-size: 13px;
    color: #606266;
    cursor: pointer;
    transition: all 0.2s;

    &.is-active {
      height: 44px;
      background: #fff;
      color: #303133;
      font-weight: 600;
    }
  }
}

.m-app-body {
  margin-top: 88px;
  min-height: calc(100vh - 88px - 72px);
  padding: 12px;
  background: #fff;
}

.m-record-card {
  margin-bottom: 12px;
  padding: 16px;
  background: #f9fafb;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  cursor: pointer;

  &:active {
    background: #f5f7fa;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }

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
    font-size: 12px;
    font-weight: 500;
  }

  &__title {
    margin-bottom: 12px;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
  }

  &__row {
    margin-bottom: 8px;
    font-size: 14px;
    line-height: 1.5;

    &:last-of-type {
      margin-bottom: 0;
    }
  }

  &__label {
    color: #909399;
  }

  &__value {
    color: #303133;
    word-break: break-all;
  }

  &__attach {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px dashed #ebeef5;
  }

  &__attach-item {
    padding: 2px 8px;
    font-size: 12px;
    color: #409eff;
    background: #ecf5ff;
    border-radius: 2px;
  }
}

.m-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 16px;

  &__illus {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 120px;
    height: 100px;
    margin-bottom: 16px;
    background: linear-gradient(145deg, #eef1f6 0%, #e4e7ed 100%);
    border-radius: 12px;

    i {
      font-size: 48px;
      color: #c0c4cc;
    }
  }

  &__text {
    margin: 0;
    font-size: 14px;
    color: #c0c4cc;
  }
}

.m-app-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1001;
  padding: 12px 16px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);

  &--double {
    display: flex;
    gap: 12px;
  }

  &__btn {
    flex: 1;
    height: 44px;
    border: none;
    border-radius: 22px;
    background: #409eff;
    color: #fff;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;

    &--outline {
      background: #fff;
      color: #409eff;
      border: 1px solid #409eff;
    }

    &:active {
      opacity: 0.9;
    }
  }
}

@media (min-width: 769px) {
  .mobile-safety-training-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header,
  .m-tab-bar,
  .m-app-footer {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
