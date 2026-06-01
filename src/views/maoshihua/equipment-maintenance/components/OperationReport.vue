<!--
 * @Description: 运维报表组件
 * @Author: AI
 * @Date: 2024-04-02
-->

<template>
  <el-card class="operation-report" shadow="hover">
    <div slot="header" class="card-header">
      <span class="title">运维报表</span>
      <div class="header-actions">
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          size="small"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :picker-options="pickerOptions"
        >
        </el-date-picker>
        <el-button-group>
          <el-button
            size="small"
            type="primary"
            icon="el-icon-refresh"
            @click="handleRefresh"
            >刷新</el-button
          >
          <el-button
            size="small"
            type="primary"
            icon="el-icon-download"
            @click="handleExport"
            >导出</el-button
          >
        </el-button-group>
      </div>
    </div>

    <div class="report-content">
      <el-tabs v-model="activeTab">
        <!-- 巡检与保养统计 -->
        <el-tab-pane label="巡检与保养统计" name="inspection">
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="stat-card">
                <h4>巡检完成率</h4>
                <div class="stat-chart">
                  <el-progress
                    type="circle"
                    :percentage="95"
                    :stroke-width="10"
                    color="#67C23A"
                  >
                  </el-progress>
                </div>
                <div class="stat-detail">
                  <div class="stat-item">
                    <span class="label">计划巡检：</span>
                    <span class="value">100次</span>
                  </div>
                  <div class="stat-item">
                    <span class="label">已完成：</span>
                    <span class="value">95次</span>
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="stat-card">
                <h4>保养及时率</h4>
                <div class="stat-chart">
                  <el-progress
                    type="circle"
                    :percentage="88"
                    :stroke-width="10"
                    color="#409EFF"
                  >
                  </el-progress>
                </div>
                <div class="stat-detail">
                  <div class="stat-item">
                    <span class="label">计划保养：</span>
                    <span class="value">50次</span>
                  </div>
                  <div class="stat-item">
                    <span class="label">按时完成：</span>
                    <span class="value">44次</span>
                  </div>
                </div>
              </div>
            </el-col>
          </el-row>

          <div class="personnel-stats mt20">
            <h4>人员绩效统计</h4>
            <el-table :data="personnelStats" border stripe>
              <el-table-column prop="name" label="巡检人员"></el-table-column>
              <el-table-column prop="completionRate" label="完成率" width="120">
                <template slot-scope="scope">
                  <el-progress
                    :percentage="scope.row.completionRate"
                    :color="getProgressColor(scope.row.completionRate)"
                  >
                  </el-progress>
                </template>
              </el-table-column>
              <el-table-column prop="onTimeRate" label="及时率" width="120">
                <template slot-scope="scope">
                  <el-progress
                    :percentage="scope.row.onTimeRate"
                    :color="getProgressColor(scope.row.onTimeRate)"
                  >
                  </el-progress>
                </template>
              </el-table-column>
              <el-table-column
                prop="findings"
                label="发现问题"
                width="100"
                align="center"
              ></el-table-column>
            </el-table>
          </div>
        </el-tab-pane>

        <!-- 故障维修统计 -->
        <el-tab-pane label="故障维修统计" name="repair">
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="stat-card">
                <h4>平均维修时长</h4>
                <div class="stat-chart">
                  <div class="time-stat">
                    <span class="time">2.5</span>
                    <span class="unit">小时</span>
                  </div>
                </div>
                <div class="stat-detail">
                  <div class="stat-item">
                    <span class="label">维修总次数：</span>
                    <span class="value">35次</span>
                  </div>
                  <div class="stat-item">
                    <span class="label">总维修时长：</span>
                    <span class="value">87.5小时</span>
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="stat-card">
                <h4>维修效率对比</h4>
                <div class="chart-placeholder">
                  维修效率对比图
                </div>
              </div>
            </el-col>
          </el-row>
        </el-tab-pane>

        <!-- 备件消耗统计 -->
        <el-tab-pane label="备件消耗统计" name="parts">
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="stat-card">
                <h4>备件消耗趋势</h4>
                <div class="chart-placeholder">
                  备件消耗趋势图
                </div>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="stat-card">
                <h4>备件消耗成本</h4>
                <div class="chart-placeholder">
                  备件消耗成本图
                </div>
              </div>
            </el-col>
          </el-row>

          <div class="parts-consumption mt20">
            <h4>高消耗备件TOP5</h4>
            <el-table :data="partsConsumption" border stripe>
              <el-table-column prop="name" label="备件名称"></el-table-column>
              <el-table-column
                prop="consumption"
                label="消耗数量"
                width="120"
              ></el-table-column>
              <el-table-column
                prop="cost"
                label="消耗成本"
                width="120"
              ></el-table-column>
              <el-table-column prop="trend" label="消耗趋势" width="120">
                <template slot-scope="scope">
                  <i
                    :class="getTrendIcon(scope.row.trend)"
                    :style="{ color: getTrendColor(scope.row.trend) }"
                  ></i>
                  {{ scope.row.trend }}%
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </el-card>
</template>

<script>
export default {
  name: "OperationReport",

  data() {
    return {
      activeTab: "inspection",
      dateRange: "",
      pickerOptions: {
        shortcuts: [
          {
            text: "最近一周",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit("pick", [start, end]);
            }
          },
          {
            text: "最近一个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit("pick", [start, end]);
            }
          }
        ]
      },
      personnelStats: [
        {
          name: "张工",
          completionRate: 96,
          onTimeRate: 94,
          findings: 12
        },
        {
          name: "李工",
          completionRate: 92,
          onTimeRate: 90,
          findings: 8
        }
      ],
      partsConsumption: [
        {
          name: "机械密封",
          consumption: "25套",
          cost: "25000元",
          trend: 15
        },
        {
          name: "轴承",
          consumption: "18个",
          cost: "9000元",
          trend: -5
        }
      ]
    };
  },

  methods: {
    handleRefresh() {
      this.$message.success("数据已更新");
    },

    handleExport() {
      this.$message.info("报表导出功能开发中");
    },

    getProgressColor(percentage) {
      if (percentage > 90) return "#67C23A";
      if (percentage > 80) return "#E6A23C";
      return "#F56C6C";
    },

    getTrendIcon(trend) {
      return trend > 0 ? "el-icon-top" : "el-icon-bottom";
    },

    getTrendColor(trend) {
      return trend > 0 ? "#F56C6C" : "#67C23A";
    }
  }
};
</script>

<style lang="scss" scoped>
.operation-report {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .title {
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }

    .header-actions {
      display: flex;
      gap: 10px;
    }
  }

  .report-content {
    .mt20 {
      margin-top: 20px;
    }

    .stat-card {
      background: #fff;
      border-radius: 4px;
      padding: 20px;
      height: 100%;
      box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

      h4 {
        margin: 0 0 20px;
        color: #303133;
        font-size: 16px;
      }

      .stat-chart {
        display: flex;
        justify-content: center;
        align-items: center;
        margin: 20px 0;

        .time-stat {
          text-align: center;

          .time {
            font-size: 36px;
            color: #409eff;
            font-weight: bold;
          }

          .unit {
            font-size: 14px;
            color: #909399;
            margin-left: 5px;
          }
        }
      }

      .stat-detail {
        margin-top: 20px;

        .stat-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;

          &:last-child {
            margin-bottom: 0;
          }

          .label {
            color: #606266;
          }

          .value {
            color: #303133;
            font-weight: 500;
          }
        }
      }

      .chart-placeholder {
        height: 200px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f5f7fa;
        border-radius: 4px;
        color: #909399;
      }
    }

    h4 {
      margin: 0 0 15px;
      color: #303133;
      font-size: 16px;
    }
  }
}
</style>
