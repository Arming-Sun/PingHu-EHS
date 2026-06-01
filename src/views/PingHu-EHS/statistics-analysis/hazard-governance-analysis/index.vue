<template>
  <page-card border class="hazard-governance-analysis-page">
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

    <!-- 检查任务完成情况 -->
    <template v-if="mainTab === 'inspection'">
      <div class="m-section-toolbar">
        <span class="m-section-toolbar__title">单位任务检查完成情况</span>
        <div class="m-section-toolbar__filters">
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

      <div class="m-inspection-cards">
        <div
          v-for="card in inspectionSummaryCards"
          :key="card.key"
          class="m-inspection-card"
        >
          <div class="m-inspection-card__body">
            <div
              class="m-inspection-card__value"
              :class="`m-inspection-card__value--${card.valueType}`"
            >
              {{ card.displayValue }}
            </div>
            <div class="m-inspection-card__label">{{ card.label }}</div>
          </div>
          <i :class="[card.icon, 'm-inspection-card__icon']" />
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
        :columns="inspectionTableColumns"
        :table-data="tableData"
        :search-form="searchForm"
        :search-props="searchProps"
        :page-props="pageProps"
        :table-index="true"
        index-lable="序号"
        size="small"
      >
        <template #unitName="{ row }">
          <span class="u-unit-name">{{ row.unitName }}</span>
          <el-button
            type="text"
            class="u-detail-link"
            @click="handleViewDetail(row)"
          >
            查看详情 &gt;&gt;
          </el-button>
        </template>
        <template #completionRate="{ row }">
          <span class="u-rate u-rate--danger">{{ row.completionRate }}%</span>
        </template>
        <template #onTimeRate="{ row }">
          <span class="u-rate u-rate--danger">{{ row.onTimeRate }}%</span>
        </template>
        <template #unfinished="{ row }">
          <span :class="['u-num', { 'is-warn': row.unfinished > 0 }]">
            {{ row.unfinished }}
          </span>
        </template>
        <template #overdueCompleted="{ row }">
          <span :class="['u-num', { 'is-warn': row.overdueCompleted > 0 }]">
            {{ row.overdueCompleted }}
          </span>
        </template>
      </space-table-page>
    </template>

    <!-- 隐患整改情况 -->
    <template v-else-if="mainTab === 'rectification'">
      <div class="m-rect-toolbar">
        <div class="m-rect-toolbar__left">
          <div
            v-for="sub in rectificationSubTabs"
            :key="sub.key"
            :class="[
              'm-sub-tab',
              { 'is-active': rectificationSubTab === sub.key }
            ]"
            @click="handleRectificationSubTabChange(sub.key)"
          >
            {{ sub.label }}
          </div>
        </div>
        <div class="m-rect-toolbar__right">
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
          <span class="u-filter-label">单位名称：</span>
          <el-select
            v-model="searchForm.unitId"
            placeholder="请选择"
            clearable
            filterable
            size="small"
            class="u-filter-select u-filter-select--compact"
            :disabled="rectificationSubTab === 'category'"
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
            type="primary"
            size="small"
            plain
            :loading="exportLoading"
            @click="handleExportHazardData"
          >
            导出隐患数据
          </el-button>
          <el-button
            type="primary"
            size="small"
            :loading="exportListLoading"
            @click="handleExportList"
          >
            导出列表
          </el-button>
        </div>
      </div>

      <div class="m-rectification-cards">
        <div
          v-for="card in rectificationSummaryCards"
          :key="card.key"
          class="m-rectification-card"
        >
          <div class="m-rectification-card__body">
            <div
              class="m-rectification-card__value"
              :class="`m-rectification-card__value--${card.valueType}`"
            >
              {{ card.displayValue }}
            </div>
            <div class="m-rectification-card__label">{{ card.label }}</div>
          </div>
          <i :class="[card.icon, 'm-rectification-card__icon']" />
        </div>
      </div>

      <div class="m-rect-table-wrap">
        <space-table-page
          v-loading="tableLoading"
          :action="handleRectificationSearch"
          :columns="rectificationTableColumns"
          :table-data="tableData"
          :search-form="searchForm"
          :search-props="searchProps"
          :page-props="pageProps"
          :table-index="true"
          index-lable="序号"
          size="small"
        >
          <template #unitName="{ row }">
            <span class="u-unit-name">{{ row.unitName }}</span>
            <el-button
              type="text"
              class="u-detail-link"
              @click="handleViewRectificationDetail(row)"
            >
              查看详情 &gt;&gt;
            </el-button>
          </template>
          <template #categoryName="{ row }">
            <span class="u-category-name">{{ row.categoryName }}</span>
          </template>
          <template #unrectified="{ row }">
            <span :class="['u-num', { 'is-warn': row.unrectified > 0 }]">
              {{ row.unrectified }}
            </span>
          </template>
          <template #major="{ row }">
            <span :class="['u-num', { 'is-danger': row.major > 0 }]">
              {{ row.major }}
            </span>
          </template>
        </space-table-page>
      </div>
    </template>

    <!-- 隐患整改超期情况 -->
    <template v-else-if="mainTab === 'overdue'">
      <div class="m-section-toolbar">
        <span class="m-section-toolbar__title">隐患整改超期统计</span>
        <div class="m-section-toolbar__filters">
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

      <div class="m-overdue-summary">
        <div
          class="m-overdue-summary__group m-overdue-summary__group--unrectified"
        >
          <div class="m-overdue-summary__group-title">
            <i class="el-icon-warning-outline" />
            超期未整改
          </div>
          <div class="m-overdue-summary__cards">
            <div
              v-for="card in overdueUnrectifiedCards"
              :key="card.key"
              class="m-overdue-card"
            >
              <div class="m-overdue-card__value">{{ card.value }}</div>
              <div class="m-overdue-card__label">{{ card.label }}</div>
            </div>
          </div>
        </div>
        <div
          class="m-overdue-summary__group m-overdue-summary__group--rectified"
        >
          <div class="m-overdue-summary__group-title">
            <i class="el-icon-circle-check" />
            超期已整改
          </div>
          <div class="m-overdue-summary__cards">
            <div
              v-for="card in overdueRectifiedCards"
              :key="card.key"
              class="m-overdue-card"
            >
              <div class="m-overdue-card__value">{{ card.value }}</div>
              <div class="m-overdue-card__label">{{ card.label }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="m-filter-bar m-filter-bar--overdue">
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
        <div class="m-filter-bar__actions">
          <el-button
            type="primary"
            size="small"
            plain
            :loading="exportLoading"
            @click="handleExportOverdueHazardData"
          >
            导出隐患数据
          </el-button>
          <el-button
            type="primary"
            size="small"
            :loading="exportListLoading"
            @click="handleExportOverdueList"
          >
            导出列表
          </el-button>
        </div>
      </div>

      <div class="m-overdue-table-wrap">
        <space-table-page
          v-loading="tableLoading"
          :action="handleOverdueSearch"
          :columns="overdueTableColumns"
          :table-data="tableData"
          :search-form="searchForm"
          :search-props="searchProps"
          :page-props="pageProps"
          :table-index="true"
          index-lable="序号"
          size="small"
        >
          <template #unitName="{ row }">
            <span class="u-unit-name">{{ row.unitName }}</span>
            <el-button
              type="text"
              class="u-detail-link"
              @click="handleViewOverdueDetail(row)"
            >
              查看详情 &gt;&gt;
            </el-button>
          </template>
          <template #totalOverdueUnrectified="{ row }">
            <span
              :class="['u-num', { 'is-warn': row.totalOverdueUnrectified > 0 }]"
            >
              {{ row.totalOverdueUnrectified }}
            </span>
          </template>
          <template #totalOverdueRectified="{ row }">
            <span
              :class="['u-num', { 'is-warn': row.totalOverdueRectified > 0 }]"
            >
              {{ row.totalOverdueRectified }}
            </span>
          </template>
        </space-table-page>
      </div>
    </template>
  </page-card>
</template>

<script>
import {
  MAIN_TABS,
  DATE_QUICK_OPTIONS,
  UNIT_OPTIONS,
  INSPECTION_TASK_STAT,
  RECTIFICATION_SUB_TABS,
  RECTIFICATION_UNIT_STAT,
  RECTIFICATION_CATEGORY_STAT,
  OVERDUE_RECTIFICATION_STAT
} from "./mock/hazard-governance-analysis-mock";

/** 格式化日期 yyyy-MM-dd */
function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default {
  name: "PhEhsSaHazardGovernanceAnalysis",
  data() {
    return {
      mainTab: "inspection",
      mainTabs: MAIN_TABS,
      dateQuick: "today",
      dateQuickOptions: DATE_QUICK_OPTIONS,
      dateRange: [],
      unitOptions: UNIT_OPTIONS.filter(item => item.value),
      rectificationSubTab: "unit",
      rectificationSubTabs: RECTIFICATION_SUB_TABS,
      exportLoading: false,
      exportListLoading: false,
      tableLoading: false,
      allData: [],
      tableData: [],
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
      }
    };
  },
  computed: {
    /**
     * 检查任务汇总（全局）
     */
    cpInspectionSummary() {
      return INSPECTION_TASK_STAT.summary;
    },
    /**
     * 展示用汇总（按单位筛选时取单行）
     */
    cpDisplaySummary() {
      if (!this.searchForm.unitId) {
        return this.cpInspectionSummary;
      }
      const row = this.allData.find(
        item => item.unitId === this.searchForm.unitId
      );
      if (!row) {
        return this.cpInspectionSummary;
      }
      return {
        total: row.total,
        unfinished: row.unfinished,
        completed: row.completed,
        onTimeCompleted: row.onTimeCompleted,
        overdueCompleted: row.overdueCompleted,
        completionRate: row.completionRate,
        onTimeRate: row.onTimeRate
      };
    },
    /**
     * 顶部 KPI 卡片
     */
    inspectionSummaryCards() {
      const s = this.cpDisplaySummary;
      return [
        {
          key: "total",
          label: "检查任务总数",
          displayValue: s.total,
          valueType: "default",
          icon: "el-icon-s-order"
        },
        {
          key: "unfinished",
          label: "未完成检查任务数",
          displayValue: s.unfinished,
          valueType: "warn",
          icon: "el-icon-circle-close"
        },
        {
          key: "completed",
          label: "已完成检查任务数",
          displayValue: s.completed,
          valueType: "default",
          icon: "el-icon-circle-check"
        },
        {
          key: "onTime",
          label: "按期已完成检查任务数",
          displayValue: s.onTimeCompleted,
          valueType: "default",
          icon: "el-icon-time"
        },
        {
          key: "overdue",
          label: "逾期已完成检查任务数",
          displayValue: s.overdueCompleted,
          valueType: "warn",
          icon: "el-icon-warning-outline"
        },
        {
          key: "completionRate",
          label: "检查任务完成率",
          displayValue: `${s.completionRate}%`,
          valueType: "rate",
          icon: "el-icon-pie-chart"
        },
        {
          key: "onTimeRate",
          label: "检查任务按期完成率",
          displayValue: `${s.onTimeRate}%`,
          valueType: "rate",
          icon: "el-icon-data-analysis"
        }
      ];
    },
    /**
     * 表格列配置
     */
    inspectionTableColumns() {
      return [
        {
          prop: "unitName",
          label: "单位名称",
          attrs: { minWidth: 280, fixed: "left" }
        },
        {
          prop: "total",
          label: "检查任务总数",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "unfinished",
          label: "未完成数",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "completed",
          label: "已完成数",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "onTimeCompleted",
          label: "按期已完成数",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "overdueCompleted",
          label: "逾期已完成数",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "completionRate",
          label: "完成率(%)",
          attrs: { minWidth: 110, align: "center" }
        },
        {
          prop: "onTimeRate",
          label: "按期完成率(%)",
          attrs: { minWidth: 120, align: "center" }
        }
      ];
    },
    /**
     * 隐患整改汇总数据
     */
    cpRectificationSummary() {
      if (this.rectificationSubTab === "category") {
        return RECTIFICATION_CATEGORY_STAT.summary;
      }
      return RECTIFICATION_UNIT_STAT.summary;
    },
    /**
     * 隐患整改展示用汇总
     */
    cpRectificationDisplaySummary() {
      if (this.rectificationSubTab === "unit" && this.searchForm.unitId) {
        const row = this.allData.find(
          item => item.unitId === this.searchForm.unitId
        );
        if (row && row.total > 0) {
          const completionRate =
            row.total > 0
              ? Number(((row.rectified / row.total) * 100).toFixed(2))
              : 0;
          return {
            total: row.total,
            major: row.major,
            gradeA: row.gradeA,
            gradeB: row.gradeB,
            gradeC: row.gradeC,
            unrectified: row.unrectified,
            rectified: row.rectified,
            completionRate,
            overdueUnrectified: 0,
            overdueRectified: 0,
            overdueRate: 0
          };
        }
      }
      return this.cpRectificationSummary;
    },
    /**
     * 隐患整改 KPI 卡片
     */
    rectificationSummaryCards() {
      const s = this.cpRectificationDisplaySummary;
      return [
        {
          key: "total",
          label: "隐患总数",
          displayValue: s.total,
          valueType: "default",
          icon: "el-icon-warning"
        },
        {
          key: "major",
          label: "重大隐患",
          displayValue: s.major,
          valueType: "danger",
          icon: "el-icon-warning-outline"
        },
        {
          key: "gradeA",
          label: "一般隐患（A级）",
          displayValue: s.gradeA,
          valueType: "default",
          icon: "el-icon-document"
        },
        {
          key: "gradeB",
          label: "一般隐患（B级）",
          displayValue: s.gradeB,
          valueType: "default",
          icon: "el-icon-document-copy"
        },
        {
          key: "gradeC",
          label: "一般隐患（C级）",
          displayValue: s.gradeC,
          valueType: "default",
          icon: "el-icon-tickets"
        },
        {
          key: "unrectified",
          label: "未整改隐患数",
          displayValue: s.unrectified,
          valueType: "warn",
          icon: "el-icon-circle-close"
        },
        {
          key: "rectified",
          label: "已整改隐患数",
          displayValue: s.rectified,
          valueType: "default",
          icon: "el-icon-circle-check"
        },
        {
          key: "completionRate",
          label: "整改完成率",
          displayValue: `${s.completionRate}%`,
          valueType: "rate",
          icon: "el-icon-pie-chart"
        },
        {
          key: "overdueUnrectified",
          label: "超期未整改隐患数",
          displayValue: s.overdueUnrectified,
          valueType: "warn",
          icon: "el-icon-time"
        },
        {
          key: "overdueRectified",
          label: "超期已整改隐患数",
          displayValue: s.overdueRectified,
          valueType: "default",
          icon: "el-icon-alarm-clock"
        },
        {
          key: "overdueRate",
          label: "超期已整改率",
          displayValue: `${s.overdueRate}%`,
          valueType: "rate",
          icon: "el-icon-data-analysis"
        }
      ];
    },
    /**
     * 隐患整改表格列（按子 Tab）
     */
    rectificationTableColumns() {
      if (this.rectificationSubTab === "category") {
        return [
          {
            prop: "categoryName",
            label: "隐患分类",
            attrs: { minWidth: 160, fixed: "left" }
          },
          {
            prop: "major",
            label: "重大隐患",
            attrs: { minWidth: 100, align: "center" }
          },
          {
            prop: "gradeA",
            label: "一般隐患（A级）",
            attrs: { minWidth: 120, align: "center" }
          },
          {
            prop: "gradeB",
            label: "一般隐患（B级）",
            attrs: { minWidth: 120, align: "center" }
          },
          {
            prop: "gradeC",
            label: "一般隐患（C级）",
            attrs: { minWidth: 120, align: "center" }
          },
          {
            prop: "total",
            label: "隐患总数",
            attrs: { minWidth: 100, align: "center" }
          },
          {
            prop: "unrectified",
            label: "未整改隐患数",
            attrs: { minWidth: 120, align: "center" }
          },
          {
            prop: "rectified",
            label: "已整改隐患数",
            attrs: { minWidth: 120, align: "center" }
          }
        ];
      }
      return [
        {
          prop: "unitName",
          label: "单位名称",
          attrs: { minWidth: 280, fixed: "left" }
        },
        {
          prop: "major",
          label: "重大隐患",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "gradeA",
          label: "一般隐患（A级）",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "gradeB",
          label: "一般隐患（B级）",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "gradeC",
          label: "一般隐患（C级）",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "total",
          label: "隐患总数",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "unrectified",
          label: "未整改隐患数",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "rectified",
          label: "已整改隐患数",
          attrs: { minWidth: 120, align: "center" }
        }
      ];
    },
    /**
     * 超期汇总数据
     */
    cpOverdueSummary() {
      return OVERDUE_RECTIFICATION_STAT.summary;
    },
    /**
     * 超期展示用汇总
     */
    cpOverdueDisplaySummary() {
      if (!this.searchForm.unitId) {
        return this.cpOverdueSummary;
      }
      const row = this.allData.find(
        item => item.unitId === this.searchForm.unitId
      );
      if (!row) {
        return this.cpOverdueSummary;
      }
      return {
        overdue1Unrectified: row.overdue1Unrectified,
        overdue3Unrectified: row.overdue3Unrectified,
        overdue7Unrectified: row.overdue7Unrectified,
        overdue1Rectified: row.overdue1Rectified,
        overdue3Rectified: row.overdue3Rectified,
        overdue7Rectified: row.overdue7Rectified
      };
    },
    /**
     * 超期未整改 KPI 卡片
     */
    overdueUnrectifiedCards() {
      const s = this.cpOverdueDisplaySummary;
      return [
        {
          key: "o1u",
          label: "超期超1天(未整改)",
          value: s.overdue1Unrectified
        },
        {
          key: "o3u",
          label: "超期超3天(未整改)",
          value: s.overdue3Unrectified
        },
        {
          key: "o7u",
          label: "超期超7天(未整改)",
          value: s.overdue7Unrectified
        }
      ];
    },
    /**
     * 超期已整改 KPI 卡片
     */
    overdueRectifiedCards() {
      const s = this.cpOverdueDisplaySummary;
      return [
        {
          key: "o1r",
          label: "超期超1天(已整改)",
          value: s.overdue1Rectified
        },
        {
          key: "o3r",
          label: "超期超3天(已整改)",
          value: s.overdue3Rectified
        },
        {
          key: "o7r",
          label: "超期超7天(已整改)",
          value: s.overdue7Rectified
        }
      ];
    },
    /**
     * 超期情况表格列
     */
    overdueTableColumns() {
      return [
        {
          prop: "unitName",
          label: "单位名称",
          attrs: { minWidth: 260, fixed: "left" }
        },
        {
          prop: "overdue1Unrectified",
          label: "超期超1天(未整改)",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "overdue3Unrectified",
          label: "超期超3天(未整改)",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "overdue7Unrectified",
          label: "超期超7天(未整改)",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "totalOverdueUnrectified",
          label: "超期未整改隐患总数",
          attrs: { minWidth: 150, align: "center" }
        },
        {
          prop: "overdue1Rectified",
          label: "超期超1天(已整改)",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "overdue3Rectified",
          label: "超期超3天(已整改)",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "overdue7Rectified",
          label: "超期超7天(已整改)",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "totalOverdueRectified",
          label: "超期已整改隐患总数",
          attrs: { minWidth: 150, align: "center", fixed: "right" }
        }
      ];
    }
  },
  mounted() {
    this.initDateRange();
    this.initData();
  },
  methods: {
    /**
     * 初始化日期范围为今天
     */
    initDateRange() {
      const today = formatDate(new Date());
      this.dateRange = [today, today];
    },
    /**
     * 初始化 mock 数据
     */
    initData() {
      this.loadInspectionData();
    },
    /**
     * 加载检查任务数据
     */
    loadInspectionData() {
      this.allData = INSPECTION_TASK_STAT.tableList.map(item => ({ ...item }));
      this.handleSearch();
    },
    /**
     * 加载隐患整改数据
     */
    loadRectificationData() {
      const source =
        this.rectificationSubTab === "category"
          ? RECTIFICATION_CATEGORY_STAT
          : RECTIFICATION_UNIT_STAT;
      this.allData = source.tableList.map(item => ({ ...item }));
      this.handleRectificationSearch();
    },
    /**
     * 加载超期情况数据
     */
    loadOverdueData() {
      this.allData = OVERDUE_RECTIFICATION_STAT.tableList.map(item => ({
        ...item
      }));
      this.handleOverdueSearch();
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
      this.rectificationSubTab = "unit";
      if (key === "inspection") {
        this.loadInspectionData();
      } else if (key === "rectification") {
        this.loadRectificationData();
      } else if (key === "overdue") {
        this.loadOverdueData();
      }
    },
    /**
     * 切换隐患整改子 Tab
     * @param {string} key - 子 Tab 标识
     */
    handleRectificationSubTabChange(key) {
      if (this.rectificationSubTab === key) {
        return;
      }
      this.rectificationSubTab = key;
      this.searchForm.unitId = "";
      this.pageProps.currentPage = 1;
      this.loadRectificationData();
    },
    /**
     * 快捷日期切换
     * @param {string} quick - 快捷项
     */
    handleDateQuickChange(quick) {
      const end = new Date();
      const start = new Date();
      if (quick === "yesterday") {
        start.setDate(start.getDate() - 1);
        end.setDate(end.getDate() - 1);
      } else if (quick === "week") {
        start.setDate(start.getDate() - 6);
      } else if (quick === "month") {
        start.setMonth(start.getMonth() - 1);
      } else if (quick === "quarter") {
        start.setMonth(start.getMonth() - 3);
      }
      this.dateRange = [formatDate(start), formatDate(end)];
      this.refreshCurrentTab();
    },
    /**
     * 自定义日期范围变更
     */
    handleDateRangeChange() {
      if (this.dateRange && this.dateRange.length === 2) {
        this.dateQuick = "";
      }
      this.refreshCurrentTab();
    },
    /**
     * 刷新当前主 Tab 数据
     */
    refreshCurrentTab() {
      if (this.mainTab === "inspection") {
        this.handleSearch();
      } else if (this.mainTab === "rectification") {
        this.handleRectificationSearch();
      } else if (this.mainTab === "overdue") {
        this.handleOverdueSearch();
      }
    },
    /**
     * 单位筛选变更
     */
    handleUnitChange() {
      this.pageProps.currentPage = 1;
      this.refreshCurrentTab();
    },
    /**
     * 列表查询（mock 筛选 + 分页）
     */
    handleSearch() {
      this.tableLoading = true;
      let list = this.allData.slice();
      if (this.searchForm.unitId) {
        list = list.filter(row => row.unitId === this.searchForm.unitId);
      }
      this.pageProps.total = list.length;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.tableData = list.slice(start, start + this.pageProps.pageSize);
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 隐患整改列表查询
     */
    handleRectificationSearch() {
      this.tableLoading = true;
      let list = this.allData.slice();
      if (this.rectificationSubTab === "unit" && this.searchForm.unitId) {
        list = list.filter(row => row.unitId === this.searchForm.unitId);
      }
      this.pageProps.total = list.length;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.tableData = list.slice(start, start + this.pageProps.pageSize);
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 超期情况列表查询
     */
    handleOverdueSearch() {
      this.tableLoading = true;
      let list = this.allData.slice();
      if (this.searchForm.unitId) {
        list = list.filter(row => row.unitId === this.searchForm.unitId);
      }
      this.pageProps.total = list.length;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.tableData = list.slice(start, start + this.pageProps.pageSize);
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 查看单位详情
     * @param {Object} row - 行数据
     */
    handleViewDetail(row) {
      this.$message.info(`查看「${row.unitName}」检查任务详情（mock）`);
    },
    /**
     * 查看隐患整改详情
     * @param {Object} row - 行数据
     */
    handleViewRectificationDetail(row) {
      const name = row.unitName || row.categoryName;
      this.$message.info(`查看「${name}」隐患整改详情（mock）`);
    },
    /**
     * 查看超期详情
     * @param {Object} row - 行数据
     */
    handleViewOverdueDetail(row) {
      this.$message.info(`查看「${row.unitName}」超期隐患详情（mock）`);
    },
    /**
     * 导出检查任务
     */
    handleExport() {
      if (this.exportLoading) {
        return;
      }
      this.exportLoading = true;
      setTimeout(() => {
        this.exportLoading = false;
        const range =
          this.dateRange && this.dateRange.length === 2
            ? `${this.dateRange[0]} ~ ${this.dateRange[1]}`
            : "";
        this.$message.success(
          `检查任务完成情况导出成功（mock）${
            range ? `，统计区间：${range}` : ""
          }`
        );
      }, 600);
    },
    /**
     * 导出隐患数据
     */
    handleExportHazardData() {
      if (this.exportLoading) {
        return;
      }
      this.exportLoading = true;
      setTimeout(() => {
        this.exportLoading = false;
        const subLabel = this.rectificationSubTabs.find(
          item => item.key === this.rectificationSubTab
        );
        this.$message.success(
          `隐患数据导出成功（mock）${
            subLabel ? `，维度：${subLabel.label}` : ""
          }`
        );
      }, 600);
    },
    /**
     * 导出隐患列表
     */
    handleExportList() {
      if (this.exportListLoading) {
        return;
      }
      this.exportListLoading = true;
      setTimeout(() => {
        this.exportListLoading = false;
        this.$message.success("隐患列表导出成功（mock）");
      }, 600);
    },
    /**
     * 导出超期隐患数据
     */
    handleExportOverdueHazardData() {
      if (this.exportLoading) {
        return;
      }
      this.exportLoading = true;
      setTimeout(() => {
        this.exportLoading = false;
        this.$message.success("超期隐患数据导出成功（mock）");
      }, 600);
    },
    /**
     * 导出超期列表
     */
    handleExportOverdueList() {
      if (this.exportListLoading) {
        return;
      }
      this.exportListLoading = true;
      setTimeout(() => {
        this.exportListLoading = false;
        this.$message.success("超期隐患列表导出成功（mock）");
      }, 600);
    }
  }
};
</script>

<style lang="scss" scoped>
@import "@/views/PingHu-EHS/safety-production/styles/page-tabs-left.scss";

.hazard-governance-analysis-page {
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

  .m-section-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #ebeef5;

    &__title {
      font-size: 15px;
      font-weight: 500;
      color: #303133;
    }

    &__filters {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    .u-date-range {
      width: 260px;
    }

    ::v-deep .el-radio-button__inner {
      padding: 8px 14px;
    }
  }

  .m-inspection-cards {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 16px;
  }

  .m-inspection-card {
    flex: 1;
    min-width: 130px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 80px;
    padding: 14px 16px;
    border-radius: 4px;
    background: linear-gradient(135deg, #eef5fc 0%, #e3edf8 100%);
    border: 1px solid #d6e4f0;
    box-shadow: 0 1px 4px rgba(64, 158, 255, 0.08);
    overflow: hidden;

    &__value {
      font-size: 24px;
      font-weight: 600;
      line-height: 1.2;
      color: #303133;

      &--warn {
        color: #e6a23c;
      }

      &--rate {
        color: #f56c6c;
      }
    }

    &__label {
      margin-top: 8px;
      font-size: 12px;
      line-height: 1.4;
      color: #606266;
    }

    &__icon {
      font-size: 36px;
      color: #409eff;
      opacity: 0.2;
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

  .u-unit-name {
    margin-right: 8px;
    color: #303133;
  }

  .u-detail-link {
    padding: 0;
    font-size: 13px;
  }

  .u-rate {
    font-weight: 600;

    &--danger {
      color: #f56c6c;
    }
  }

  .u-num.is-warn {
    color: #e6a23c;
    font-weight: 600;
  }

  .u-num.is-danger {
    color: #f56c6c;
    font-weight: 600;
  }

  .u-category-name {
    color: #303133;
    font-weight: 500;
  }

  .m-rect-toolbar {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #ebeef5;

    &__left {
      flex-shrink: 0;
    }

    &__right {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      flex: 1;
      justify-content: flex-end;
    }

    .m-sub-tab {
      display: inline-flex;
      align-items: center;
      height: 32px;
      padding: 0 16px;
      margin-right: 4px;
      font-size: 14px;
      color: #606266;
      cursor: pointer;
      border-radius: 4px;
      transition: color 0.2s, background 0.2s;

      &.is-active {
        color: #409eff;
        font-weight: 500;
        background: #ecf5ff;
      }

      &:hover:not(.is-active) {
        color: #409eff;
      }
    }

    .u-filter-label {
      font-size: 13px;
      color: #606266;
    }

    .u-filter-select--compact {
      width: 200px;
    }

    .u-date-range {
      width: 260px;
    }

    ::v-deep .el-radio-button__inner {
      padding: 8px 12px;
    }
  }

  .m-rectification-cards {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 16px;
  }

  .m-rectification-card {
    flex: 1;
    min-width: 110px;
    max-width: calc(100% / 6 - 8px);
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 72px;
    padding: 10px 12px;
    border-radius: 4px;
    background: linear-gradient(135deg, #eef5fc 0%, #e3edf8 100%);
    border: 1px solid #d6e4f0;
    box-shadow: 0 1px 3px rgba(64, 158, 255, 0.06);

    &__value {
      font-size: 20px;
      font-weight: 600;
      line-height: 1.2;
      color: #303133;

      &--warn {
        color: #e6a23c;
      }

      &--danger {
        color: #f56c6c;
      }

      &--rate {
        color: #f56c6c;
      }
    }

    &__label {
      margin-top: 6px;
      font-size: 11px;
      line-height: 1.35;
      color: #606266;
    }

    &__icon {
      font-size: 28px;
      color: #409eff;
      opacity: 0.18;
      flex-shrink: 0;
      margin-left: 4px;
    }
  }

  .m-rect-table-wrap {
    overflow-x: auto;

    ::v-deep .el-table {
      min-width: 1100px;
    }
  }

  .m-overdue-summary {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;

    &__group {
      flex: 1;
      min-width: 320px;
      padding: 14px 16px;
      border-radius: 6px;
      border: 1px solid #e8eef5;

      &--unrectified {
        background: linear-gradient(135deg, #fff9f0 0%, #fff3e0 100%);
        border-color: #ffe7ba;
      }

      &--rectified {
        background: linear-gradient(135deg, #f0f9eb 0%, #e8f5e0 100%);
        border-color: #d9f0c8;
      }
    }

    &__group-title {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 12px;
      font-size: 14px;
      font-weight: 500;
      color: #303133;

      i {
        font-size: 16px;
        color: #e6a23c;
      }
    }

    &__group--rectified &__group-title i {
      color: #67c23a;
    }

    &__cards {
      display: flex;
      gap: 10px;
    }
  }

  .m-overdue-card {
    flex: 1;
    min-width: 100px;
    padding: 12px 14px;
    text-align: center;
    background: #fff;
    border-radius: 4px;
    border: 1px solid rgba(0, 0, 0, 0.06);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);

    &__value {
      font-size: 28px;
      font-weight: 600;
      line-height: 1.2;
      color: #303133;
    }

    &__label {
      margin-top: 8px;
      font-size: 12px;
      line-height: 1.35;
      color: #606266;
    }
  }

  .m-filter-bar--overdue {
    .m-filter-bar__actions {
      margin-left: auto;
      display: flex;
      gap: 8px;
    }
  }

  .m-overdue-table-wrap {
    overflow-x: auto;

    ::v-deep .el-table {
      min-width: 1280px;
    }
  }

  .m-placeholder-panel {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 80px 24px;
    color: #909399;

    i {
      font-size: 48px;
      margin-bottom: 16px;
      color: #c0c4cc;
    }

    p {
      margin: 0;
      font-size: 14px;
    }
  }

  ::v-deep .space-table-page {
    .search-bar {
      display: none;
    }
  }
}
</style>
