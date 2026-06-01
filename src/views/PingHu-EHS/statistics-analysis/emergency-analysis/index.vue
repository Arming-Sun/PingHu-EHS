<template>
  <page-card border class="emergency-analysis-page">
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
        <span class="u-label">预案类型：</span>
        <el-select
          v-model="searchForm.planType"
          placeholder="请选择"
          clearable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in planTypeOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div class="m-filter-panel__item">
        <span class="u-label">演练类型：</span>
        <el-select
          v-model="searchForm.drillType"
          placeholder="请选择"
          clearable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in drillTypeOptions"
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
        导出分析报告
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
      <!-- 应急资源配备 -->
      <el-tab-pane label="应急资源配备" name="resource">
        <div class="m-kpi-row">
          <div
            v-for="card in resourceKpiCards"
            :key="card.key"
            class="m-kpi-card"
            :class="`m-kpi-card--${card.theme}`"
          >
            <div class="m-kpi-card__value">{{ card.value }}</div>
            <div class="m-kpi-card__label">{{ card.label }}</div>
          </div>
        </div>
        <el-row :gutter="16">
          <el-col :xs="24" :md="8">
            <div class="m-chart-box">
              <div class="m-chart-box__title">应急队伍类型分布</div>
              <div
                ref="teamTypeChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="8">
            <div class="m-chart-box">
              <div class="m-chart-box__title">应急物资状态分布</div>
              <div
                ref="materialStatusChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="8">
            <div class="m-chart-box">
              <div class="m-chart-box__title">物资库覆盖率</div>
              <div class="m-coverage-ring">
                <div class="m-coverage-ring__value">
                  {{ resourceStat.warehouseCoverage }}%
                </div>
                <div class="m-coverage-ring__label">已覆盖区域占比</div>
              </div>
            </div>
          </el-col>
        </el-row>
        <div class="m-table-wrap">
          <el-table
            ref="warehouseTable"
            :data="resourceStat.warehouseList"
            border
            stripe
            size="small"
            :row-class-name="getWeakRowClass"
          >
            <el-table-column
              prop="name"
              label="物资库/物资点"
              min-width="180"
              show-overflow-tooltip
            />
            <el-table-column
              prop="materialCount"
              label="库存总量"
              min-width="100"
              align="center"
            />
            <el-table-column label="正常率(%)" min-width="100" align="center">
              <template slot-scope="scope">
                <span :class="getRateClass(scope.row.normalRate)">
                  {{ scope.row.normalRate }}%
                </span>
              </template>
            </el-table-column>
            <el-table-column label="覆盖率(%)" min-width="100" align="center">
              <template slot-scope="scope">
                <span :class="getRateClass(scope.row.coverage)"
                  >{{ scope.row.coverage }}%</span
                >
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 预案管理 -->
      <el-tab-pane label="预案管理分析" name="plan">
        <div class="m-kpi-row">
          <div
            v-for="card in planKpiCards"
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
              <div class="m-chart-box__title">预案类型分布</div>
              <div
                ref="planTypeChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="14">
            <div class="m-chart-box">
              <div class="m-chart-box__title">预案状态概览</div>
              <div class="m-plan-status">
                <div class="m-plan-status__item m-plan-status__item--active">
                  <div class="m-plan-status__value">
                    {{ planStat.activeCount }}
                  </div>
                  <div class="m-plan-status__label">现行有效</div>
                </div>
                <div class="m-plan-status__item m-plan-status__item--abolished">
                  <div class="m-plan-status__value">
                    {{ planStat.abolishedCount }}
                  </div>
                  <div class="m-plan-status__label">已废止</div>
                </div>
                <div class="m-plan-status__item m-plan-status__item--rate">
                  <div class="m-plan-status__value">
                    {{ planStat.revisionTimelyRate }}%
                  </div>
                  <div class="m-plan-status__label">修订及时率</div>
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
        <div class="m-table-wrap">
          <el-table
            ref="planTable"
            :data="filteredPlanList"
            border
            stripe
            size="small"
          >
            <el-table-column
              prop="planName"
              label="预案名称"
              min-width="220"
              show-overflow-tooltip
            />
            <el-table-column prop="planType" label="预案类型" min-width="120" />
            <el-table-column
              prop="status"
              label="状态"
              min-width="100"
              align="center"
            >
              <template slot-scope="scope">
                <el-tag
                  :type="scope.row.status === '现行有效' ? 'success' : 'info'"
                  size="mini"
                >
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column
              prop="lastReviseDate"
              label="最近修订日期"
              min-width="120"
              align="center"
            />
            <el-table-column label="修订及时" min-width="90" align="center">
              <template slot-scope="scope">
                <el-tag
                  :type="scope.row.timely ? 'success' : 'danger'"
                  size="mini"
                >
                  {{ scope.row.timely ? "是" : "否" }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 演练开展 -->
      <el-tab-pane label="演练开展分析" name="drill">
        <div class="m-kpi-row">
          <div
            v-for="card in drillKpiCards"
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
              <div class="m-chart-box__title">演练类型分布</div>
              <div
                ref="drillTypeChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="14">
            <div class="m-chart-box">
              <div class="m-chart-box__title">频次不合规部门</div>
              <div class="m-table-wrap m-table-wrap--inner">
                <el-table
                  ref="nonCompliantTable"
                  :data="drillStat.nonCompliantList"
                  border
                  stripe
                  size="small"
                >
                  <el-table-column
                    prop="deptName"
                    label="部门"
                    min-width="130"
                  />
                  <el-table-column
                    prop="drillType"
                    label="演练类型"
                    min-width="100"
                  />
                  <el-table-column
                    prop="required"
                    label="规定次数"
                    min-width="90"
                    align="center"
                  />
                  <el-table-column
                    prop="actual"
                    label="实际次数"
                    min-width="90"
                    align="center"
                  >
                    <template slot-scope="scope">
                      <span class="u-danger">{{ scope.row.actual }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </div>
          </el-col>
        </el-row>
        <div class="m-table-wrap">
          <el-table
            ref="drillTable"
            :data="filteredDrillList"
            border
            stripe
            size="small"
          >
            <el-table-column
              prop="drillName"
              label="演练名称"
              min-width="220"
              show-overflow-tooltip
            />
            <el-table-column
              prop="drillType"
              label="演练类型"
              min-width="110"
            />
            <el-table-column
              prop="planDate"
              label="计划日期"
              min-width="110"
              align="center"
            />
            <el-table-column
              prop="status"
              label="完成状态"
              min-width="100"
              align="center"
            >
              <template slot-scope="scope">
                <el-tag
                  :type="scope.row.status === '已完成' ? 'success' : 'warning'"
                  size="mini"
                >
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="频次合规" min-width="90" align="center">
              <template slot-scope="scope">
                <el-tag
                  :type="scope.row.compliant ? 'success' : 'danger'"
                  size="mini"
                >
                  {{ scope.row.compliant ? "合规" : "不合规" }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 复盘评估 -->
      <el-tab-pane label="复盘评估分析" name="review">
        <div class="m-kpi-row">
          <div
            v-for="card in reviewKpiCards"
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
              <div class="m-chart-box__title">评估问题类型分布</div>
              <div
                ref="issueTypeChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="14">
            <div class="m-chart-box">
              <div class="m-chart-box__title">问题整改完成率</div>
              <div
                ref="rectifyRateChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
        </el-row>
        <div class="m-table-wrap">
          <el-table
            ref="reviewTable"
            :data="reviewStat.reviewList"
            border
            stripe
            size="small"
          >
            <el-table-column
              prop="drillName"
              label="演练/实战名称"
              min-width="200"
              show-overflow-tooltip
            />
            <el-table-column
              prop="evaluateDate"
              label="评估日期"
              min-width="110"
              align="center"
            />
            <el-table-column
              prop="issueCount"
              label="问题数"
              min-width="80"
              align="center"
            />
            <el-table-column
              prop="rectifiedCount"
              label="已整改"
              min-width="80"
              align="center"
            />
            <el-table-column label="整改率(%)" min-width="100" align="center">
              <template slot-scope="scope">
                <span :class="getRateClass(scope.row.rectifyRate)">
                  {{ scope.row.rectifyRate }}%
                </span>
              </template>
            </el-table-column>
            <el-table-column
              label="触发预案修订"
              min-width="110"
              align="center"
            >
              <template slot-scope="scope">
                <el-tag
                  v-if="scope.row.triggerRevision"
                  type="warning"
                  size="mini"
                  >是</el-tag
                >
                <span v-else class="u-muted">否</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 趋势分析 -->
      <el-tab-pane label="趋势分析" name="trend">
        <div class="m-trend-toolbar">
          <span class="u-label">演练趋势粒度：</span>
          <el-radio-group
            v-model="drillTrendGranularity"
            size="small"
            @change="handleTrendGranularityChange"
          >
            <el-radio-button label="month">月度</el-radio-button>
            <el-radio-button label="quarter">季度</el-radio-button>
          </el-radio-group>
        </div>
        <el-row :gutter="16">
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">演练开展趋势</div>
              <div ref="drillTrendChart" class="m-chart-box__body" />
            </div>
          </el-col>
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">物资储备变化趋势</div>
              <div ref="materialTrendChart" class="m-chart-box__body" />
            </div>
          </el-col>
        </el-row>
      </el-tab-pane>
    </el-tabs>
  </page-card>
</template>

<script>
import * as echarts from "echarts";
import {
  DATE_QUICK_OPTIONS,
  PLAN_TYPE_OPTIONS,
  DRILL_TYPE_OPTIONS,
  EMERGENCY_OVERVIEW,
  RESOURCE_STAT,
  PLAN_STAT,
  DRILL_STAT,
  REVIEW_STAT,
  DRILL_TREND_MONTHLY,
  DRILL_TREND_QUARTERLY,
  MATERIAL_RESERVE_TREND
} from "./mock/emergency-analysis-mock";

export default {
  name: "PhEhsSaEmergencyAnalysis",
  data() {
    return {
      activeTab: "resource",
      dateQuick: "year",
      dateRange: [],
      dateQuickOptions: DATE_QUICK_OPTIONS,
      planTypeOptions: PLAN_TYPE_OPTIONS,
      drillTypeOptions: DRILL_TYPE_OPTIONS,
      searchForm: {
        planType: "",
        drillType: ""
      },
      exportLoading: false,
      drillTrendGranularity: "month",
      overview: { ...EMERGENCY_OVERVIEW },
      resourceStat: {
        ...RESOURCE_STAT,
        teamTypes: [...RESOURCE_STAT.teamTypes],
        materialStatus: [...RESOURCE_STAT.materialStatus],
        warehouseList: RESOURCE_STAT.warehouseList.map(item => ({ ...item }))
      },
      planStat: {
        ...PLAN_STAT,
        typeDistribution: [...PLAN_STAT.typeDistribution],
        planList: PLAN_STAT.planList.map(item => ({ ...item }))
      },
      drillStat: {
        ...DRILL_STAT,
        typeDistribution: [...DRILL_STAT.typeDistribution],
        drillList: DRILL_STAT.drillList.map(item => ({ ...item })),
        nonCompliantList: [...DRILL_STAT.nonCompliantList]
      },
      reviewStat: {
        ...REVIEW_STAT,
        issueTypeDistribution: [...REVIEW_STAT.issueTypeDistribution],
        reviewList: REVIEW_STAT.reviewList.map(item => ({ ...item }))
      },
      chartInstances: []
    };
  },
  computed: {
    summaryItems() {
      const o = this.overview;
      return [
        { key: "team", label: "应急队伍", value: o.teamCount },
        { key: "material", label: "物资库存总量", value: o.materialTotal },
        {
          key: "coverage",
          label: "物资库覆盖率",
          value: `${o.warehouseCoverage}%`
        },
        { key: "plan", label: "预案总数", value: o.planTotal },
        {
          key: "drill",
          label: "演练完成率",
          value: `${o.drillCompletionRate}%`
        },
        {
          key: "compliance",
          label: "频次合规率",
          value: `${o.drillComplianceRate}%`
        },
        {
          key: "rectify",
          label: "问题整改率",
          value: `${o.reviewRectifyRate}%`
        },
        {
          key: "abnormal",
          label: "异常物资",
          value: o.materialAbnormal,
          warn: true
        }
      ];
    },
    resourceKpiCards() {
      const s = this.resourceStat;
      return [
        {
          key: "team",
          label: "应急队伍数",
          value: s.teamCount,
          theme: "primary"
        },
        {
          key: "material",
          label: "物资库存总量",
          value: s.materialTotal,
          theme: "info"
        },
        {
          key: "coverage",
          label: "物资库覆盖率",
          value: `${s.warehouseCoverage}%`,
          theme: "success"
        }
      ];
    },
    planKpiCards() {
      const s = this.planStat;
      return [
        { key: "total", label: "预案总数", value: s.total, theme: "primary" },
        {
          key: "active",
          label: "现行有效",
          value: s.activeCount,
          theme: "success"
        },
        {
          key: "abolished",
          label: "已废止",
          value: s.abolishedCount,
          theme: "warn"
        },
        {
          key: "rate",
          label: "修订及时率",
          value: `${s.revisionTimelyRate}%`,
          theme: "info"
        }
      ];
    },
    drillKpiCards() {
      const s = this.drillStat;
      return [
        {
          key: "plan",
          label: "演练计划数",
          value: s.planCount,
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
          label: "完成率",
          value: `${s.completionRate}%`,
          theme: "info"
        },
        {
          key: "compliance",
          label: "频次合规率",
          value: `${s.complianceRate}%`,
          theme: "warn"
        }
      ];
    },
    reviewKpiCards() {
      const s = this.reviewStat;
      return [
        {
          key: "eval",
          label: "已评估数量",
          value: s.evaluatedCount,
          theme: "primary"
        },
        {
          key: "issue",
          label: "发现问题总数",
          value: s.issueTotal,
          theme: "warn"
        },
        {
          key: "rectify",
          label: "整改完成率",
          value: `${s.rectifyRate}%`,
          theme: "success"
        },
        {
          key: "revision",
          label: "预案修订触发",
          value: s.planRevisionCount,
          theme: "info"
        }
      ];
    },
    filteredPlanList() {
      const type = this.searchForm.planType;
      if (!type) {
        return this.planStat.planList;
      }
      const typeMap = {
        comprehensive: "综合预案",
        special: "专项预案",
        onsite: "现场处置方案"
      };
      const label = typeMap[type];
      return this.planStat.planList.filter(item => item.planType === label);
    },
    filteredDrillList() {
      const type = this.searchForm.drillType;
      if (!type) {
        return this.drillStat.drillList;
      }
      const typeMap = {
        comprehensive: "综合演练",
        special: "专项演练",
        desktop: "桌面演练",
        actual: "实战演练"
      };
      const label = typeMap[type];
      return this.drillStat.drillList.filter(item => item.drillType === label);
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
    /** 初始化默认时间范围 */
    initDefaultDateRange() {
      const now = new Date();
      const year = now.getFullYear();
      this.dateRange = [`${year}-01-01`, `${year}-12-31`];
    },
    /** 时间快捷切换 */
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
    /** 筛选变更 */
    handleFilterChange() {
      this.layoutTables();
    },
    /** 导出报告 */
    handleExport() {
      this.exportLoading = true;
      setTimeout(() => {
        this.exportLoading = false;
        this.$message.success("分析报告导出成功（演示）");
      }, 800);
    },
    getWeakRowClass({ row }) {
      return row.isWeak ? "u-weak-row" : "";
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
        this.initDrillTrendChart();
      });
    },
    /** 重新计算表格列宽 */
    layoutTables() {
      const refs = [
        "warehouseTable",
        "planTable",
        "nonCompliantTable",
        "drillTable",
        "reviewTable"
      ];
      refs.forEach(refName => {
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
      if (this.activeTab === "resource") {
        this.initTeamTypeChart();
        this.initMaterialStatusChart();
      } else if (this.activeTab === "plan") {
        this.initPlanTypeChart();
      } else if (this.activeTab === "drill") {
        this.initDrillTypeChart();
      } else if (this.activeTab === "review") {
        this.initIssueTypeChart();
        this.initRectifyRateChart();
      } else if (this.activeTab === "trend") {
        this.initDrillTrendChart();
        this.initMaterialTrendChart();
      }
      this.handleResize();
    },
    initTeamTypeChart() {
      const dom = this.getChartDom("teamTypeChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#409eff", "#67c23a", "#e6a23c", "#f56c6c", "#909399"],
        tooltip: { trigger: "item" },
        legend: { bottom: 0, type: "scroll" },
        series: [
          {
            type: "pie",
            radius: ["40%", "65%"],
            data: this.resourceStat.teamTypes
          }
        ]
      });
      this.pushChart(chart);
    },
    initMaterialStatusChart() {
      const dom = this.getChartDom("materialStatusChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#67c23a", "#e6a23c", "#f56c6c", "#909399"],
        tooltip: { trigger: "item" },
        legend: { bottom: 0 },
        series: [
          {
            type: "pie",
            radius: "65%",
            data: this.resourceStat.materialStatus
          }
        ]
      });
      this.pushChart(chart);
    },
    initPlanTypeChart() {
      const dom = this.getChartDom("planTypeChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#409eff", "#67c23a", "#e6a23c"],
        tooltip: { trigger: "item" },
        series: [
          {
            type: "pie",
            radius: "65%",
            data: this.planStat.typeDistribution
          }
        ]
      });
      this.pushChart(chart);
    },
    initDrillTypeChart() {
      const dom = this.getChartDom("drillTypeChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#409eff", "#67c23a", "#e6a23c", "#f56c6c"],
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 30, top: 30 },
        xAxis: {
          type: "category",
          data: this.drillStat.typeDistribution.map(i => i.name)
        },
        yAxis: { type: "value", minInterval: 1 },
        series: [
          {
            type: "bar",
            barWidth: 36,
            data: this.drillStat.typeDistribution.map(i => i.value),
            itemStyle: { borderRadius: [4, 4, 0, 0] }
          }
        ]
      });
      this.pushChart(chart);
    },
    initIssueTypeChart() {
      const dom = this.getChartDom("issueTypeChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#409eff", "#67c23a", "#e6a23c", "#f56c6c", "#909399"],
        tooltip: { trigger: "item" },
        series: [
          {
            type: "pie",
            radius: ["40%", "65%"],
            data: this.reviewStat.issueTypeDistribution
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
      const chart = echarts.init(dom);
      const list = this.reviewStat.reviewList;
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 60, top: 30 },
        xAxis: {
          type: "category",
          data: list.map(i => i.drillName.replace(/演练|推演/g, "")),
          axisLabel: { rotate: 20, fontSize: 11 }
        },
        yAxis: {
          type: "value",
          max: 100,
          axisLabel: { formatter: "{value}%" }
        },
        series: [
          {
            type: "bar",
            data: list.map(i => i.rectifyRate),
            itemStyle: {
              color: params => (params.value < 85 ? "#f56c6c" : "#67c23a")
            },
            label: { show: true, position: "top", formatter: "{c}%" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initDrillTrendChart() {
      const dom = this.getChartDom("drillTrendChart");
      if (!dom) {
        return;
      }
      const data =
        this.drillTrendGranularity === "quarter"
          ? DRILL_TREND_QUARTERLY
          : DRILL_TREND_MONTHLY;
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        legend: { data: ["计划数", "完成数"], bottom: 0 },
        grid: { left: 50, right: 20, bottom: 40, top: 30 },
        xAxis: { type: "category", data: data.xAxis },
        yAxis: { type: "value", minInterval: 1 },
        series: [
          { name: "计划数", type: "line", smooth: true, data: data.planned },
          { name: "完成数", type: "line", smooth: true, data: data.completed }
        ]
      });
      this.pushChart(chart);
    },
    initMaterialTrendChart() {
      const dom = this.getChartDom("materialTrendChart");
      if (!dom) {
        return;
      }
      const data = MATERIAL_RESERVE_TREND;
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        legend: { data: ["库存总量", "正常库存"], bottom: 0 },
        grid: { left: 50, right: 20, bottom: 40, top: 30 },
        xAxis: { type: "category", data: data.xAxis },
        yAxis: { type: "value" },
        series: [
          { name: "库存总量", type: "line", smooth: true, data: data.total },
          { name: "正常库存", type: "line", smooth: true, data: data.normal }
        ]
      });
      this.pushChart(chart);
    }
  }
};
</script>

<style lang="scss" scoped>
.emergency-analysis-page {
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
      width: 150px;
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
      min-width: 100px;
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
    min-width: 140px;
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
      height: 280px;

      &--sm {
        height: 260px;
      }
    }
  }

  .m-coverage-ring {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 220px;

    &__value {
      font-size: 42px;
      font-weight: 600;
      color: #409eff;
    }

    &__label {
      margin-top: 12px;
      font-size: 14px;
      color: #909399;
    }
  }

  .m-plan-status {
    display: flex;
    gap: 16px;
    padding: 24px 16px;
    height: 220px;
    align-items: center;
    justify-content: center;

    &__item {
      flex: 1;
      text-align: center;
      padding: 20px 12px;
      border-radius: 6px;

      &--active {
        background: linear-gradient(135deg, #f0f9eb, #e1f3d8);
      }

      &--abolished {
        background: linear-gradient(135deg, #f4f4f5, #e9e9eb);
      }

      &--rate {
        background: linear-gradient(135deg, #f0f5ff, #d9ecff);
      }
    }

    &__value {
      font-size: 32px;
      font-weight: 600;
      color: #303133;
    }

    &__label {
      margin-top: 8px;
      font-size: 13px;
      color: #606266;
    }
  }

  .m-trend-toolbar {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;

    .u-label {
      font-size: 13px;
      color: #606266;
    }
  }

  .m-table-wrap {
    width: 100%;
    margin-bottom: 16px;

    &--inner {
      margin-bottom: 0;
    }

    ::v-deep .el-table {
      width: 100% !important;
    }
  }

  .u-warn {
    color: #e6a23c;
    font-weight: 600;
  }

  .u-danger {
    color: #f56c6c;
    font-weight: 600;
  }

  .u-muted {
    color: #c0c4cc;
    font-size: 13px;
  }

  ::v-deep .u-weak-row {
    background: #fff5f5 !important;
  }
}
</style>
