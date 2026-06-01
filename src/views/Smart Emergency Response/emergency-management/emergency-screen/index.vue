<template>
  <div class="emergency-screen">
    <!-- Agent 条 -->
    <div class="emergency-screen__agent">
      <span class="agent-status" :class="'is-' + agentState">
        <i class="el-icon-cpu" /> 智慧消防 Agent：{{ agentStateLabel }}
      </span>
      <span class="agent-msg">{{ agentMessage }}</span>
      <el-button type="primary" size="small" @click="handleConfirmAgent">
        确认建议
      </el-button>
    </div>

    <div class="emergency-screen__body">
      <!-- 左侧：今日应急值班 -->
      <aside class="emergency-screen__side emergency-screen__side--left">
        <div class="side-title">今日应急值班</div>
        <div class="side-date">{{ todayStr }}</div>
        <div v-for="(p, idx) in dutyPersons" :key="idx" class="duty-card">
          <div class="duty-role">{{ p.role }}</div>
          <div class="duty-name">{{ p.name }} · {{ p.job }}</div>
          <div class="duty-phone">📞 {{ p.phone }}</div>
          <div class="duty-state" :class="'duty-state--' + p.checkStatus">
            ● {{ p.checkLabel }}
          </div>
        </div>
      </aside>

      <!-- 中间：地图 -->
      <main class="emergency-screen__map-wrap">
        <div class="map-title">GIS 态势（Mock · 深圳区域）</div>
        <div class="map-stage" @click="handleMapClick">
          <div class="map-stage__grid" />
          <div
            v-for="m in visibleMarkers"
            :key="m.id + m.markerName"
            class="map-marker"
            :style="markerPosition(m)"
            @click.stop="selectMarker(m)"
          >
            <span class="map-marker__dot" />
          </div>
        </div>
        <div class="map-layers">
          <span class="map-layers__label">图层：</span>
          <el-button
            v-for="ly in layerOptions"
            :key="ly.key"
            size="mini"
            :type="layers[ly.key] ? 'primary' : ''"
            @click="toggleLayer(ly.key)"
          >
            {{ ly.label }}
          </el-button>
        </div>
        <el-dialog
          title="点位详情"
          :visible.sync="markerDialogVisible"
          width="400px"
          append-to-body
        >
          <p v-if="selectedMarker">
            <strong>{{ selectedMarker.markerName }}</strong
            ><br />
            {{ selectedMarker.markerType }}<br />
            联系人：{{ selectedMarker.contact }}<br />
            电话：{{ selectedMarker.phone }}
          </p>
        </el-dialog>
      </main>

      <!-- 右侧：应急准备统计 -->
      <aside class="emergency-screen__side emergency-screen__side--right">
        <div class="side-title">应急准备统计</div>
        <div v-for="s in statsCards" :key="s.title" class="stat-card">
          <div class="stat-card__icon">{{ s.icon }}</div>
          <div class="stat-card__title">{{ s.title }}</div>
          <div class="stat-card__line1">{{ s.line1 }}</div>
          <div class="stat-card__line2">{{ s.line2 }}</div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script>
import { MOCK_MAP_MARKERS } from "../mock/emergency-mock";

export default {
  name: "EmergencyScreenFull",
  data() {
    return {
      agentState: "idle",
      agentMessage: "待命：等待事件上报或选择地图点位",
      todayStr: "",
      dutyPersons: [
        {
          role: "值班班长",
          name: "张三",
          job: "班长",
          phone: "13800001001",
          checkStatus: "on",
          checkLabel: "在岗"
        },
        {
          role: "值班副班长",
          name: "李四",
          job: "副班长",
          phone: "13800001002",
          checkStatus: "on",
          checkLabel: "在岗"
        },
        {
          role: "值班成员",
          name: "王五",
          job: "队员",
          phone: "13800001003",
          checkStatus: "away",
          checkLabel: "离岗"
        },
        {
          role: "值班成员",
          name: "赵六",
          job: "队员",
          phone: "13800001004",
          checkStatus: "on",
          checkLabel: "在岗"
        }
      ],
      layers: {
        material: true,
        fire: true,
        shelter: false,
        team: true,
        post: true
      },
      layerOptions: [
        { key: "material", label: "物资站" },
        { key: "fire", label: "消防站" },
        { key: "shelter", label: "避难场所" },
        { key: "team", label: "救援队伍" },
        { key: "post", label: "值班岗亭" }
      ],
      markerDialogVisible: false,
      selectedMarker: null,
      statsCards: [
        {
          icon: "📋",
          title: "应急预案",
          line1: "12 份预案",
          line2: "2 份已激活"
        },
        {
          icon: "👥",
          title: "应急人员",
          line1: "86 人",
          line2: "72 人在线"
        },
        {
          icon: "📦",
          title: "应急物资",
          line1: "5 类物资",
          line2: "库存充足"
        },
        {
          icon: "🎓",
          title: "应急专家",
          line1: "15 位专家",
          line2: "10 位可调用"
        },
        {
          icon: "🚒",
          title: "救援队伍",
          line1: "8 支队伍",
          line2: "120 人"
        },
        {
          icon: "🏢",
          title: "消防站",
          line1: "6 个站点",
          line2: "覆盖10个区域"
        }
      ],
      refreshTimer: null
    };
  },
  computed: {
    agentStateLabel() {
      const map = {
        idle: "待命",
        analyzing: "分析中",
        suggest: "建议生成"
      };
      return map[this.agentState] || "待命";
    },
    visibleMarkers() {
      const list = [];
      if (this.layers.material) {
        list.push(...MOCK_MAP_MARKERS.material);
      }
      if (this.layers.fire) {
        list.push(...MOCK_MAP_MARKERS.fire);
      }
      if (this.layers.team) {
        list.push(...MOCK_MAP_MARKERS.team);
      }
      if (this.layers.post) {
        list.push(...MOCK_MAP_MARKERS.post);
      }
      if (this.layers.shelter) {
        list.push(...MOCK_MAP_MARKERS.shelter);
      }
      return list;
    }
  },
  mounted() {
    const d = new Date();
    this.todayStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`;
    this.refreshTimer = setInterval(() => {
      // 模拟 statistics refresh PRD 30s
    }, 30000);
  },
  beforeDestroy() {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
    }
  },
  methods: {
    /**
     * 切换图层显示
     */
    toggleLayer(key) {
      this.$set(this.layers, key, !this.layers[key]);
    },
    /**
     * 经纬度转面板百分比位置（与 gis-map-picker 一致）
     */
    markerPosition(m) {
      const x = (m.longitude - 113.75) / 0.26;
      const y = 1 - (m.latitude - 22.45) / 0.22;
      return {
        left: `${Math.min(96, Math.max(4, x * 100))}%`,
        top: `${Math.min(96, Math.max(4, y * 100))}%`
      };
    },
    /**
     * 选中地图标记
     */
    selectMarker(m) {
      this.selectedMarker = m;
      this.markerDialogVisible = true;
    },
    /**
     * 地图空白点击
     */
    handleMapClick() {
      this.agentState = "analyzing";
      this.agentMessage = "分析中：已接收地图点位信息（Mock）";
      setTimeout(() => {
        this.agentState = "suggest";
        this.agentMessage = "建议：可调度周边消防站与物资站点（演示数据）";
      }, 600);
    },
    /**
     * 确认 Agent 建议
     */
    handleConfirmAgent() {
      this.$message.success("已记录确认操作（Mock）");
    }
  }
};
</script>

<style lang="scss" scoped>
.emergency-screen {
  min-height: 100vh;
  background: #0a1628;
  color: #e6eef8;
  padding: 12px;
  box-sizing: border-box;
}

.emergency-screen__agent {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 16px;
  margin-bottom: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(64, 158, 255, 0.35);
  border-radius: 4px;

  .agent-status {
    font-weight: bold;

    &.is-idle {
      color: #67c23a;
    }

    &.is-analyzing {
      color: #e6a23c;
    }

    &.is-suggest {
      color: #409eff;
    }
  }

  .agent-msg {
    flex: 1;
    font-size: 13px;
    opacity: 0.9;
  }
}

.emergency-screen__body {
  display: flex;
  gap: 12px;
  min-height: calc(100vh - 88px);
}

.emergency-screen__side {
  width: 280px;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  padding: 12px;
  overflow-y: auto;
}

.side-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 8px;
}

.side-date {
  font-size: 13px;
  opacity: 0.75;
  margin-bottom: 12px;
}

.duty-card {
  padding: 10px;
  margin-bottom: 10px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  font-size: 13px;
}

.duty-role {
  font-weight: bold;
  margin-bottom: 4px;
}

.duty-name,
.duty-phone {
  margin-bottom: 4px;
}

.duty-state {
  margin-top: 6px;
}

.duty-state--on {
  color: #67c23a;
}

.duty-state--away {
  color: #e6a23c;
}

.duty-state--off {
  color: #f56c6c;
}

.emergency-screen__map-wrap {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  padding: 12px;
}

.map-title {
  font-size: 14px;
  margin-bottom: 8px;
}

.map-stage {
  position: relative;
  flex: 1;
  min-height: 420px;
  border-radius: 4px;
  background: linear-gradient(180deg, #1a3a5c 0%, #0d2844 100%);
  border: 1px solid rgba(64, 158, 255, 0.3);
  cursor: pointer;
}

.map-stage__grid {
  position: absolute;
  inset: 0;
  opacity: 0.15;
  background-image: linear-gradient(
      rgba(255, 255, 255, 0.15) 1px,
      transparent 1px
    ),
    linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px);
  background-size: 40px 40px;
}

.map-marker {
  position: absolute;
  transform: translate(-50%, -50%);
  cursor: pointer;
}

.map-marker__dot {
  display: block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #f56c6c;
  border: 2px solid #fff;
  box-shadow: 0 0 6px rgba(255, 80, 80, 0.8);
}

.map-layers {
  margin-top: 10px;
  font-size: 13px;

  .map-layers__label {
    margin-right: 8px;
  }
}

.stat-card {
  padding: 10px;
  margin-bottom: 10px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  font-size: 13px;
}

.stat-card__icon {
  float: left;
  margin-right: 8px;
  font-size: 18px;
}

.stat-card__title {
  font-weight: bold;
  margin-bottom: 6px;
}

.stat-card__line1 {
  color: #409eff;
}

.stat-card__line2 {
  opacity: 0.85;
  margin-top: 4px;
}
</style>
