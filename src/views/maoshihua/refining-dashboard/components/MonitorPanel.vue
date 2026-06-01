<template>
  <el-card class="monitor-panel" shadow="never">
    <div slot="header" class="panel-header">
      <span>实时监控面板</span>
      <div class="header-actions">
        <el-button-group>
          <el-button
            size="small"
            type="primary"
            icon="el-icon-refresh"
            @click="refreshData"
            >刷新</el-button
          >
          <el-button
            size="small"
            type="primary"
            icon="el-icon-trend-charts"
            @click="showTrend"
            >趋势图</el-button
          >
        </el-button-group>
      </div>
    </div>

    <el-row :gutter="20">
      <!-- 装置关键参数 -->
      <el-col :span="8">
        <div class="monitor-card">
          <h3 class="card-title">装置关键参数</h3>
          <el-table :data="keyParams" border size="small" :stripe="true">
            <el-table-column
              prop="name"
              label="参数名称"
              width="120"
            ></el-table-column>
            <el-table-column prop="value" label="当前值">
              <template slot-scope="scope">
                <span :class="{ 'warning-text': scope.row.isWarning }">{{
                  scope.row.value
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="unit"
              label="单位"
              width="80"
              align="center"
            ></el-table-column>
          </el-table>
        </div>
      </el-col>

      <!-- 设备运行状态 -->
      <el-col :span="8">
        <div class="monitor-card">
          <h3 class="card-title">设备运行状态</h3>
          <div class="status-grid">
            <div
              v-for="(item, index) in equipmentStatus"
              :key="index"
              class="status-item"
              :class="item.status"
            >
              <i :class="getStatusIcon(item.status)" class="status-icon"></i>
              <span class="status-name">{{ item.name }}</span>
              <span class="status-text">{{ getStatusText(item.status) }}</span>
            </div>
          </div>
        </div>
      </el-col>

      <!-- 产品质量指标 -->
      <el-col :span="8">
        <div class="monitor-card">
          <h3 class="card-title">产品质量指标</h3>
          <el-table
            :data="qualityIndicators"
            border
            size="small"
            :stripe="true"
          >
            <el-table-column
              prop="name"
              label="指标名称"
              width="120"
            ></el-table-column>
            <el-table-column prop="value" label="检测值">
              <template slot-scope="scope">
                <span :class="{ 'warning-text': !scope.row.qualified }">{{
                  scope.row.value
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="standard"
              label="标准值"
              width="100"
              align="center"
            ></el-table-column>
          </el-table>
        </div>
      </el-col>
    </el-row>
  </el-card>
</template>

<script>
export default {
  name: "MonitorPanel",
  data() {
    return {
      keyParams: [
        { name: "反应温度", value: "538.5", unit: "℃", isWarning: false },
        { name: "系统压力", value: "2.5", unit: "MPa", isWarning: false },
        { name: "反应器液位", value: "75", unit: "%", isWarning: false },
        { name: "进料流量", value: "120.5", unit: "m³/h", isWarning: true }
      ],
      equipmentStatus: [
        { name: "加热炉", status: "running" },
        { name: "反应器", status: "running" },
        { name: "分馏塔", status: "warning" },
        { name: "换热器", status: "running" },
        { name: "空冷器", status: "stopped" },
        { name: "循环泵", status: "running" }
      ],
      qualityIndicators: [
        { name: "汽油辛烷值", value: "92.5", standard: "≥92", qualified: true },
        { name: "柴油十六烷值", value: "49", standard: "≥45", qualified: true },
        {
          name: "润滑油黏度",
          value: "95.5",
          standard: "90-100",
          qualified: true
        }
      ]
    };
  },
  methods: {
    refreshData() {
      this.$message.success("数据已更新");
    },
    showTrend() {
      this.$message.info("趋势图功能开发中");
    },
    getStatusIcon(status) {
      const icons = {
        running: "el-icon-success",
        warning: "el-icon-warning",
        stopped: "el-icon-error"
      };
      return icons[status] || "el-icon-info";
    },
    getStatusText(status) {
      const texts = {
        running: "运行中",
        warning: "异常",
        stopped: "已停止"
      };
      return texts[status] || "未知";
    }
  }
};
</script>

<style lang="scss" scoped>
.monitor-panel {
  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .monitor-card {
    background: #fff;
    border-radius: 4px;

    .card-title {
      margin: 0 0 15px;
      padding-left: 10px;
      border-left: 4px solid #409eff;
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }
  }

  .warning-text {
    color: #e6a23c;
  }

  .status-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;

    .status-item {
      display: flex;
      align-items: center;
      padding: 12px;
      border-radius: 4px;
      background: #f8f9fa;
      transition: all 0.3s;

      &.running {
        border-left: 4px solid #67c23a;
        .status-icon {
          color: #67c23a;
        }
      }

      &.warning {
        border-left: 4px solid #e6a23c;
        .status-icon {
          color: #e6a23c;
        }
      }

      &.stopped {
        border-left: 4px solid #f56c6c;
        .status-icon {
          color: #f56c6c;
        }
      }

      .status-icon {
        font-size: 18px;
        margin-right: 8px;
      }

      .status-name {
        flex: 1;
        font-size: 14px;
        color: #606266;
      }

      .status-text {
        font-size: 12px;
        color: #909399;
      }
    }
  }

  ::v-deep .el-table {
    margin-bottom: 0;

    th {
      padding: 8px;
      background-color: #f5f7fa;
    }

    td {
      padding: 8px;
    }
  }
}
</style>
