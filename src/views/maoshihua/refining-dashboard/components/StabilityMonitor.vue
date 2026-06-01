<template>
  <el-card class="stability-monitor">
    <div slot="header" class="clearfix">
      <span>装置平稳率监控</span>
      <el-select
        v-model="timeRange"
        size="small"
        style="float: right; width: 120px"
      >
        <el-option label="今日" value="today"></el-option>
        <el-option label="本周" value="week"></el-option>
        <el-option label="本月" value="month"></el-option>
      </el-select>
    </div>
    <div class="monitor-content">
      <!-- 总体平稳率 -->
      <div class="overall-stability">
        <div class="stability-value">
          <span class="value">{{ overallStability }}%</span>
          <span class="label">总体平稳率</span>
        </div>
        <el-progress
          type="circle"
          :percentage="overallStability"
          :color="getProgressColor"
        ></el-progress>
      </div>

      <!-- 装置列表 -->
      <div class="unit-list">
        <div v-for="(unit, index) in unitList" :key="index" class="unit-item">
          <div class="unit-info">
            <div class="unit-name">{{ unit.name }}</div>
            <el-tag :type="getStabilityTagType(unit.stability)" size="mini">{{
              getStabilityLevel(unit.stability)
            }}</el-tag>
          </div>
          <div class="unit-progress">
            <el-progress
              :percentage="unit.stability"
              :color="getProgressColor"
              :format="percentageFormat"
              :stroke-width="10"
            ></el-progress>
          </div>
          <div class="unit-detail">
            <div class="detail-item">
              <span class="label">波动次数</span>
              <span class="value" :class="{ warning: unit.fluctuations > 5 }">
                {{ unit.fluctuations }}次
              </span>
            </div>
            <div class="detail-item">
              <span class="label">持续稳定</span>
              <span class="value">{{ unit.stableHours }}小时</span>
            </div>
          </div>
          <div class="unit-actions">
            <el-button type="text" size="mini" @click="viewTrend(unit)"
              >趋势分析</el-button
            >
            <el-button type="text" size="mini" @click="viewAlarms(unit)"
              >报警记录</el-button
            >
          </div>
        </div>
      </div>
    </div>

    <!-- 趋势分析弹窗 -->
    <el-dialog
      title="平稳率趋势分析"
      :visible.sync="trendDialogVisible"
      width="800px"
    >
      <div v-if="selectedUnit" class="trend-analysis">
        <div class="trend-header">
          <span class="unit-title">{{ selectedUnit.name }}</span>
          <el-radio-group v-model="trendTimeRange" size="small">
            <el-radio-button label="day">24小时</el-radio-button>
            <el-radio-button label="week">7天</el-radio-button>
            <el-radio-button label="month">30天</el-radio-button>
          </el-radio-group>
        </div>
        <div class="trend-chart">
          <!-- 这里后续接入实际的图表组件 -->
          <div class="chart-placeholder">
            平稳率趋势图
          </div>
        </div>
        <div class="trend-stats">
          <div class="stat-item">
            <span class="label">平均平稳率</span>
            <span class="value">{{ selectedUnit.avgStability }}%</span>
          </div>
          <div class="stat-item">
            <span class="label">最低平稳率</span>
            <span class="value">{{ selectedUnit.minStability }}%</span>
          </div>
          <div class="stat-item">
            <span class="label">波动频次</span>
            <span class="value">{{ selectedUnit.fluctuationFreq }}次/天</span>
          </div>
        </div>
      </div>
    </el-dialog>
  </el-card>
</template>

<script>
export default {
  name: "StabilityMonitor",
  data() {
    return {
      timeRange: "today",
      overallStability: 92.5,
      unitList: [
        {
          name: "常减压装置",
          stability: 95,
          fluctuations: 2,
          stableHours: 48,
          avgStability: 94.5,
          minStability: 88,
          fluctuationFreq: 1.5
        },
        {
          name: "催化裂化装置",
          stability: 88,
          fluctuations: 6,
          stableHours: 12,
          avgStability: 90.2,
          minStability: 85,
          fluctuationFreq: 2.8
        },
        {
          name: "加氢裂化装置",
          stability: 93,
          fluctuations: 3,
          stableHours: 36,
          avgStability: 92.8,
          minStability: 87,
          fluctuationFreq: 1.8
        },
        {
          name: "重整装置",
          stability: 91,
          fluctuations: 4,
          stableHours: 24,
          avgStability: 91.5,
          minStability: 86,
          fluctuationFreq: 2.2
        }
      ],
      trendDialogVisible: false,
      selectedUnit: null,
      trendTimeRange: "day"
    };
  },
  computed: {
    getProgressColor() {
      return [
        { color: "#f56c6c", percentage: 60 },
        { color: "#e6a23c", percentage: 80 },
        { color: "#1989fa", percentage: 90 },
        { color: "#67c23a", percentage: 100 }
      ];
    }
  },
  methods: {
    getStabilityTagType(stability) {
      if (stability >= 90) return "success";
      if (stability >= 80) return "warning";
      return "danger";
    },
    getStabilityLevel(stability) {
      if (stability >= 90) return "优秀";
      if (stability >= 80) return "良好";
      return "需关注";
    },
    percentageFormat(percentage) {
      return `${percentage}%`;
    },
    viewTrend(unit) {
      this.selectedUnit = unit;
      this.trendDialogVisible = true;
    },
    viewAlarms(unit) {
      this.$message.info(`查看${unit.name}报警记录`);
    }
  }
};
</script>

<style lang="scss" scoped>
.stability-monitor {
  .monitor-content {
    .overall-stability {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px;
      background: #f5f7fa;
      border-radius: 4px;
      margin-bottom: 20px;

      .stability-value {
        .value {
          font-size: 36px;
          font-weight: bold;
          color: #303133;
          display: block;
          margin-bottom: 5px;
        }

        .label {
          font-size: 14px;
          color: #909399;
        }
      }
    }

    .unit-list {
      .unit-item {
        padding: 15px;
        border-bottom: 1px solid #ebeef5;

        &:last-child {
          border-bottom: none;
        }

        .unit-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;

          .unit-name {
            font-size: 15px;
            font-weight: bold;
            color: #303133;
          }
        }

        .unit-progress {
          margin-bottom: 10px;
        }

        .unit-detail {
          display: flex;
          margin-bottom: 10px;

          .detail-item {
            flex: 1;
            display: flex;
            align-items: center;

            .label {
              color: #909399;
              margin-right: 10px;
              font-size: 13px;
            }

            .value {
              font-weight: bold;
              color: #67c23a;

              &.warning {
                color: #e6a23c;
              }
            }
          }
        }

        .unit-actions {
          text-align: right;
        }
      }
    }
  }

  .trend-analysis {
    .trend-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;

      .unit-title {
        font-size: 16px;
        font-weight: bold;
      }
    }

    .chart-placeholder {
      height: 300px;
      background: #f5f7fa;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #909399;
      margin-bottom: 20px;
    }

    .trend-stats {
      display: flex;
      justify-content: space-around;
      background: #f5f7fa;
      padding: 15px;
      border-radius: 4px;

      .stat-item {
        text-align: center;

        .label {
          font-size: 13px;
          color: #909399;
          margin-bottom: 5px;
          display: block;
        }

        .value {
          font-size: 18px;
          font-weight: bold;
          color: #303133;
        }
      }
    }
  }
}
</style>
