<template>
  <page-card border class="duty-eval-result-page">
    <div class="m-page-head">
      <div class="m-breadcrumb">履职评估</div>
      <div class="m-slant-tabs">
        <button type="button" class="m-slant-tabs__item is-active">
          履职评估结果
        </button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="m-stat-row">
      <div v-for="card in statCards" :key="card.key" class="m-stat-card">
        <div class="m-stat-card__icon" :class="card.iconClass">
          <i :class="card.icon" />
        </div>
        <div class="m-stat-card__content">
          <div class="m-stat-card__label">{{ card.label }}</div>
          <div class="m-stat-card__value" :style="{ color: card.color }">
            {{ card.value }}
          </div>
        </div>
      </div>
    </div>

    <!-- 评估趋势 -->
    <div class="m-chart-panel">
      <div class="m-chart-panel__header">
        <span>评估趋势（全员平均分）</span>
        <span class="m-chart-panel__sub">支持查看历史评估结果变化</span>
      </div>
      <div ref="summaryTrendChart" class="m-summary-chart" />
    </div>

    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :table-index="true"
      index-lable="序号"
      size="small"
    >
      <template #search>
        <div class="m-search-wrap">
          <div class="m-search-row">
            <span class="u-search-label">部门</span>
            <el-select
              v-model="searchForm.dept"
              placeholder="全部"
              clearable
              class="f-filter-select"
              @change="handleFilterChange"
            >
              <el-option
                v-for="item in deptOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <span class="u-search-label">岗位</span>
            <el-select
              v-model="searchForm.position"
              placeholder="全部"
              clearable
              class="f-filter-select"
              @change="handleFilterChange"
            >
              <el-option
                v-for="item in positionOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <span class="u-search-label">人员</span>
            <el-input
              v-model="searchForm.person"
              placeholder="请输入姓名"
              clearable
              class="f-person-input"
              @keyup.enter.native="handleFilterChange"
            />
            <span class="u-search-label">评估周期</span>
            <el-select
              v-model="searchForm.period"
              placeholder="全部"
              clearable
              class="f-filter-select f-filter-select--wide"
              @change="handleFilterChange"
            >
              <el-option
                v-for="item in periodOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <span class="u-search-label">评估等级</span>
            <el-select
              v-model="searchForm.grade"
              placeholder="全部"
              clearable
              class="f-filter-select"
              @change="handleFilterChange"
            >
              <el-option
                v-for="item in gradeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
          <div class="m-search-row m-search-row--second">
            <el-input
              v-model="searchForm.keyword"
              placeholder="请输入姓名/部门/岗位搜索"
              clearable
              prefix-icon="el-icon-search"
              class="f-keyword-input"
              @keyup.enter.native="handleFilterChange"
            />
            <div class="f-search-actions">
              <el-button
                type="primary"
                plain
                icon="el-icon-download"
                @click="handleExport"
                >导出</el-button
              >
            </div>
          </div>
        </div>
      </template>

      <template #totalScore="{ row }">
        <span class="u-score-num">{{ row.totalScore }}</span>
      </template>

      <template #grade="{ row }">
        <span class="u-grade-tag" :style="getGradeTagStyle(row.grade)">{{
          row.grade
        }}</span>
      </template>

      <template #momRate="{ row }">
        <span :class="getCompareClass(row.momRate)">
          <i :class="getCompareIcon(row.momRate)" />
          {{ formatCompare(row.momRate) }}
        </span>
      </template>

      <template #yoyRate="{ row }">
        <span :class="getCompareClass(row.yoyRate)">
          <i :class="getCompareIcon(row.yoyRate)" />
          {{ formatCompare(row.yoyRate) }}
        </span>
      </template>

      <template #vsPosition="{ row }">
        <span
          :class="
            row.totalScore >= row.positionAvg
              ? 'u-compare-up'
              : 'u-compare-down'
          "
        >
          {{ row.totalScore >= row.positionAvg ? "高于" : "低于" }}均值
          {{ row.positionAvg }}
        </span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="180" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click="handleViewDetail(scope.row)"
              >评分明细</el-button
            >
            <el-button
              type="text"
              size="small"
              @click="handleViewTrend(scope.row)"
              >趋势分析</el-button
            >
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <evaluation-result-detail-dialog
      ref="detailDialog"
      :visible.sync="detailDialogVisible"
    />
  </page-card>
</template>

<script>
import * as echarts from "echarts";
import EvaluationResultDetailDialog from "./components/EvaluationResultDetailDialog.vue";
import {
  MOCK_EVAL_RESULT_LIST,
  MOCK_TREND_SUMMARY,
  DEPT_OPTIONS,
  POSITION_OPTIONS,
  PERIOD_OPTIONS,
  GRADE_OPTIONS,
  getGradeTagStyle
} from "./mock/duty-evaluation-result-mock";

export default {
  name: "PhEhsDutyEvaluationResult",
  components: { EvaluationResultDetailDialog },
  data() {
    return {
      deptOptions: DEPT_OPTIONS,
      positionOptions: POSITION_OPTIONS,
      periodOptions: PERIOD_OPTIONS,
      gradeOptions: GRADE_OPTIONS,
      allData: [],
      tableData: [],
      tableLoading: false,
      detailDialogVisible: false,
      summaryTrendChart: null,
      searchForm: {
        dept: "",
        position: "",
        person: "",
        period: "",
        grade: "",
        keyword: ""
      },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      },
      tableProps: [
        {
          prop: "name",
          label: "姓名",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "dept",
          label: "部门",
          attrs: { minWidth: 110, showOverflowTooltip: true }
        },
        {
          prop: "position",
          label: "岗位",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "periodLabel",
          label: "评估周期",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "totalScore",
          label: "综合评分",
          attrs: { width: 90, align: "center" },
          slot: true
        },
        {
          prop: "grade",
          label: "评估等级",
          attrs: { width: 90, align: "center" },
          slot: true
        },
        {
          prop: "momRate",
          label: "环比",
          attrs: { width: 90, align: "center" },
          slot: true
        },
        {
          prop: "yoyRate",
          label: "同比",
          attrs: { width: 90, align: "center" },
          slot: true
        },
        {
          prop: "vsPosition",
          label: "同岗位对比",
          attrs: { minWidth: 130, align: "center" },
          slot: true
        }
      ]
    };
  },
  computed: {
    /** 当前筛选后的列表 */
    cpFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const person = (this.searchForm.person || "").trim().toLowerCase();
      return this.allData.filter(row => {
        const matchDept =
          !this.searchForm.dept || row.dept === this.searchForm.dept;
        const matchPos =
          !this.searchForm.position ||
          row.position === this.searchForm.position;
        const matchPeriod =
          !this.searchForm.period || row.period === this.searchForm.period;
        const matchGrade =
          !this.searchForm.grade || row.grade === this.searchForm.grade;
        const matchPerson =
          !person || (row.name || "").toLowerCase().includes(person);
        const matchKw =
          !kw ||
          [row.name, row.dept, row.position].some(v =>
            String(v || "")
              .toLowerCase()
              .includes(kw)
          );
        return (
          matchDept &&
          matchPos &&
          matchPeriod &&
          matchGrade &&
          matchPerson &&
          matchKw
        );
      });
    },
    /** 统计卡片 */
    statCards() {
      const list = this.cpFilteredList;
      const total = list.length;
      const avg =
        total > 0
          ? Math.round(list.reduce((s, r) => s + r.totalScore, 0) / total)
          : 0;
      const excellent = list.filter(r => r.grade === "优秀").length;
      const warn = list.filter(
        r => r.grade === "待改进" || r.grade === "不合格"
      ).length;
      return [
        {
          key: "total",
          label: "评估人数",
          value: total,
          icon: "el-icon-user",
          iconClass: "is-blue",
          color: "#303133"
        },
        {
          key: "avg",
          label: "平均综合分",
          value: avg,
          icon: "el-icon-data-analysis",
          iconClass: "is-green",
          color: "#409eff"
        },
        {
          key: "excellent",
          label: "优秀人数",
          value: excellent,
          icon: "el-icon-trophy",
          iconClass: "is-gold",
          color: "#67c23a"
        },
        {
          key: "warn",
          label: "待改进/不合格",
          value: warn,
          icon: "el-icon-warning",
          iconClass: "is-warn",
          color: "#f56c6c"
        }
      ];
    }
  },
  mounted() {
    this.allData = MOCK_EVAL_RESULT_LIST.map(item => ({ ...item }));
    this.handleSearch();
    this.$nextTick(() => {
      this.initSummaryTrendChart();
    });
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    if (this.summaryTrendChart) {
      this.summaryTrendChart.dispose();
    }
  },
  methods: {
    getGradeTagStyle,
    handleFilterChange() {
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    getFilteredList() {
      return this.cpFilteredList;
    },
    handleSearch() {
      this.tableLoading = true;
      const list = this.getFilteredList();
      this.pageProps.total = list.length;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.tableData = list.slice(start, start + this.pageProps.pageSize);
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    handleExport() {
      this.$message.info("导出功能待开发");
    },
    handleViewDetail(row) {
      if (!row || !row.id) {
        return;
      }
      this.$router.push({
        name: "PhEhsDutyEvaluationScoreDetail",
        params: { id: String(row.id) }
      });
    },
    handleViewTrend(row) {
      this.$refs.detailDialog.open(row);
    },
    initSummaryTrendChart() {
      const dom = this.$refs.summaryTrendChart;
      if (!dom) {
        return;
      }
      this.summaryTrendChart = echarts.init(dom);
      const data = MOCK_TREND_SUMMARY;
      this.summaryTrendChart.setOption({
        color: ["#409eff", "#67c23a"],
        tooltip: { trigger: "axis" },
        legend: { data: ["全员平均分", "优秀线(90)"], bottom: 0 },
        grid: { left: 48, right: 24, top: 24, bottom: 40 },
        xAxis: {
          type: "category",
          data: data.map(d => d.label),
          axisLine: { lineStyle: { color: "#dcdfe6" } }
        },
        yAxis: {
          type: "value",
          min: 0,
          max: 100,
          splitLine: { lineStyle: { color: "#ebeef5" } }
        },
        series: [
          {
            name: "全员平均分",
            type: "line",
            smooth: true,
            data: data.map(d => d.avgScore),
            areaStyle: { color: "rgba(64, 158, 255, 0.12)" }
          },
          {
            name: "优秀线(90)",
            type: "line",
            data: data.map(() => 90),
            lineStyle: { type: "dashed", color: "#67c23a" },
            symbol: "none"
          }
        ]
      });
    },
    handleResize() {
      if (this.summaryTrendChart) {
        this.summaryTrendChart.resize();
      }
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
      return "";
    },
    getCompareIcon(rate) {
      if (rate > 0) {
        return "el-icon-top";
      }
      if (rate < 0) {
        return "el-icon-bottom";
      }
      return "";
    }
  }
};
</script>

<style lang="scss" scoped>
.duty-eval-result-page {
  ::v-deep .page-card__content {
    padding-top: 16px;
    background: #f5f8fc;
  }

  .m-page-head {
    margin-bottom: 16px;
  }

  .m-breadcrumb {
    font-size: 13px;
    color: #909399;
    margin-bottom: 10px;
  }

  .m-slant-tabs {
    display: flex;
    gap: 0;

    &__item {
      position: relative;
      height: 40px;
      padding: 0 28px 0 20px;
      border: none;
      outline: none;
      cursor: default;
      font-size: 14px;
      color: #606266;
      background: #e8eef5;
      clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%);
      margin-right: -8px;

      &.is-active {
        color: #fff;
        font-weight: 500;
        background: #409eff;
        z-index: 1;
      }
    }
  }

  .m-stat-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
  }

  .m-stat-card {
    flex: 1;
    min-width: 180px;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 18px;
    background: #fff;
    border-radius: 8px;
    border: 1px solid #e8eef5;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

    &__icon {
      width: 44px;
      height: 44px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      color: #fff;

      &.is-blue {
        background: linear-gradient(135deg, #409eff, #66b1ff);
      }
      &.is-green {
        background: linear-gradient(135deg, #67c23a, #85ce61);
      }
      &.is-gold {
        background: linear-gradient(135deg, #e6a23c, #f0c78a);
      }
      &.is-warn {
        background: linear-gradient(135deg, #f56c6c, #f89898);
      }
    }

    &__label {
      font-size: 13px;
      color: #909399;
      margin-bottom: 4px;
    }

    &__value {
      font-size: 22px;
      font-weight: 600;
      line-height: 1.2;
    }
  }

  .m-chart-panel {
    background: #fff;
    border-radius: 8px;
    border: 1px solid #e8eef5;
    margin-bottom: 16px;
    padding: 0 16px 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

    &__header {
      display: flex;
      align-items: baseline;
      gap: 12px;
      padding: 12px 0 8px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
    }

    &__sub {
      font-size: 12px;
      font-weight: normal;
      color: #909399;
    }
  }

  .m-summary-chart {
    height: 240px;
    width: 100%;
  }

  .m-search-wrap {
    width: 100%;
  }

  .m-search-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    margin-bottom: 10px;

    &--second {
      margin-bottom: 0;
      justify-content: space-between;
    }
  }

  .u-search-label {
    margin: 0 6px 0 12px;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;

    &:first-child {
      margin-left: 0;
    }
  }

  .f-filter-select {
    width: 130px;

    &--wide {
      width: 140px;
    }
  }

  .f-person-input {
    width: 120px;
  }

  .f-keyword-input {
    width: 280px;
  }

  .f-search-actions {
    margin-left: auto;
  }

  .u-score-num {
    font-size: 15px;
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
    font-size: 13px;
    font-weight: 500;
  }

  .u-compare-down {
    color: #f56c6c;
    font-size: 13px;
    font-weight: 500;
  }

  ::v-deep .el-table {
    th {
      background: #eef3f9 !important;
      font-weight: 600;
      color: #303133;
    }

    &--striped .el-table__body tr.el-table__row--striped td {
      background: #fafbfc;
    }
  }
}
</style>
