<template>
  <page-card border class="accident-analysis-page">
    <!-- 筛选 -->
    <div class="m-filter-panel">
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
          @change="handleFilterChange"
        />
      </div>
      <div class="m-filter-panel__item">
        <span class="u-label">事故类型：</span>
        <el-select
          v-model="searchForm.accidentType"
          placeholder="请选择"
          clearable
          filterable
          size="small"
          class="u-select u-select--wide"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in accidentTypeOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div class="m-filter-panel__item">
        <span class="u-label">事故等级：</span>
        <el-select
          v-model="searchForm.accidentLevel"
          placeholder="请选择"
          clearable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in levelOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div class="m-filter-panel__item">
        <span class="u-label">所属部门：</span>
        <el-select
          v-model="searchForm.deptId"
          placeholder="请选择"
          clearable
          filterable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in deptOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <el-button
        type="primary"
        size="small"
        plain
        :loading="exportLoading"
        class="m-filter-panel__export"
        @click="handleExport"
      >
        导出事故分析报表
      </el-button>
    </div>

    <!-- 概览 -->
    <div class="m-summary-strip">
      <div
        v-for="item in summaryItems"
        :key="item.key"
        class="m-summary-strip__item"
        :class="{ 'is-warn': item.warn, 'is-danger': item.danger }"
      >
        <div class="m-summary-strip__value">{{ item.value }}</div>
        <div class="m-summary-strip__label">{{ item.label }}</div>
      </div>
    </div>

    <el-tabs
      v-model="activeTab"
      class="m-analysis-tabs"
      @tab-click="handleTabClick"
    >
      <!-- 事故发生情况 -->
      <el-tab-pane label="事故发生情况" name="occurrence">
        <div class="m-kpi-row">
          <div class="m-kpi-card m-kpi-card--primary">
            <div class="m-kpi-card__value">{{ compareStat.current }}</div>
            <div class="m-kpi-card__label">事故总数</div>
          </div>
          <div class="m-kpi-card m-kpi-card--info">
            <div
              class="m-kpi-card__value"
              :class="getChangeClass(compareStat.yoyRate)"
            >
              {{ formatChange(compareStat.yoyRate) }}
            </div>
            <div class="m-kpi-card__label">同比变化</div>
          </div>
          <div class="m-kpi-card m-kpi-card--warn">
            <div
              class="m-kpi-card__value"
              :class="getChangeClass(compareStat.momRate)"
            >
              {{ formatChange(compareStat.momRate) }}
            </div>
            <div class="m-kpi-card__label">环比变化</div>
          </div>
        </div>
        <el-row :gutter="16">
          <el-col :xs="24" :md="10">
            <div class="m-chart-box">
              <div class="m-chart-box__title">事故等级分布</div>
              <div
                ref="levelPieChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="14">
            <div class="m-chart-box">
              <div class="m-chart-box__title">同比/环比对比</div>
              <div
                ref="compareBarChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
        </el-row>
        <div class="m-table-wrap">
          <el-table
            ref="accidentTable"
            :data="filteredAccidentList"
            border
            stripe
            size="small"
          >
            <el-table-column
              prop="accidentName"
              label="事故名称"
              min-width="180"
              show-overflow-tooltip
            />
            <el-table-column
              prop="accidentType"
              label="事故类型"
              min-width="100"
            />
            <el-table-column
              prop="level"
              label="事故等级"
              min-width="90"
              align="center"
            >
              <template slot-scope="scope">
                <el-tag :type="getLevelTagType(scope.row.level)" size="mini">
                  {{ scope.row.level }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="deptName" label="所属部门" min-width="120" />
            <el-table-column
              prop="occurTime"
              label="发生时间"
              min-width="150"
            />
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 事故类型分析 -->
      <el-tab-pane label="事故类型分析" name="type">
        <div class="m-section-title">高发事故类型 Top5</div>
        <div class="m-top-type-row">
          <div
            v-for="(item, index) in highFrequencyTypes"
            :key="item.type"
            class="m-top-type-card"
            :class="{ 'is-top': index < 3 }"
          >
            <div class="m-top-type-card__rank">{{ index + 1 }}</div>
            <div class="m-top-type-card__name">{{ item.type }}</div>
            <div class="m-top-type-card__count">{{ item.count }}起</div>
            <div class="m-top-type-card__rate">占比 {{ item.rate }}%</div>
          </div>
        </div>
        <el-row :gutter="16">
          <el-col :xs="24" :md="14">
            <div class="m-chart-box">
              <div class="m-chart-box__title">20类事故分类分布</div>
              <div
                ref="typeBarChart"
                class="m-chart-box__body m-chart-box__body--lg"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="10">
            <div class="m-chart-box">
              <div class="m-chart-box__title">事故与作业类型关联</div>
              <div
                ref="workTypeChart"
                class="m-chart-box__body m-chart-box__body--md"
              />
            </div>
            <div class="m-chart-box">
              <div class="m-chart-box__title">事故与风险点关联</div>
              <div
                ref="riskPointChart"
                class="m-chart-box__body m-chart-box__body--md"
              />
            </div>
          </el-col>
        </el-row>
      </el-tab-pane>

      <!-- 整改落实分析 -->
      <el-tab-pane label="整改落实分析" name="rectify">
        <div class="m-kpi-row">
          <div
            v-for="card in rectifyKpiCards"
            :key="card.key"
            class="m-kpi-card"
            :class="`m-kpi-card--${card.theme}`"
          >
            <div class="m-kpi-card__value">{{ card.value }}</div>
            <div class="m-kpi-card__label">{{ card.label }}</div>
          </div>
        </div>
        <el-row :gutter="16">
          <el-col :xs="24" :md="10">
            <div class="m-chart-box">
              <div class="m-chart-box__title">整改完成情况</div>
              <div
                ref="rectifyPieChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="14">
            <div class="m-chart-box">
              <div class="m-chart-box__title">各事故整改完成率</div>
              <div
                ref="rectifyRateChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
        </el-row>
        <div class="m-table-wrap">
          <el-table
            ref="rectifyTable"
            :data="rectifyStat.rectifyList"
            border
            stripe
            size="small"
          >
            <el-table-column
              prop="accidentName"
              label="事故名称"
              min-width="180"
              show-overflow-tooltip
            />
            <el-table-column
              prop="measureCount"
              label="措施总数"
              min-width="90"
              align="center"
            />
            <el-table-column
              prop="completed"
              label="已完成"
              min-width="80"
              align="center"
            />
            <el-table-column
              prop="onTime"
              label="按期完成"
              min-width="90"
              align="center"
            />
            <el-table-column
              prop="overdue"
              label="超期未完成"
              min-width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span :class="{ 'u-danger': scope.row.overdue > 0 }">{{
                  scope.row.overdue
                }}</span>
              </template>
            </el-table-column>
            <el-table-column label="完成率(%)" min-width="100" align="center">
              <template slot-scope="scope">
                <span :class="getRateClass(scope.row.completionRate)">
                  {{ scope.row.completionRate }}%
                </span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 趋势变化分析 -->
      <el-tab-pane label="趋势变化分析" name="trend">
        <div class="m-trend-toolbar">
          <span class="u-label">趋势粒度：</span>
          <el-radio-group
            v-model="trendGranularity"
            size="small"
            @change="handleTrendGranularityChange"
          >
            <el-radio-button label="month">月度</el-radio-button>
            <el-radio-button label="quarter">季度</el-radio-button>
            <el-radio-button label="year">年度</el-radio-button>
          </el-radio-group>
          <span class="m-trend-hint">
            <i class="el-icon-info" />
            综合评估：近期事故数量{{ trendAssessment.countTrend }}，严重程度{{
              trendAssessment.severityTrend
            }}
          </span>
        </div>
        <el-row :gutter="16">
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">事故数量变化趋势</div>
              <div ref="countTrendChart" class="m-chart-box__body" />
            </div>
          </el-col>
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">事故严重程度趋势</div>
              <div ref="severityTrendChart" class="m-chart-box__body" />
            </div>
          </el-col>
        </el-row>
      </el-tab-pane>

      <!-- 事故规律分析 -->
      <el-tab-pane label="事故规律分析" name="pattern">
        <el-row :gutter="16">
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">高发时段分布</div>
              <div
                ref="patternTimeChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">高发区域分布</div>
              <div
                ref="patternAreaChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">高发岗位分布</div>
              <div
                ref="patternPositionChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">高发作业类型分布</div>
              <div
                ref="patternWorkChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
        </el-row>
        <div class="m-section-title">区域 × 作业类型交叉分析</div>
        <div class="m-table-wrap">
          <el-table
            ref="crossTable"
            :data="crossAnalysis"
            border
            stripe
            size="small"
          >
            <el-table-column prop="area" label="高发区域" min-width="140" />
            <el-table-column prop="workType" label="作业类型" min-width="120" />
            <el-table-column
              prop="count"
              label="事故次数"
              min-width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span class="u-danger u-bold">{{ scope.row.count }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 损失分析 -->
      <el-tab-pane label="损失分析" name="loss">
        <div class="m-kpi-row">
          <div class="m-kpi-card m-kpi-card--danger">
            <div class="m-kpi-card__value">{{ lossStat.death }}</div>
            <div class="m-kpi-card__label">死亡人数</div>
          </div>
          <div class="m-kpi-card m-kpi-card--warn">
            <div class="m-kpi-card__value">{{ lossStat.serious }}</div>
            <div class="m-kpi-card__label">重伤人数</div>
          </div>
          <div class="m-kpi-card m-kpi-card--info">
            <div class="m-kpi-card__value">{{ lossStat.minor }}</div>
            <div class="m-kpi-card__label">轻伤人数</div>
          </div>
          <div class="m-kpi-card m-kpi-card--primary">
            <div class="m-kpi-card__value">{{ lossStat.economicLoss }}</div>
            <div class="m-kpi-card__label">直接经济损失(万元)</div>
          </div>
        </div>
        <el-row :gutter="16">
          <el-col :xs="24" :md="10">
            <div class="m-chart-box">
              <div class="m-chart-box__title">伤亡人数统计</div>
              <div
                ref="casualtyChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="14">
            <div class="m-chart-box">
              <div class="m-chart-box__title">按事故等级损失对比</div>
              <div
                ref="lossByLevelChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
        </el-row>
        <div class="m-chart-box">
          <div class="m-chart-box__title">伤亡与经济损失趋势</div>
          <div ref="lossTrendChart" class="m-chart-box__body" />
        </div>
      </el-tab-pane>
    </el-tabs>
  </page-card>
</template>

<script>
import * as echarts from "echarts";
import {
  DATE_QUICK_OPTIONS,
  ACCIDENT_LEVEL_OPTIONS,
  ACCIDENT_TYPE_OPTIONS,
  DEPT_OPTIONS,
  ACCIDENT_OVERVIEW,
  LEVEL_DISTRIBUTION,
  COMPARE_STAT,
  ACCIDENT_LIST,
  TYPE_DISTRIBUTION,
  HIGH_FREQUENCY_TYPES,
  WORK_TYPE_RELATION,
  RISK_POINT_RELATION,
  RECTIFY_STAT,
  TREND_MONTHLY,
  TREND_QUARTERLY,
  TREND_YEARLY,
  PATTERN_TIME,
  PATTERN_AREA,
  PATTERN_POSITION,
  PATTERN_WORK_TYPE,
  CROSS_ANALYSIS,
  LOSS_STAT
} from "./mock/accident-analysis-mock";

export default {
  name: "PhEhsSaAccidentAnalysis",
  data() {
    return {
      activeTab: "occurrence",
      dateQuick: "year",
      dateRange: [],
      dateQuickOptions: DATE_QUICK_OPTIONS,
      levelOptions: ACCIDENT_LEVEL_OPTIONS,
      accidentTypeOptions: ACCIDENT_TYPE_OPTIONS,
      deptOptions: DEPT_OPTIONS,
      searchForm: {
        accidentType: "",
        accidentLevel: "",
        deptId: ""
      },
      exportLoading: false,
      trendGranularity: "month",
      overview: { ...ACCIDENT_OVERVIEW },
      compareStat: { ...COMPARE_STAT },
      levelDistribution: [...LEVEL_DISTRIBUTION],
      accidentList: ACCIDENT_LIST.map(item => ({ ...item })),
      highFrequencyTypes: [...HIGH_FREQUENCY_TYPES],
      typeDistribution: [...TYPE_DISTRIBUTION],
      workTypeRelation: [...WORK_TYPE_RELATION],
      riskPointRelation: [...RISK_POINT_RELATION],
      rectifyStat: {
        ...RECTIFY_STAT,
        rectifyList: RECTIFY_STAT.rectifyList.map(item => ({ ...item }))
      },
      crossAnalysis: [...CROSS_ANALYSIS],
      lossStat: {
        ...LOSS_STAT,
        lossByLevel: LOSS_STAT.lossByLevel.map(item => ({ ...item }))
      },
      chartInstances: []
    };
  },
  computed: {
    summaryItems() {
      const o = this.overview;
      return [
        { key: "total", label: "事故总数", value: o.total },
        {
          key: "yoy",
          label: "同比变化",
          value: this.formatChange(o.yoyChange),
          warn: o.yoyChange > 0
        },
        {
          key: "mom",
          label: "环比变化",
          value: this.formatChange(o.momChange),
          warn: o.momChange > 0
        },
        { key: "rectify", label: "整改完成率", value: `${o.rectifyRate}%` },
        {
          key: "overdue",
          label: "超期未完成",
          value: o.overdueCount,
          danger: true
        },
        { key: "loss", label: "经济损失(万)", value: o.economicLoss }
      ];
    },
    rectifyKpiCards() {
      const s = this.rectifyStat;
      return [
        {
          key: "total",
          label: "整改措施总数",
          value: s.measureTotal,
          theme: "primary"
        },
        {
          key: "done",
          label: "已完成数",
          value: s.completedCount,
          theme: "success"
        },
        {
          key: "rate",
          label: "整改完成率",
          value: `${s.completionRate}%`,
          theme: "info"
        },
        {
          key: "onTime",
          label: "按期完成率",
          value: `${s.onTimeRate}%`,
          theme: "warn"
        },
        {
          key: "overdue",
          label: "超期未完成",
          value: s.overdueCount,
          theme: "danger"
        }
      ];
    },
    filteredAccidentList() {
      let list = this.accidentList;
      const { accidentType, accidentLevel, deptId } = this.searchForm;
      if (accidentType) {
        list = list.filter(item => item.accidentType === accidentType);
      }
      if (accidentLevel) {
        list = list.filter(item => item.level === accidentLevel);
      }
      if (deptId) {
        list = list.filter(item => item.deptId === deptId);
      }
      return list;
    },
    trendAssessment() {
      const data = this.getTrendData();
      const len = data.count.length;
      if (len < 2) {
        return { countTrend: "平稳", severityTrend: "平稳" };
      }
      const countDiff = data.count[len - 1] - data.count[len - 2];
      const sevDiff = data.severity[len - 1] - data.severity[len - 2];
      return {
        countTrend:
          countDiff > 0 ? "呈上升" : countDiff < 0 ? "呈下降" : "平稳",
        severityTrend: sevDiff > 0 ? "加重" : sevDiff < 0 ? "减轻" : "平稳"
      };
    }
  },
  mounted() {
    this.initDefaultDateRange();
    this.$nextTick(() => {
      this.initCharts();
      this.layoutTables();
    });
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    this.disposeCharts();
  },
  methods: {
    initDefaultDateRange() {
      const now = new Date();
      const year = now.getFullYear();
      this.dateRange = [`${year}-01-01`, `${year}-12-31`];
    },
    handleDateQuickChange(val) {
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth();
      if (val === "month") {
        const lastDay = new Date(year, month + 1, 0).getDate();
        const m = String(month + 1).padStart(2, "0");
        this.dateRange = [
          `${year}-${m}-01`,
          `${year}-${m}-${String(lastDay).padStart(2, "0")}`
        ];
      } else if (val === "quarter") {
        const q = Math.floor(month / 3);
        const startMonth = q * 3 + 1;
        const endMonth = startMonth + 2;
        const lastDay = new Date(year, endMonth, 0).getDate();
        this.dateRange = [
          `${year}-${String(startMonth).padStart(2, "0")}-01`,
          `${year}-${String(endMonth).padStart(2, "0")}-${String(
            lastDay
          ).padStart(2, "0")}`
        ];
      } else {
        this.dateRange = [`${year}-01-01`, `${year}-12-31`];
      }
      this.handleFilterChange();
    },
    handleFilterChange() {
      this.layoutTables();
    },
    handleExport() {
      this.exportLoading = true;
      setTimeout(() => {
        this.exportLoading = false;
        this.$message.success("事故分析报表导出成功（演示）");
      }, 800);
    },
    formatChange(val) {
      if (val > 0) {
        return `+${val}%`;
      }
      return `${val}%`;
    },
    getChangeClass(val) {
      if (val > 0) {
        return "u-danger";
      }
      if (val < 0) {
        return "u-success";
      }
      return "";
    },
    getLevelTagType(level) {
      const map = {
        特别重大: "danger",
        重大: "danger",
        较大: "warning",
        一般: "info"
      };
      return map[level] || "info";
    },
    getRateClass(rate) {
      if (rate < 80) {
        return "u-danger";
      }
      if (rate < 90) {
        return "u-warn";
      }
      return "";
    },
    getTrendData() {
      if (this.trendGranularity === "quarter") {
        return TREND_QUARTERLY;
      }
      if (this.trendGranularity === "year") {
        return TREND_YEARLY;
      }
      return TREND_MONTHLY;
    },
    disposeCharts() {
      this.chartInstances.forEach(c => c && c.dispose());
      this.chartInstances = [];
    },
    getChartDom(refName) {
      const el = this.$refs[refName];
      return Array.isArray(el) ? el[0] : el;
    },
    pushChart(chart) {
      if (chart) {
        this.chartInstances.push(chart);
      }
    },
    handleTabClick() {
      this.$nextTick(() => {
        this.initCharts();
        this.layoutTables();
      });
    },
    handleTrendGranularityChange() {
      this.$nextTick(() => {
        this.initCountTrendChart();
        this.initSeverityTrendChart();
      });
    },
    layoutTables() {
      ["accidentTable", "rectifyTable", "crossTable"].forEach(refName => {
        const table = this.$refs[refName];
        if (table && typeof table.doLayout === "function") {
          table.doLayout();
        }
      });
    },
    handleResize() {
      this.chartInstances.forEach(c => c && c.resize());
      this.layoutTables();
    },
    initCharts() {
      this.disposeCharts();
      const tab = this.activeTab;
      if (tab === "occurrence") {
        this.initLevelPieChart();
        this.initCompareBarChart();
      } else if (tab === "type") {
        this.initTypeBarChart();
        this.initWorkTypeChart();
        this.initRiskPointChart();
      } else if (tab === "rectify") {
        this.initRectifyPieChart();
        this.initRectifyRateChart();
      } else if (tab === "trend") {
        this.initCountTrendChart();
        this.initSeverityTrendChart();
      } else if (tab === "pattern") {
        this.initPatternTimeChart();
        this.initPatternAreaChart();
        this.initPatternPositionChart();
        this.initPatternWorkChart();
      } else if (tab === "loss") {
        this.initCasualtyChart();
        this.initLossByLevelChart();
        this.initLossTrendChart();
      }
      this.handleResize();
    },
    initLevelPieChart() {
      const dom = this.getChartDom("levelPieChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#909399", "#e6a23c", "#f56c6c", "#c45656"],
        tooltip: { trigger: "item" },
        legend: { bottom: 0 },
        series: [{ type: "pie", radius: "65%", data: this.levelDistribution }]
      });
      this.pushChart(chart);
    },
    initCompareBarChart() {
      const dom = this.getChartDom("compareBarChart");
      if (!dom) {
        return;
      }
      const s = this.compareStat;
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        legend: { data: ["事故数"], bottom: 0 },
        grid: { left: 50, right: 20, bottom: 40, top: 30 },
        xAxis: { type: "category", data: ["本期", "上期", "去年同期"] },
        yAxis: { type: "value", minInterval: 1 },
        series: [
          {
            type: "bar",
            barWidth: 40,
            data: [s.current, s.lastPeriod, s.lastYear],
            itemStyle: {
              color: params => {
                const colors = ["#409eff", "#67c23a", "#e6a23c"];
                return colors[params.dataIndex];
              }
            },
            label: { show: true, position: "top" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initTypeBarChart() {
      const dom = this.getChartDom("typeBarChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      const data = [...this.typeDistribution].sort((a, b) => b.value - a.value);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 100, right: 30, bottom: 30, top: 20 },
        xAxis: { type: "value" },
        yAxis: { type: "category", data: data.map(i => i.name), inverse: true },
        series: [
          {
            type: "bar",
            data: data.map(i => i.value),
            itemStyle: { color: "#409eff" },
            label: { show: true, position: "right" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initWorkTypeChart() {
      const dom = this.getChartDom("workTypeChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "item" },
        series: [
          {
            type: "pie",
            radius: "60%",
            data: this.workTypeRelation.map(i => ({
              name: i.workType,
              value: i.count
            }))
          }
        ]
      });
      this.pushChart(chart);
    },
    initRiskPointChart() {
      const dom = this.getChartDom("riskPointChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 120, right: 30, bottom: 30, top: 20 },
        xAxis: { type: "value" },
        yAxis: {
          type: "category",
          data: this.riskPointRelation.map(i => i.riskPoint),
          inverse: true
        },
        series: [
          {
            type: "bar",
            data: this.riskPointRelation.map(i => i.count),
            itemStyle: { color: "#e6a23c" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initRectifyPieChart() {
      const dom = this.getChartDom("rectifyPieChart");
      if (!dom) {
        return;
      }
      const s = this.rectifyStat;
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#67c23a", "#f56c6c"],
        tooltip: { trigger: "item" },
        series: [
          {
            type: "pie",
            radius: ["45%", "65%"],
            data: [
              { name: "已完成", value: s.completedCount },
              { name: "未完成", value: s.measureTotal - s.completedCount }
            ]
          }
        ]
      });
      this.pushChart(chart);
    },
    initRectifyRateChart() {
      const dom = this.getChartDom("rectifyRateChart");
      if (!dom) {
        return;
      }
      const list = this.rectifyStat.rectifyList;
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 60, top: 30 },
        xAxis: {
          type: "category",
          data: list.map(i => i.accidentName.replace(/事故|事件/g, "")),
          axisLabel: { rotate: 15, fontSize: 11 }
        },
        yAxis: {
          type: "value",
          max: 100,
          axisLabel: { formatter: "{value}%" }
        },
        series: [
          {
            type: "bar",
            data: list.map(i => i.completionRate),
            itemStyle: {
              color: p => (p.value < 85 ? "#f56c6c" : "#67c23a")
            },
            label: { show: true, position: "top", formatter: "{c}%" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initCountTrendChart() {
      const dom = this.getChartDom("countTrendChart");
      if (!dom) {
        return;
      }
      const data = this.getTrendData();
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 40, top: 30 },
        xAxis: { type: "category", data: data.xAxis },
        yAxis: { type: "value", minInterval: 1 },
        series: [
          {
            type: "line",
            smooth: true,
            areaStyle: { opacity: 0.15 },
            data: data.count,
            itemStyle: { color: "#409eff" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initSeverityTrendChart() {
      const dom = this.getChartDom("severityTrendChart");
      if (!dom) {
        return;
      }
      const data = this.getTrendData();
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 40, top: 30 },
        xAxis: { type: "category", data: data.xAxis },
        yAxis: { type: "value" },
        series: [
          {
            type: "line",
            smooth: true,
            data: data.severity,
            itemStyle: { color: "#f56c6c" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initPatternTimeChart() {
      const dom = this.getChartDom("patternTimeChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 30, top: 30 },
        xAxis: { type: "category", data: PATTERN_TIME.map(i => i.period) },
        yAxis: { type: "value", minInterval: 1 },
        series: [
          {
            type: "bar",
            data: PATTERN_TIME.map(i => i.count),
            itemStyle: { color: "#409eff" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initPatternAreaChart() {
      const dom = this.getChartDom("patternAreaChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 30, top: 30 },
        xAxis: {
          type: "category",
          data: PATTERN_AREA.map(i => i.area),
          axisLabel: { rotate: 15 }
        },
        yAxis: { type: "value", minInterval: 1 },
        series: [
          {
            type: "bar",
            data: PATTERN_AREA.map(i => i.count),
            itemStyle: { color: "#e6a23c" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initPatternPositionChart() {
      const dom = this.getChartDom("patternPositionChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "item" },
        series: [
          {
            type: "pie",
            radius: "65%",
            data: PATTERN_POSITION.map(i => ({
              name: i.position,
              value: i.count
            }))
          }
        ]
      });
      this.pushChart(chart);
    },
    initPatternWorkChart() {
      const dom = this.getChartDom("patternWorkChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 30, top: 30 },
        xAxis: {
          type: "category",
          data: PATTERN_WORK_TYPE.map(i => i.workType),
          axisLabel: { rotate: 15 }
        },
        yAxis: { type: "value", minInterval: 1 },
        series: [
          {
            type: "bar",
            data: PATTERN_WORK_TYPE.map(i => i.count),
            itemStyle: { color: "#67c23a" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initCasualtyChart() {
      const dom = this.getChartDom("casualtyChart");
      if (!dom) {
        return;
      }
      const s = this.lossStat;
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#c45656", "#f56c6c", "#e6a23c"],
        tooltip: { trigger: "axis" },
        legend: { data: ["死亡", "重伤", "轻伤"], bottom: 0 },
        grid: { left: 50, right: 20, bottom: 40, top: 30 },
        xAxis: { type: "category", data: ["伤亡统计"] },
        yAxis: { type: "value", minInterval: 1 },
        series: [
          { name: "死亡", type: "bar", stack: "total", data: [s.death] },
          { name: "重伤", type: "bar", stack: "total", data: [s.serious] },
          { name: "轻伤", type: "bar", stack: "total", data: [s.minor] }
        ]
      });
      this.pushChart(chart);
    },
    initLossByLevelChart() {
      const dom = this.getChartDom("lossByLevelChart");
      if (!dom) {
        return;
      }
      const list = this.lossStat.lossByLevel;
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        legend: { data: ["经济损失(万元)"], bottom: 0 },
        grid: { left: 50, right: 20, bottom: 40, top: 30 },
        xAxis: { type: "category", data: list.map(i => i.level) },
        yAxis: { type: "value" },
        series: [
          {
            type: "bar",
            data: list.map(i => i.loss),
            itemStyle: { color: "#409eff" },
            label: { show: true, position: "top" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initLossTrendChart() {
      const dom = this.getChartDom("lossTrendChart");
      if (!dom) {
        return;
      }
      const data = this.lossStat.lossTrend;
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        legend: { data: ["伤亡人数", "经济损失(万元)"], bottom: 0 },
        grid: { left: 50, right: 20, bottom: 40, top: 30 },
        xAxis: { type: "category", data: data.xAxis },
        yAxis: [
          { type: "value", name: "人数", minInterval: 1 },
          { type: "value", name: "万元" }
        ],
        series: [
          { name: "伤亡人数", type: "line", smooth: true, data: data.casualty },
          {
            name: "经济损失(万元)",
            type: "line",
            smooth: true,
            yAxisIndex: 1,
            data: data.economic
          }
        ]
      });
      this.pushChart(chart);
    }
  }
};
</script>

<style lang="scss" scoped>
.accident-analysis-page {
  .m-filter-panel {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 16px;
    margin-bottom: 16px;
    padding: 14px 16px;
    background: #f5f8fc;
    border: 1px solid #e8eef5;
    border-radius: 4px;

    &__item {
      display: flex;
      align-items: center;

      &--time {
        flex-wrap: wrap;
        gap: 8px;
      }
    }

    &__export {
      margin-left: auto;
    }

    .u-label {
      font-size: 13px;
      color: #606266;
      margin-right: 6px;
      white-space: nowrap;
    }

    .u-select {
      width: 130px;

      &--wide {
        width: 150px;
      }
    }

    .u-date-range {
      width: 240px;
    }
  }

  .m-summary-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 16px;

    &__item {
      flex: 1;
      min-width: 95px;
      padding: 12px;
      text-align: center;
      background: #fff;
      border: 1px solid #e8eef5;
      border-radius: 4px;

      &.is-warn {
        border-color: #fde2a8;
        background: #fffbf0;
      }

      &.is-danger {
        border-color: #fbc4c4;
        background: #fff5f5;

        .m-summary-strip__value {
          color: #f56c6c;
        }
      }
    }

    &__value {
      font-size: 20px;
      font-weight: 600;
      color: #303133;
    }

    &__label {
      margin-top: 6px;
      font-size: 12px;
      color: #909399;
    }
  }

  .m-analysis-tabs {
    ::v-deep .el-tabs__header {
      margin-bottom: 16px;
    }
  }

  .m-kpi-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
  }

  .m-kpi-card {
    flex: 1;
    min-width: 130px;
    padding: 16px;
    text-align: center;
    border-radius: 4px;
    border: 1px solid #e8eef5;

    &--primary {
      background: linear-gradient(135deg, #eef5fc, #e3edf8);
    }

    &--success {
      background: linear-gradient(135deg, #f0f9eb, #e1f3d8);
    }

    &--info {
      background: linear-gradient(135deg, #f0f5ff, #d9ecff);
    }

    &--warn {
      background: linear-gradient(135deg, #fff9f0, #ffe7ba);
    }

    &--danger {
      background: linear-gradient(135deg, #fff5f5, #fde2e2);
    }

    &__value {
      font-size: 26px;
      font-weight: 600;
      color: #303133;
    }

    &__label {
      margin-top: 8px;
      font-size: 13px;
      color: #606266;
    }
  }

  .m-section-title {
    margin-bottom: 12px;
    font-size: 14px;
    font-weight: 500;
    color: #303133;
  }

  .m-top-type-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
  }

  .m-top-type-card {
    flex: 1;
    min-width: 140px;
    padding: 14px;
    text-align: center;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &.is-top {
      border-color: #fbc4c4;
      background: #fff5f5;
    }

    &__rank {
      font-size: 18px;
      font-weight: 600;
      color: #909399;
    }

    &__name {
      margin-top: 6px;
      font-size: 14px;
      font-weight: 500;
      color: #303133;
    }

    &__count {
      margin-top: 8px;
      font-size: 20px;
      font-weight: 600;
      color: #f56c6c;
    }

    &__rate {
      margin-top: 4px;
      font-size: 12px;
      color: #909399;
    }
  }

  .m-chart-box {
    margin-bottom: 16px;
    padding: 14px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &__title {
      margin-bottom: 8px;
      font-size: 14px;
      font-weight: 500;
      color: #303133;
    }

    &__body {
      height: 300px;

      &--sm {
        height: 260px;
      }

      &--md {
        height: 220px;
      }

      &--lg {
        height: 360px;
      }
    }
  }

  .m-trend-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;

    .u-label {
      font-size: 13px;
      color: #606266;
    }

    .m-trend-hint {
      margin-left: auto;
      font-size: 13px;
      color: #909399;

      i {
        margin-right: 4px;
        color: #409eff;
      }
    }
  }

  .m-table-wrap {
    width: 100%;
    margin-bottom: 16px;

    ::v-deep .el-table {
      width: 100% !important;
    }
  }

  .u-success {
    color: #67c23a;
    font-weight: 600;
  }

  .u-warn {
    color: #e6a23c;
    font-weight: 600;
  }

  .u-danger {
    color: #f56c6c;
    font-weight: 600;
  }

  .u-bold {
    font-weight: 600;
  }
}
</style>
