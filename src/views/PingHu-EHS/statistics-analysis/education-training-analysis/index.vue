<template>
  <page-card border class="education-training-analysis-page">
    <!-- 数据概览 -->
    <div class="m-section">
      <div class="m-section__header">
        <i class="el-icon-d-arrow-right m-section__icon" />
        <span>数据概览</span>
      </div>
      <div class="m-overview-cards">
        <div class="m-overview-card">
          <div class="m-overview-card__body">
            <div class="m-overview-card__label">培训总人次（次）</div>
            <div class="m-overview-card__value">
              {{ cpFormattedPersonTimes }}
            </div>
          </div>
          <i class="el-icon-user-solid m-overview-card__icon" />
        </div>
        <div class="m-overview-card">
          <div class="m-overview-card__body">
            <div class="m-overview-card__label">培训总时长（分钟）</div>
            <div class="m-overview-card__value">
              {{ cpFormattedDuration }}
            </div>
          </div>
          <i class="el-icon-time m-overview-card__icon" />
        </div>
        <div class="m-overview-card m-overview-card--rate">
          <div class="m-overview-card__body">
            <div class="m-overview-card__label">培训通过率</div>
            <div class="m-overview-card__value">{{ overview.passRate }}%</div>
          </div>
          <div ref="passRateChart" class="m-overview-card__mini-chart" />
        </div>
      </div>
    </div>

    <!-- 培训列表 -->
    <div class="m-section">
      <div class="m-section__header">
        <i class="el-icon-d-arrow-right m-section__icon" />
        <span>培训列表</span>
      </div>

      <div class="m-list-filter">
        <span class="u-filter-label">员工类别：</span>
        <el-select
          v-model="searchForm.employeeCategory"
          placeholder="请选择员工类别"
          clearable
          size="small"
          class="u-filter-item"
          @change="handleSearch"
        >
          <el-option
            v-for="item in employeeCategoryOptions"
            :key="item.value || 'all'"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <span class="u-filter-label">员工姓名：</span>
        <el-input
          v-model="searchForm.employeeName"
          placeholder="请输入员工姓名"
          clearable
          size="small"
          class="u-filter-item u-filter-item--name"
          @keyup.enter.native="handleSearch"
          @clear="handleSearch"
        />
        <el-button type="primary" size="small" @click="handleSearch">
          查询
        </el-button>
        <el-button size="small" @click="handleReset">重置</el-button>
      </div>

      <space-table-page
        v-loading="tableLoading"
        :action="handleSearch"
        :columns="tableColumns"
        :table-data="tableData"
        :search-form="searchForm"
        :search-props="searchProps"
        :page-props="pageProps"
        :table-index="true"
        index-lable="序号"
        size="small"
      >
        <template #columnAfter>
          <el-table-column label="操作" width="180" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" @click="handleViewDetail(scope.row)">
                培训详情
              </el-button>
              <el-button type="text" @click="handleDownloadArchive(scope.row)">
                下载档案
              </el-button>
            </template>
          </el-table-column>
        </template>
      </space-table-page>
    </div>
  </page-card>
</template>

<script>
import * as echarts from "echarts";
import {
  EMPLOYEE_CATEGORY_OPTIONS,
  TRAINING_OVERVIEW,
  TRAINING_LIST,
  TRAINING_LIST_TOTAL
} from "./mock/education-training-analysis-mock";

export default {
  name: "PhEhsSaEducationTrainingAnalysis",
  data() {
    return {
      overview: { ...TRAINING_OVERVIEW },
      employeeCategoryOptions: EMPLOYEE_CATEGORY_OPTIONS,
      allData: [],
      tableData: [],
      tableLoading: false,
      searchForm: {
        employeeCategory: "",
        employeeName: ""
      },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      pageProps: {
        total: TRAINING_LIST_TOTAL,
        currentPage: 1,
        pageSize: 20
      },
      passRateChart: null
    };
  },
  computed: {
    /**
     * 格式化培训总人次
     */
    cpFormattedPersonTimes() {
      return this.overview.totalPersonTimes.toLocaleString();
    },
    /**
     * 格式化培训总时长
     */
    cpFormattedDuration() {
      return this.overview.totalDuration.toLocaleString();
    },
    /**
     * 表格列配置
     */
    tableColumns() {
      return [
        {
          prop: "employeeName",
          label: "员工姓名",
          attrs: { minWidth: 100, fixed: "left" }
        },
        {
          prop: "employeeCategory",
          label: "员工类别",
          attrs: { minWidth: 100 }
        },
        {
          prop: "unitName",
          label: "单位",
          attrs: { minWidth: 140, showOverflowTooltip: true }
        },
        {
          prop: "department",
          label: "部门",
          attrs: { minWidth: 120, showOverflowTooltip: true }
        },
        {
          prop: "position",
          label: "岗位",
          attrs: { minWidth: 120, showOverflowTooltip: true }
        },
        {
          prop: "plannedHours",
          label: "计划学时",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "totalDuration",
          label: "培训总时长（分钟）",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "signInCount",
          label: "签到次数",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "examPassedCount",
          label: "考试通过数",
          attrs: { minWidth: 100, align: "center" }
        }
      ];
    }
  },
  mounted() {
    this.initData();
    this.$nextTick(() => {
      this.initPassRateChart();
    });
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    if (this.passRateChart) {
      this.passRateChart.dispose();
      this.passRateChart = null;
    }
  },
  methods: {
    /**
     * 初始化 mock 数据
     */
    initData() {
      this.allData = TRAINING_LIST.map(item => ({ ...item }));
      this.handleSearch();
    },
    /**
     * 通过率迷你环图
     */
    initPassRateChart() {
      const dom = this.$refs.passRateChart;
      if (!dom) {
        return;
      }
      if (this.passRateChart) {
        this.passRateChart.dispose();
      }
      this.passRateChart = echarts.init(dom);
      const rate = this.overview.passRate;
      this.passRateChart.setOption({
        color: ["#409eff", "#ebeef5"],
        series: [
          {
            type: "pie",
            radius: ["55%", "80%"],
            center: ["50%", "50%"],
            silent: true,
            label: { show: false },
            data: [
              { value: rate, name: "通过" },
              { value: 100 - rate, name: "" }
            ]
          }
        ]
      });
    },
    /**
     * 窗口 resize
     */
    handleResize() {
      if (this.passRateChart) {
        this.passRateChart.resize();
      }
    },
    /**
     * 列表查询
     */
    handleSearch() {
      this.tableLoading = true;
      const { employeeCategory, employeeName } = this.searchForm;
      const nameKey = (employeeName || "").trim().toLowerCase();
      let list = this.allData.filter(row => {
        const matchCategory =
          !employeeCategory ||
          row.employeeCategory === this.getCategoryLabel(employeeCategory);
        const matchName =
          !nameKey || row.employeeName.toLowerCase().includes(nameKey);
        return matchCategory && matchName;
      });
      if (!employeeCategory && !nameKey) {
        this.pageProps.total = TRAINING_LIST_TOTAL;
      } else {
        this.pageProps.total = list.length;
      }
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.tableData = list.slice(start, start + this.pageProps.pageSize);
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 获取类别显示文本
     * @param {string} value - 类别值
     */
    getCategoryLabel(value) {
      const item = this.employeeCategoryOptions.find(
        opt => opt.value === value
      );
      return item && item.value ? item.label : "";
    },
    /**
     * 重置筛选
     */
    handleReset() {
      this.searchForm = {
        employeeCategory: "",
        employeeName: ""
      };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 查看培训详情
     * @param {Object} row - 行数据
     */
    handleViewDetail(row) {
      this.$router.push({
        name: "PingHuEhsSaIndividualProfile",
        params: { id: String(row.id) }
      });
    },
    /**
     * 下载档案
     * @param {Object} row - 行数据
     */
    handleDownloadArchive(row) {
      this.$message.success(`「${row.employeeName}」培训档案下载成功（mock）`);
    }
  }
};
</script>

<style lang="scss" scoped>
.education-training-analysis-page {
  .m-section {
    margin-bottom: 20px;

    &__header {
      display: flex;
      align-items: center;
      margin-bottom: 14px;
      font-size: 15px;
      font-weight: 500;
      color: #303133;
    }

    &__icon {
      margin-right: 6px;
      font-size: 14px;
      color: #409eff;
      transform: rotate(90deg);
    }
  }

  .m-overview-cards {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  .m-overview-card {
    flex: 1;
    min-width: 220px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 100px;
    padding: 20px 24px;
    background: linear-gradient(135deg, #eef5fc 0%, #e8f2fa 100%);
    border: 1px solid #d6e4f0;
    border-radius: 4px;
    box-shadow: 0 1px 4px rgba(64, 158, 255, 0.08);

    &--rate {
      .m-overview-card__mini-chart {
        width: 72px;
        height: 72px;
        flex-shrink: 0;
      }
    }

    &__label {
      font-size: 14px;
      color: #606266;
    }

    &__value {
      margin-top: 12px;
      font-size: 32px;
      font-weight: 600;
      color: #303133;
      line-height: 1.1;
    }

    &__icon {
      font-size: 48px;
      color: #409eff;
      opacity: 0.25;
      flex-shrink: 0;
      margin-left: 12px;
    }
  }

  .m-list-filter {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
    padding: 12px 14px;
    background: #f5f8fc;
    border: 1px solid #e8eef5;
    border-radius: 4px;

    .u-filter-label {
      font-size: 13px;
      color: #606266;
    }

    .u-filter-item {
      width: 180px;

      &--name {
        width: 200px;
      }
    }
  }

  ::v-deep .space-table-page {
    .search-bar {
      display: none;
    }
  }
}
</style>
