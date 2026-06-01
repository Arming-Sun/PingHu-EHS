<template>
  <page-card border class="duty-analysis-page">
    <!-- 筛选 -->
    <div class="m-filter-panel">
      <div class="m-filter-panel__item">
        <span class="u-label">部门：</span>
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
      <div class="m-filter-panel__item">
        <span class="u-label">岗位：</span>
        <el-select
          v-model="searchForm.positionId"
          placeholder="请选择"
          clearable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in positionOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div class="m-filter-panel__item">
        <span class="u-label">人员：</span>
        <el-input
          v-model="searchForm.personName"
          placeholder="请输入姓名"
          clearable
          size="small"
          class="u-select"
          @keyup.enter.native="handleFilterChange"
        />
      </div>
      <div class="m-filter-panel__item">
        <span class="u-label">评估周期：</span>
        <el-select
          v-model="searchForm.period"
          placeholder="请选择"
          clearable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in periodOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div class="m-filter-panel__item">
        <span class="u-label">评估等级：</span>
        <el-select
          v-model="searchForm.grade"
          placeholder="请选择"
          clearable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in gradeOptions"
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
      <!-- 职责落实 -->
      <el-tab-pane label="职责落实分析" name="duty">
        <div class="m-kpi-row">
          <div class="m-kpi-card m-kpi-card--primary">
            <div class="m-kpi-card__value">{{ overview.totalItems }}</div>
            <div class="m-kpi-card__label">应履职事项总数</div>
          </div>
          <div class="m-kpi-card m-kpi-card--success">
            <div class="m-kpi-card__value">{{ overview.completedItems }}</div>
            <div class="m-kpi-card__label">已完成事项数</div>
          </div>
          <div class="m-kpi-card m-kpi-card--info">
            <div class="m-kpi-card__value">{{ overview.completionRate }}%</div>
            <div class="m-kpi-card__label">履职完成率</div>
          </div>
        </div>
        <div class="m-table-wrap">
          <el-table
            ref="dutyTable"
            :data="filteredDutyList"
            border
            stripe
            size="small"
            :row-class-name="getWeakRowClass"
          >
            <el-table-column prop="position" label="岗位" min-width="120" />
            <el-table-column
              prop="totalItems"
              label="应履职事项"
              min-width="110"
              align="center"
            />
            <el-table-column
              prop="completed"
              label="已完成"
              min-width="90"
              align="center"
            />
            <el-table-column label="完成率(%)" min-width="100" align="center">
              <template slot-scope="scope">
                <span :class="getRateClass(scope.row.completionRate)">
                  {{ scope.row.completionRate }}%
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="uncompleted"
              label="未履职数"
              min-width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span :class="{ 'u-danger': scope.row.uncompleted > 0 }">
                  {{ scope.row.uncompleted }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="120" align="center">
              <template slot-scope="scope">
                <el-button
                  v-if="scope.row.uncompleted > 0"
                  type="text"
                  @click="openUnfulfilledDetail(scope.row)"
                >
                  未履职清单
                </el-button>
                <span v-else class="u-muted">—</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 履职频次 -->
      <el-tab-pane label="履职频次分析" name="frequency">
        <div class="m-kpi-row">
          <div class="m-kpi-card m-kpi-card--info">
            <div class="m-kpi-card__value">{{ frequencyStat.onTimeRate }}%</div>
            <div class="m-kpi-card__label">按期执行率</div>
          </div>
          <div class="m-kpi-card m-kpi-card--warn">
            <div class="m-kpi-card__value">
              {{ frequencyStat.insufficientCount }}
            </div>
            <div class="m-kpi-card__label">频次不足事项</div>
          </div>
        </div>
        <div class="m-table-wrap">
          <el-table
            ref="frequencyTable"
            :data="frequencyStat.positionList"
            border
            stripe
            size="small"
            :row-class-name="getWeakRowClass"
          >
            <el-table-column prop="position" label="岗位" min-width="120" />
            <el-table-column
              prop="requiredFreq"
              label="规定频次"
              min-width="100"
              align="center"
            />
            <el-table-column
              prop="actualFreq"
              label="实际频次"
              min-width="100"
              align="center"
            />
            <el-table-column
              label="按期执行率(%)"
              min-width="120"
              align="center"
            >
              <template slot-scope="scope"
                >{{ scope.row.onTimeRate }}%</template
              >
            </el-table-column>
            <el-table-column
              prop="insufficientItems"
              label="频次不足事项"
              min-width="120"
              align="center"
            >
              <template slot-scope="scope">
                <span :class="{ 'u-warn': scope.row.insufficientItems > 0 }">
                  {{ scope.row.insufficientItems }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 履职材料 -->
      <el-tab-pane label="履职材料分析" name="material">
        <div class="m-kpi-row">
          <div
            v-for="card in materialKpiCards"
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
              <div class="m-chart-box__title">审核不通过原因分类</div>
              <div
                ref="rejectReasonChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="14">
            <el-table
              :data="materialStat.positionList"
              border
              stripe
              size="small"
            >
              <el-table-column prop="position" label="岗位" width="130" />
              <el-table-column
                prop="shouldSubmit"
                label="应提交"
                width="90"
                align="center"
              />
              <el-table-column
                prop="submitted"
                label="已提交"
                width="90"
                align="center"
              />
              <el-table-column label="完整率(%)" width="100" align="center">
                <template slot-scope="scope"
                  >{{ scope.row.completeRate }}%</template
                >
              </el-table-column>
              <el-table-column label="通过率(%)" width="100" align="center">
                <template slot-scope="scope"
                  >{{ scope.row.passRate }}%</template
                >
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
      </el-tab-pane>

      <!-- 履职结果 -->
      <el-tab-pane label="履职结果分析" name="result">
        <el-row :gutter="16">
          <el-col :xs="24" :md="8">
            <div class="m-chart-box">
              <div class="m-chart-box__title">履职结果分布</div>
              <div
                ref="resultPieChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="16">
            <el-table
              :data="resultStat.positionList"
              border
              stripe
              size="small"
              :row-class-name="getWeakRowClass"
            >
              <el-table-column prop="deptName" label="部门" width="130" />
              <el-table-column prop="position" label="岗位" width="120" />
              <el-table-column
                prop="completed"
                label="已完成"
                width="80"
                align="center"
              />
              <el-table-column
                prop="partial"
                label="部分完成"
                width="90"
                align="center"
              />
              <el-table-column
                prop="uncompleted"
                label="未完成"
                width="80"
                align="center"
              />
              <el-table-column label="履职质量分" width="110" align="center">
                <template slot-scope="scope">
                  <span :class="getScoreClass(scope.row.qualityScore)">
                    {{ scope.row.qualityScore }}
                  </span>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
      </el-tab-pane>

      <!-- 评估分析 -->
      <el-tab-pane label="评估综合分析" name="evaluation">
        <el-row :gutter="16">
          <el-col :xs="24" :md="8">
            <div class="m-chart-box">
              <div class="m-chart-box__title">评估等级分布</div>
              <div
                ref="gradePieChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="16">
            <div class="m-chart-box">
              <div class="m-chart-box__title">整体平均评分趋势</div>
              <div ref="scoreTrendChart" class="m-chart-box__body" />
            </div>
          </el-col>
        </el-row>
        <div class="m-chart-box">
          <div class="m-chart-box__title">评估维度平均得分对比</div>
          <div
            ref="dimensionChart"
            class="m-chart-box__body m-chart-box__body--md"
          />
        </div>
      </el-tab-pane>

      <!-- 薄弱环节 -->
      <el-tab-pane label="薄弱环节识别" name="weak">
        <div class="m-weak-section">
          <div class="m-weak-section__title">
            <i class="el-icon-warning" />
            连续评估不合格人员
          </div>
          <div class="m-table-wrap">
            <el-table
              ref="weakFailTable"
              :data="weakSpotList.continuousFail"
              border
              stripe
              size="small"
              class="m-weak-table"
            >
              <el-table-column prop="personName" label="姓名" width="100" />
              <el-table-column prop="deptName" label="部门" width="130" />
              <el-table-column prop="position" label="岗位" width="120" />
              <el-table-column
                prop="failPeriods"
                label="不合格周期"
                min-width="180"
              />
              <el-table-column
                prop="latestScore"
                label="最近得分"
                width="90"
                align="center"
              >
                <template slot-scope="scope">
                  <span class="u-danger">{{ scope.row.latestScore }}</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="100" align="center">
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    @click="openFailPersonDetail(scope.row)"
                  >
                    钻取明细
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
        <div class="m-weak-section">
          <div class="m-weak-section__title">
            <i class="el-icon-bottom" />
            评估得分持续下降岗位
          </div>
          <div class="m-table-wrap">
            <el-table
              ref="decliningTable"
              :data="weakSpotList.decliningPositions"
              border
              stripe
              size="small"
            >
              <el-table-column prop="position" label="岗位" min-width="120" />
              <el-table-column prop="deptName" label="部门" min-width="130" />
              <el-table-column
                prop="scoreChange"
                label="得分变化"
                min-width="100"
                align="center"
              >
                <template slot-scope="scope">
                  <span class="u-danger">{{ scope.row.scoreChange }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="periods"
                label="趋势说明"
                min-width="160"
              />
            </el-table>
          </div>
        </div>
      </el-tab-pane>

      <!-- 部门对比 -->
      <el-tab-pane label="部门对比分析" name="dept">
        <div
          ref="deptCompareChart"
          class="m-chart-box__body m-chart-box__body--lg"
        />
        <div class="m-table-wrap">
          <el-table
            ref="deptCompareTable"
            :data="deptCompareList"
            border
            stripe
            size="small"
            :row-class-name="getWeakRowClass"
          >
            <el-table-column prop="deptName" label="部门" min-width="140" />
            <el-table-column label="平均评分" min-width="100" align="center">
              <template slot-scope="scope">
                <span :class="getScoreClass(scope.row.avgScore)">
                  {{ scope.row.avgScore }}
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="personCount"
              label="评估人数"
              min-width="100"
              align="center"
            />
            <el-table-column
              prop="failCount"
              label="不合格人数"
              min-width="110"
              align="center"
            >
              <template slot-scope="scope">
                <span :class="{ 'u-danger': scope.row.failCount > 0 }">
                  {{ scope.row.failCount }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 未履职清单 -->
    <space-dialog
      :visible.sync="unfulfilledDlgVisible"
      :title="unfulfilledDlgTitle"
      width="760px"
      @cancel="unfulfilledDlgVisible = false"
    >
      <el-table
        :data="unfulfilledDetailList"
        border
        stripe
        size="small"
        max-height="400"
      >
        <el-table-column prop="personName" label="责任人" width="90" />
        <el-table-column
          prop="itemName"
          label="履职事项"
          min-width="180"
          show-overflow-tooltip
        />
        <el-table-column prop="reasonType" label="原因分类" width="110" />
        <el-table-column prop="planDate" label="计划日期" width="120" />
      </el-table>
      <template #footer>
        <el-button @click="unfulfilledDlgVisible = false">关闭</el-button>
      </template>
    </space-dialog>

    <!-- 不合格人员明细 -->
    <space-dialog
      :visible.sync="failDlgVisible"
      :title="failDlgTitle"
      width="720px"
      @cancel="failDlgVisible = false"
    >
      <el-table :data="failPersonDetailList" border stripe size="small">
        <el-table-column prop="personName" label="姓名" width="90" />
        <el-table-column prop="deptName" label="部门" width="120" />
        <el-table-column prop="position" label="岗位" width="110" />
        <el-table-column prop="period" label="评估周期" width="100" />
        <el-table-column
          prop="totalScore"
          label="得分"
          width="70"
          align="center"
        />
        <el-table-column prop="grade" label="等级" width="80" align="center">
          <template slot-scope="scope">
            <el-tag type="danger" size="mini">{{ scope.row.grade }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="weakDimensions"
          label="薄弱维度"
          min-width="140"
        />
      </el-table>
      <template #footer>
        <el-button @click="failDlgVisible = false">关闭</el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import * as echarts from "echarts";
import {
  DEPT_OPTIONS,
  POSITION_OPTIONS,
  PERIOD_OPTIONS,
  GRADE_OPTIONS,
  DUTY_OVERVIEW,
  DUTY_IMPLEMENT_LIST,
  UNFULFILLED_DETAIL_LIST,
  FREQUENCY_STAT,
  MATERIAL_STAT,
  RESULT_STAT,
  GRADE_DISTRIBUTION,
  SCORE_TREND,
  DIMENSION_SCORES,
  WEAK_SPOT_LIST,
  DEPT_COMPARE_LIST,
  FAIL_PERSON_DETAIL
} from "./mock/duty-analysis-mock";

export default {
  name: "PhEhsSaDutyAnalysis",
  data() {
    return {
      activeTab: "duty",
      deptOptions: DEPT_OPTIONS,
      positionOptions: POSITION_OPTIONS,
      periodOptions: PERIOD_OPTIONS,
      gradeOptions: GRADE_OPTIONS,
      searchForm: {
        deptId: "",
        positionId: "",
        personName: "",
        period: "",
        grade: ""
      },
      exportLoading: false,
      overview: { ...DUTY_OVERVIEW },
      dutyImplementList: DUTY_IMPLEMENT_LIST.map(item => ({ ...item })),
      frequencyStat: {
        ...FREQUENCY_STAT,
        positionList: [...FREQUENCY_STAT.positionList]
      },
      materialStat: {
        ...MATERIAL_STAT,
        rejectReasons: [...MATERIAL_STAT.rejectReasons],
        positionList: [...MATERIAL_STAT.positionList]
      },
      resultStat: {
        ...RESULT_STAT,
        positionList: [...RESULT_STAT.positionList]
      },
      weakSpotList: {
        continuousFail: [...WEAK_SPOT_LIST.continuousFail],
        decliningPositions: [...WEAK_SPOT_LIST.decliningPositions]
      },
      deptCompareList: DEPT_COMPARE_LIST.map(item => ({ ...item })),
      unfulfilledDlgVisible: false,
      unfulfilledDlgTitle: "",
      unfulfilledDetailList: [],
      failDlgVisible: false,
      failDlgTitle: "",
      failPersonDetailList: [],
      chartInstances: []
    };
  },
  computed: {
    summaryItems() {
      const o = this.overview;
      return [
        { key: "total", label: "应履职事项", value: o.totalItems },
        { key: "rate", label: "履职完成率", value: `${o.completionRate}%` },
        { key: "onTime", label: "按期执行率", value: `${o.onTimeRate}%` },
        {
          key: "material",
          label: "材料完整率",
          value: `${o.materialCompleteRate}%`
        },
        { key: "score", label: "平均评分", value: o.avgScore },
        { key: "fail", label: "评估不合格", value: o.failCount, danger: true }
      ];
    },
    materialKpiCards() {
      const s = this.materialStat;
      return [
        {
          key: "should",
          label: "应提交材料",
          value: s.shouldSubmit,
          theme: "primary"
        },
        { key: "sub", label: "实际提交", value: s.submitted, theme: "success" },
        {
          key: "complete",
          label: "材料完整率",
          value: `${s.completeRate}%`,
          theme: "info"
        },
        {
          key: "pass",
          label: "审核通过率",
          value: `${s.passRate}%`,
          theme: "warn"
        }
      ];
    },
    filteredDutyList() {
      return this.dutyImplementList;
    }
  },
  mounted() {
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
    getScoreClass(score) {
      if (score < 70) {
        return "u-danger";
      }
      if (score < 80) {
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
    handleTabClick() {
      this.$nextTick(() => {
        this.initCharts();
        this.layoutTables();
      });
    },
    /** 重新计算表格列宽，避免固定列导致中间留白 */
    layoutTables() {
      const tableRefs = [
        "dutyTable",
        "frequencyTable",
        "weakFailTable",
        "decliningTable",
        "deptCompareTable"
      ];
      tableRefs.forEach(refName => {
        const table = this.$refs[refName];
        if (table && typeof table.doLayout === "function") {
          table.doLayout();
        }
      });
    },
    initCharts() {
      this.disposeCharts();
      if (this.activeTab === "material") {
        this.initRejectReasonChart();
      } else if (this.activeTab === "result") {
        this.initResultPieChart();
      } else if (this.activeTab === "evaluation") {
        this.initGradePieChart();
        this.initScoreTrendChart();
        this.initDimensionChart();
      } else if (this.activeTab === "dept") {
        this.initDeptCompareChart();
      }
      this.handleResize();
    },
    initRejectReasonChart() {
      const dom = this.getChartDom("rejectReasonChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#e6a23c", "#409eff", "#f56c6c", "#909399"],
        tooltip: { trigger: "item" },
        series: [
          {
            type: "pie",
            radius: "65%",
            data: this.materialStat.rejectReasons,
            label: { formatter: "{b}\n{c}" }
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    initResultPieChart() {
      const dom = this.getChartDom("resultPieChart");
      if (!dom) {
        return;
      }
      const s = this.resultStat;
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#67c23a", "#e6a23c", "#f56c6c"],
        tooltip: { trigger: "item" },
        series: [
          {
            type: "pie",
            radius: ["42%", "68%"],
            data: [
              { name: "已完成", value: s.completed },
              { name: "部分完成", value: s.partial },
              { name: "未完成", value: s.uncompleted }
            ]
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    initGradePieChart() {
      const dom = this.getChartDom("gradePieChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#67c23a", "#409eff", "#909399", "#f56c6c"],
        tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
        legend: { bottom: 0 },
        series: [
          {
            type: "pie",
            radius: ["40%", "65%"],
            data: GRADE_DISTRIBUTION
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    initScoreTrendChart() {
      const dom = this.getChartDom("scoreTrendChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 48, right: 24, top: 24, bottom: 32 },
        xAxis: { type: "category", data: SCORE_TREND.months },
        yAxis: { type: "value", min: 75, max: 95 },
        series: [
          {
            type: "line",
            smooth: true,
            symbol: "circle",
            symbolSize: 8,
            lineStyle: { color: "#409eff", width: 2 },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "rgba(64,158,255,0.3)" },
                { offset: 1, color: "rgba(64,158,255,0.02)" }
              ])
            },
            data: SCORE_TREND.avgScores
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    initDimensionChart() {
      const dom = this.getChartDom("dimensionChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      const dims = DIMENSION_SCORES;
      chart.setOption({
        color: ["#409eff"],
        tooltip: { trigger: "axis" },
        grid: { left: 48, right: 24, top: 24, bottom: 32 },
        xAxis: { type: "category", data: dims.map(d => d.name) },
        yAxis: { type: "value", max: 100 },
        series: [
          {
            type: "bar",
            barWidth: 48,
            data: dims.map(d => ({
              value: d.score,
              itemStyle: {
                color: d.score < 85 ? "#e6a23c" : "#409eff"
              }
            })),
            markLine: {
              silent: true,
              data: [{ yAxis: 85, name: "目标线" }],
              lineStyle: { color: "#f56c6c", type: "dashed" }
            }
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    initDeptCompareChart() {
      const dom = this.getChartDom("deptCompareChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      const list = this.deptCompareList;
      chart.setOption({
        color: ["#409eff"],
        tooltip: { trigger: "axis" },
        grid: { left: 48, right: 24, top: 24, bottom: 48 },
        xAxis: {
          type: "category",
          data: list.map(d => d.deptName),
          axisLabel: { rotate: 20, fontSize: 11 }
        },
        yAxis: { type: "value", min: 70, max: 95 },
        series: [
          {
            type: "bar",
            barWidth: 36,
            data: list.map(d => ({
              value: d.avgScore,
              itemStyle: { color: d.isWeak ? "#e6a23c" : "#409eff" }
            }))
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    handleResize() {
      this.chartInstances.forEach(c => c && c.resize());
    },
    handleFilterChange() {
      this.$message.info("已按筛选条件刷新（mock）");
    },
    handleExport() {
      if (this.exportLoading) {
        return;
      }
      this.exportLoading = true;
      setTimeout(() => {
        this.exportLoading = false;
        this.$message.success("履职分析报告导出成功（mock）");
      }, 600);
    },
    openUnfulfilledDetail(row) {
      this.unfulfilledDlgTitle = `${row.position} - 未履职事项清单`;
      this.unfulfilledDetailList = UNFULFILLED_DETAIL_LIST.filter(
        item => item.position === row.position
      );
      if (!this.unfulfilledDetailList.length) {
        this.unfulfilledDetailList = UNFULFILLED_DETAIL_LIST.slice(0, 3);
      }
      this.unfulfilledDlgVisible = true;
    },
    openFailPersonDetail(row) {
      this.failDlgTitle = `${row.personName} - 评估不合格明细`;
      this.failPersonDetailList = FAIL_PERSON_DETAIL.filter(
        item => item.personName === row.personName
      );
      if (!this.failPersonDetailList.length) {
        this.failPersonDetailList = FAIL_PERSON_DETAIL;
      }
      this.failDlgVisible = true;
    }
  }
};
</script>

<style lang="scss" scoped>
.duty-analysis-page {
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
  }

  .m-summary-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 16px;

    &__item {
      flex: 1;
      min-width: 110px;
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
      font-size: 22px;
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

  .m-table-wrap {
    width: 100%;
    margin-bottom: 16px;

    ::v-deep .el-table {
      width: 100% !important;
    }

    ::v-deep .el-table__body,
    ::v-deep .el-table__header {
      width: 100% !important;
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
      height: 300px;

      &--sm {
        height: 260px;
      }

      &--md {
        height: 280px;
      }

      &--lg {
        height: 320px;
        margin-bottom: 16px;
      }
    }
  }

  .m-weak-section {
    margin-bottom: 20px;

    &__title {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      font-size: 14px;
      font-weight: 500;
      color: #f56c6c;

      i {
        font-size: 16px;
      }
    }
  }

  .m-weak-table {
    margin-bottom: 0;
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
