<template>
  <div class="m-panel">
    <div class="m-panel__header">
      <span class="m-panel__title">应急准备统计</span>
    </div>
    <div class="m-panel__body">
      <div class="m-emergency-top">
        <div class="m-big-stat">
          <div class="m-big-stat__value">{{ data.planTotal }}</div>
          <div class="m-big-stat__label">预案总计（套）</div>
          <div class="m-big-stat__sub">有效 {{ data.planEffective }} 套</div>
        </div>
        <div class="m-plan-list">
          <div v-for="item in data.items" :key="item.label" class="m-plan-item">
            <span>{{ item.label }}</span>
            <span class="m-plan-item__val"
              >{{ item.value }}{{ item.unit }}</span
            >
          </div>
        </div>
      </div>
      <div class="m-emergency-grid">
        <div
          v-for="block in blocks"
          :key="block.label"
          class="m-emergency-block"
        >
          <div class="m-emergency-block__icon">
            <i :class="block.icon" />
          </div>
          <div class="m-emergency-block__info">
            <div class="m-emergency-block__label">{{ block.label }}</div>
            <div class="m-emergency-block__value">{{ block.value }}</div>
            <div v-if="block.sub" class="m-emergency-block__sub">
              {{ block.sub }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { EMERGENCY_PREP_STAT } from "../mock/one-map-mock";

export default {
  name: "PanelEmergencyStat",
  computed: {
    data() {
      return EMERGENCY_PREP_STAT;
    },
    blocks() {
      const d = EMERGENCY_PREP_STAT;
      return [
        {
          label: "物资统计",
          value: `${d.materialWarehouses} 个仓库`,
          sub: `${d.materialTypes} 类物资 · 完好率 ${d.materialReadyRate}%`,
          icon: "el-icon-box"
        },
        {
          label: "队伍统计",
          value: `${d.teamCount} 支队伍`,
          sub: `共 ${d.teamMembers} 人`,
          icon: "el-icon-user"
        },
        {
          label: "避难场所统计",
          value: `${d.shelterCount} 处`,
          sub: `可容纳 ${d.shelterCapacity} 人`,
          icon: "el-icon-place"
        },
        {
          label: "年度演练",
          value: `${d.drillThisYear} 次`,
          sub: "本年度已完成",
          icon: "el-icon-video-play"
        }
      ];
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../styles/panel.scss";
.m-emergency-top {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(64, 169, 255, 0.2);
}
.m-big-stat {
  flex-shrink: 0;
  text-align: center;
  padding: 8px 16px;
  background: rgba(64, 169, 255, 0.12);
  border-radius: 4px;
  border: 1px solid rgba(64, 169, 255, 0.3);
  &__value {
    font-size: 28px;
    font-weight: 700;
    color: #7ec8ff;
    line-height: 1.2;
  }
  &__label {
    margin-top: 4px;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.75);
  }
  &__sub {
    margin-top: 2px;
    font-size: 11px;
    color: #52c41a;
  }
}
.m-plan-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}
.m-plan-item {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  &__val {
    color: #7ec8ff;
    font-weight: 600;
  }
}
.m-emergency-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.m-emergency-block {
  display: flex;
  gap: 8px;
  padding: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(64, 169, 255, 0.15);
  border-radius: 4px;
  &__icon {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(64, 169, 255, 0.15);
    border-radius: 4px;
    color: #40a9ff;
    font-size: 16px;
  }
  &__label {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.6);
  }
  &__value {
    font-size: 13px;
    font-weight: 600;
    color: #e6f4ff;
    margin-top: 2px;
  }
  &__sub {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.5);
    margin-top: 2px;
  }
}
</style>
