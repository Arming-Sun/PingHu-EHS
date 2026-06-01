<template>
  <div class="risk-map-config-tab">
    <div class="m-tab-head">
      <span class="m-tab-head__title">风险地图配置</span>
      <el-button type="primary" size="small" @click="handleUploadStatic">
        上传静态图
      </el-button>
    </div>

    <div class="m-map-panel">
      <div class="m-map-legend">
        <div
          v-for="item in legendList"
          :key="item.label"
          class="m-map-legend__item"
        >
          <span
            class="m-map-legend__color"
            :style="{ backgroundColor: item.color }"
          />
          <span>{{ item.label }}</span>
        </div>
      </div>

      <div class="m-map-toolbar">
        <el-button size="small" @click="handleImportBase">导入底图</el-button>
        <el-button size="small" @click="handleDrawBoundary">绘制边界</el-button>
      </div>

      <div class="m-map-canvas">
        <div class="m-map-canvas__bg" />
        <div
          v-for="zone in mapZones"
          :key="zone.id"
          class="m-map-zone"
          :style="getZoneStyle(zone)"
        >
          <span class="m-map-zone__label">{{ zone.name }}</span>
        </div>
      </div>

      <div class="m-map-footer-label">动态风险四色图</div>
    </div>
  </div>
</template>

<script>
import {
  RISK_MAP_LEGEND,
  MOCK_MAP_ZONES
} from "../mock/risk-param-config-mock";

export default {
  name: "RiskMapConfigTab",
  data() {
    return {
      legendList: RISK_MAP_LEGEND,
      mapZones: MOCK_MAP_ZONES.map(item => ({ ...item }))
    };
  },
  methods: {
    /**
     * 区域样式
     * @param {Object} zone - 区域数据
     */
    getZoneStyle(zone) {
      return {
        top: zone.top,
        left: zone.left,
        width: zone.width,
        height: zone.height,
        borderColor: zone.color,
        backgroundColor: `${zone.color}33`
      };
    },
    /**
     * 上传静态图
     */
    handleUploadStatic() {
      this.$message.info("上传静态图功能待开发");
    },
    /**
     * 导入底图
     */
    handleImportBase() {
      this.$message.info("导入底图功能待开发");
    },
    /**
     * 绘制边界
     */
    handleDrawBoundary() {
      this.$message.info("绘制边界功能待开发");
    }
  }
};
</script>

<style lang="scss" scoped>
.risk-map-config-tab {
  .m-tab-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    &__title {
      font-size: 14px;
      font-weight: 600;
      color: #303133;
    }
  }

  .m-map-panel {
    position: relative;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    overflow: hidden;
    background: #f0f2f5;
  }

  .m-map-legend {
    position: absolute;
    top: 12px;
    left: 12px;
    z-index: 3;
    display: flex;
    gap: 16px;
    padding: 8px 14px;
    background: rgba(255, 255, 255, 0.92);
    border-radius: 4px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);

    &__item {
      display: flex;
      align-items: center;
      font-size: 12px;
      color: #606266;
    }

    &__color {
      width: 14px;
      height: 14px;
      margin-right: 6px;
      border-radius: 2px;
    }
  }

  .m-map-toolbar {
    position: absolute;
    top: 12px;
    right: 12px;
    z-index: 3;
    display: flex;
    gap: 8px;
  }

  .m-map-canvas {
    position: relative;
    height: 520px;
    overflow: hidden;

    &__bg {
      position: absolute;
      inset: 0;
      background: linear-gradient(
          rgba(30, 60, 40, 0.15),
          rgba(30, 60, 40, 0.15)
        ),
        repeating-linear-gradient(
          0deg,
          transparent,
          transparent 40px,
          rgba(255, 255, 255, 0.03) 40px,
          rgba(255, 255, 255, 0.03) 41px
        ),
        repeating-linear-gradient(
          90deg,
          transparent,
          transparent 40px,
          rgba(255, 255, 255, 0.03) 40px,
          rgba(255, 255, 255, 0.03) 41px
        ),
        linear-gradient(
          135deg,
          #3d5c45 0%,
          #2a4030 35%,
          #4a6741 60%,
          #3b5240 100%
        );
    }
  }

  .m-map-zone {
    position: absolute;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid;
    border-radius: 2px;
    cursor: pointer;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.9;
    }

    &__label {
      padding: 2px 6px;
      font-size: 12px;
      font-weight: 500;
      color: #303133;
      text-align: center;
      line-height: 1.3;
      background: rgba(255, 255, 255, 0.75);
      border-radius: 2px;
    }
  }

  .m-map-footer-label {
    position: absolute;
    left: 12px;
    bottom: 12px;
    z-index: 3;
    padding: 6px 14px;
    font-size: 13px;
    color: #fff;
    background: rgba(0, 0, 0, 0.55);
    border-radius: 2px;
  }
}
</style>
