<template>
  <page-card
    :title="$route.meta.title"
    border
    class="hazard-inspection-plan-page"
  >
    <!-- 标签 -->
    <div class="m-secondary-tabs">
      <div
        v-for="tab in secondaryTabOptions"
        :key="tab.value"
        :class="[
          'm-secondary-tab',
          { 'is-active': secondaryTab === tab.value }
        ]"
        @click="handleSecondaryTabChange(tab.value)"
      >
        {{ tab.label }}
      </div>
    </div>

    <!-- 温馨提示（风险排查） -->
    <div v-if="!isCustomTab" class="m-tip-bar">
      <i class="el-icon-info m-tip-bar__icon" />
      <span>
        温馨提示：本列表是基于风险辨识清单的管控层级、管控责任人自动生成的计划，每天定时生成，请按期执行。
      </span>
    </div>

    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :table-index="false"
      size="small"
    >
      <template #search>
        <span class="u-search-label">计划状态：</span>
        <el-select
          v-model="searchForm.planStatus"
          placeholder="请选择"
          clearable
          class="search-item"
          style="width: 120px"
          @change="handleSearch"
        >
          <el-option
            v-for="item in currentPlanStatusOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <el-input
          v-model="searchForm.planName"
          placeholder="请输入计划名称"
          clearable
          maxlength="50"
          show-word-limit
          class="f-plan-name-input"
          @keyup.enter.native="handleSearch"
        />
        <el-button v-if="!isCustomTab" @click="handleReset">重置</el-button>
        <div class="f-search-actions">
          <el-button
            v-if="isCustomTab"
            type="primary"
            icon="el-icon-plus"
            @click="handleAddCustom"
          >
            新增自定义点位排查
          </el-button>
        </div>
      </template>

      <template #planName="{ row }">
        <span class="u-ellipsis" :title="row.planName">{{ row.planName }}</span>
      </template>

      <template #planTimeRange="{ row }">
        {{ row.planTimeRange || `${row.startDate} ~ ${row.endDate}` }}
      </template>

      <template #planStatus="{ row }">
        <span class="u-status-tag" :style="getPlanStatusStyle(row.planStatus)">
          {{ row.planStatus }}
        </span>
      </template>

      <template #columnAfter>
        <el-table-column
          :label="isCustomTab ? '操作' : '操作'"
          :width="isCustomTab ? 200 : 90"
          fixed="right"
          align="center"
        >
          <template slot-scope="scope">
            <template v-if="isCustomTab">
              <el-button
                type="text"
                size="small"
                @click="handleDetail(scope.row)"
              >
                详情
              </el-button>
              <el-divider direction="vertical" />
              <el-button
                type="text"
                size="small"
                :disabled="scope.row.planStatus === '已结束'"
                @click="handleEdit(scope.row)"
              >
                编辑
              </el-button>
              <el-divider direction="vertical" />
              <el-dropdown
                trigger="click"
                @command="cmd => handleMore(cmd, scope.row)"
              >
                <el-button type="text" size="small">
                  更多<i class="el-icon-arrow-down el-icon--right" />
                </el-button>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item command="copy">复制计划</el-dropdown-item>
                  <el-dropdown-item command="stop">停用计划</el-dropdown-item>
                  <el-dropdown-item command="delete" divided
                    >删除</el-dropdown-item
                  >
                </el-dropdown-menu>
              </el-dropdown>
            </template>
            <el-button
              v-else
              type="primary"
              plain
              size="mini"
              @click="handleDetail(scope.row)"
            >
              详情
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  MOCK_INSPECTION_PLAN_LIST,
  MOCK_CUSTOM_PLAN_LIST,
  SECONDARY_TAB_OPTIONS,
  PLAN_STATUS_OPTIONS,
  PLAN_STATUS_STYLE,
  CUSTOM_PLAN_STATUS_OPTIONS,
  CUSTOM_PLAN_STATUS_STYLE
} from "./mock/hazard-inspection-plan-mock";

export default {
  name: "PhEhsHazardInspectionPlan",
  data() {
    return {
      tableLoading: false,
      riskData: [],
      customData: [],
      tableData: [],
      secondaryTab: "risk",
      secondaryTabOptions: SECONDARY_TAB_OPTIONS,
      searchForm: {
        planStatus: "",
        planName: ""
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
     * 是否为自定义点位排查标签
     */
    isCustomTab() {
      return this.secondaryTab === "custom";
    },
    /**
     * 当前标签下的计划状态选项
     */
    currentPlanStatusOptions() {
      return this.isCustomTab
        ? CUSTOM_PLAN_STATUS_OPTIONS
        : PLAN_STATUS_OPTIONS;
    },
    /**
     * 当前数据源
     */
    currentAllData() {
      return this.isCustomTab ? this.customData : this.riskData;
    },
    /**
     * 表格列配置
     */
    tableProps() {
      if (this.isCustomTab) {
        return [
          {
            prop: "planName",
            label: "计划名称",
            attrs: { minWidth: 200, showOverflowTooltip: true },
            slot: true
          },
          {
            prop: "planTimeRange",
            label: "计划起止时间",
            attrs: { minWidth: 200, align: "center" },
            slot: true
          },
          {
            prop: "planStatus",
            label: "计划状态",
            attrs: { minWidth: 100, align: "center" },
            slot: true
          },
          {
            prop: "inspectionObject",
            label: "检查对象",
            attrs: { minWidth: 130, showOverflowTooltip: true }
          },
          {
            prop: "frequency",
            label: "检查频次",
            attrs: { minWidth: 90, align: "center" }
          },
          {
            prop: "pointCount",
            label: "检查点位数",
            attrs: { minWidth: 100, align: "center" }
          },
          {
            prop: "personInCharge",
            label: "检查负责人",
            attrs: { minWidth: 100, align: "center" }
          },
          {
            prop: "issuedTaskCount",
            label: "已下发任务数",
            attrs: { minWidth: 110, align: "center" }
          }
        ];
      }
      return [
        {
          prop: "planCode",
          label: "计划编号",
          attrs: { minWidth: 120, fixed: "left" }
        },
        {
          prop: "planName",
          label: "计划名称",
          attrs: { minWidth: 200, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "controlLevel",
          label: "管控层级",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "inspectionObject",
          label: "检查对象",
          attrs: { minWidth: 120, showOverflowTooltip: true }
        },
        {
          prop: "inspectMode",
          label: "排查模式",
          attrs: { minWidth: 80, align: "center" }
        },
        {
          prop: "frequency",
          label: "检查频次",
          attrs: { minWidth: 80, align: "center" }
        },
        {
          prop: "generateType",
          label: "生成方式",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "planStatus",
          label: "计划状态",
          attrs: { minWidth: 90, align: "center" },
          slot: true
        },
        {
          prop: "pointCount",
          label: "检查点位数",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "personInCharge",
          label: "排查人员",
          attrs: { minWidth: 90, align: "center" }
        }
      ];
    }
  },
  mounted() {
    this.initData();
    if (this.$route.query.tab === "custom") {
      this.secondaryTab = "custom";
      this.handleSearch();
    }
  },
  methods: {
    /**
     * 初始化数据
     */
    initData() {
      this.riskData = MOCK_INSPECTION_PLAN_LIST.filter(
        item => item.secondaryType === "risk"
      ).map(item => ({ ...item }));
      this.customData = MOCK_CUSTOM_PLAN_LIST.map(item => ({ ...item }));
      this.handleSearch();
    },
    /**
     * 获取计划状态样式
     * @param {string} status - 计划状态
     */
    getPlanStatusStyle(status) {
      const styleMap = this.isCustomTab
        ? CUSTOM_PLAN_STATUS_STYLE
        : PLAN_STATUS_STYLE;
      const style = styleMap[status];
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
     * 筛选列表
     */
    getFilteredList() {
      const { planStatus, planName } = this.searchForm;
      const keyword = (planName || "").trim().toLowerCase();

      return this.currentAllData.filter(row => {
        const matchStatus = !planStatus || row.planStatus === planStatus;
        const matchName =
          !keyword || row.planName.toLowerCase().includes(keyword);
        return matchStatus && matchName;
      });
    },
    /**
     * 列表查询
     */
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
    /**
     * 二级标签切换
     * @param {string} value - 标签值
     */
    handleSecondaryTabChange(value) {
      if (this.secondaryTab === value) {
        return;
      }
      this.secondaryTab = value;
      this.searchForm = {
        planStatus: "",
        planName: ""
      };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 重置筛选
     */
    handleReset() {
      this.searchForm = {
        planStatus: "",
        planName: ""
      };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 新增自定义点位排查
     */
    handleAddCustom() {
      this.$router.push({ name: "PingHuEhsCustomPlanAdd" });
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      if (this.isCustomTab) {
        this.$router.push({
          name: "PingHuEhsCustomPlanDetail",
          params: { id: String(row.id) }
        });
        return;
      }
      this.$router.push({
        name: "PingHuEhsRiskInspectionPlanDetail",
        params: { id: String(row.id) }
      });
    },
    /**
     * 编辑计划
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      this.$message.info(`编辑计划「${row.planName}」，功能待开发`);
    },
    /**
     * 更多操作
     * @param {string} command - 命令
     * @param {Object} row - 行数据
     */
    handleMore(command, row) {
      if (command === "delete") {
        this.$confirm(`确认删除计划「${row.planName}」？`, "提示", {
          type: "warning"
        })
          .then(() => {
            this.customData = this.customData.filter(
              item => item.id !== row.id
            );
            this.$message.success("删除成功");
            this.handleSearch();
          })
          .catch(() => {});
        return;
      }
      if (command === "copy") {
        this.$message.success(`已复制计划「${row.planName}」，功能待开发`);
        return;
      }
      if (command === "stop") {
        this.$message.info(`停用计划「${row.planName}」，功能待开发`);
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.hazard-inspection-plan-page {
  .m-secondary-tabs {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 24px;
    padding: 12px 0 8px;
    border-bottom: 1px solid #ebeef5;
  }

  .m-secondary-tab {
    position: relative;
    padding: 4px 0;
    font-size: 14px;
    color: #409eff;
    cursor: pointer;
    white-space: nowrap;

    &:hover {
      color: #66b1ff;
    }

    &.is-active {
      font-weight: 500;

      &::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: -9px;
        height: 2px;
        background: #409eff;
      }
    }
  }

  .m-tip-bar {
    display: flex;
    align-items: flex-start;
    margin: 12px 0 16px;
    padding: 10px 14px;
    font-size: 13px;
    line-height: 1.6;
    color: #606266;
    background: #e6f7ff;
    border: 1px solid #bae7ff;
    border-radius: 4px;

    &__icon {
      flex-shrink: 0;
      margin-right: 8px;
      margin-top: 2px;
      font-size: 16px;
      color: #409eff;
    }
  }

  .u-search-label {
    margin-right: 4px;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  .search-item {
    margin-right: 12px;
  }

  .f-plan-name-input {
    width: 320px;
    margin-right: 8px;
  }

  .f-search-actions {
    display: inline-flex;
    align-items: center;
    margin-left: auto;
  }

  .u-ellipsis {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 10px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  ::v-deep .el-table th {
    background-color: #eef3f9 !important;
    color: #303133;
    font-weight: 600;
  }

  ::v-deep .el-table--striped .el-table__body tr.el-table__row--striped td {
    background: #fafbfc;
  }
}
</style>
