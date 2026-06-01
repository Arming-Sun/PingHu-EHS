<template>
  <div class="m-panel">
    <div class="m-panel__header">
      <span class="m-panel__title">隐患排查与治理统计</span>
    </div>
    <div class="m-panel__body">
      <div class="m-stat-grid">
        <div
          v-for="item in statItems"
          :key="item.label"
          class="m-stat-card"
          :class="item.type"
        >
          <div class="m-stat-card__value">{{ item.value }}</div>
          <div class="m-stat-card__label">{{ item.label }}</div>
        </div>
      </div>
      <div class="m-sub-title">风险管控措施失效预警</div>
      <div class="m-warning-table">
        <div class="m-warning-table__head">
          <span>风险点</span>
          <span>失效措施</span>
          <span>排查人</span>
          <span>责任人</span>
        </div>
        <div class="m-warning-table__body">
          <div
            v-for="row in warnings"
            :key="row.id"
            class="m-warning-table__row"
          >
            <span :title="row.riskPoint">{{ row.riskPoint }}</span>
            <span :title="row.failedMeasure">{{ row.failedMeasure }}</span>
            <span>{{ row.inspector }}</span>
            <span>{{ row.responsiblePerson }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { HAZARD_GOVERNANCE_STAT } from "../mock/one-map-mock";

export default {
  name: "PanelHazardStat",
  computed: {
    statItems() {
      const s = HAZARD_GOVERNANCE_STAT;
      return [
        { label: "隐患总数", value: s.total, type: "total" },
        { label: "整改中", value: s.rectifying, type: "doing" },
        { label: "待整改", value: s.pending, type: "pending" },
        { label: "整改逾期", value: s.overdue, type: "overdue" },
        { label: "已整改", value: s.rectified, type: "done" }
      ];
    },
    warnings() {
      return HAZARD_GOVERNANCE_STAT.measureFailWarnings;
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../styles/panel.scss";
.m-stat-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  margin-bottom: 10px;
}
.m-stat-card {
  text-align: center;
  padding: 6px 4px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(64, 169, 255, 0.15);
  &__value {
    font-size: 16px;
    font-weight: 600;
    color: #7ec8ff;
  }
  &__label {
    margin-top: 2px;
    font-size: 10px;
    color: rgba(255, 255, 255, 0.6);
  }
  &.overdue .m-stat-card__value {
    color: #ff4d4f;
  }
  &.done .m-stat-card__value {
    color: #52c41a;
  }
}
.m-sub-title {
  margin: 8px 0 6px;
  font-size: 12px;
  color: #ffd666;
  font-weight: 600;
}
.m-warning-table {
  font-size: 11px;
  &__head,
  &__row {
    display: grid;
    grid-template-columns: 1.2fr 1.4fr 0.6fr 0.6fr;
    gap: 4px;
    padding: 4px 6px;
  }
  &__head {
    color: rgba(255, 255, 255, 0.55);
    background: rgba(64, 169, 255, 0.12);
    border-radius: 2px;
  }
  &__body {
    max-height: 120px;
    overflow-y: auto;
  }
  &__row {
    color: rgba(255, 255, 255, 0.8);
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    &:hover {
      background: rgba(64, 169, 255, 0.08);
    }
  }
}
</style>
