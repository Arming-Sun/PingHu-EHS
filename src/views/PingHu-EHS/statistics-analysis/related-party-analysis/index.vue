<template>
  <page-card border class="related-party-analysis-page">
    <!-- 全局筛选 -->
    <div class="m-filter-panel">
      <div class="m-filter-panel__item">
        <span class="u-label">单位：</span>
        <el-select
          v-model="searchForm.unitId"
          placeholder="请选择单位"
          clearable
          filterable
          size="small"
          class="u-select"
          @change="handleFilterChange"
        >
          <el-option
            v-for="item in unitOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div class="m-filter-panel__item">
        <span class="u-label">作业类型：</span>
        <el-select
          v-model="searchForm.workType"
          placeholder="请选择"
          clearable
          size="small"
          class="u-select"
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
          value-format="yyyy-MM-dd"
          class="u-date-range"
          @change="handleDateRangeChange"
        />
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

    <!-- 综合概览 -->
    <div class="m-summary-strip">
      <div
        v-for="item in summaryStripItems"
        :key="item.key"
        class="m-summary-strip__item"
        :class="{ 'is-warn': item.warn }"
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
      <!-- 外委单位统计 -->
      <el-tab-pane label="外委单位统计" name="unit">
        <div class="m-kpi-row">
          <div
            v-for="card in unitKpiCards"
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
              <div class="m-chart-box__title">在管状态分布</div>
              <div ref="unitStatusChart" class="m-chart-box__body" />
            </div>
          </el-col>
          <el-col :xs="24" :md="12">
            <div class="m-chart-box">
              <div class="m-chart-box__title">单位类型 / 作业类型分布</div>
              <div ref="unitTypeChart" class="m-chart-box__body" />
            </div>
          </el-col>
        </el-row>
      </el-tab-pane>

      <!-- 资质证照分析 -->
      <el-tab-pane label="资质证照分析" name="cert">
        <div class="m-kpi-row">
          <div
            v-for="card in certKpiCards"
            :key="card.key"
            class="m-kpi-card"
            :class="`m-kpi-card--${card.theme}`"
          >
            <div class="m-kpi-card__value">{{ card.value }}</div>
            <div class="m-kpi-card__label">{{ card.label }}</div>
          </div>
        </div>
        <el-table
          :data="filteredCertUnitList"
          border
          stripe
          size="small"
          :row-class-name="getHighRiskRowClass"
        >
          <el-table-column
            prop="unitName"
            label="单位名称"
            min-width="220"
            show-overflow-tooltip
          />
          <el-table-column
            prop="certTotal"
            label="证照总数"
            width="100"
            align="center"
          />
          <el-table-column
            prop="expiring"
            label="即将到期"
            width="100"
            align="center"
          >
            <template slot-scope="scope">
              <span :class="{ 'u-warn': scope.row.expiring > 0 }">{{
                scope.row.expiring
              }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="expired"
            label="已过期"
            width="90"
            align="center"
          >
            <template slot-scope="scope">
              <span :class="{ 'u-danger': scope.row.expired > 0 }">{{
                scope.row.expired
              }}</span>
            </template>
          </el-table-column>
          <el-table-column label="合规率(%)" width="110" align="center">
            <template slot-scope="scope">
              <span :class="getComplianceClass(scope.row.complianceRate)">
                {{ scope.row.complianceRate }}%
              </span>
            </template>
          </el-table-column>
          <el-table-column label="风险标识" width="100" align="center">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.isHighRisk" type="danger" size="mini"
                >高风险</el-tag
              >
              <el-tag v-else type="success" size="mini">正常</el-tag>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <!-- 人员管理分析 -->
      <el-tab-pane label="人员管理分析" name="personnel">
        <div class="m-kpi-row">
          <div
            v-for="card in personnelKpiCards"
            :key="card.key"
            class="m-kpi-card"
            :class="`m-kpi-card--${card.theme}`"
          >
            <div class="m-kpi-card__value">{{ card.value }}</div>
            <div class="m-kpi-card__label">{{ card.label }}</div>
          </div>
        </div>
        <el-table :data="filteredPersonnelList" border stripe size="small">
          <el-table-column
            prop="unitName"
            label="单位名称"
            min-width="220"
            show-overflow-tooltip
          />
          <el-table-column
            prop="personCount"
            label="作业人员数"
            width="110"
            align="center"
          />
          <el-table-column label="持证率(%)" width="100" align="center">
            <template slot-scope="scope">{{ scope.row.certRate }}%</template>
          </el-table-column>
          <el-table-column
            prop="certExpiring"
            label="证件即将到期"
            width="120"
            align="center"
          >
            <template slot-scope="scope">
              <span :class="{ 'u-warn': scope.row.certExpiring > 0 }">
                {{ scope.row.certExpiring }}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="培训完成率(%)" width="120" align="center">
            <template slot-scope="scope">
              <span :class="getTrainingClass(scope.row.trainingRate)">
                {{ scope.row.trainingRate }}%
              </span>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <!-- 作业违规统计 -->
      <el-tab-pane label="作业违规统计" name="violation">
        <div class="m-kpi-row">
          <div class="m-kpi-card m-kpi-card--danger">
            <div class="m-kpi-card__value">{{ violationStat.total }}</div>
            <div class="m-kpi-card__label">违规总次数</div>
          </div>
        </div>
        <el-row :gutter="16" class="m-violation-row">
          <el-col :xs="24" :md="10">
            <div class="m-chart-box">
              <div class="m-chart-box__title">违规类型分布</div>
              <div
                ref="violationTypeChart"
                class="m-chart-box__body m-chart-box__body--sm"
              />
            </div>
          </el-col>
          <el-col :xs="24" :md="14">
            <el-table
              :data="filteredViolationUnitList"
              border
              stripe
              size="small"
              :row-class-name="getHighRiskRowClass"
            >
              <el-table-column
                prop="unitName"
                label="单位名称"
                min-width="180"
                show-overflow-tooltip
              />
              <el-table-column
                prop="violationCount"
                label="违规次数"
                width="90"
                align="center"
              >
                <template slot-scope="scope">
                  <span class="u-danger u-bold">{{
                    scope.row.violationCount
                  }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="noCert"
                label="无证作业"
                width="90"
                align="center"
              />
              <el-table-column
                prop="outOfScope"
                label="超范围"
                width="80"
                align="center"
              />
              <el-table-column
                prop="measureFail"
                label="措施未落实"
                width="100"
                align="center"
              />
              <el-table-column label="操作" width="100" fixed="right">
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    @click="openViolationDetail(scope.row)"
                  >
                    钻取明细
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
      </el-tab-pane>

      <!-- 隐患关联分析 -->
      <el-tab-pane label="隐患关联分析" name="hazard">
        <div class="m-kpi-row">
          <div
            v-for="card in hazardKpiCards"
            :key="card.key"
            class="m-kpi-card"
            :class="`m-kpi-card--${card.theme}`"
          >
            <div class="m-kpi-card__value">{{ card.value }}</div>
            <div class="m-kpi-card__label">{{ card.label }}</div>
          </div>
        </div>
        <el-table
          :data="filteredHazardUnitList"
          border
          stripe
          size="small"
          :row-class-name="getHighRiskRowClass"
        >
          <el-table-column
            prop="unitName"
            label="单位名称"
            min-width="200"
            show-overflow-tooltip
          />
          <el-table-column
            prop="hazardCount"
            label="关联隐患数"
            width="110"
            align="center"
          />
          <el-table-column
            prop="rectifiedCount"
            label="已整改"
            width="90"
            align="center"
          />
          <el-table-column label="整改率(%)" width="100" align="center">
            <template slot-scope="scope">
              <span :class="getRectifyClass(scope.row.rectifiedRate)">
                {{ scope.row.rectifiedRate }}%
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="overdueCount"
            label="超期数"
            width="80"
            align="center"
          >
            <template slot-scope="scope">
              <span :class="{ 'u-danger': scope.row.overdueCount > 0 }">
                {{ scope.row.overdueCount }}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="超期率(%)" width="100" align="center">
            <template slot-scope="scope">{{ scope.row.overdueRate }}%</template>
          </el-table-column>
          <el-table-column label="操作" width="100" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" @click="openHazardDetail(scope.row)">
                钻取明细
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
    </el-tabs>

    <!-- 违规明细弹窗 -->
    <space-dialog
      :visible.sync="violationDlgVisible"
      :title="violationDlgTitle"
      width="780px"
      @cancel="violationDlgVisible = false"
    >
      <el-table
        :data="violationDetailList"
        border
        stripe
        size="small"
        max-height="400"
      >
        <el-table-column prop="violationType" label="违规类型" width="130" />
        <el-table-column prop="workType" label="作业类型" width="100" />
        <el-table-column prop="occurTime" label="发生时间" width="160" />
        <el-table-column
          prop="description"
          label="违规描述"
          min-width="200"
          show-overflow-tooltip
        />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template slot-scope="scope">
            <el-tag
              :type="scope.row.status === '已处理' ? 'success' : 'warning'"
              size="mini"
            >
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="violationDlgVisible = false">关闭</el-button>
      </template>
    </space-dialog>

    <!-- 隐患明细弹窗 -->
    <space-dialog
      :visible.sync="hazardDlgVisible"
      :title="hazardDlgTitle"
      width="780px"
      @cancel="hazardDlgVisible = false"
    >
      <el-table
        :data="hazardDetailList"
        border
        stripe
        size="small"
        max-height="400"
      >
        <el-table-column
          prop="hazardDesc"
          label="隐患描述"
          min-width="200"
          show-overflow-tooltip
        />
        <el-table-column prop="hazardLevel" label="隐患等级" width="100" />
        <el-table-column prop="findTime" label="发现时间" width="120" />
        <el-table-column
          prop="rectifyStatus"
          label="整改状态"
          width="100"
          align="center"
        >
          <template slot-scope="scope">
            <el-tag
              :type="
                scope.row.rectifyStatus === '已整改' ? 'success' : 'warning'
              "
              size="mini"
            >
              {{ scope.row.rectifyStatus }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="是否超期" width="90" align="center">
          <template slot-scope="scope">
            <span :class="{ 'u-danger': scope.row.overdue }">
              {{ scope.row.overdue ? "是" : "否" }}
            </span>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="hazardDlgVisible = false">关闭</el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import * as echarts from "echarts";
import {
  UNIT_OPTIONS,
  WORK_TYPE_OPTIONS,
  DATE_QUICK_OPTIONS,
  UNIT_STAT,
  CERT_STAT,
  PERSONNEL_STAT,
  VIOLATION_STAT,
  HAZARD_STAT
} from "./mock/related-party-analysis-mock";

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default {
  name: "PhEhsSaRelatedPartyAnalysis",
  data() {
    return {
      activeTab: "unit",
      unitOptions: UNIT_OPTIONS,
      workTypeOptions: WORK_TYPE_OPTIONS,
      dateQuickOptions: DATE_QUICK_OPTIONS,
      dateQuick: "30",
      dateRange: [],
      searchForm: { unitId: "", workType: "" },
      exportLoading: false,
      unitStat: { ...UNIT_STAT },
      certStat: { ...CERT_STAT },
      personnelStat: { ...PERSONNEL_STAT },
      violationStat: { ...VIOLATION_STAT },
      hazardStat: { ...HAZARD_STAT },
      violationDlgVisible: false,
      violationDlgTitle: "",
      violationDetailList: [],
      hazardDlgVisible: false,
      hazardDlgTitle: "",
      hazardDetailList: [],
      chartInstances: []
    };
  },
  computed: {
    /**
     * 顶部综合指标条
     */
    summaryStripItems() {
      return [
        { key: "unit", label: "外委单位总数", value: this.unitStat.total },
        {
          key: "cert",
          label: "证照即将到期",
          value: this.certStat.expiring,
          warn: true
        },
        {
          key: "expired",
          label: "证照已过期",
          value: this.certStat.expired,
          warn: true
        },
        { key: "person", label: "作业人员", value: this.personnelStat.total },
        {
          key: "violation",
          label: "作业违规",
          value: this.violationStat.total,
          warn: true
        },
        {
          key: "hazard",
          label: "关联隐患",
          value: this.hazardStat.total,
          warn: true
        }
      ];
    },
    unitKpiCards() {
      const s = this.unitStat;
      return [
        {
          key: "total",
          label: "外委单位总数",
          value: s.total,
          theme: "primary"
        },
        { key: "in", label: "在管", value: s.inManage, theme: "success" },
        {
          key: "expired",
          label: "合同到期",
          value: s.contractExpired,
          theme: "warn"
        },
        { key: "exit", label: "退场", value: s.exited, theme: "default" }
      ];
    },
    certKpiCards() {
      const s = this.certStat;
      return [
        { key: "total", label: "证照总数", value: s.total, theme: "primary" },
        {
          key: "expiring",
          label: "即将到期",
          value: s.expiring,
          theme: "warn"
        },
        { key: "expired", label: "已过期", value: s.expired, theme: "danger" }
      ];
    },
    personnelKpiCards() {
      const s = this.personnelStat;
      return [
        {
          key: "total",
          label: "作业人员总数",
          value: s.total,
          theme: "primary"
        },
        {
          key: "cert",
          label: "持证率",
          value: `${s.certRate}%`,
          theme: "success"
        },
        {
          key: "expiring",
          label: "证件即将到期",
          value: s.certExpiring,
          theme: "warn"
        },
        {
          key: "train",
          label: "培训完成率",
          value: `${s.trainingRate}%`,
          theme: "info"
        }
      ];
    },
    hazardKpiCards() {
      const s = this.hazardStat;
      return [
        { key: "total", label: "关联隐患数", value: s.total, theme: "primary" },
        {
          key: "rate",
          label: "整改率",
          value: `${s.rectifiedRate}%`,
          theme: "success"
        },
        {
          key: "overdue",
          label: "超期率",
          value: `${s.overdueRate}%`,
          theme: "danger"
        }
      ];
    },
    filteredCertUnitList() {
      return this.filterByUnit(this.certStat.unitList);
    },
    filteredPersonnelList() {
      return this.filterByUnitName(this.personnelStat.unitList);
    },
    filteredViolationUnitList() {
      return this.filterByUnit(this.violationStat.unitList);
    },
    filteredHazardUnitList() {
      return this.filterByUnit(this.hazardStat.unitList);
    }
  },
  mounted() {
    this.initDateRange();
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
    initDateRange() {
      const end = new Date();
      const start = new Date();
      start.setDate(start.getDate() - 29);
      this.dateRange = [formatDate(start), formatDate(end)];
    },
    filterByUnit(list) {
      if (!this.searchForm.unitId) {
        return list;
      }
      return list.filter(row => row.unitId === this.searchForm.unitId);
    },
    filterByUnitName(list) {
      if (!this.searchForm.unitId) {
        return list;
      }
      const unit = this.unitOptions.find(
        u => u.value === this.searchForm.unitId
      );
      if (!unit || !unit.label) {
        return list;
      }
      return list.filter(row => row.unitName === unit.label);
    },
    getHighRiskRowClass({ row }) {
      return row.isHighRisk ? "u-high-risk-row" : "";
    },
    getComplianceClass(rate) {
      if (rate < 90) {
        return "u-danger";
      }
      if (rate < 95) {
        return "u-warn";
      }
      return "";
    },
    getTrainingClass(rate) {
      if (rate < 85) {
        return "u-danger";
      }
      if (rate < 90) {
        return "u-warn";
      }
      return "";
    },
    getRectifyClass(rate) {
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
    handleTabClick() {
      this.$nextTick(() => {
        this.initCharts();
      });
    },
    initCharts() {
      this.disposeCharts();
      if (this.activeTab === "unit") {
        this.initUnitStatusChart();
        this.initUnitTypeChart();
      } else if (this.activeTab === "violation") {
        this.initViolationTypeChart();
      }
      this.handleResize();
    },
    initUnitStatusChart() {
      const dom = this.getChartDom("unitStatusChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      const s = this.unitStat;
      chart.setOption({
        color: ["#67c23a", "#e6a23c", "#909399"],
        tooltip: { trigger: "item" },
        legend: { bottom: 0 },
        series: [
          {
            type: "pie",
            radius: ["40%", "65%"],
            data: [
              { name: "在管", value: s.inManage },
              { name: "合同到期", value: s.contractExpired },
              { name: "退场", value: s.exited }
            ]
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    initUnitTypeChart() {
      const dom = this.getChartDom("unitTypeChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      const workTypes = this.unitStat.byWorkType;
      chart.setOption({
        color: ["#409eff"],
        tooltip: { trigger: "axis" },
        grid: { left: 48, right: 24, top: 24, bottom: 32 },
        xAxis: {
          type: "category",
          data: workTypes.map(item => item.name),
          axisLabel: { fontSize: 11, rotate: workTypes.length > 4 ? 20 : 0 }
        },
        yAxis: { type: "value", splitLine: { lineStyle: { type: "dashed" } } },
        series: [
          {
            type: "bar",
            barWidth: 32,
            data: workTypes.map(item => item.value),
            itemStyle: { borderRadius: [4, 4, 0, 0] }
          }
        ]
      });
      this.chartInstances.push(chart);
    },
    initViolationTypeChart() {
      const dom = this.getChartDom("violationTypeChart");
      if (!dom) {
        return;
      }
      const chart = echarts.init(dom);
      chart.setOption({
        color: ["#f56c6c", "#e6a23c", "#409eff", "#909399", "#67c23a"],
        tooltip: { trigger: "item" },
        series: [
          {
            type: "pie",
            radius: "65%",
            center: ["50%", "50%"],
            data: this.violationStat.byType,
            label: { formatter: "{b}\n{c}" }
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
    handleDateQuickChange(days) {
      const end = new Date();
      const start = new Date();
      const n = parseInt(days, 10) || 7;
      start.setDate(start.getDate() - (n - 1));
      this.dateRange = [formatDate(start), formatDate(end)];
      this.handleFilterChange();
    },
    handleDateRangeChange() {
      if (this.dateRange && this.dateRange.length === 2) {
        this.dateQuick = "";
      }
      this.handleFilterChange();
    },
    handleExport() {
      if (this.exportLoading) {
        return;
      }
      this.exportLoading = true;
      setTimeout(() => {
        this.exportLoading = false;
        this.$message.success("相关方分析报告导出成功（mock）");
      }, 600);
    },
    openViolationDetail(row) {
      this.violationDlgTitle = `${row.unitName} - 违规明细`;
      this.violationDetailList = this.violationStat.detailList.filter(
        item => item.unitId === row.unitId
      );
      if (!this.violationDetailList.length) {
        this.violationDetailList = [
          {
            violationType: "暂无明细",
            workType: "--",
            occurTime: "--",
            description: "当前筛选条件下无更多明细记录",
            status: "--"
          }
        ];
      }
      this.violationDlgVisible = true;
    },
    openHazardDetail(row) {
      this.hazardDlgTitle = `${row.unitName} - 隐患明细`;
      this.hazardDetailList = this.hazardStat.detailList.filter(
        item => item.unitId === row.unitId
      );
      if (!this.hazardDetailList.length) {
        this.hazardDetailList = [
          {
            hazardDesc: "暂无明细",
            hazardLevel: "--",
            findTime: "--",
            rectifyStatus: "--",
            overdue: false
          }
        ];
      }
      this.hazardDlgVisible = true;
    }
  }
};
</script>

<style lang="scss" scoped>
.related-party-analysis-page {
  .m-filter-panel {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 20px;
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

    &__export {
      margin-left: auto;
    }

    .u-label {
      font-size: 13px;
      color: #606266;
      margin-right: 8px;
      white-space: nowrap;
    }

    .u-select {
      width: 200px;
    }

    .u-date-range {
      width: 260px;
    }
  }

  .m-summary-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 16px;

    &__item {
      flex: 1;
      min-width: 120px;
      padding: 12px 16px;
      text-align: center;
      background: #fff;
      border: 1px solid #e8eef5;
      border-radius: 4px;

      &.is-warn {
        border-color: #fde2a8;
        background: #fffbf0;

        .m-summary-strip__value {
          color: #e6a23c;
        }
      }
    }

    &__value {
      font-size: 24px;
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
    padding: 16px 18px;
    border-radius: 4px;
    border: 1px solid #e8eef5;
    text-align: center;

    &--primary {
      background: linear-gradient(135deg, #eef5fc 0%, #e3edf8 100%);
    }

    &--success {
      background: linear-gradient(135deg, #f0f9eb 0%, #e1f3d8 100%);
    }

    &--warn {
      background: linear-gradient(135deg, #fff9f0 0%, #ffe7ba 100%);
    }

    &--danger {
      background: linear-gradient(135deg, #fff5f5 0%, #ffeded 100%);
    }

    &--info {
      background: linear-gradient(135deg, #f0f5ff 0%, #d9ecff 100%);
    }

    &--default {
      background: #fafbfc;
    }

    &__value {
      font-size: 28px;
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
    background: #fff;
    border: 1px solid #e8eef5;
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

  .m-violation-row {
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

  .u-bold {
    font-weight: 600;
  }

  ::v-deep .u-high-risk-row {
    background: #fff5f5 !important;
  }
}
</style>
