<template>
  <div class="mobile-safety-points-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">安全积分</h1>
      <div class="m-app-header__right" />
    </header>

    <div class="m-page-top">
      <div class="m-summary-card">
        <div class="m-summary-card__main">
          <h2 class="m-summary-card__title">企业当前安全积分</h2>
          <p class="m-summary-card__status">
            企业状态：<span :style="{ color: statusColor }">{{
              summary.enterpriseStatus
            }}</span>
          </p>
          <p class="m-summary-card__time">更新时间：{{ summary.updateTime }}</p>
        </div>
        <div class="m-score-badge">
          <div class="m-score-badge__ring m-score-badge__ring--outer" />
          <div class="m-score-badge__ring m-score-badge__ring--inner" />
          <div class="m-score-badge__core">
            <span class="m-score-badge__value">{{ summary.currentScore }}</span>
            <span class="m-score-badge__unit">分</span>
          </div>
        </div>
      </div>
    </div>

    <div class="m-record-area">
      <template v-if="recordList.length">
        <div v-for="item in recordList" :key="item.id" class="m-record-item">
          <div class="m-record-item__left">
            <p class="m-record-item__reason">{{ item.reason }}</p>
            <p class="m-record-item__date">{{ item.changeDate }}</p>
          </div>
          <span
            class="m-record-item__points"
            :class="item.changeType === 'add' ? 'is-add' : 'is-deduct'"
          >
            {{ item.changeType === "add" ? "+" : "" }}{{ item.changePoints }}
          </span>
        </div>
      </template>

      <div v-else class="m-empty">
        <div class="m-empty__illus">
          <div class="m-empty__device">
            <span class="m-empty__bubble">?</span>
          </div>
        </div>
        <p class="m-empty__text">暂无数据</p>
      </div>
    </div>
  </div>
</template>

<script>
import {
  getSafetyPointsData,
  ENTERPRISE_STATUS_OPTIONS
} from "./mock/safety-points-mock";

export default {
  name: "PhEhsMobileSafetyPoints",
  data() {
    return {
      summary: {
        enterpriseName: "",
        currentScore: 0,
        enterpriseStatus: "正常",
        updateTime: ""
      },
      recordList: []
    };
  },
  computed: {
    statusColor() {
      const item = ENTERPRISE_STATUS_OPTIONS.find(
        o => o.value === this.summary.enterpriseStatus
      );
      return item ? item.color : "#67c23a";
    }
  },
  mounted() {
    this.loadData();
  },
  methods: {
    /**
     * 加载安全积分数据
     */
    loadData() {
      const enterpriseId = this.$route.query.enterpriseId;
      const { summary, records } = getSafetyPointsData(enterpriseId);
      this.summary = summary;
      this.recordList = records;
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
.mobile-safety-points-page {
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

.m-page-top {
  padding: 44px 12px 0;
  background: linear-gradient(
    180deg,
    #409eff 0%,
    #66b1ff 45%,
    #e8f4ff 85%,
    #f5f6f8 100%
  );
}

.m-summary-card {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  min-height: 120px;
  padding: 18px 16px 20px;
  margin-bottom: 12px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.12);

  &__main {
    flex: 1;
    padding-right: 88px;
  }

  &__title {
    margin: 0 0 12px;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
  }

  &__status {
    margin: 0 0 8px;
    font-size: 14px;
    color: #606266;
    line-height: 1.5;
  }

  &__time {
    margin: 0;
    font-size: 13px;
    color: #909399;
    line-height: 1.5;
  }
}

.m-score-badge {
  position: absolute;
  top: -8px;
  right: 12px;
  width: 88px;
  height: 88px;

  &__ring {
    position: absolute;
    border-radius: 50%;
    box-sizing: border-box;

    &--outer {
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border: 4px solid rgba(0, 210, 255, 0.55);
      box-shadow: 0 0 12px rgba(0, 210, 255, 0.35);
      animation: ring-pulse 2.5s ease-in-out infinite;
    }

    &--inner {
      top: 10px;
      left: 10px;
      width: calc(100% - 20px);
      height: calc(100% - 20px);
      border: 2px dashed rgba(147, 112, 219, 0.6);
    }
  }

  &__core {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: baseline;
    justify-content: center;
    z-index: 1;
  }

  &__value {
    font-size: 28px;
    font-weight: 700;
    color: #409eff;
    line-height: 1;
  }

  &__unit {
    margin-left: 2px;
    font-size: 14px;
    font-weight: 600;
    color: #409eff;
  }
}

@keyframes ring-pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.85;
    transform: scale(1.03);
  }
}

.m-record-area {
  min-height: calc(100vh - 200px);
  padding: 8px 16px 24px;
  background: #fff;
  border-radius: 16px 16px 0 0;
}

.m-record-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 4px;
  border-bottom: 1px solid #f0f2f5;

  &__reason {
    margin: 0 0 6px;
    font-size: 15px;
    color: #303133;
    line-height: 1.4;
  }

  &__date {
    margin: 0;
    font-size: 12px;
    color: #909399;
  }

  &__points {
    flex-shrink: 0;
    margin-left: 12px;
    font-size: 18px;
    font-weight: 600;

    &.is-add {
      color: #67c23a;
    }

    &.is-deduct {
      color: #f56c6c;
    }
  }
}

.m-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 16px 80px;

  &__illus {
    margin-bottom: 20px;
  }

  &__device {
    position: relative;
    width: 120px;
    height: 100px;

    &::before {
      content: "";
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 48px;
      height: 8px;
      background: #e4e7ed;
      border-radius: 4px;
    }

    &::after {
      content: "";
      position: absolute;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%);
      width: 64px;
      height: 72px;
      background: linear-gradient(145deg, #e8ecf1 0%, #dcdfe6 100%);
      border-radius: 8px 8px 4px 4px;
      clip-path: polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%);
    }
  }

  &__bubble {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: #409eff;
    color: #fff;
    font-size: 18px;
    font-weight: 600;
    border-radius: 50% 50% 50% 8px;
    box-shadow: 0 2px 8px rgba(64, 158, 255, 0.35);
    z-index: 1;
  }

  &__text {
    margin: 0;
    font-size: 14px;
    color: #c0c4cc;
  }
}

@media (min-width: 769px) {
  .mobile-safety-points-page {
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
