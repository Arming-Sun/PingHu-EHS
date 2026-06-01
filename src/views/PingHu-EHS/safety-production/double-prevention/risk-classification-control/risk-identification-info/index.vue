<template>
  <page-card
    :title="$route.meta.title"
    border
    class="risk-identification-info-page"
  >
    <!-- 统计卡片（图一浅色卡片样式 + 图二六项指标） -->
    <div class="m-stat-cards">
      <div
        v-for="card in statCards"
        :key="card.key"
        class="m-stat-card"
        :class="`m-stat-card--${card.theme}`"
      >
        <div class="m-stat-card__body">
          <div class="m-stat-card__label">{{ card.label }}</div>
          <div class="m-stat-card__value" :style="{ color: card.valueColor }">
            {{ card.count }}<span class="m-stat-card__unit">个</span>
          </div>
        </div>
        <i :class="[card.icon, 'm-stat-card__icon']" />
      </div>
    </div>

    <!-- 筛选区 -->
    <div class="m-search-bar">
      <el-button
        type="text"
        class="f-expand-btn"
        @click="searchExpanded = !searchExpanded"
      >
        {{ searchExpanded ? "收起" : "展开" }}
        <i
          :class="searchExpanded ? 'el-icon-arrow-up' : 'el-icon-arrow-right'"
        />
      </el-button>
      <template v-if="searchExpanded">
        <span class="u-search-label">风险点编号：</span>
        <el-input
          v-model="searchForm.riskPointCode"
          placeholder="请输入"
          clearable
          class="search-item"
          style="width: 150px"
          @keyup.enter.native="handleSearch"
        />
        <span class="u-search-label">风险点类型：</span>
        <el-select
          v-model="searchForm.riskPointType"
          placeholder="请选择"
          clearable
          class="search-item"
          style="width: 130px"
        >
          <el-option
            v-for="item in riskPointTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <span class="u-search-label">风险点名称：</span>
        <el-input
          v-model="searchForm.riskPointName"
          placeholder="请输入"
          clearable
          class="search-item"
          style="width: 150px"
          @keyup.enter.native="handleSearch"
        />
        <el-button @click="handleReset">重置</el-button>
      </template>
      <div class="m-search-bar__actions">
        <el-button type="primary" size="small" @click="handleExport">
          导出列表
        </el-button>
      </div>
    </div>

    <!-- 数据表格（图二多级表头） -->
    <el-table
      v-loading="tableLoading"
      :data="tablePageData"
      border
      stripe
      size="small"
      class="m-info-table"
    >
      <el-table-column
        type="index"
        label="序号"
        width="55"
        align="center"
        fixed="left"
        :index="tableIndexMethod"
      />
      <el-table-column
        prop="riskPointCode"
        label="风险点编号"
        width="110"
        fixed="left"
        show-overflow-tooltip
      />
      <el-table-column
        prop="riskPointType"
        label="风险点类型"
        width="100"
        show-overflow-tooltip
      />
      <el-table-column
        prop="riskPointName"
        label="风险点名称"
        width="120"
        show-overflow-tooltip
      />
      <el-table-column
        prop="stepName"
        label="步骤/子单位"
        width="120"
        show-overflow-tooltip
      />
      <el-table-column
        prop="hazardSource"
        label="危险源"
        min-width="140"
        show-overflow-tooltip
      />
      <el-table-column
        prop="accidentTypes"
        label="事故类型"
        min-width="130"
        show-overflow-tooltip
      />
      <el-table-column label="事故原因" min-width="150">
        <template slot-scope="scope">
          <div class="u-cell-multiline">{{ scope.row.accidentCauses }}</div>
        </template>
      </el-table-column>
      <el-table-column label="安全风险评估(固有风险)" align="center">
        <el-table-column label="评估方法" min-width="130">
          <template slot-scope="scope">
            <div>{{ scope.row.evalFormula }}</div>
            <div class="u-eval-sub">{{ scope.row.evalMethod }}</div>
          </template>
        </el-table-column>
        <el-table-column label="风险等级" width="100" align="center">
          <template slot-scope="scope">
            <span
              class="u-risk-tag"
              :style="getRiskLevelStyle(scope.row.riskLevel)"
            >
              {{ scope.row.riskLevel }}
            </span>
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column label="风险管控层级" align="center">
        <el-table-column
          prop="controlLevel"
          label="管控层级"
          width="90"
          align="center"
        />
        <el-table-column
          prop="controlPerson"
          label="管控责任人"
          width="100"
          align="center"
        />
      </el-table-column>
      <el-table-column label="安全管理" min-width="160">
        <template slot-scope="scope">
          <div class="u-cell-multiline">{{ scope.row.safetyManagement }}</div>
        </template>
      </el-table-column>
    </el-table>

    <div class="m-pagination">
      <el-pagination
        :current-page="pageProps.currentPage"
        :page-size="pageProps.pageSize"
        :total="filteredList.length"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next, jumper"
        background
        small
        @size-change="handleSizeChange"
        @current-change="handlePageChange"
      />
    </div>
  </page-card>
</template>

<script>
import {
  MOCK_RISK_IDENTIFICATION_INFO_LIST,
  RISK_POINT_TYPE_OPTIONS,
  RISK_LEVEL_STYLE
} from "./mock/risk-identification-info-mock";

export default {
  name: "PhEhsRiskIdentificationInfo",
  data() {
    return {
      tableLoading: false,
      searchExpanded: true,
      allData: [],
      searchForm: {
        riskPointCode: "",
        riskPointType: "",
        riskPointName: ""
      },
      pageProps: {
        currentPage: 1,
        pageSize: 10
      },
      riskPointTypeOptions: RISK_POINT_TYPE_OPTIONS
    };
  },
  computed: {
    /**
     * 顶部统计卡片
     */
    statCards() {
      const list = this.allData;
      const riskPointSet = new Set(list.map(r => r.riskPointCode));
      const levelCount = { 重大风险: 0, 较大风险: 0, 一般风险: 0, 低风险: 0 };
      list.forEach(row => {
        if (levelCount[row.riskLevel] !== undefined) {
          levelCount[row.riskLevel] += 1;
        }
      });
      return [
        {
          key: "riskPoint",
          label: "已辨识风险点",
          count: riskPointSet.size,
          theme: "primary",
          valueColor: "#409eff",
          icon: "el-icon-s-flag"
        },
        {
          key: "hazard",
          label: "已辨识危险源",
          count: list.length,
          theme: "info",
          valueColor: "#36a3f7",
          icon: "el-icon-warning-outline"
        },
        {
          key: "major",
          label: "重大风险（现状）",
          count: levelCount["重大风险"],
          theme: "danger",
          valueColor: "#f56c6c",
          icon: "el-icon-document"
        },
        {
          key: "large",
          label: "较大风险（现状）",
          count: levelCount["较大风险"],
          theme: "warning",
          valueColor: "#e6a23c",
          icon: "el-icon-document"
        },
        {
          key: "general",
          label: "一般风险（现状）",
          count: levelCount["一般风险"],
          theme: "yellow",
          valueColor: "#e6c23c",
          icon: "el-icon-document"
        },
        {
          key: "low",
          label: "低风险（现状）",
          count: levelCount["低风险"],
          theme: "low",
          valueColor: "#409eff",
          icon: "el-icon-document"
        }
      ];
    },
    /**
     * 筛选后列表
     */
    filteredList() {
      const { riskPointCode, riskPointType, riskPointName } = this.searchForm;
      return this.allData.filter(row => {
        const matchCode =
          !riskPointCode ||
          row.riskPointCode
            .toLowerCase()
            .includes(riskPointCode.trim().toLowerCase());
        const matchType = !riskPointType || row.riskPointType === riskPointType;
        const matchName =
          !riskPointName ||
          row.riskPointName
            .toLowerCase()
            .includes(riskPointName.trim().toLowerCase());
        return matchCode && matchType && matchName;
      });
    },
    /**
     * 分页数据
     */
    tablePageData() {
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      return this.filteredList.slice(start, start + this.pageProps.pageSize);
    }
  },
  mounted() {
    this.initData();
  },
  methods: {
    /**
     * 初始化数据
     */
    initData() {
      this.allData = MOCK_RISK_IDENTIFICATION_INFO_LIST.map(item => ({
        ...item
      }));
      this.handleSearch();
    },
    /**
     * 获取风险等级样式
     * @param {string} level - 风险等级
     */
    getRiskLevelStyle(level) {
      const style = RISK_LEVEL_STYLE[level];
      if (!style) {
        return {};
      }
      return {
        color: style.color,
        backgroundColor: style.bg,
        borderColor: style.border
      };
    },
    /**
     * 表格序号
     * @param {number} index - 索引
     */
    tableIndexMethod(index) {
      return (
        (this.pageProps.currentPage - 1) * this.pageProps.pageSize + index + 1
      );
    },
    /**
     * 查询
     */
    handleSearch() {
      this.tableLoading = true;
      this.pageProps.currentPage = 1;
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 重置
     */
    handleReset() {
      this.searchForm = {
        riskPointCode: "",
        riskPointType: "",
        riskPointName: ""
      };
      this.handleSearch();
    },
    /**
     * 导出列表
     */
    handleExport() {
      this.$message.success(
        `已筛选 ${this.filteredList.length} 条，导出功能待开发`
      );
    },
    /**
     * 分页大小
     * @param {number} size - 每页条数
     */
    handleSizeChange(size) {
      this.pageProps.pageSize = size;
      this.pageProps.currentPage = 1;
    },
    /**
     * 页码变更
     * @param {number} page - 页码
     */
    handlePageChange(page) {
      this.pageProps.currentPage = page;
    }
  }
};
</script>

<style lang="scss" scoped>
.risk-identification-info-page {
  .m-stat-cards {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
  }

  .m-stat-card {
    flex: 1;
    min-width: 150px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    border-radius: 6px;
    background: #f4f8fc;
    border: 1px solid #e8eef5;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);

    &--primary {
      background: linear-gradient(135deg, #eef5ff 0%, #e3efff 100%);
    }

    &--info {
      background: linear-gradient(135deg, #f0f9ff 0%, #e6f4ff 100%);
    }

    &--danger {
      background: linear-gradient(135deg, #fff5f5 0%, #ffeded 100%);
    }

    &--warning {
      background: linear-gradient(135deg, #fff9f0 0%, #fff3e0 100%);
    }

    &--yellow {
      background: linear-gradient(135deg, #fffef5 0%, #fffbe6 100%);
    }

    &--low {
      background: linear-gradient(135deg, #f0f5ff 0%, #e8f0fe 100%);
    }

    &__label {
      font-size: 13px;
      color: #606266;
      margin-bottom: 6px;
    }

    &__value {
      font-size: 28px;
      font-weight: 600;
      line-height: 1.2;
    }

    &__unit {
      font-size: 14px;
      font-weight: normal;
      margin-left: 2px;
    }

    &__icon {
      font-size: 36px;
      opacity: 0.2;
      color: #909399;
    }
  }

  .m-search-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    padding: 12px 16px;
    margin-bottom: 12px;
    background: #f8fafc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    .f-expand-btn {
      margin-right: 8px;
      padding-left: 0;
      color: #409eff;
    }

    .u-search-label {
      margin: 0 4px 0 8px;
      font-size: 13px;
      color: #606266;
    }

    .search-item {
      margin-right: 8px;
    }

    &__actions {
      margin-left: auto;
    }
  }

  .m-info-table {
    width: 100%;

    ::v-deep .el-table th {
      background-color: #eef3f9 !important;
      color: #303133;
      font-weight: 600;
    }

    ::v-deep .el-table--striped .el-table__body tr.el-table__row--striped td {
      background: #fafbfc;
    }
  }

  .u-cell-multiline {
    font-size: 12px;
    line-height: 1.6;
    color: #606266;
    white-space: pre-wrap;
  }

  .u-eval-sub {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
  }

  .u-risk-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  .m-pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
  }
}
</style>
