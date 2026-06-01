<template>
  <page-card
    :title="$route.meta.title"
    border
    class="risk-identification-control-page"
  >
    <!-- 风险等级统计卡片（图一样式，仅保留四个等级卡片） -->
    <div class="m-level-stat-cards">
      <div
        v-for="card in levelStatCards"
        :key="card.level"
        class="m-level-stat-card"
        :style="{ background: card.gradient }"
      >
        <div class="m-level-stat-card__content">
          <div class="m-level-stat-card__value">{{ card.count }}个</div>
          <div class="m-level-stat-card__label">{{ card.label }}</div>
        </div>
        <i :class="card.icon" class="m-level-stat-card__icon" />
      </div>
    </div>

    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :selected="selected"
      :reserve-selection="false"
      :table-index="false"
      size="small"
      @selection-change="handleSelectionChange"
    >
      <template #search>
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
            placeholder="请输入风险点编号"
            clearable
            class="search-item"
            style="width: 160px"
            @keyup.enter.native="handleSearch"
          />
          <span class="u-search-label">风险点类型：</span>
          <el-select
            v-model="searchForm.riskPointType"
            placeholder="请选择"
            clearable
            class="search-item"
            style="width: 140px"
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
            placeholder="请输入风险点名称"
            clearable
            class="search-item"
            style="width: 160px"
            @keyup.enter.native="handleSearch"
          />
          <el-button @click="handleReset">重置</el-button>
        </template>
        <div class="f-search-actions">
          <el-button type="primary" @click="handleAdd">新增</el-button>
          <el-button type="primary" plain @click="handleImport">
            导入风险辨识
          </el-button>
          <el-dropdown trigger="click" @command="handleBatchCommand">
            <el-button type="primary" plain>
              批量操作<i class="el-icon-arrow-down el-icon--right" />
            </el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="export">批量导出</el-dropdown-item>
              <el-dropdown-item command="delete">批量删除</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </template>

      <template #multiple>
        <span class="u-selected-tip">已选 {{ selected.length }} 项</span>
      </template>

      <template #columnBefore>
        <el-table-column type="selection" width="48" fixed="left" />
      </template>

      <template #identificationData="{ row }">
        <div class="m-identify-data">
          <div>{{ row.identificationText.steps }}</div>
          <div>{{ row.identificationText.hazards }}</div>
          <div>{{ row.identificationText.measures }}</div>
        </div>
      </template>

      <template #inherentRisk="{ row }">
        <el-tag
          :style="getRiskLevelStyle(row.inherentRisk)"
          size="small"
          effect="plain"
        >
          {{ row.inherentRisk }}
        </el-tag>
      </template>

      <template #currentRisk="{ row }">
        <el-tag
          :style="getRiskLevelStyle(row.currentRisk)"
          size="small"
          effect="plain"
        >
          {{ row.currentRisk }}
        </el-tag>
      </template>

      <template #controlStatus="{ row }">
        <span
          class="u-control-status"
          :class="
            row.controlStatus === '受控' ? 'is-controlled' : 'is-uncontrolled'
          "
        >
          <i class="u-control-dot" />
          {{ row.controlStatus }}
        </span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="320" fixed="right">
          <template slot-scope="scope">
            <el-button
              type="primary"
              plain
              size="mini"
              @click="handleRiskIdentify(scope.row)"
            >
              风险辨识({{ scope.row.riskIdentifyCount }})
            </el-button>
            <el-button
              type="primary"
              plain
              size="mini"
              @click="handleNotifyCard(scope.row)"
            >
              风险告知卡({{ scope.row.notifyCardCount }})
            </el-button>
            <el-button
              type="primary"
              plain
              size="mini"
              @click="handleInspectItem(scope.row)"
            >
              检查事项({{ scope.row.inspectItemCount }})
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  MOCK_RISK_IDENTIFICATION_LIST,
  RISK_POINT_TYPE_OPTIONS,
  RISK_LEVEL_OPTIONS
} from "./mock/risk-identification-mock";

export default {
  name: "PhEhsRiskIdentificationControl",
  data() {
    return {
      tableLoading: false,
      searchExpanded: true,
      tableData: [],
      allData: [],
      selected: [],
      searchForm: {
        riskPointCode: "",
        riskPointType: "",
        riskPointName: ""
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
      riskPointTypeOptions: RISK_POINT_TYPE_OPTIONS,
      riskLevelOptions: RISK_LEVEL_OPTIONS
    };
  },
  computed: {
    /**
     * 现状风险等级统计（四个等级卡片）
     */
    levelStatCards() {
      const counts = {
        重大风险: 0,
        较大风险: 0,
        一般风险: 0,
        低风险: 0
      };
      this.allData.forEach(row => {
        if (counts[row.currentRisk] !== undefined) {
          counts[row.currentRisk] += 1;
        }
      });
      return [
        {
          level: "重大风险",
          label: "重大风险（现状）（个）",
          count: counts["重大风险"],
          icon: "el-icon-warning",
          gradient: "linear-gradient(135deg, #f56c6c 0%, #d94a4a 100%)"
        },
        {
          level: "较大风险",
          label: "较大风险（现状）（个）",
          count: counts["较大风险"],
          icon: "el-icon-warning-outline",
          gradient: "linear-gradient(135deg, #e6a23c 0%, #cf8a1f 100%)"
        },
        {
          level: "一般风险",
          label: "一般风险（现状）（个）",
          count: counts["一般风险"],
          icon: "el-icon-info",
          gradient: "linear-gradient(135deg, #e6c23c 0%, #c9a820 100%)"
        },
        {
          level: "低风险",
          label: "低风险（现状）（个）",
          count: counts["低风险"],
          icon: "el-icon-success",
          gradient: "linear-gradient(135deg, #5b9cf5 0%, #409eff 100%)"
        }
      ];
    },
    /**
     * 表格列配置
     */
    tableProps() {
      return [
        {
          prop: "riskPointCode",
          label: "风险点编号",
          attrs: { minWidth: 110, fixed: "left" }
        },
        {
          prop: "riskPointType",
          label: "风险点类型",
          attrs: { minWidth: 100 }
        },
        {
          prop: "riskPointName",
          label: "风险点名称",
          attrs: { minWidth: 130 }
        },
        {
          prop: "illustration",
          label: "图示",
          attrs: { minWidth: 70, align: "center" }
        },
        {
          prop: "evaluationMethod",
          label: "评估方法",
          attrs: { minWidth: 80, align: "center" }
        },
        {
          prop: "identificationData",
          label: "辨识数据",
          attrs: { minWidth: 150 },
          slot: true
        },
        {
          prop: "inherentRisk",
          label: "固有风险",
          attrs: { minWidth: 100, align: "center" },
          slot: true
        },
        {
          prop: "currentRisk",
          label: "现状风险",
          attrs: { minWidth: 100, align: "center" },
          slot: true
        },
        {
          prop: "controlStatus",
          label: "管控",
          attrs: { minWidth: 90, align: "center" },
          slot: true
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
      this.allData = MOCK_RISK_IDENTIFICATION_LIST.map(item => ({ ...item }));
      this.handleSearch();
    },
    /**
     * 获取风险等级标签样式
     * @param {string} level - 风险等级
     */
    getRiskLevelStyle(level) {
      const item = this.riskLevelOptions.find(opt => opt.value === level);
      if (!item) {
        return {};
      }
      return {
        color: item.color,
        borderColor: item.color,
        backgroundColor: item.bg
      };
    },
    /**
     * 列表查询
     */
    handleSearch() {
      this.tableLoading = true;
      const { riskPointCode, riskPointType, riskPointName } = this.searchForm;
      const list = this.allData.filter(row => {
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
      this.pageProps.total = list.length;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.tableData = list.slice(start, start + this.pageProps.pageSize);
      this.tableLoading = false;
    },
    /**
     * 重置筛选
     */
    handleReset() {
      this.searchForm = {
        riskPointCode: "",
        riskPointType: "",
        riskPointName: ""
      };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 多选变更
     * @param {Array} rows - 选中行
     */
    handleSelectionChange(rows) {
      this.selected = rows || [];
    },
    /**
     * 新增
     */
    handleAdd() {
      this.$message.info("新增功能待开发");
    },
    /**
     * 导入风险辨识
     */
    handleImport() {
      this.$message.info("导入风险辨识功能待开发");
    },
    /**
     * 批量操作
     * @param {string} command - 命令
     */
    handleBatchCommand(command) {
      if (!this.selected.length) {
        this.$message.warning("请先选择数据");
        return;
      }
      if (command === "export") {
        this.$message.success(
          `已选择 ${this.selected.length} 条，导出功能待开发`
        );
        return;
      }
      if (command === "delete") {
        this.$confirm("确认删除所选记录？", "提示", { type: "warning" })
          .then(() => {
            const ids = this.selected.map(item => item.id);
            this.allData = this.allData.filter(row => !ids.includes(row.id));
            this.selected = [];
            this.$message.success("删除成功");
            this.handleSearch();
          })
          .catch(() => {});
      }
    },
    /**
     * 跳转详情页
     * @param {Object} row - 行数据
     * @param {string} tab - 默认 Tab
     */
    goToDetail(row, tab) {
      this.$router.push({
        name: "PingHuEhsRiskIdentificationDetail",
        query: {
          id: String(row.id),
          tab: tab || "identify"
        }
      });
    },
    /**
     * 风险辨识
     * @param {Object} row - 行数据
     */
    handleRiskIdentify(row) {
      this.goToDetail(row, "identify");
    },
    /**
     * 风险告知卡
     * @param {Object} row - 行数据
     */
    handleNotifyCard(row) {
      this.goToDetail(row, "notify");
    },
    /**
     * 检查事项
     * @param {Object} row - 行数据
     */
    handleInspectItem(row) {
      this.goToDetail(row, "inspect");
    }
  }
};
</script>

<style lang="scss" scoped>
.risk-identification-control-page {
  .m-level-stat-cards {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
    flex-wrap: wrap;
  }

  .m-level-stat-card {
    flex: 1;
    min-width: 180px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 80px;
    padding: 14px 20px;
    border-radius: 4px;
    color: #fff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);

    &__value {
      font-size: 26px;
      font-weight: 600;
      line-height: 1.2;
    }

    &__label {
      margin-top: 4px;
      font-size: 13px;
      opacity: 0.95;
    }

    &__icon {
      font-size: 40px;
      opacity: 0.35;
    }
  }

  .f-expand-btn {
    margin-right: 8px;
    padding-left: 0;
    color: #409eff;
  }

  .u-search-label {
    margin: 0 4px 0 8px;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  .search-item {
    margin-right: 8px;
  }

  .f-search-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
  }

  .u-selected-tip {
    font-size: 13px;
    color: #909399;
  }

  .m-identify-data {
    font-size: 12px;
    line-height: 1.6;
    color: #606266;
  }

  .u-control-status {
    display: inline-flex;
    align-items: center;
    font-size: 13px;

    .u-control-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      margin-right: 6px;
    }

    &.is-controlled {
      color: #67c23a;

      .u-control-dot {
        background: #67c23a;
      }
    }

    &.is-uncontrolled {
      color: #909399;

      .u-control-dot {
        background: #c0c4cc;
      }
    }
  }

  ::v-deep .el-table th {
    background-color: #f5f7fa !important;
    color: #303133;
    font-weight: 600;
  }
}
</style>
