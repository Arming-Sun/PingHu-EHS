<template>
  <div class="eval-result-detail-wrap">
    <space-dialog
      title="评分明细"
      :visible.sync="innerVisible"
      width="880px"
      top="6vh"
      :append-to-body="true"
      :modal-append-to-body="true"
      :destroy-on-close="false"
      @handleClose="handleClose"
    >
      <div class="m-detail-section">
        <div class="m-detail-section__header">基本信息</div>
        <div class="m-detail-section__body">
          <el-row :gutter="16">
            <el-col :span="8">
              <div class="m-info-item">
                <span class="m-info-item__label">姓名</span>
                <span class="m-info-item__value">{{ detail.name }}</span>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="m-info-item">
                <span class="m-info-item__label">部门</span>
                <span class="m-info-item__value">{{ detail.dept }}</span>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="m-info-item">
                <span class="m-info-item__label">岗位</span>
                <span class="m-info-item__value">{{ detail.position }}</span>
              </div>
            </el-col>
          </el-row>
          <el-row :gutter="16">
            <el-col :span="8">
              <div class="m-info-item">
                <span class="m-info-item__label">评估周期</span>
                <span class="m-info-item__value">{{ detail.periodLabel }}</span>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="m-info-item">
                <span class="m-info-item__label">综合评分</span>
                <span class="m-info-item__value u-score"
                  >{{ detail.totalScore }} 分</span
                >
              </div>
            </el-col>
            <el-col :span="8">
              <div class="m-info-item">
                <span class="m-info-item__label">评估等级</span>
                <span
                  class="u-grade-tag"
                  :style="getGradeTagStyle(detail.grade)"
                  >{{ detail.grade }}</span
                >
              </div>
            </el-col>
          </el-row>
          <el-row :gutter="16">
            <el-col :span="8">
              <div class="m-info-item">
                <span class="m-info-item__label">环比</span>
                <span :class="getCompareClass(detail.momRate)">{{
                  formatCompare(detail.momRate)
                }}</span>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="m-info-item">
                <span class="m-info-item__label">同比</span>
                <span :class="getCompareClass(detail.yoyRate)">{{
                  formatCompare(detail.yoyRate)
                }}</span>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="m-info-item">
                <span class="m-info-item__label">同岗位均值</span>
                <span class="m-info-item__value"
                  >{{ detail.positionAvg }} 分</span
                >
              </div>
            </el-col>
          </el-row>
        </div>
      </div>

      <div class="m-detail-section">
        <div class="m-detail-section__header">各维度指标得分</div>
        <div class="m-detail-section__body">
          <el-table :data="detail.dimensionScores" border size="small">
            <el-table-column
              prop="dimension"
              label="评估维度"
              min-width="100"
              align="center"
            />
            <el-table-column label="得分" width="100" align="center">
              <template slot-scope="scope">
                <span :class="{ 'u-weak-score': scope.row.weak }">{{
                  scope.row.score
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="maxScore"
              label="满分"
              width="80"
              align="center"
            />
            <el-table-column label="得分率" width="90" align="center">
              <template slot-scope="scope">
                {{ Math.round((scope.row.score / scope.row.maxScore) * 100) }}%
              </template>
            </el-table-column>
            <el-table-column label="状态" width="90" align="center">
              <template slot-scope="scope">
                <span v-if="scope.row.weak" class="u-weak-tag">薄弱</span>
                <span v-else class="u-normal-tag">正常</span>
              </template>
            </el-table-column>
          </el-table>
          <div
            v-if="detail.deductItems && detail.deductItems.length"
            class="m-deduct-block"
          >
            <div class="m-deduct-block__title">扣分项 / 薄弱环节</div>
            <div
              v-for="(item, idx) in detail.deductItems"
              :key="idx"
              class="m-deduct-line"
            >
              <span class="m-deduct-line__dim">{{ item.dimension }}</span>
              <span>{{ item.indicator }}</span>
              <span class="m-deduct-line__score">{{ item.deduct }} 分</span>
            </div>
          </div>
        </div>
      </div>

      <div class="m-detail-section">
        <div class="m-detail-section__header">历史评估趋势</div>
        <div ref="trendChart" class="m-trend-chart" />
      </div>

      <div class="m-detail-section">
        <div class="m-detail-section__header">结果应用（履职闭环）</div>
        <div class="m-detail-section__body">
          <div class="m-app-tags">
            <el-tag
              v-for="(tag, idx) in detail.applications"
              :key="idx"
              size="small"
              :type="getAppTagType(tag)"
              class="m-app-tag"
            >
              {{ tag }}
            </el-tag>
          </div>
          <p class="m-app-tip">
            评估结果已与绩效考核、预警督办、问责流程关联，实现"干好干坏有评价、评价结果有应用"。
          </p>
        </div>
      </div>

      <template slot="footer">
        <el-button @click="handleClose">关闭</el-button>
      </template>
    </space-dialog>
  </div>
</template>

<script>
import * as echarts from "echarts";
import { getGradeTagStyle } from "../mock/duty-evaluation-result-mock";

export default {
  name: "EvaluationResultDetailDialog",
  props: {
    visible: { type: Boolean, default: false }
  },
  data() {
    return {
      innerVisible: false,
      detail: {
        dimensionScores: [],
        deductItems: [],
        trendHistory: [],
        applications: []
      },
      trendChart: null
    };
  },
  watch: {
    visible: {
      immediate: true,
      handler(val) {
        this.innerVisible = val;
      }
    },
    innerVisible(val) {
      this.$emit("update:visible", val);
      if (!val && this.trendChart) {
        this.trendChart.dispose();
        this.trendChart = null;
      }
    }
  },
  beforeDestroy() {
    if (this.trendChart) {
      this.trendChart.dispose();
    }
  },
  methods: {
    getGradeTagStyle,
    /**
     * 打开明细弹窗
     * @param {Object} row - 评估结果行
     */
    open(row) {
      this.detail = {
        ...row,
        dimensionScores: [...(row.dimensionScores || [])]
      };
      this.innerVisible = true;
      this.$emit("update:visible", true);
      this.$nextTick(() => {
        this.initTrendChart();
      });
    },
    handleClose() {
      this.innerVisible = false;
    },
    initTrendChart() {
      const dom = this.$refs.trendChart;
      if (!dom || !this.detail.trendHistory) {
        return;
      }
      if (this.trendChart) {
        this.trendChart.dispose();
      }
      this.trendChart = echarts.init(dom);
      const history = this.detail.trendHistory || [];
      this.trendChart.setOption({
        color: ["#409eff"],
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 24, top: 24, bottom: 32 },
        xAxis: {
          type: "category",
          data: history.map(h => h.period),
          axisLine: { lineStyle: { color: "#dcdfe6" } }
        },
        yAxis: {
          type: "value",
          min: 0,
          max: 100,
          axisLine: { show: false },
          splitLine: { lineStyle: { color: "#ebeef5" } }
        },
        series: [
          {
            type: "line",
            smooth: true,
            data: history.map(h => h.score),
            areaStyle: { color: "rgba(64, 158, 255, 0.15)" },
            lineStyle: { width: 2 }
          }
        ]
      });
    },
    formatCompare(rate) {
      if (rate === null || rate === undefined) {
        return "--";
      }
      const prefix = rate > 0 ? "+" : "";
      return `${prefix}${rate}%`;
    },
    getCompareClass(rate) {
      if (rate > 0) {
        return "u-compare-up";
      }
      if (rate < 0) {
        return "u-compare-down";
      }
      return "m-info-item__value";
    },
    getAppTagType(tag) {
      if (tag.includes("问责") || tag.includes("扣减")) {
        return "danger";
      }
      if (tag.includes("预警") || tag.includes("整改")) {
        return "warning";
      }
      if (
        tag.includes("优秀") ||
        tag.includes("加分") ||
        tag.includes("评优")
      ) {
        return "success";
      }
      return "";
    }
  }
};
</script>

<style lang="scss" scoped>
.eval-result-detail-wrap {
  .m-detail-section {
    margin-bottom: 14px;
    border: 1px solid #dce8f5;
    border-radius: 4px;
    overflow: hidden;

    &__header {
      padding: 8px 14px;
      font-size: 13px;
      font-weight: 600;
      background: linear-gradient(90deg, #eef4ff 0%, #f7faff 100%);
      border-bottom: 1px solid #dce8f5;
    }

    &__body {
      padding: 14px;
      background: #fff;
    }
  }

  .m-info-item {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    font-size: 13px;

    &__label {
      width: 80px;
      color: #909399;
      flex-shrink: 0;
    }

    &__value {
      color: #303133;
    }
  }

  .u-score {
    font-size: 16px;
    font-weight: 600;
    color: #409eff;
  }

  .u-grade-tag {
    display: inline-block;
    padding: 2px 10px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  .u-compare-up {
    color: #67c23a;
    font-weight: 600;
  }

  .u-compare-down {
    color: #f56c6c;
    font-weight: 600;
  }

  .u-weak-score {
    color: #f56c6c;
    font-weight: 600;
  }

  .u-weak-tag {
    color: #f56c6c;
    font-size: 12px;
  }

  .u-normal-tag {
    color: #67c23a;
    font-size: 12px;
  }

  .m-deduct-block {
    margin-top: 12px;
    padding: 10px 12px;
    background: #fef0f0;
    border-radius: 4px;
    border: 1px solid #fde2e2;

    &__title {
      font-size: 13px;
      font-weight: 600;
      color: #f56c6c;
      margin-bottom: 8px;
    }
  }

  .m-deduct-line {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 12px;
    color: #606266;
    line-height: 1.8;

    &__dim {
      font-weight: 500;
      color: #303133;
      min-width: 72px;
    }

    &__score {
      margin-left: auto;
      color: #f56c6c;
      font-weight: 600;
    }
  }

  .m-trend-chart {
    height: 220px;
    width: 100%;
  }

  .m-app-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 10px;
  }

  .m-app-tip {
    margin: 0;
    font-size: 12px;
    color: #909399;
    line-height: 1.6;
  }
}
</style>
