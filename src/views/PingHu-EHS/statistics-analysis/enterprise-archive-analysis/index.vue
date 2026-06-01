<template>
  <page-card border class="enterprise-archive-analysis-page">
    <!-- 筛选 -->
    <div class="m-filter-panel">
      <div class="m-filter-panel__item">
        <span class="u-label">企业类型：</span>
        <el-select
          v-model="searchForm.enterpriseType"
          placeholder="请选择"
          clearable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in enterpriseTypeOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div class="m-filter-panel__item">
        <span class="u-label">租赁区域：</span>
        <el-select
          v-model="searchForm.leaseArea"
          placeholder="请选择"
          clearable
          filterable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in leaseAreaOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div class="m-filter-panel__item">
        <span class="u-label">安全态势：</span>
        <el-select
          v-model="searchForm.postureLevel"
          placeholder="请选择"
          clearable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in postureLevelOptions"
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
        导出分析报表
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
      <!-- 企业基础数据 -->
      <el-tab-pane label="企业基础数据" name="basic">
        <div class="m-kpi-row">
          <div
            v-for="card in basicKpiCards"
            :key="card.key"
            class="m-kpi-card"
            :class="`m-kpi-card--${card.theme}`"
          >
            <div class="m-kpi-card__value">{{ card.value }}</div>
            <div class="m-kpi-card__label">{{ card.label }}</div>
          </div>
        </div>
        <el-row :gutter="16">
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">企业类型分布</div>
              <div
                ref="typePieChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">租赁区域分布</div>
              <div
                ref="areaBarChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
        </el-row>
      </el-tab-pane>

      <!-- 安全信息分析 -->
      <el-tab-pane label="安全信息分析" name="safety">
        <div class="m-safety-indicators">
          <div
            v-for="item in safetyInfoStat.indicators"
            :key="item.name"
            class="m-safety-indicator"
          >
            <div
              class="m-safety-indicator__value"
              :class="getRateClass(item.value)"
            >
              {{ item.value }}%
            </div>
            <div class="m-safety-indicator__label">{{ item.name }}</div>
            <el-progress
              :percentage="item.value"
              :color="getProgressColor(item.value)"
              :show-text="false"
              :stroke-width="6"
            />
          </div>
        </div>
        <div class="m-chart-box">
          <div class="m-chart-box__title">安全信息指标对比</div>
          <div
            ref="safetyRadarChart"
            class="m-chart-box__body m-chart-box__body--md"
          />
        </div>
        <div class="m-table-wrap">
          <el-table
            ref="safetyTable"
            :data="filteredEnterpriseList"
            border
            stripe
            size="small"
            :row-class-name="getWeakRowClass"
          >
            <el-table-column
              prop="enterpriseName"
              label="承租方"
              min-width="200"
              show-overflow-tooltip
            />
            <el-table-column label="协议签订" min-width="90" align="center">
              <template slot-scope="scope">
                <el-tag
                  :type="scope.row.agreementSigned ? 'success' : 'danger'"
                  size="mini"
                >
                  {{ scope.row.agreementSigned ? "已签订" : "未签订" }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column
              label="管理人员达标"
              min-width="110"
              align="center"
            >
              <template slot-scope="scope">
                <el-tag
                  :type="scope.row.managerCompliant ? 'success' : 'warning'"
                  size="mini"
                >
                  {{ scope.row.managerCompliant ? "达标" : "未达标" }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="许可证有效" min-width="100" align="center">
              <template slot-scope="scope">
                <el-tag
                  :type="scope.row.licenseValid ? 'success' : 'danger'"
                  size="mini"
                >
                  {{ scope.row.licenseValid ? "有效" : "无效" }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column
              label="特种设备登记率"
              min-width="130"
              align="center"
            >
              <template slot-scope="scope">
                <span :class="getRateClass(scope.row.equipmentRegistered)">
                  {{ scope.row.equipmentRegistered }}%
                </span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100" align="center">
              <template slot-scope="scope">
                <el-button type="text" @click="openEnterpriseDetail(scope.row)"
                  >查看详情</el-button
                >
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 安全态势汇总 -->
      <el-tab-pane label="安全态势汇总" name="posture">
        <div class="m-kpi-row">
          <div class="m-kpi-card m-kpi-card--primary">
            <div class="m-kpi-card__value">{{ overview.avgSafetyScore }}</div>
            <div class="m-kpi-card__label">整体安全态势评分均值</div>
          </div>
          <div class="m-kpi-card m-kpi-card--warn">
            <div class="m-kpi-card__value">
              {{ overview.weakEnterpriseCount }}
            </div>
            <div class="m-kpi-card__label">基础管理薄弱企业</div>
          </div>
        </div>
        <el-row :gutter="16">
          <el-col :xs="24" :md="10">
            <div class="m-chart-box">
              <div class="m-chart-box__title">安全态势等级分布</div>
              <div
                ref="posturePieChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="14">
            <div class="m-chart-box">
              <div class="m-chart-box__title">整体安全态势评分趋势</div>
              <div
                ref="postureTrendChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
        </el-row>
        <div class="m-table-wrap">
          <el-table
            ref="postureTable"
            :data="filteredEnterpriseList"
            border
            stripe
            size="small"
            :row-class-name="getWeakRowClass"
          >
            <el-table-column
              prop="enterpriseName"
              label="承租方"
              min-width="200"
              show-overflow-tooltip
            />
            <el-table-column
              prop="enterpriseType"
              label="企业类型"
              min-width="100"
            />
            <el-table-column
              prop="leaseArea"
              label="租赁区域"
              min-width="130"
            />
            <el-table-column
              prop="postureLevel"
              label="安全态势"
              min-width="90"
              align="center"
            >
              <template slot-scope="scope">
                <el-tag
                  :type="getPostureTagType(scope.row.postureLevel)"
                  size="mini"
                >
                  {{ scope.row.postureLevel }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="态势评分" min-width="90" align="center">
              <template slot-scope="scope">
                <span :class="getScoreClass(scope.row.safetyScore)">{{
                  scope.row.safetyScore
                }}</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100" align="center">
              <template slot-scope="scope">
                <el-button type="text" @click="openEnterpriseDetail(scope.row)"
                  >查看详情</el-button
                >
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 隐患台账关联 -->
      <el-tab-pane label="隐患台账关联" name="hazard">
        <div class="m-kpi-row">
          <div class="m-kpi-card m-kpi-card--info">
            <div class="m-kpi-card__value">
              {{ overview.hazardRectifyRate }}%
            </div>
            <div class="m-kpi-card__label">园区整体整改率</div>
          </div>
        </div>
        <el-row :gutter="16">
          <el-col :xs="24" :md="14">
            <div class="m-chart-box">
              <div class="m-chart-box__title">各承租方隐患总数对比</div>
              <div
                ref="hazardCountChart"
                class="m-chart-box__body m-chart-box__body--md"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="10">
            <div class="m-chart-box">
              <div class="m-chart-box__title">整改率对比</div>
              <div
                ref="hazardRectifyChart"
                class="m-chart-box__body m-chart-box__body--md"
              />
            </div>
          </el-col>
        </el-row>
        <div class="m-table-wrap">
          <el-table
            ref="hazardTable"
            :data="filteredHazardCompareList"
            border
            stripe
            size="small"
            :row-class-name="getHazardWeakRowClass"
          >
            <el-table-column
              prop="enterpriseName"
              label="承租方"
              min-width="200"
              show-overflow-tooltip
            />
            <el-table-column
              prop="hazardTotal"
              label="隐患总数"
              min-width="90"
              align="center"
            />
            <el-table-column label="整改率(%)" min-width="100" align="center">
              <template slot-scope="scope">
                <span :class="getRateClass(scope.row.rectifyRate)"
                  >{{ scope.row.rectifyRate }}%</span
                >
              </template>
            </el-table-column>
            <el-table-column
              prop="overdueCount"
              label="超期数量"
              min-width="90"
              align="center"
            >
              <template slot-scope="scope">
                <span :class="{ 'u-danger': scope.row.overdueCount > 0 }">{{
                  scope.row.overdueCount
                }}</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100" align="center">
              <template slot-scope="scope">
                <el-button
                  type="text"
                  @click="openEnterpriseDetailByName(scope.row.enterpriseName)"
                >
                  查看详情
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 企业详情钻取 -->
    <space-dialog
      :visible.sync="detailDlgVisible"
      :title="detailDlgTitle"
      width="820px"
      @cancel="detailDlgVisible = false"
    >
      <detail-table
        v-if="currentDetail"
        title="基础信息"
        :data="currentDetail"
        :props="detailBaseProps"
        label-width="150px"
      />
      <detail-table
        v-if="currentDetail"
        title="安全信息"
        :data="currentDetail"
        :props="detailSafetyProps"
        label-width="150px"
        class="m-detail-block"
      />
      <detail-table
        v-if="currentDetail"
        title="隐患台账"
        :data="currentDetail"
        :props="detailHazardProps"
        label-width="150px"
        class="m-detail-block"
      />
      <template #footer>
        <el-button @click="detailDlgVisible = false">关闭</el-button>
        <el-button
          v-if="currentDetail && currentDetail.status === '活跃'"
          type="primary"
          @click="goToProjectDetail"
        >
          前往一企一档
        </el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import * as echarts from "echarts";
import {
  ENTERPRISE_TYPE_OPTIONS,
  LEASE_AREA_OPTIONS,
  POSTURE_LEVEL_OPTIONS,
  ARCHIVE_OVERVIEW,
  TYPE_DISTRIBUTION,
  POSTURE_DISTRIBUTION,
  POSTURE_SCORE_TREND,
  SAFETY_INFO_STAT,
  HAZARD_COMPARE_LIST,
  ALL_ENTERPRISE_LIST,
  ENTERPRISE_ANALYSIS_LIST,
  getEnterpriseDetailById
} from "./mock/enterprise-archive-analysis-mock";

export default {
  name: "PhEhsSaEnterpriseArchiveAnalysis",
  data() {
    return {
      activeTab: "basic",
      enterpriseTypeOptions: ENTERPRISE_TYPE_OPTIONS,
      leaseAreaOptions: LEASE_AREA_OPTIONS,
      postureLevelOptions: POSTURE_LEVEL_OPTIONS,
      searchForm: {
        enterpriseType: "",
        leaseArea: "",
        postureLevel: ""
      },
      exportLoading: false,
      overview: { ...ARCHIVE_OVERVIEW },
      safetyInfoStat: {
        ...SAFETY_INFO_STAT,
        indicators: [...SAFETY_INFO_STAT.indicators]
      },
      enterpriseList: ENTERPRISE_ANALYSIS_LIST.map(item => ({ ...item })),
      allEnterpriseList: ALL_ENTERPRISE_LIST.map(item => ({ ...item })),
      typeDistribution: [...TYPE_DISTRIBUTION],
      postureDistribution: [...POSTURE_DISTRIBUTION],
      hazardCompareList: [...HAZARD_COMPARE_LIST],
      detailDlgVisible: false,
      detailDlgTitle: "",
      currentDetail: null,
      chartInstances: [],
      detailBaseProps: [
        { prop: "enterpriseName", label: "承租方名称" },
        { prop: "enterpriseType", label: "企业类型" },
        { prop: "leaseArea", label: "租赁区域" },
        { prop: "resourceType", label: "资源类型" },
        { prop: "customerNature", label: "客户性质" },
        { prop: "status", label: "经营状态" },
        { prop: "creditCode", label: "统一社会信用代码" },
        { prop: "chargePerson", label: "负责人" },
        { prop: "chargePhone", label: "联系电话" }
      ],
      detailSafetyProps: [
        { prop: "postureLevel", label: "安全态势等级" },
        { prop: "safetyScore", label: "安全态势评分" },
        { prop: "agreementSignedText", label: "安全生产协议" },
        { prop: "managerCompliantText", label: "安全管理人员" },
        { prop: "licenseValidText", label: "安全生产许可证" },
        { prop: "equipmentRegisteredText", label: "特种设备登记率" }
      ],
      detailHazardProps: [
        { prop: "hazardTotal", label: "隐患总数" },
        { prop: "rectifyRateText", label: "整改率" },
        { prop: "overdueCount", label: "超期未完成" }
      ]
    };
  },
  computed: {
    summaryItems() {
      const o = this.overview;
      return [
        { key: "total", label: "承租方总数", value: o.totalCount },
        { key: "active", label: "活跃企业", value: o.activeCount },
        { key: "terminated", label: "退租企业", value: o.terminatedCount },
        { key: "score", label: "态势评分均值", value: o.avgSafetyScore },
        {
          key: "rectify",
          label: "隐患整改率",
          value: `${o.hazardRectifyRate}%`
        },
        {
          key: "weak",
          label: "薄弱企业",
          value: o.weakEnterpriseCount,
          danger: true
        }
      ];
    },
    basicKpiCards() {
      const o = this.overview;
      return [
        {
          key: "total",
          label: "承租方总数",
          value: o.totalCount,
          theme: "primary"
        },
        {
          key: "active",
          label: "活跃企业数",
          value: o.activeCount,
          theme: "success"
        },
        {
          key: "terminated",
          label: "退租企业数",
          value: o.terminatedCount,
          theme: "warn"
        }
      ];
    },
    filteredEnterpriseList() {
      return this.filterList(this.enterpriseList);
    },
    filteredHazardCompareList() {
      const names = this.filterList(this.enterpriseList).map(
        item => item.enterpriseName
      );
      return this.hazardCompareList.filter(item =>
        names.includes(item.enterpriseName)
      );
    },
    areaDistribution() {
      const map = {};
      this.filteredEnterpriseList.forEach(item => {
        map[item.leaseArea] = (map[item.leaseArea] || 0) + 1;
      });
      return Object.keys(map).map(name => ({ name, value: map[name] }));
    },
    filteredTypeDistribution() {
      const types = ["制造业", "仓储物流", "化工生产", "其他服务业"];
      return types.map(name => ({
        name,
        value: this.filteredEnterpriseList.filter(
          e => e.enterpriseType === name
        ).length
      }));
    },
    filteredAllEnterpriseList() {
      return this.filterList(this.allEnterpriseList);
    },
    filteredPostureDistribution() {
      const levels = ["优秀", "良好", "一般", "较差", "高风险"];
      return levels.map(name => ({
        name,
        value: this.filteredAllEnterpriseList.filter(
          e => e.postureLevel === name
        ).length
      }));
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
    filterList(list) {
      const { enterpriseType, leaseArea, postureLevel } = this.searchForm;
      return list.filter(item => {
        const matchType =
          !enterpriseType || item.enterpriseType === enterpriseType;
        const matchArea = !leaseArea || item.leaseArea === leaseArea;
        const matchPosture =
          !postureLevel || item.postureLevel === postureLevel;
        return matchType && matchArea && matchPosture;
      });
    },
    handleFilterChange() {
      this.$nextTick(() => {
        this.initCharts();
        this.layoutTables();
      });
    },
    handleExport() {
      this.exportLoading = true;
      setTimeout(() => {
        this.exportLoading = false;
        this.$message.success("一企一档分析报表导出成功（演示）");
      }, 800);
    },
    getWeakRowClass({ row }) {
      return row.isWeak ? "u-weak-row" : "";
    },
    getHazardWeakRowClass({ row }) {
      return row.overdueCount > 0 || row.rectifyRate < 80 ? "u-weak-row" : "";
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
    getPostureTagType(level) {
      const map = {
        优秀: "success",
        良好: "success",
        一般: "info",
        较差: "warning",
        高风险: "danger"
      };
      return map[level] || "info";
    },
    getProgressColor(val) {
      if (val >= 90) {
        return "#67c23a";
      }
      if (val >= 80) {
        return "#409eff";
      }
      if (val >= 70) {
        return "#e6a23c";
      }
      return "#f56c6c";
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
    layoutTables() {
      ["safetyTable", "postureTable", "hazardTable"].forEach(refName => {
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
      if (tab === "basic") {
        this.initTypePieChart();
        this.initAreaBarChart();
      } else if (tab === "safety") {
        this.initSafetyRadarChart();
      } else if (tab === "posture") {
        this.initPosturePieChart();
        this.initPostureTrendChart();
      } else if (tab === "hazard") {
        this.initHazardCountChart();
        this.initHazardRectifyChart();
      }
      this.handleResize();
    },
    initTypePieChart() {
      const dom = this.getChartDom("typePieChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#409eff", "#67c23a", "#e6a23c", "#909399"],
        tooltip: { trigger: "item" },
        legend: { bottom: 0 },
        series: [
          {
            type: "pie",
            radius: "65%",
            data: this.filteredTypeDistribution.filter(i => i.value > 0)
          }
        ]
      });
      this.pushChart(chart);
    },
    initAreaBarChart() {
      const dom = this.getChartDom("areaBarChart");
      if (!dom) {
        return;
      }
      const data = this.areaDistribution;
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 100, right: 30, bottom: 30, top: 20 },
        xAxis: { type: "value", minInterval: 1 },
        yAxis: { type: "category", data: data.map(i => i.name), inverse: true },
        series: [
          {
            type: "bar",
            data: data.map(i => i.value),
            itemStyle: { color: "#409eff" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initSafetyRadarChart() {
      const dom = this.getChartDom("safetyRadarChart");
      if (!dom) {
        return;
      }
      const indicators = this.safetyInfoStat.indicators;
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: {},
        radar: {
          indicator: indicators.map(i => ({
            name: i.name.replace(/率|有效性/g, ""),
            max: 100
          })),
          radius: "60%"
        },
        series: [
          {
            type: "radar",
            data: [{ value: indicators.map(i => i.value), name: "园区均值" }]
          }
        ]
      });
      this.pushChart(chart);
    },
    initPosturePieChart() {
      const dom = this.getChartDom("posturePieChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#67c23a", "#95d475", "#409eff", "#e6a23c", "#f56c6c"],
        tooltip: { trigger: "item" },
        legend: { bottom: 0 },
        series: [
          {
            type: "pie",
            radius: ["40%", "65%"],
            data: this.filteredPostureDistribution.filter(i => i.value > 0)
          }
        ]
      });
      this.pushChart(chart);
    },
    initPostureTrendChart() {
      const dom = this.getChartDom("postureTrendChart");
      if (!dom) {
        return;
      }
      const data = POSTURE_SCORE_TREND;
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 40, top: 30 },
        xAxis: { type: "category", data: data.xAxis },
        yAxis: { type: "value", min: 60, max: 100 },
        series: [
          {
            type: "line",
            smooth: true,
            data: data.avgScore,
            areaStyle: { opacity: 0.12 },
            itemStyle: { color: "#409eff" },
            label: { show: true, position: "top" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initHazardCountChart() {
      const dom = this.getChartDom("hazardCountChart");
      if (!dom) {
        return;
      }
      const list = this.filteredHazardCompareList.slice(0, 8);
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 60, top: 30 },
        xAxis: {
          type: "category",
          data: list.map(i =>
            i.enterpriseName.replace(/有限公司|经营部|服务部/g, "")
          ),
          axisLabel: { rotate: 20, fontSize: 11 }
        },
        yAxis: { type: "value", minInterval: 1 },
        series: [
          {
            type: "bar",
            data: list.map(i => i.hazardTotal),
            itemStyle: { color: "#e6a23c" }
          }
        ]
      });
      this.pushChart(chart);
    },
    initHazardRectifyChart() {
      const dom = this.getChartDom("hazardRectifyChart");
      if (!dom) {
        return;
      }
      const list = this.filteredHazardCompareList.slice(0, 8);
      const chart = echarts.init(dom);
      chart.setOption({
        tooltip: { trigger: "axis" },
        grid: { left: 50, right: 20, bottom: 60, top: 30 },
        xAxis: {
          type: "category",
          data: list.map(i =>
            i.enterpriseName.replace(/有限公司|经营部|服务部/g, "")
          ),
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
              color: p => (p.value < 85 ? "#f56c6c" : "#67c23a")
            }
          }
        ]
      });
      this.pushChart(chart);
    },
    formatDetailRow(detail) {
      return {
        ...detail,
        agreementSignedText: detail.agreementSigned ? "已签订" : "未签订",
        managerCompliantText: detail.managerCompliant ? "配备达标" : "未达标",
        licenseValidText: detail.licenseValid ? "有效" : "无效/缺失",
        equipmentRegisteredText: `${detail.equipmentRegistered}%`,
        rectifyRateText: `${detail.rectifyRate}%`
      };
    },
    openEnterpriseDetail(row) {
      const detail = getEnterpriseDetailById(row.id);
      if (!detail) {
        this.$message.warning("未找到企业详情");
        return;
      }
      this.currentDetail = this.formatDetailRow(detail);
      this.detailDlgTitle = `${detail.enterpriseName} - 档案详情`;
      this.detailDlgVisible = true;
    },
    openEnterpriseDetailByName(name) {
      const row = this.allEnterpriseList.find(
        item => item.enterpriseName === name
      );
      if (row) {
        this.openEnterpriseDetail(row);
      }
    },
    goToProjectDetail() {
      if (!this.currentDetail) {
        return;
      }
      this.detailDlgVisible = false;
      this.$router.push({
        name: "PingHuEhsEaTenantProjectDetail",
        params: { id: String(this.currentDetail.id) }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.enterprise-archive-analysis-page {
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

  .m-safety-indicators {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
    margin-bottom: 16px;
  }

  .m-safety-indicator {
    padding: 16px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &__value {
      font-size: 28px;
      font-weight: 600;
      color: #303133;
    }

    &__label {
      margin: 8px 0 12px;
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
    }
  }

  .m-table-wrap {
    width: 100%;
    margin-bottom: 16px;

    ::v-deep .el-table {
      width: 100% !important;
    }
  }

  .m-detail-block {
    margin-top: 16px;
  }

  .u-warn {
    color: #e6a23c;
    font-weight: 600;
  }

  .u-danger {
    color: #f56c6c;
    font-weight: 600;
  }

  ::v-deep .u-weak-row {
    background: #fff5f5 !important;
  }
}
</style>
