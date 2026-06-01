<template>
  <page-card border class="risk-control-analysis-page">
    <template #header>
      <div class="m-page-tabs">
        <div
          v-for="tab in mainTabs"
          :key="tab.key"
          :class="['m-page-tab', { 'is-active': mainTab === tab.key }]"
          @click="handleMainTabChange(tab.key)"
        >
          {{ tab.label }}
        </div>
      </div>
    </template>

    <!-- 风险等级情况 -->
    <template v-if="mainTab === 'level'">
      <div class="m-risk-type-toggle">
        <el-radio-group
          v-model="riskCategory"
          size="small"
          @change="handleRiskCategoryChange"
        >
          <el-radio-button
            v-for="item in riskCategoryOptions"
            :key="item.value"
            :label="item.value"
          >
            {{ item.label }}
          </el-radio-button>
        </el-radio-group>
      </div>

      <div class="m-summary-cards">
        <div
          v-for="card in summaryCards"
          :key="card.key"
          class="m-summary-card"
          :class="`m-summary-card--${card.theme}`"
        >
          <div class="m-summary-card__body">
            <div class="m-summary-card__value">{{ card.value }}</div>
            <div class="m-summary-card__label">{{ card.label }}</div>
          </div>
          <i :class="[card.icon, 'm-summary-card__icon']" />
        </div>
      </div>

      <div class="m-filter-bar">
        <span class="u-filter-label">单位名称：</span>
        <el-select
          v-model="searchForm.unitId"
          placeholder="请选择"
          clearable
          filterable
          size="small"
          class="u-filter-select"
          @change="handleUnitChange"
        >
          <el-option
            v-for="item in unitOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <el-button
          class="m-filter-bar__export"
          size="small"
          :loading="exportLoading"
          @click="handleExport"
        >
          导出
        </el-button>
      </div>

      <space-table-page
        v-loading="tableLoading"
        :action="handleSearch"
        :columns="levelTableColumns"
        :table-data="tableData"
        :search-form="searchForm"
        :search-props="searchProps"
        :page-props="pageProps"
        :table-index="false"
        size="small"
      />
    </template>

    <!-- 风险辨识情况 -->
    <template v-else-if="mainTab === 'identification'">
      <div class="m-identification-cards">
        <div
          v-for="card in identificationSummaryCards"
          :key="card.key"
          class="m-identification-card"
        >
          <div class="m-identification-card__body">
            <div class="m-identification-card__value">{{ card.value }}</div>
            <div class="m-identification-card__label">{{ card.label }}</div>
          </div>
          <i :class="[card.icon, 'm-identification-card__icon']" />
        </div>
      </div>

      <div class="m-filter-bar">
        <span class="u-filter-label">单位名称：</span>
        <el-select
          v-model="searchForm.unitId"
          placeholder="请选择"
          clearable
          filterable
          size="small"
          class="u-filter-select"
          @change="handleIdentificationUnitChange"
        >
          <el-option
            v-for="item in unitOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <el-button
          class="m-filter-bar__export"
          size="small"
          :loading="exportLoading"
          @click="handleExport"
        >
          导出
        </el-button>
      </div>

      <space-table-page
        v-loading="tableLoading"
        :action="handleIdentificationSearch"
        :columns="identificationTableColumns"
        :table-data="identificationTableData"
        :search-form="searchForm"
        :search-props="searchProps"
        :page-props="identificationPageProps"
        :table-index="false"
        size="small"
      />
    </template>

    <!-- 风险实时监测情况 -->
    <template v-else-if="mainTab === 'monitoring'">
      <div class="m-monitoring-overview">
        <div
          v-for="card in monitoringSummaryCards"
          :key="card.key"
          class="m-monitoring-card"
          :class="`m-monitoring-card--${card.theme}`"
        >
          <div class="m-monitoring-card__body">
            <div class="m-monitoring-card__value">{{ card.value }}</div>
            <div class="m-monitoring-card__label">{{ card.label }}</div>
          </div>
          <i :class="[card.icon, 'm-monitoring-card__icon']" />
        </div>
      </div>

      <div class="m-monitoring-dimension">
        <div class="m-monitoring-dimension__header">
          <span class="m-monitoring-dimension__title">监测维度统计</span>
          <span class="m-monitoring-dimension__tip"
            >各维度为当前监测触发/预警次数</span
          >
        </div>
        <div class="m-monitoring-dimension__list">
          <div
            v-for="dim in monitoringDimensionStats"
            :key="dim.key"
            class="m-monitoring-dimension__item"
          >
            <i :class="dim.icon" />
            <span class="u-dim-label">{{ dim.label }}</span>
            <span class="u-dim-value" :class="{ 'is-warn': dim.value > 0 }">
              {{ dim.value }}
            </span>
          </div>
        </div>
      </div>

      <div class="m-filter-bar">
        <span class="u-filter-label">单位名称：</span>
        <el-select
          v-model="searchForm.unitId"
          placeholder="请选择"
          clearable
          filterable
          size="small"
          class="u-filter-select"
          @change="handleMonitoringUnitChange"
        >
          <el-option
            v-for="item in unitOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <el-button
          class="m-filter-bar__export"
          size="small"
          :loading="exportLoading"
          @click="handleExport"
        >
          导出
        </el-button>
      </div>

      <div class="m-monitoring-table-wrap">
        <space-table-page
          v-loading="tableLoading"
          :action="handleMonitoringSearch"
          :columns="monitoringTableColumns"
          :table-data="monitoringTableData"
          :search-form="searchForm"
          :search-props="searchProps"
          :page-props="monitoringPageProps"
          :table-index="false"
          size="small"
        />
      </div>
    </template>
  </page-card>
</template>

<script>
import {
  MAIN_TABS,
  RISK_CATEGORY_OPTIONS,
  UNIT_OPTIONS,
  RISK_LEVEL_STAT_DATA,
  RISK_IDENTIFICATION_STAT,
  RISK_MONITORING_STAT
} from "./mock/risk-control-analysis-mock";

export default {
  name: "PhEhsSaRiskControlAnalysis",
  data() {
    return {
      mainTab: "level",
      mainTabs: MAIN_TABS,
      riskCategory: "current",
      riskCategoryOptions: RISK_CATEGORY_OPTIONS,
      unitOptions: UNIT_OPTIONS.filter(item => item.value),
      exportLoading: false,
      tableLoading: false,
      levelAllData: [],
      identificationAllData: [],
      monitoringAllData: [],
      tableData: [],
      identificationTableData: [],
      monitoringTableData: [],
      searchForm: {
        unitId: ""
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
      identificationPageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      },
      monitoringPageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      }
    };
  },
  computed: {
    /**
     * 现状/固有 列名后缀
     */
    cpStatusSuffix() {
      const found = this.riskCategoryOptions.find(
        item => item.value === this.riskCategory
      );
      return found ? found.statusSuffix : "现状";
    },
    /**
     * 当前风险类别下的汇总数据
     */
    cpLevelSummary() {
      const data = RISK_LEVEL_STAT_DATA[this.riskCategory];
      return data ? data.summary : {};
    },
    /**
     * 展示用汇总（筛选单位时取该行数据）
     */
    cpDisplaySummary() {
      if (!this.searchForm.unitId) {
        return this.cpLevelSummary;
      }
      const row = this.levelAllData.find(
        item => item.unitId === this.searchForm.unitId
      );
      if (!row) {
        return this.cpLevelSummary;
      }
      return {
        identifiedTotal: row.identifiedTotal,
        majorStatus: row.majorStatus,
        significantStatus: row.significantStatus,
        generalStatus: row.generalStatus,
        lowStatus: row.lowStatus,
        majorHazard: row.majorHazard,
        significantHazard: row.significantHazard,
        generalHazard: row.generalHazard,
        lowHazard: row.lowHazard
      };
    },
    /**
     * 顶部 KPI 卡片配置
     */
    summaryCards() {
      const s = this.cpDisplaySummary;
      const suffix = this.cpStatusSuffix;
      return [
        {
          key: "total",
          label: "已辨识风险点总数",
          value: s.identifiedTotal,
          theme: "primary",
          icon: "el-icon-s-data"
        },
        {
          key: "majorStatus",
          label: `重大风险（${suffix}）`,
          value: s.majorStatus,
          theme: "major",
          icon: "el-icon-warning"
        },
        {
          key: "significantStatus",
          label: `较大风险（${suffix}）`,
          value: s.significantStatus,
          theme: "significant",
          icon: "el-icon-warning-outline"
        },
        {
          key: "generalStatus",
          label: `一般风险（${suffix}）`,
          value: s.generalStatus,
          theme: "general",
          icon: "el-icon-info"
        },
        {
          key: "lowStatus",
          label: `低风险（${suffix}）`,
          value: s.lowStatus,
          theme: "low",
          icon: "el-icon-success"
        },
        {
          key: "majorHazard",
          label: "重大风险（危险源）",
          value: s.majorHazard,
          theme: "major",
          icon: "el-icon-warning"
        },
        {
          key: "significantHazard",
          label: "较大风险（危险源）",
          value: s.significantHazard,
          theme: "significant",
          icon: "el-icon-warning-outline"
        },
        {
          key: "generalHazard",
          label: "一般风险（危险源）",
          value: s.generalHazard,
          theme: "general",
          icon: "el-icon-info"
        },
        {
          key: "lowHazard",
          label: "低风险（危险源）",
          value: s.lowHazard,
          theme: "low",
          icon: "el-icon-success"
        }
      ];
    },
    /**
     * 风险等级情况表格列
     */
    levelTableColumns() {
      const suffix = this.cpStatusSuffix;
      return [
        {
          prop: "unitName",
          label: "单位名称",
          attrs: { minWidth: 200, fixed: "left" }
        },
        {
          prop: "identifiedTotal",
          label: "已辨识风险点总数",
          attrs: { minWidth: 140, align: "center" }
        },
        {
          prop: "majorStatus",
          label: `重大风险（${suffix}）`,
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "significantStatus",
          label: `较大风险（${suffix}）`,
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "generalStatus",
          label: `一般风险（${suffix}）`,
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "lowStatus",
          label: `低风险（${suffix}）`,
          attrs: { minWidth: 110, align: "center" }
        },
        {
          prop: "majorHazard",
          label: "重大风险（危险源）",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "significantHazard",
          label: "较大风险（危险源）",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "generalHazard",
          label: "一般风险（危险源）",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "lowHazard",
          label: "低风险（危险源）",
          attrs: { minWidth: 120, align: "center" }
        }
      ];
    },
    /**
     * 风险辨识情况汇总数据
     */
    cpIdentificationSummary() {
      return RISK_IDENTIFICATION_STAT.summary;
    },
    /**
     * 风险辨识情况展示用汇总（筛选单位时取该行）
     */
    cpIdentificationDisplaySummary() {
      if (!this.searchForm.unitId) {
        return this.cpIdentificationSummary;
      }
      const row = this.identificationAllData.find(
        item => item.unitId === this.searchForm.unitId
      );
      if (!row) {
        return this.cpIdentificationSummary;
      }
      return {
        totalPoints: row.totalPoints,
        notIdentified: row.notIdentified,
        identifying: row.identifying,
        identified: row.identified,
        overdueNotUpdated: row.overdueNotUpdated
      };
    },
    /**
     * 风险辨识情况汇总卡片
     */
    identificationSummaryCards() {
      const s = this.cpIdentificationDisplaySummary;
      return [
        {
          key: "total",
          label: "风险点总数",
          value: s.totalPoints,
          icon: "el-icon-s-data"
        },
        {
          key: "notIdentified",
          label: "未辨识",
          value: s.notIdentified,
          icon: "el-icon-question"
        },
        {
          key: "identifying",
          label: "辨识中",
          value: s.identifying,
          icon: "el-icon-loading"
        },
        {
          key: "identified",
          label: "已辨识",
          value: s.identified,
          icon: "el-icon-circle-check"
        },
        {
          key: "overdue",
          label: "超期未更新",
          value: s.overdueNotUpdated,
          icon: "el-icon-time"
        }
      ];
    },
    /**
     * 风险辨识情况表格列
     */
    identificationTableColumns() {
      return [
        {
          prop: "unitName",
          label: "单位名称",
          attrs: { minWidth: 220, fixed: "left" }
        },
        {
          prop: "totalPoints",
          label: "风险点总数",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "notIdentified",
          label: "未辨识",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "identifying",
          label: "辨识中",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "identified",
          label: "已辨识",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "overdueNotUpdated",
          label: "超期未更新",
          attrs: { minWidth: 120, align: "center" }
        }
      ];
    },
    /**
     * 风险实时监测汇总数据
     */
    cpMonitoringSummary() {
      return RISK_MONITORING_STAT.summary;
    },
    /**
     * 风险实时监测展示用汇总
     */
    cpMonitoringDisplaySummary() {
      if (!this.searchForm.unitId) {
        return this.cpMonitoringSummary;
      }
      const row = this.monitoringAllData.find(
        item => item.unitId === this.searchForm.unitId
      );
      if (!row) {
        return this.cpMonitoringSummary;
      }
      return { ...row };
    },
    /**
     * 风险实时监测顶部汇总卡片
     */
    monitoringSummaryCards() {
      const s = this.cpMonitoringDisplaySummary;
      return [
        {
          key: "total",
          label: "风险点总数",
          value: s.totalPoints,
          theme: "primary",
          icon: "el-icon-s-data"
        },
        {
          key: "maintain",
          label: "风险维持",
          value: s.riskMaintain,
          theme: "safe",
          icon: "el-icon-success"
        },
        {
          key: "escalation",
          label: "风险提级",
          value: s.riskEscalation,
          theme: "warning",
          icon: "el-icon-top"
        },
        {
          key: "warning",
          label: "预警处置",
          value: s.warningHandle,
          theme: "danger",
          icon: "el-icon-bell"
        }
      ];
    },
    /**
     * 监测维度统计条
     */
    monitoringDimensionStats() {
      const s = this.cpMonitoringDisplaySummary;
      return [
        {
          key: "controlMeasures",
          label: "管控措施",
          value: s.controlMeasures,
          icon: "el-icon-s-check"
        },
        {
          key: "escalationFactor",
          label: "提级因子",
          value: s.escalationFactor,
          icon: "el-icon-warning"
        },
        {
          key: "onSiteWork",
          label: "现场作业",
          value: s.onSiteWork,
          icon: "el-icon-s-cooperation"
        },
        {
          key: "hazardInspection",
          label: "隐患排查",
          value: s.hazardInspection,
          icon: "el-icon-search"
        },
        {
          key: "educationTraining",
          label: "教育培训",
          value: s.educationTraining,
          icon: "el-icon-reading"
        },
        {
          key: "iotMonitoring",
          label: "物联网监测",
          value: s.iotMonitoring,
          icon: "el-icon-connection"
        }
      ];
    },
    /**
     * 风险实时监测表格列
     */
    monitoringTableColumns() {
      return [
        {
          prop: "unitName",
          label: "单位名称",
          attrs: { minWidth: 200, fixed: "left" }
        },
        {
          prop: "totalPoints",
          label: "风险点总数",
          attrs: { minWidth: 110, align: "center" }
        },
        {
          prop: "controlMeasures",
          label: "管控措施",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "riskMaintain",
          label: "风险维持",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "riskEscalation",
          label: "风险提级",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "escalationFactor",
          label: "提级因子",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "onSiteWork",
          label: "现场作业",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "hazardInspection",
          label: "隐患排查",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "educationTraining",
          label: "教育培训",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "iotMonitoring",
          label: "物联网监测",
          attrs: { minWidth: 110, align: "center" }
        },
        {
          prop: "warningHandle",
          label: "预警处置",
          attrs: { minWidth: 100, align: "center", fixed: "right" }
        }
      ];
    }
  },
  mounted() {
    this.initData();
  },
  methods: {
    /**
     * 初始化 mock 数据
     */
    initData() {
      this.loadLevelData();
      this.identificationAllData = RISK_IDENTIFICATION_STAT.tableList.map(
        item => ({ ...item })
      );
      this.monitoringAllData = RISK_MONITORING_STAT.tableList.map(item => ({
        ...item
      }));
      this.handleSearch();
    },
    /**
     * 加载风险等级情况数据
     */
    loadLevelData() {
      const data = RISK_LEVEL_STAT_DATA[this.riskCategory];
      this.levelAllData = data ? data.tableList.map(item => ({ ...item })) : [];
    },
    /**
     * 切换主 Tab
     * @param {string} key - Tab 标识
     */
    handleMainTabChange(key) {
      if (this.mainTab === key) {
        return;
      }
      this.mainTab = key;
      this.searchForm.unitId = "";
      this.pageProps.currentPage = 1;
      this.identificationPageProps.currentPage = 1;
      this.monitoringPageProps.currentPage = 1;
      if (key === "level") {
        this.handleSearch();
      } else if (key === "identification") {
        this.handleIdentificationSearch();
      } else if (key === "monitoring") {
        this.handleMonitoringSearch();
      }
    },
    /**
     * 切换现状/固有风险
     */
    handleRiskCategoryChange() {
      this.loadLevelData();
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 单位筛选变更（风险等级情况）
     */
    handleUnitChange() {
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 单位筛选变更（风险辨识情况）
     */
    handleIdentificationUnitChange() {
      this.identificationPageProps.currentPage = 1;
      this.handleIdentificationSearch();
    },
    /**
     * 单位筛选变更（风险实时监测情况）
     */
    handleMonitoringUnitChange() {
      this.monitoringPageProps.currentPage = 1;
      this.handleMonitoringSearch();
    },
    /**
     * 按单位筛选列表
     * @param {Array} list - 原始列表
     */
    filterByUnit(list) {
      if (!this.searchForm.unitId) {
        return list;
      }
      return list.filter(row => row.unitId === this.searchForm.unitId);
    },
    /**
     * 通用分页切片
     * @param {Array} list - 数据列表
     * @param {Object} pageProps - 分页配置
     */
    slicePage(list, pageProps) {
      const start = (pageProps.currentPage - 1) * pageProps.pageSize;
      return list.slice(start, start + pageProps.pageSize);
    },
    /**
     * 风险等级情况列表查询
     */
    handleSearch() {
      this.tableLoading = true;
      const list = this.filterByUnit(this.levelAllData);
      this.pageProps.total = list.length;
      this.tableData = this.slicePage(list, this.pageProps);
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 风险辨识情况列表查询
     */
    handleIdentificationSearch() {
      this.tableLoading = true;
      const list = this.filterByUnit(this.identificationAllData);
      this.identificationPageProps.total = list.length;
      this.identificationTableData = this.slicePage(
        list,
        this.identificationPageProps
      );
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 风险实时监测列表查询
     */
    handleMonitoringSearch() {
      this.tableLoading = true;
      const list = this.filterByUnit(this.monitoringAllData);
      this.monitoringPageProps.total = list.length;
      this.monitoringTableData = this.slicePage(list, this.monitoringPageProps);
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 导出当前 Tab 数据
     */
    handleExport() {
      if (this.exportLoading) {
        return;
      }
      this.exportLoading = true;
      const tabItem = this.mainTabs.find(item => item.key === this.mainTab);
      const tabLabel = tabItem ? tabItem.label : "";
      const categoryItem = this.riskCategoryOptions.find(
        item => item.value === this.riskCategory
      );
      const categoryLabel = categoryItem ? categoryItem.label : "";
      setTimeout(() => {
        this.exportLoading = false;
        const extra = this.mainTab === "level" ? `（${categoryLabel}）` : "";
        this.$message.success(`${tabLabel}${extra}导出成功（mock）`);
      }, 600);
    }
  }
};
</script>

<style lang="scss" scoped>
@import "@/views/PingHu-EHS/safety-production/styles/page-tabs-left.scss";

.risk-control-analysis-page {
  @include ph-ehs-page-tabs-left;

  .m-page-tabs {
    gap: 0;
  }

  .m-page-tab {
    display: inline-flex;
    align-items: center;
    padding: 0 20px;
    height: 40px;
    font-size: 14px;
    color: #606266;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: color 0.2s, border-color 0.2s;

    &.is-active {
      color: #409eff;
      font-weight: 500;
      border-bottom-color: #409eff;
    }

    &:hover:not(.is-active) {
      color: #409eff;
    }
  }

  .m-risk-type-toggle {
    margin-bottom: 16px;

    ::v-deep .el-radio-button__inner {
      min-width: 96px;
    }
  }

  .m-summary-cards {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 16px;
  }

  .m-summary-card {
    flex: 1;
    min-width: 120px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 76px;
    padding: 12px 16px;
    border-radius: 4px;
    color: #fff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
    overflow: hidden;

    &--primary {
      background: linear-gradient(135deg, #1e5aa8 0%, #164785 100%);
    }

    &--major {
      background: linear-gradient(135deg, #e53935 0%, #c62828 100%);
    }

    &--significant {
      background: linear-gradient(135deg, #ff9800 0%, #ef6c00 100%);
    }

    &--general {
      background: linear-gradient(135deg, #ffc107 0%, #f9a825 100%);
      color: #5d4037;
    }

    &--low {
      background: linear-gradient(135deg, #42a5f5 0%, #1e88e5 100%);
    }

    &__value {
      font-size: 26px;
      font-weight: 600;
      line-height: 1.2;
    }

    &__label {
      margin-top: 6px;
      font-size: 12px;
      line-height: 1.4;
      opacity: 0.95;
    }

    &__icon {
      font-size: 40px;
      opacity: 0.25;
      flex-shrink: 0;
      margin-left: 8px;
    }
  }

  .m-identification-cards {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 16px;
  }

  .m-identification-card {
    flex: 1;
    min-width: 140px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 76px;
    padding: 12px 16px;
    border-radius: 4px;
    color: #fff;
    background: linear-gradient(135deg, #3a7bd5 0%, #2563b8 100%);
    box-shadow: 0 2px 6px rgba(37, 99, 184, 0.25);
    overflow: hidden;

    &__value {
      font-size: 26px;
      font-weight: 600;
      line-height: 1.2;
    }

    &__label {
      margin-top: 6px;
      font-size: 12px;
      line-height: 1.4;
      opacity: 0.95;
    }

    &__icon {
      font-size: 40px;
      opacity: 0.25;
      flex-shrink: 0;
      margin-left: 8px;
    }
  }

  .m-filter-bar {
    display: flex;
    align-items: center;
    margin-bottom: 12px;
    padding: 10px 12px;
    background: #f5f8fc;
    border-radius: 4px;
    border: 1px solid #e8eef5;

    .u-filter-label {
      font-size: 13px;
      color: #606266;
      margin-right: 8px;
    }

    .u-filter-select {
      width: 280px;
    }

    &__export {
      margin-left: auto;
      color: #409eff;
      border-color: #409eff;
    }
  }

  .m-monitoring-overview {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 12px;
  }

  .m-monitoring-card {
    flex: 1;
    min-width: 160px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 76px;
    padding: 12px 16px;
    border-radius: 4px;
    color: #fff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    overflow: hidden;

    &--primary {
      background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
    }

    &--safe {
      background: linear-gradient(135deg, #52c41a 0%, #389e0d 100%);
    }

    &--warning {
      background: linear-gradient(135deg, #fa8c16 0%, #d46b08 100%);
    }

    &--danger {
      background: linear-gradient(135deg, #f5222d 0%, #cf1322 100%);
    }

    &__value {
      font-size: 26px;
      font-weight: 600;
      line-height: 1.2;
    }

    &__label {
      margin-top: 6px;
      font-size: 12px;
      opacity: 0.95;
    }

    &__icon {
      font-size: 40px;
      opacity: 0.25;
      flex-shrink: 0;
      margin-left: 8px;
    }
  }

  .m-monitoring-dimension {
    margin-bottom: 16px;
    padding: 14px 16px;
    background: #f5f8fc;
    border: 1px solid #e8eef5;
    border-radius: 4px;

    &__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    &__title {
      font-size: 14px;
      font-weight: 500;
      color: #303133;
    }

    &__tip {
      font-size: 12px;
      color: #909399;
    }

    &__list {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    &__item {
      flex: 1;
      min-width: 140px;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 14px;
      background: #fff;
      border-radius: 4px;
      border: 1px solid #ebeef5;
      font-size: 13px;

      i {
        font-size: 18px;
        color: #409eff;
      }

      .u-dim-label {
        flex: 1;
        color: #606266;
      }

      .u-dim-value {
        font-size: 18px;
        font-weight: 600;
        color: #303133;

        &.is-warn {
          color: #e6a23c;
        }
      }
    }
  }

  .m-monitoring-table-wrap {
    overflow-x: auto;

    ::v-deep .el-table {
      min-width: 1200px;
    }
  }

  ::v-deep .space-table-page {
    .search-bar {
      display: none;
    }
  }
}
</style>
