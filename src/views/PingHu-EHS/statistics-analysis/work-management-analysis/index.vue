<template>
  <page-card border class="work-management-analysis-page">
    <!-- 筛选栏 -->
    <div class="m-filter-panel">
      <div class="m-filter-panel__item">
        <span class="u-label">作业类型：</span>
        <el-select
          v-model="searchForm.workType"
          placeholder="请选择"
          size="small"
          class="u-select-work-type"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in workTypeOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div class="m-filter-panel__item m-filter-panel__item--time">
        <span class="u-label">时间：</span>
        <el-radio-group
          v-model="dateQuick"
          size="small"
          @change="handleDateQuickChange"
        >
          <el-radio-button
            v-for="item in dateQuickOptions"
            :key="item.value"
            :label="item.value"
          >
            {{ item.label }}
          </el-radio-button>
        </el-radio-group>
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          size="small"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          class="u-date-range"
          @change="handleDateRangeChange"
        />
      </div>
    </div>

    <!-- 作业状态概览 -->
    <div class="m-panel m-status-overview">
      <div class="m-status-total">
        <div class="m-status-total__label">作业总数</div>
        <div class="m-status-total__value">{{ statusSummary.total }}</div>
      </div>
      <div
        v-for="item in statusRingItems"
        :key="item.key"
        class="m-status-ring-card"
      >
        <div :ref="item.chartRef" class="m-status-ring-card__chart" />
        <div class="m-status-ring-card__info">
          <div class="m-status-ring-card__label">{{ item.label }}</div>
          <div class="m-status-ring-card__count">{{ item.count }}</div>
          <div class="m-status-ring-card__percent">{{ item.percent }}%</div>
        </div>
      </div>
    </div>

    <!-- 风险分布 + 趋势图 -->
    <el-row :gutter="16" class="m-chart-row">
      <el-col :xs="24" :lg="12">
        <div class="m-panel m-chart-panel">
          <div class="m-panel__title">作业风险分布</div>
          <div ref="riskBarChart" class="m-chart-panel__body" />
        </div>
      </el-col>
      <el-col :xs="24" :lg="12">
        <div class="m-panel m-chart-panel">
          <div class="m-panel__title">作业趋势图</div>
          <div ref="trendLineChart" class="m-chart-panel__body" />
        </div>
      </el-col>
    </el-row>

    <!-- 作业人员 + 隐患分类 -->
    <el-row :gutter="16" class="m-middle-row">
      <el-col :xs="24" :lg="14">
        <div class="m-panel m-personnel-panel">
          <div class="m-panel__title">作业人员统计</div>
          <div class="m-personnel-panel__body">
            <div class="m-personnel-metrics">
              <div class="m-metric-card m-metric-card--blue">
                <div class="m-metric-card__value">
                  {{ personnelStat.operatorCount }}
                </div>
                <div class="m-metric-card__label">作业人数</div>
              </div>
              <div class="m-metric-card m-metric-card--orange">
                <div class="m-metric-card__value">
                  {{ personnelStat.personTimes }}
                </div>
                <div class="m-metric-card__label">作业人次</div>
              </div>
              <div class="m-metric-card m-metric-card--green">
                <div class="m-metric-card__value">
                  {{ personnelStat.trainingRate }}%
                </div>
                <div class="m-metric-card__label">培训完成率</div>
              </div>
            </div>
            <div class="m-personnel-rank">
              <div class="m-personnel-rank__title">作业人员作业次数排行</div>
              <el-table
                :data="personnelStat.rankingList"
                size="small"
                border
                stripe
                max-height="220"
              >
                <el-table-column
                  prop="operatorName"
                  label="作业人员"
                  min-width="90"
                />
                <el-table-column
                  prop="workUnit"
                  label="作业单位"
                  min-width="160"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="count"
                  label="次数"
                  width="70"
                  align="center"
                />
              </el-table>
            </div>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :lg="10">
        <div class="m-panel m-hazard-panel">
          <div class="m-panel__title">隐患分类统计</div>
          <div class="m-hazard-panel__body">
            <div class="m-hazard-metrics">
              <div class="m-metric-card m-metric-card--blue">
                <div class="m-metric-card__value">{{ hazardStat.pending }}</div>
                <div class="m-metric-card__label">待整改隐患</div>
              </div>
              <div class="m-metric-card m-metric-card--green">
                <div class="m-metric-card__value">
                  {{ hazardStat.rectified }}
                </div>
                <div class="m-metric-card__label">已整改隐患</div>
              </div>
            </div>
            <div ref="hazardPieChart" class="m-hazard-panel__chart" />
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 作业单位明细 -->
    <div class="m-panel m-unit-table-panel">
      <div class="m-unit-table-panel__header">
        <span class="m-panel__title">作业单位统计</span>
        <el-input
          v-model="unitSearchKeyword"
          placeholder="搜索作业单位"
          prefix-icon="el-icon-search"
          clearable
          size="small"
          class="u-unit-search"
          @input="handleUnitSearch"
        />
      </div>
      <el-table
        v-loading="tableLoading"
        :data="unitTableData"
        border
        stripe
        size="small"
      >
        <el-table-column
          prop="unitName"
          label="作业单位"
          min-width="200"
          show-overflow-tooltip
        />
        <el-table-column
          prop="workCount"
          label="作业次数"
          width="100"
          align="center"
        />
        <el-table-column label="服务最多的作业类型及占比" min-width="200">
          <template slot-scope="scope">
            {{ scope.row.topWorkType }} | {{ scope.row.topWorkTypeRate }}%
          </template>
        </el-table-column>
        <el-table-column
          prop="hazardCount"
          label="隐患数"
          width="90"
          align="center"
        />
        <el-table-column label="隐患整改率" width="110" align="center">
          <template slot-scope="scope">
            {{ scope.row.hazardRectifyRate }}%
          </template>
        </el-table-column>
        <el-table-column
          prop="operatorCount"
          label="作业人员数"
          width="110"
          align="center"
        />
        <el-table-column label="培训完成率" width="110" align="center">
          <template slot-scope="scope">
            <span class="u-rate-success">{{ scope.row.trainingRate }}%</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="lastWorkTime"
          label="最近作业时间"
          width="160"
          align="center"
        />
      </el-table>
      <div class="m-unit-pagination">
        <el-pagination
          :current-page="pageProps.currentPage"
          :page-size="pageProps.pageSize"
          :total="pageProps.total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          background
          small
          @size-change="handlePageSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </div>
  </page-card>
</template>

<script>
import * as echarts from "echarts";
import {
  WORK_TYPE_OPTIONS,
  DATE_QUICK_OPTIONS,
  WORK_STATUS_SUMMARY,
  WORK_RISK_DISTRIBUTION,
  WORK_TREND,
  WORK_PERSONNEL_STAT,
  WORK_HAZARD_STAT,
  WORK_UNIT_TABLE
} from "./mock/work-management-analysis-mock";

/** 格式化日期 yyyy-MM-dd */
function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default {
  name: "PhEhsSaWorkManagementAnalysis",
  data() {
    return {
      workTypeOptions: WORK_TYPE_OPTIONS,
      dateQuickOptions: DATE_QUICK_OPTIONS,
      dateQuick: "7",
      dateRange: [],
      searchForm: { workType: "" },
      statusSummary: { ...WORK_STATUS_SUMMARY },
      personnelStat: {
        operatorCount: 0,
        personTimes: 0,
        trainingRate: 0,
        rankingList: []
      },
      hazardStat: { pending: 0, rectified: 0, categoryData: [] },
      unitSearchKeyword: "",
      unitAllData: [],
      unitTableData: [],
      tableLoading: false,
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      },
      chartInstances: []
    };
  },
  computed: {
    /**
     * 状态环形图配置项
     */
    statusRingItems() {
      const s = this.statusSummary;
      return [
        {
          key: "applying",
          label: "申请中",
          count: s.applying.count,
          percent: s.applying.percent,
          color: "#e6a23c",
          chartRef: "applyingRingChart"
        },
        {
          key: "inProgress",
          label: "作业中",
          count: s.inProgress.count,
          percent: s.inProgress.percent,
          color: "#409eff",
          chartRef: "inProgressRingChart"
        },
        {
          key: "completed",
          label: "已完成",
          count: s.completed.count,
          percent: s.completed.percent,
          color: "#67c23a",
          chartRef: "completedRingChart"
        }
      ];
    }
  },
  mounted() {
    this.initDateRange();
    this.initData();
    this.$nextTick(() => {
      this.initCharts();
    });
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    this.disposeCharts();
  },
  methods: {
    /**
     * 初始化日期范围（近7天）
     */
    initDateRange() {
      const end = new Date();
      const start = new Date();
      start.setDate(start.getDate() - 6);
      this.dateRange = [formatDate(start), formatDate(end)];
    },
    /**
     * 初始化 mock 数据
     */
    initData() {
      this.personnelStat = {
        ...WORK_PERSONNEL_STAT,
        rankingList: WORK_PERSONNEL_STAT.rankingList.map(item => ({ ...item }))
      };
      this.hazardStat = {
        pending: WORK_HAZARD_STAT.pending,
        rectified: WORK_HAZARD_STAT.rectified,
        categoryData: WORK_HAZARD_STAT.categoryData.slice()
      };
      this.unitAllData = WORK_UNIT_TABLE.map(item => ({ ...item }));
      this.handleUnitSearch();
    },
    /**
     * 销毁图表实例
     */
    disposeCharts() {
      this.chartInstances.forEach(chart => chart && chart.dispose());
      this.chartInstances = [];
    },
    /**
     * 获取 ref 对应 DOM
     * @param {string} refName - ref 名称
     */
    getChartDom(refName) {
      const el = this.$refs[refName];
      return Array.isArray(el) ? el[0] : el;
    },
    /**
     * 初始化全部图表
     */
    initCharts() {
      this.disposeCharts();
      this.initStatusRingCharts();
      this.initRiskBarChart();
      this.initTrendLineChart();
      this.initHazardPieChart();
    },
    /**
     * 状态环形图
     */
    initStatusRingCharts() {
      this.statusRingItems.forEach(item => {
        const dom = this.getChartDom(item.chartRef);
        if (!dom) {
          return;
        }
        const chart = echarts.init(dom);
        chart.setOption({
          color: [item.color, "#ebeef5"],
          series: [
            {
              type: "pie",
              radius: ["58%", "78%"],
              center: ["50%", "50%"],
              silent: true,
              label: { show: false },
              data: [
                { value: item.percent, name: item.label },
                { value: 100 - item.percent, name: "" }
              ]
            }
          ]
        });
        this.chartInstances.push(chart);
      });
    },
    /**
     * 作业风险分布柱状图
     */
    initRiskBarChart() {
      const dom = this.getChartDom("riskBarChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      const data = WORK_RISK_DISTRIBUTION;
      chart.setOption({
        color: ["#67c23a"],
        tooltip: { trigger: "axis" },
        grid: { left: 48, right: 24, top: 24, bottom: 32 },
        xAxis: {
          type: "category",
          data: data.map(item => item.name),
          axisLabel: { fontSize: 12 }
        },
        yAxis: {
          type: "value",
          max: 180,
          splitLine: { lineStyle: { type: "dashed" } }
        },
        series: [
          {
            type: "bar",
            barWidth: 36,
            data: data.map(item => item.value),
            itemStyle: { borderRadius: [4, 4, 0, 0] }
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    /**
     * 作业趋势折线图
     */
    initTrendLineChart() {
      const dom = this.getChartDom("trendLineChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      const trend = WORK_TREND;
      chart.setOption({
        tooltip: { trigger: "axis" },
        legend: {
          data: ["申请", "完成"],
          top: 0,
          right: 16
        },
        grid: { left: 48, right: 24, top: 40, bottom: 32 },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: trend.dates.map(d => d.slice(5))
        },
        yAxis: {
          type: "value",
          max: 30,
          splitLine: { lineStyle: { type: "dashed" } }
        },
        series: [
          {
            name: "申请",
            type: "line",
            smooth: true,
            symbol: "circle",
            symbolSize: 6,
            lineStyle: { color: "#e6a23c", width: 2 },
            itemStyle: { color: "#e6a23c" },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "rgba(230,162,60,0.35)" },
                { offset: 1, color: "rgba(230,162,60,0.02)" }
              ])
            },
            data: trend.applying
          },
          {
            name: "完成",
            type: "line",
            smooth: true,
            symbol: "circle",
            symbolSize: 6,
            lineStyle: { color: "#409eff", width: 2 },
            itemStyle: { color: "#409eff" },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "rgba(64,158,255,0.35)" },
                { offset: 1, color: "rgba(64,158,255,0.02)" }
              ])
            },
            data: trend.completed
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    /**
     * 隐患分类饼图
     */
    initHazardPieChart() {
      const dom = this.getChartDom("hazardPieChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      const hasData = this.hazardStat.categoryData.length > 0;
      chart.setOption({
        color: ["#409eff", "#67c23a", "#e6a23c", "#f56c6c"],
        tooltip: { trigger: "item" },
        series: [
          {
            type: "pie",
            radius: ["42%", "68%"],
            center: ["50%", "50%"],
            label: { show: hasData },
            data: hasData
              ? this.hazardStat.categoryData
              : [
                  {
                    value: 1,
                    name: "暂无数据",
                    itemStyle: { color: "#dcdfe6" }
                  }
                ]
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    /**
     * 窗口 resize
     */
    handleResize() {
      this.chartInstances.forEach(chart => chart && chart.resize());
    },
    /**
     * 筛选变更
     */
    handleFilterChange() {
      this.$message.info("已按作业类型筛选（mock）");
    },
    /**
     * 快捷日期
     * @param {string} days - 天数
     */
    handleDateQuickChange(days) {
      const end = new Date();
      const start = new Date();
      const dayNum = parseInt(days, 10) || 7;
      start.setDate(start.getDate() - (dayNum - 1));
      this.dateRange = [formatDate(start), formatDate(end)];
      this.handleFilterChange();
    },
    /**
     * 日期范围变更
     */
    handleDateRangeChange() {
      if (this.dateRange && this.dateRange.length === 2) {
        this.dateQuick = "";
      }
      this.handleFilterChange();
    },
    /**
     * 作业单位搜索 + 分页
     */
    handleUnitSearch() {
      this.tableLoading = true;
      const keyword = (this.unitSearchKeyword || "").trim().toLowerCase();
      let list = this.unitAllData.filter(row => {
        if (!keyword) {
          return true;
        }
        return row.unitName.toLowerCase().includes(keyword);
      });
      this.pageProps.total = list.length;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.unitTableData = list.slice(start, start + this.pageProps.pageSize);
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 分页切换
     * @param {number} page - 页码
     */
    handlePageChange(page) {
      this.pageProps.currentPage = page;
      this.handleUnitSearch();
    },
    /**
     * 每页条数变更
     * @param {number} size - 条数
     */
    handlePageSizeChange(size) {
      this.pageProps.pageSize = size;
      this.pageProps.currentPage = 1;
      this.handleUnitSearch();
    }
  }
};
</script>

<style lang="scss" scoped>
.work-management-analysis-page {
  .m-filter-panel {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px 24px;
    margin-bottom: 16px;
    padding: 14px 16px;
    background: #f5f8fc;
    border: 1px solid #e8eef5;
    border-radius: 4px;

    &__item {
      display: flex;
      align-items: center;

      &--time {
        flex: 1;
        flex-wrap: wrap;
        gap: 10px;
      }
    }

    .u-label {
      font-size: 13px;
      color: #606266;
      margin-right: 8px;
      white-space: nowrap;
    }

    .u-select-work-type {
      width: 160px;
    }

    .u-date-range {
      width: 260px;
    }

    ::v-deep .el-radio-button__inner {
      padding: 8px 14px;
    }
  }

  .m-panel {
    margin-bottom: 16px;
    padding: 16px;
    background: #fff;
    border: 1px solid #e8eef5;
    border-radius: 4px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);

    &__title {
      margin-bottom: 12px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 500;
      color: #303133;
      border-left: 3px solid #409eff;
    }
  }

  .m-status-overview {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: stretch;
  }

  .m-status-total {
    flex: 0 0 140px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 120px;
    padding: 16px;
    background: linear-gradient(135deg, #eef5fc 0%, #e3edf8 100%);
    border-radius: 4px;
    border: 1px solid #d6e4f0;

    &__label {
      font-size: 14px;
      color: #606266;
    }

    &__value {
      margin-top: 8px;
      font-size: 42px;
      font-weight: 600;
      color: #303133;
      line-height: 1;
    }
  }

  .m-status-ring-card {
    flex: 1;
    min-width: 200px;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &__chart {
      width: 88px;
      height: 88px;
      flex-shrink: 0;
    }

    &__label {
      font-size: 14px;
      color: #606266;
    }

    &__count {
      margin-top: 6px;
      font-size: 28px;
      font-weight: 600;
      color: #303133;
      line-height: 1.2;
    }

    &__percent {
      margin-top: 4px;
      font-size: 13px;
      color: #909399;
    }
  }

  .m-chart-row,
  .m-middle-row {
    margin-bottom: 0;
  }

  .m-chart-panel__body {
    height: 280px;
  }

  .m-personnel-panel__body {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }

  .m-personnel-metrics,
  .m-hazard-metrics {
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex-shrink: 0;
  }

  .m-metric-card {
    min-width: 120px;
    padding: 14px 16px;
    text-align: center;
    border-radius: 4px;
    border: 1px solid #ebeef5;

    &--blue {
      background: #ecf5ff;
      .m-metric-card__value {
        color: #409eff;
      }
    }

    &--orange {
      background: #fdf6ec;
      .m-metric-card__value {
        color: #e6a23c;
      }
    }

    &--green {
      background: #f0f9eb;
      .m-metric-card__value {
        color: #67c23a;
      }
    }

    &__value {
      font-size: 26px;
      font-weight: 600;
      line-height: 1.2;
    }

    &__label {
      margin-top: 6px;
      font-size: 12px;
      color: #606266;
    }
  }

  .m-personnel-rank {
    flex: 1;
    min-width: 280px;

    &__title {
      margin-bottom: 8px;
      font-size: 13px;
      font-weight: 500;
      color: #303133;
    }
  }

  .m-hazard-panel__body {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .m-hazard-panel__chart {
    flex: 1;
    min-width: 200px;
    height: 220px;
  }

  .m-unit-table-panel__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    .m-panel__title {
      margin-bottom: 0;
    }
  }

  .u-unit-search {
    width: 220px;
  }

  .u-rate-success {
    color: #67c23a;
    font-weight: 500;
  }

  .m-unit-pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 12px;
  }
}
</style>
