<template>
  <div class="sales-analysis">
    <!-- 业绩统计 -->
    <el-row :gutter="20">
      <el-col :span="18">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>销售业绩</span>
            <el-radio-group
              v-model="performanceTimeRange"
              size="small"
              style="margin-left: 20px"
            >
              <el-radio-button label="day">日</el-radio-button>
              <el-radio-button label="month">月</el-radio-button>
              <el-radio-button label="quarter">季</el-radio-button>
            </el-radio-group>
            <el-button-group style="float: right">
              <el-button type="primary" size="small" icon="el-icon-download"
                >导出报表</el-button
              >
            </el-button-group>
          </div>
          <div class="performance-chart">
            <div class="chart-header">
              <div class="stat-cards">
                <div class="stat-item">
                  <div class="stat-label">销售额</div>
                  <div class="stat-value">¥{{ performanceData.amount }}</div>
                  <div
                    class="stat-trend"
                    :class="{ up: performanceData.amountTrend > 0 }"
                  >
                    {{ performanceData.amountTrend > 0 ? "↑" : "↓" }}
                    {{ Math.abs(performanceData.amountTrend) }}%
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-label">销售量</div>
                  <div class="stat-value">{{ performanceData.volume }}吨</div>
                  <div
                    class="stat-trend"
                    :class="{ up: performanceData.volumeTrend > 0 }"
                  >
                    {{ performanceData.volumeTrend > 0 ? "↑" : "↓" }}
                    {{ Math.abs(performanceData.volumeTrend) }}%
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-label">目标完成率</div>
                  <div class="stat-value">
                    {{ performanceData.completion }}%
                  </div>
                  <el-progress
                    :percentage="performanceData.completion"
                    :status="performanceData.completion >= 100 ? 'success' : ''"
                  ></el-progress>
                </div>
              </div>
            </div>
            <div class="chart-container">
              <!-- 这里后续接入实际的图表组件 -->
              <div class="chart-placeholder">
                销售业绩趋势图
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>销售排名</span>
          </div>
          <div class="rank-list">
            <div
              v-for="(item, index) in salesRanking"
              :key="index"
              class="rank-item"
            >
              <div class="rank-index" :class="{ top3: index < 3 }">
                {{ index + 1 }}
              </div>
              <div class="rank-info">
                <div class="rank-name">{{ item.name }}</div>
                <div class="rank-value">¥{{ item.amount }}</div>
              </div>
              <div class="rank-trend" :class="{ up: item.trend > 0 }">
                {{ item.trend > 0 ? "↑" : "↓" }} {{ Math.abs(item.trend) }}%
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 产品分析 -->
    <el-row style="margin-top: 20px" :gutter="20">
      <el-col :span="12">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>产品分析</span>
            <el-select
              v-model="productAnalysisType"
              size="small"
              style="margin-left: 20px"
            >
              <el-option label="销量占比" value="volume"></el-option>
              <el-option label="销售额占比" value="amount"></el-option>
              <el-option label="利润率" value="profit"></el-option>
            </el-select>
          </div>
          <div class="product-analysis">
            <div class="chart-container">
              <!-- 这里后续接入实际的图表组件 -->
              <div class="chart-placeholder">
                产品分析饼图
              </div>
            </div>
            <div class="product-list">
              <div
                v-for="(product, index) in productAnalysis"
                :key="index"
                class="product-item"
              >
                <div class="product-info">
                  <span class="product-name">{{ product.name }}</span>
                  <span class="product-value"
                    >{{ product.value }}{{ getProductUnit() }}</span
                  >
                </div>
                <el-progress
                  :percentage="product.percentage"
                  :color="product.color"
                ></el-progress>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>区域分析</span>
            <el-cascader
              v-model="selectedRegion"
              :options="regionOptions"
              :props="{ checkStrictly: true }"
              clearable
              size="small"
              style="margin-left: 20px; width: 200px"
              placeholder="选择区域"
            ></el-cascader>
          </div>
          <div class="region-analysis">
            <div class="chart-container">
              <!-- 这里后续接入实际的图表组件 -->
              <div class="chart-placeholder">
                区域分析地图
              </div>
            </div>
            <div v-if="selectedRegionData" class="region-detail">
              <div class="detail-header">
                <span class="region-name">{{ selectedRegionData.name }}</span>
                <el-tag
                  :type="getRegionPotentialType(selectedRegionData.potential)"
                  size="mini"
                  >{{ selectedRegionData.potential }}</el-tag
                >
              </div>
              <div class="detail-content">
                <div class="detail-item">
                  <span class="label">销售额：</span>
                  <span class="value">¥{{ selectedRegionData.amount }}</span>
                  <span
                    class="trend"
                    :class="{ up: selectedRegionData.amountTrend > 0 }"
                  >
                    {{ selectedRegionData.amountTrend > 0 ? "↑" : "↓" }}
                    {{ Math.abs(selectedRegionData.amountTrend) }}%
                  </span>
                </div>
                <div class="detail-item">
                  <span class="label">客户数：</span>
                  <span class="value"
                    >{{ selectedRegionData.customers }}家</span
                  >
                  <span
                    class="trend"
                    :class="{ up: selectedRegionData.customerTrend > 0 }"
                  >
                    {{ selectedRegionData.customerTrend > 0 ? "↑" : "↓" }}
                    {{ Math.abs(selectedRegionData.customerTrend) }}%
                  </span>
                </div>
                <div class="detail-item">
                  <span class="label">市场份额：</span>
                  <span class="value"
                    >{{ selectedRegionData.marketShare }}%</span
                  >
                </div>
              </div>
              <div class="detail-suggestion">
                <div class="suggestion-title">拓展建议</div>
                <div class="suggestion-content">
                  {{ selectedRegionData.suggestion }}
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 销售趋势 -->
    <el-row style="margin-top: 20px">
      <el-col :span="24">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>销售趋势分析</span>
            <el-select
              v-model="trendTimeUnit"
              size="small"
              style="margin-left: 20px"
            >
              <el-option label="按日" value="day"></el-option>
              <el-option label="按周" value="week"></el-option>
              <el-option label="按月" value="month"></el-option>
            </el-select>
            <el-select
              v-model="trendDataType"
              size="small"
              style="margin-left: 10px"
            >
              <el-option label="销售额" value="amount"></el-option>
              <el-option label="销售量" value="volume"></el-option>
              <el-option label="客单价" value="price"></el-option>
            </el-select>
          </div>
          <div class="trend-chart">
            <!-- 这里后续接入实际的图表组件 -->
            <div class="chart-placeholder">
              销售趋势折线图
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: "SalesAnalysis",
  data() {
    return {
      performanceTimeRange: "month",
      performanceData: {
        amount: "1,234,567",
        amountTrend: 8.5,
        volume: "1,200",
        volumeTrend: 5.2,
        completion: 95
      },
      salesRanking: [
        { name: "上海区域", amount: "456,789", trend: 12.5 },
        { name: "北京区域", amount: "345,678", trend: 8.3 },
        { name: "广州区域", amount: "234,567", trend: -3.2 },
        { name: "深圳区域", amount: "123,456", trend: 5.6 },
        { name: "杭州区域", amount: "98,765", trend: 2.1 }
      ],
      productAnalysisType: "volume",
      productAnalysis: [
        { name: "95#汽油", value: "500", percentage: 40, color: "#409eff" },
        { name: "92#汽油", value: "400", percentage: 32, color: "#67c23a" },
        { name: "0#柴油", value: "200", percentage: 16, color: "#e6a23c" },
        { name: "98#汽油", value: "150", percentage: 12, color: "#f56c6c" }
      ],
      selectedRegion: [],
      regionOptions: [
        {
          value: "shanghai",
          label: "上海市",
          children: [
            { value: "pudong", label: "浦东新区" },
            { value: "huangpu", label: "黄浦区" }
          ]
        },
        {
          value: "beijing",
          label: "北京市",
          children: [
            { value: "chaoyang", label: "朝阳区" },
            { value: "haidian", label: "海淀区" }
          ]
        }
      ],
      selectedRegionData: {
        name: "浦东新区",
        potential: "高潜力",
        amount: "234,567",
        amountTrend: 15.2,
        customers: 128,
        customerTrend: 8.5,
        marketShare: 35,
        suggestion:
          "建议加大92#汽油的市场投放，同时针对工业客户开展促销活动，提升市场份额。"
      },
      trendTimeUnit: "day",
      trendDataType: "amount"
    };
  },
  methods: {
    getProductUnit() {
      const units = {
        volume: "吨",
        amount: "万元",
        profit: "%"
      };
      return units[this.productAnalysisType] || "";
    },
    getRegionPotentialType(potential) {
      const types = {
        高潜力: "success",
        中等潜力: "warning",
        低潜力: "info"
      };
      return types[potential] || "info";
    }
  }
};
</script>

<style lang="scss" scoped>
.sales-analysis {
  .performance-chart {
    .chart-header {
      margin-bottom: 20px;

      .stat-cards {
        display: flex;
        gap: 20px;

        .stat-item {
          flex: 1;
          background: #f5f7fa;
          padding: 15px;
          border-radius: 4px;

          .stat-label {
            color: #909399;
            margin-bottom: 5px;
          }

          .stat-value {
            font-size: 24px;
            font-weight: bold;
            color: #303133;
            margin-bottom: 10px;
          }

          .stat-trend {
            color: #f56c6c;
            font-size: 14px;

            &.up {
              color: #67c23a;
            }
          }
        }
      }
    }
  }

  .rank-list {
    .rank-item {
      display: flex;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid #ebeef5;

      &:last-child {
        border-bottom: none;
      }

      .rank-index {
        width: 24px;
        height: 24px;
        line-height: 24px;
        text-align: center;
        background: #f5f7fa;
        border-radius: 4px;
        margin-right: 10px;
        color: #909399;

        &.top3 {
          background: #ffd04b;
          color: #fff;
        }
      }

      .rank-info {
        flex: 1;

        .rank-name {
          font-size: 14px;
          color: #303133;
          margin-bottom: 5px;
        }

        .rank-value {
          font-size: 12px;
          color: #909399;
        }
      }

      .rank-trend {
        color: #f56c6c;
        font-size: 14px;

        &.up {
          color: #67c23a;
        }
      }
    }
  }

  .product-analysis {
    display: flex;

    .chart-container {
      flex: 1;
    }

    .product-list {
      width: 200px;
      margin-left: 20px;

      .product-item {
        margin-bottom: 15px;

        &:last-child {
          margin-bottom: 0;
        }

        .product-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 5px;
          font-size: 14px;

          .product-name {
            color: #606266;
          }

          .product-value {
            color: #303133;
            font-weight: bold;
          }
        }
      }
    }
  }

  .region-analysis {
    display: flex;

    .chart-container {
      flex: 1;
    }

    .region-detail {
      width: 250px;
      margin-left: 20px;
      background: #f5f7fa;
      padding: 15px;
      border-radius: 4px;

      .detail-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
        padding-bottom: 10px;
        border-bottom: 1px solid #ebeef5;

        .region-name {
          font-size: 16px;
          font-weight: bold;
        }
      }

      .detail-content {
        .detail-item {
          margin-bottom: 10px;
          display: flex;
          align-items: center;

          .label {
            color: #909399;
            width: 70px;
          }

          .value {
            flex: 1;
            color: #303133;
            font-weight: bold;
          }

          .trend {
            color: #f56c6c;
            margin-left: 10px;

            &.up {
              color: #67c23a;
            }
          }
        }
      }

      .detail-suggestion {
        margin-top: 15px;
        padding-top: 15px;
        border-top: 1px solid #ebeef5;

        .suggestion-title {
          font-weight: bold;
          margin-bottom: 10px;
          color: #303133;
        }

        .suggestion-content {
          color: #606266;
          font-size: 13px;
          line-height: 1.5;
        }
      }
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
  }
}
</style>
