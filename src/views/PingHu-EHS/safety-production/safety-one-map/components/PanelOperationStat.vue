<template>
  <div class="m-panel">
    <div class="m-panel__header">
      <span class="m-panel__title">作业统计</span>
    </div>
    <div class="m-panel__body">
      <div class="m-op-summary">
        <div class="m-op-main">
          <div class="m-op-main__value">{{ cpActiveCount }}</div>
          <div class="m-op-main__label">正在作业数量</div>
        </div>
        <div class="m-op-side">
          <div class="m-op-side-item">
            <span class="m-op-side-item__label">非标作业</span>
            <span class="m-op-side-item__val">{{ stat.nonStandardCount }}</span>
          </div>
          <div class="m-op-side-item">
            <span class="m-op-side-item__label">危险作业</span>
            <span class="m-op-side-item__val u-warn">{{
              stat.dangerousCount
            }}</span>
          </div>
          <div class="m-op-side-item">
            <span class="m-op-side-item__label">零星小散作业</span>
            <span class="m-op-side-item__val">{{ stat.scatteredCount }}</span>
          </div>
          <div class="m-op-side-item is-split">
            <span class="m-op-side-item__label">今日许可</span>
            <span class="m-op-side-item__val">{{ stat.permitToday }}</span>
          </div>
          <div class="m-op-side-item">
            <span class="m-op-side-item__label">今日完成</span>
            <span class="m-op-side-item__val u-ok">{{
              stat.completedToday
            }}</span>
          </div>
        </div>
      </div>
      <div class="m-sub-title">作业风险预警</div>
      <div class="m-warning-list">
        <div
          v-for="item in stat.riskWarnings"
          :key="item.id"
          class="m-warning-card"
        >
          <div class="m-warning-card__head">
            <el-tag
              size="mini"
              :type="item.status === '预警中' ? 'danger' : 'success'"
            >
              {{ item.status }}
            </el-tag>
            <span class="m-warning-card__type">{{ item.workType }}</span>
          </div>
          <div class="m-warning-card__loc">{{ item.location }}</div>
          <div class="m-warning-card__desc">{{ item.hazardDesc }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { OPERATION_STAT } from "../mock/one-map-mock";

export default {
  name: "PanelOperationStat",
  data() {
    return {
      stat: OPERATION_STAT
    };
  },
  computed: {
    /**
     * 正在作业数 = 非标作业 + 危险作业 + 零星小散作业
     */
    cpActiveCount() {
      const s = this.stat;
      return (
        (s.nonStandardCount || 0) +
        (s.dangerousCount || 0) +
        (s.scatteredCount || 0)
      );
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../styles/panel.scss";
.m-op-summary {
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(64, 169, 255, 0.2);
}
.m-op-main {
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  width: 108px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 72px;
  padding: 10px 8px;
  background: rgba(12, 36, 72, 0.96);
  border: 1px solid rgba(255, 122, 69, 0.5);
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);

  &__value {
    min-height: 36px;
    line-height: 36px;
    font-size: 32px;
    font-weight: 700;
    color: #ff7a45;
    text-shadow: 0 0 8px rgba(255, 122, 69, 0.4);
  }

  &__label {
    margin-top: 4px;
    font-size: 11px;
    line-height: 1.3;
    color: rgba(255, 255, 255, 0.85);
    text-align: center;
  }
}
.m-op-side {
  position: relative;
  z-index: 1;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}
.m-op-side-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;

  &__label {
    flex: 1;
    min-width: 0;
    color: rgba(255, 255, 255, 0.75);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__val {
    flex-shrink: 0;
    min-width: 28px;
    font-size: 14px;
    font-weight: 600;
    color: #7ec8ff;
    text-align: right;
  }

  .u-warn {
    color: #ff4d4f;
  }

  .u-ok {
    color: #52c41a;
  }

  &.is-split {
    margin-top: 4px;
    padding-top: 6px;
    border-top: 1px dashed rgba(64, 169, 255, 0.25);
  }
}
.m-sub-title {
  margin-bottom: 8px;
  font-size: 12px;
  color: #ff7a45;
  font-weight: 600;
}
.m-warning-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 160px;
  overflow-y: auto;
}
.m-warning-card {
  padding: 8px 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 122, 69, 0.2);
  border-radius: 4px;
  &__head {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }
  &__type {
    font-size: 12px;
    font-weight: 600;
    color: #e6f4ff;
  }
  &__loc {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.55);
    margin-bottom: 2px;
  }
  &__desc {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.8);
  }
}
</style>
