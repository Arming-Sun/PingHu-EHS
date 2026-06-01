<template>
  <div class="gis-map-picker">
    <div class="gis-map-picker__canvas" @click="handleMapClick">
      <div class="gis-map-picker__hint">
        模拟 GIS（点击地图设置经纬度，默认深圳区域）
      </div>
      <div
        v-if="internalLng != null && internalLat != null"
        class="gis-map-picker__marker"
        :style="markerStyle"
      />
    </div>
    <div class="gis-map-picker__coords">
      <span>经度 {{ displayLng }}</span>
      <span>纬度 {{ displayLat }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "GisMapPicker",
  props: {
    /** 经度 */
    lng: {
      type: [Number, String],
      default: null
    },
    /** 纬度 */
    lat: {
      type: [Number, String],
      default: null
    }
  },
  data() {
    return {
      /** 深圳中心参考 */
      centerLng: 113.88,
      centerLat: 22.55,
      internalLng: null,
      internalLat: null,
      markerPct: { left: "50%", top: "50%" }
    };
  },
  computed: {
    displayLng() {
      const v =
        this.internalLng != null ? this.internalLng : parseFloat(this.lng);
      return v != null && !Number.isNaN(v) ? v.toFixed(6) : "-";
    },
    displayLat() {
      const v =
        this.internalLat != null ? this.internalLat : parseFloat(this.lat);
      return v != null && !Number.isNaN(v) ? v.toFixed(6) : "-";
    },
    markerStyle() {
      return {
        left: this.markerPct.left,
        top: this.markerPct.top
      };
    }
  },
  watch: {
    lng: {
      immediate: true,
      handler(val) {
        if (val != null && val !== "") {
          this.internalLng = parseFloat(val);
          this.syncMarkerFromCoords();
        }
      }
    },
    lat: {
      immediate: true,
      handler(val) {
        if (val != null && val !== "") {
          this.internalLat = parseFloat(val);
          this.syncMarkerFromCoords();
        }
      }
    }
  },
  methods: {
    /**
     * 地图点击：根据点击位置换算近似经纬度（Mock）
     */
    handleMapClick(e) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const lng = 113.75 + x * 0.26;
      const lat = 22.45 + (1 - y) * 0.22;
      this.internalLng = Math.round(lng * 1e6) / 1e6;
      this.internalLat = Math.round(lat * 1e6) / 1e6;
      this.markerPct = {
        left: `${x * 100}%`,
        top: `${y * 100}%`
      };
      this.$emit("change", {
        lng: this.internalLng,
        lat: this.internalLat
      });
    },
    /**
     * 根据经纬度反算标记位置（近似）
     */
    syncMarkerFromCoords() {
      if (this.internalLng == null || this.internalLat == null) return;
      const x = (this.internalLng - 113.75) / 0.26;
      const y = 1 - (this.internalLat - 22.45) / 0.22;
      this.markerPct = {
        left: `${Math.min(100, Math.max(0, x * 100))}%`,
        top: `${Math.min(100, Math.max(0, y * 100))}%`
      };
    }
  }
};
</script>

<style lang="scss" scoped>
.gis-map-picker {
  width: 100%;
}

.gis-map-picker__canvas {
  position: relative;
  height: 260px;
  border-radius: 4px;
  background: linear-gradient(180deg, #cfe8ff 0%, #e8f5e9 100%);
  border: 1px solid #dcdfe6;
  cursor: crosshair;
  overflow: hidden;
}

.gis-map-picker__hint {
  position: absolute;
  left: 8px;
  top: 8px;
  font-size: 12px;
  color: #606266;
  background: rgba(255, 255, 255, 0.85);
  padding: 4px 8px;
  border-radius: 4px;
}

.gis-map-picker__marker {
  position: absolute;
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px;
  border-radius: 50%;
  background: #f56c6c;
  border: 2px solid #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
  pointer-events: none;
}

.gis-map-picker__coords {
  margin-top: 8px;
  font-size: 13px;
  color: #606266;

  span + span {
    margin-left: 16px;
  }
}
</style>
