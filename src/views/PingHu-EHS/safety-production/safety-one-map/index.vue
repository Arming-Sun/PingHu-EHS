<template>
  <div class="safety-one-map-page">
    <!-- 地图背景 -->
    <div class="m-map-bg" :style="mapBgStyle" />
    <div class="m-map-mask" />

    <!-- 顶栏 -->
    <header class="m-header">
      <div class="m-header__left">
        <span class="m-header__time">{{ currentTime }}</span>
        <span class="m-header__date">{{ currentDate }}</span>
      </div>
      <div class="m-header__center">
        <h1 class="m-header__title">深圳国际综合物流枢纽中心安全生产系统</h1>
      </div>
      <div class="m-header__right">
        <i class="el-icon-user m-header__user" />
      </div>
    </header>

    <!-- 主体 -->
    <div class="m-body">
      <!-- 左侧看板 -->
      <aside class="m-side m-side--left">
        <panel-risk-stat class="m-side__panel m-side__panel--top" />
        <panel-hazard-stat class="m-side__panel m-side__panel--bottom" />
      </aside>

      <!-- 中央地图区 -->
      <main class="m-map-center">
        <div class="m-building-tip">
          <span class="m-building-tip__name">智慧化物流综合体</span>
          <button type="button" class="m-building-tip__link">
            进入楼栋 &gt;
          </button>
        </div>
        <div
          v-for="area in cpVisibleRiskAreas"
          :key="area.id"
          class="m-map-risk-area"
          :class="`is-${area.level}`"
          :style="getRiskAreaStyle(area)"
          :title="area.label"
        >
          <span class="m-map-risk-area__label">{{ area.label }}</span>
        </div>
        <div
          v-for="marker in cpVisibleMarkers"
          :key="marker.id"
          class="m-map-marker"
          :class="`is-${marker.type}`"
          :style="{ left: marker.left, top: marker.top }"
          :title="marker.label"
        >
          <i :class="getMarkerIcon(marker.type)" />
          <span class="m-map-marker__label">{{ marker.label }}</span>
        </div>
        <div class="m-map-layer-filter">
          <button
            v-for="item in layerOptions"
            :key="item.key"
            type="button"
            class="m-map-layer-filter__btn"
            :class="{ 'is-active': layerActive[item.key] }"
            @click="handleToggleLayer(item.key)"
          >
            {{ item.label }}
          </button>
        </div>
      </main>

      <!-- 右侧看板 -->
      <aside class="m-side m-side--right">
        <panel-emergency-stat class="m-side__panel m-side__panel--top" />
        <panel-operation-stat class="m-side__panel m-side__panel--bottom" />
      </aside>
    </div>
  </div>
</template>

<script>
import PanelRiskStat from "./components/PanelRiskStat.vue";
import PanelHazardStat from "./components/PanelHazardStat.vue";
import PanelEmergencyStat from "./components/PanelEmergencyStat.vue";
import PanelOperationStat from "./components/PanelOperationStat.vue";
import {
  MAP_MARKERS,
  MAP_LAYER_OPTIONS,
  MAP_RISK_AREAS,
  RISK_LEVEL_COLORS
} from "./mock/one-map-mock";

const WEEK_DAYS = [
  "星期日",
  "星期一",
  "星期二",
  "星期三",
  "星期四",
  "星期五",
  "星期六"
];

export default {
  name: "PhEhsSafetyOneMap",
  components: {
    PanelRiskStat,
    PanelHazardStat,
    PanelEmergencyStat,
    PanelOperationStat
  },
  data() {
    return {
      currentTime: "",
      currentDate: "",
      timer: null,
      allMapMarkers: MAP_MARKERS,
      allRiskAreas: MAP_RISK_AREAS,
      layerOptions: MAP_LAYER_OPTIONS,
      layerActive: {
        hazard: true,
        operation: true,
        emergency: true,
        risk: true
      },
      mapBgStyle: {
        backgroundImage: "url(/pinghu-safety-one-map-bg.png)"
      }
    };
  },
  computed: {
    /**
     * 按图层筛选后显示的地图标注
     */
    cpVisibleMarkers() {
      return this.allMapMarkers.filter(marker => {
        if (marker.type === "hazard") {
          return this.layerActive.hazard;
        }
        if (marker.type === "operation") {
          return this.layerActive.operation;
        }
        if (marker.type === "material" || marker.type === "shelter") {
          return this.layerActive.emergency;
        }
        return true;
      });
    },
    /**
     * 按图层筛选后显示的风险区域
     */
    cpVisibleRiskAreas() {
      if (!this.layerActive.risk) {
        return [];
      }
      return this.allRiskAreas;
    }
  },
  mounted() {
    this.updateClock();
    this.timer = setInterval(this.updateClock, 1000);
  },
  beforeDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  },
  methods: {
    updateClock() {
      const d = new Date();
      const pad = n => String(n).padStart(2, "0");
      this.currentTime = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(
        d.getSeconds()
      )}`;
      this.currentDate = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
        d.getDate()
      )} ${WEEK_DAYS[d.getDay()]}`;
    },
    getMarkerIcon(type) {
      const map = {
        hazard: "el-icon-warning",
        material: "el-icon-box",
        shelter: "el-icon-place",
        operation: "el-icon-s-tools"
      };
      return map[type] || "el-icon-location";
    },
    /**
     * 切换地图图层显示
     * @param {string} key - 图层标识 hazard | operation | emergency | risk
     */
    handleToggleLayer(key) {
      this.layerActive[key] = !this.layerActive[key];
    },
    /**
     * 获取风险区域样式
     * @param {Object} area - 风险区域数据
     */
    getRiskAreaStyle(area) {
      const levelStyle = RISK_LEVEL_COLORS[area.level] || RISK_LEVEL_COLORS.low;
      return {
        left: area.left,
        top: area.top,
        width: area.width,
        height: area.height,
        borderColor: levelStyle.color,
        backgroundColor: levelStyle.bg
      };
    }
  }
};
</script>

<style lang="scss" scoped>
.safety-one-map-page {
  position: relative;
  width: 100%;
  min-height: calc(100vh - 84px);
  overflow: hidden;
  color: #e6f4ff;
  font-family: "Microsoft YaHei", sans-serif;
}

.m-map-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.m-map-mask {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(4, 18, 42, 0.75) 0%,
    rgba(4, 18, 42, 0.35) 35%,
    rgba(4, 18, 42, 0.35) 65%,
    rgba(4, 18, 42, 0.8) 100%
  );
  pointer-events: none;
}

.m-header {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 20px;
  background: linear-gradient(
    180deg,
    rgba(6, 30, 68, 0.95) 0%,
    rgba(6, 30, 68, 0.6) 100%
  );
  border-bottom: 1px solid rgba(64, 169, 255, 0.35);

  &__left {
    width: 220px;
    display: flex;
    flex-direction: column;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.75);
  }

  &__time {
    font-size: 18px;
    font-weight: 600;
    color: #7ec8ff;
    letter-spacing: 1px;
  }

  &__center {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__title {
    margin: 0;
    font-size: 22px;
    font-weight: 600;
    color: #e6f4ff;
    text-shadow: 0 0 12px rgba(64, 169, 255, 0.6);
    letter-spacing: 2px;
    white-space: nowrap;
  }

  &__right {
    width: 220px;
    text-align: right;
  }

  &__user {
    font-size: 22px;
    color: #7ec8ff;
    cursor: pointer;
  }
}

.m-body {
  position: relative;
  z-index: 5;
  display: flex;
  height: calc(100vh - 84px - 56px);
  min-height: 600px;
  padding: 12px;
  gap: 12px;
  box-sizing: border-box;
}

.m-side {
  width: 380px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;

  &__panel {
    flex: 1;
    min-height: 0;

    &--top {
      flex: 0.95;
    }

    &--bottom {
      flex: 1.05;
    }
  }
}

.m-map-center {
  flex: 1;
  position: relative;
  min-width: 0;
}

.m-building-tip {
  position: absolute;
  left: 50%;
  top: 42%;
  transform: translate(-50%, -100%);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 14px;
  background: rgba(8, 40, 90, 0.85);
  border: 1px solid rgba(64, 169, 255, 0.5);
  border-radius: 4px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);

  &__name {
    font-size: 13px;
    font-weight: 600;
    color: #e6f4ff;
  }

  &__link {
    padding: 0;
    font-size: 12px;
    color: #40a9ff;
    background: none;
    border: none;
    cursor: pointer;

    &:hover {
      color: #7ec8ff;
    }
  }

  &::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: -8px;
    transform: translateX(-50%);
    border: 8px solid transparent;
    border-top-color: rgba(64, 169, 255, 0.5);
  }
}

.m-map-marker {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translate(-50%, -50%);
  cursor: pointer;
  animation: markerPulse 2s ease-in-out infinite;

  i {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: #fff;
    border-radius: 50%;
    box-shadow: 0 0 12px currentColor;
  }

  &__label {
    margin-top: 4px;
    padding: 2px 6px;
    font-size: 10px;
    white-space: nowrap;
    background: rgba(0, 0, 0, 0.55);
    border-radius: 2px;
    opacity: 0;
    transition: opacity 0.2s;
  }

  &:hover &__label {
    opacity: 1;
  }

  &.is-hazard i {
    background: #ff4d4f;
    color: #ff4d4f;
  }

  &.is-material i {
    background: #1890ff;
    color: #1890ff;
  }

  &.is-shelter i {
    background: #52c41a;
    color: #52c41a;
  }

  &.is-operation i {
    background: #ff7a45;
    color: #ff7a45;
  }
}

@keyframes markerPulse {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.08);
  }
}

.m-map-risk-area {
  position: absolute;
  border: 2px solid;
  border-radius: 4px;
  pointer-events: none;
  box-sizing: border-box;

  &__label {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    padding: 2px 8px;
    font-size: 11px;
    font-weight: 600;
    color: #fff;
    white-space: nowrap;
    background: rgba(0, 0, 0, 0.45);
    border-radius: 2px;
  }

  &.is-major {
    box-shadow: 0 0 12px rgba(255, 77, 79, 0.4);
  }

  &.is-significant {
    box-shadow: 0 0 12px rgba(255, 122, 69, 0.4);
  }

  &.is-general {
    box-shadow: 0 0 12px rgba(255, 214, 102, 0.35);
  }

  &.is-low {
    box-shadow: 0 0 12px rgba(64, 169, 255, 0.35);
  }
}

.m-map-layer-filter {
  position: absolute;
  right: 16px;
  bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px;
  background: rgba(8, 28, 58, 0.88);
  border: 1px solid rgba(64, 169, 255, 0.35);
  border-radius: 4px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);

  &__btn {
    width: 100%;
    padding: 6px 12px;
    font-size: 12px;
    text-align: center;
    color: rgba(255, 255, 255, 0.65);
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(64, 169, 255, 0.25);
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;

    &:hover {
      color: #e6f4ff;
      border-color: rgba(64, 169, 255, 0.5);
    }

    &.is-active {
      color: #fff;
      background: linear-gradient(
        180deg,
        rgba(24, 144, 255, 0.55) 0%,
        rgba(24, 144, 255, 0.2) 100%
      );
      border-color: #40a9ff;
      box-shadow: 0 0 10px rgba(64, 169, 255, 0.35);
    }
  }
}
</style>
