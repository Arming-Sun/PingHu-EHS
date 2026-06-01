<template>
  <div class="m-panel">
    <div class="m-panel__header">
      <span class="m-panel__title">风险分级管控统计</span>
    </div>
    <div class="m-panel__body">
      <div class="m-summary-row">
        <div
          v-for="item in summaryItems"
          :key="item.label"
          class="m-summary-item"
        >
          <div class="m-summary-item__value">{{ item.value }}</div>
          <div class="m-summary-item__label">{{ item.label }}</div>
        </div>
      </div>
      <div class="m-level-list">
        <div v-for="item in levels" :key="item.key" class="m-level-item">
          <div class="m-level-item__head">
            <span class="m-level-dot" :style="{ background: item.color }" />
            <span class="m-level-item__name">{{ item.label }}</span>
            <span class="m-level-item__count">{{ item.count }}个</span>
          </div>
          <div class="m-level-bar">
            <div
              class="m-level-bar__inner"
              :style="{ width: item.percent + '%', background: item.color }"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { RISK_CONTROL_STAT, RISK_LEVEL_COLORS } from "../mock/one-map-mock";

export default {
  name: "PanelRiskStat",
  computed: {
    summaryItems() {
      const s = RISK_CONTROL_STAT.summary;
      return [
        { label: "已辨识风险点", value: `${s.identifiedCount}个` },
        { label: "已管控风险点", value: `${s.controlledCount}个` },
        { label: "提级风险", value: `${s.upgradedCount}个` }
      ];
    },
    levels() {
      return RISK_CONTROL_STAT.levels.map(item => ({
        ...item,
        label: RISK_LEVEL_COLORS[item.key].label,
        color: RISK_LEVEL_COLORS[item.key].color
      }));
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../styles/panel.scss";
.m-summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(64, 169, 255, 0.2);
}
.m-summary-item {
  text-align: center;
  &__value {
    font-size: 18px;
    font-weight: 600;
    color: #7ec8ff;
  }
  &__label {
    margin-top: 4px;
    font-size: 11px;
    color: rgba(255, 255, 255, 0.65);
  }
}
.m-level-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.m-level-item {
  &__head {
    display: flex;
    align-items: center;
    margin-bottom: 4px;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.85);
  }
  &__name {
    flex: 1;
    margin-left: 6px;
  }
  &__count {
    color: #7ec8ff;
    font-weight: 600;
  }
}
.m-level-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.m-level-bar {
  height: 6px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 3px;
  overflow: hidden;
  &__inner {
    height: 100%;
    border-radius: 3px;
    transition: width 0.6s ease;
  }
}
</style>
