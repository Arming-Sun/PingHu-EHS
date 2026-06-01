<template>
  <page-card border class="inspection-point-page ph-ehs-tabs-left">
    <template #header>
      <el-tabs
        v-model="activeTab"
        class="m-page-tabs"
        @tab-click="handleTabChange"
      >
        <el-tab-pane label="风险点位" name="risk" />
        <el-tab-pane label="自定义巡检点" name="custom" />
      </el-tabs>
    </template>

    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :table-index="true"
      size="small"
    >
      <template #search>
        <el-input
          v-model="searchForm.keyword"
          placeholder="巡检点编号/名称/区域"
          clearable
          prefix-icon="el-icon-search"
          class="f-keyword-input"
          @keyup.enter.native="handleSearch"
        />
        <span class="u-search-label">巡检点类型：</span>
        <el-select
          v-model="searchForm.pointType"
          clearable
          style="width: 120px"
          @change="handleSearch"
        >
          <el-option
            v-for="item in pointTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <template v-if="activeTab === 'risk'">
          <span class="u-search-label">风险等级：</span>
          <el-select
            v-model="searchForm.riskLevel"
            clearable
            style="width: 100px"
            @change="handleSearch"
          >
            <el-option
              v-for="item in riskLevelOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </template>
        <el-button @click="handleReset">重置</el-button>
        <div class="f-search-actions">
          <el-button
            v-if="activeTab === 'custom'"
            type="primary"
            icon="el-icon-plus"
            @click="handleAdd"
            >新增巡检点</el-button
          >
          <el-button v-if="activeTab === 'risk'" @click="handleSync"
            >同步风险点</el-button
          >
        </div>
      </template>

      <template #riskLevel="{ row }">
        <span class="u-risk-tag" :style="getRiskStyle(row.riskLevel)">{{
          row.riskLevel
        }}</span>
      </template>

      <template #keySite="{ row }">
        <el-tag :type="row.keySite ? 'danger' : 'info'" size="mini">{{
          row.keySite ? "是" : "否"
        }}</el-tag>
      </template>

      <template #syncStatus="{ row }">
        <span class="u-status-tag" :style="getStatusStyle(row.syncStatus)">{{
          row.syncStatus
        }}</span>
      </template>

      <template #status="{ row }">
        <span class="u-status-tag" :style="getStatusStyle(row.status)">{{
          row.status
        }}</span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="180" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >详情</el-button
            >
            <el-button type="text" size="small" @click="handleEdit(scope.row)"
              >编辑</el-button
            >
            <el-button
              v-if="activeTab === 'risk' && scope.row.syncStatus === '待同步'"
              type="text"
              size="small"
              @click="handleConfirm(scope.row)"
              >确认</el-button
            >
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  MOCK_RISK_POINT_LIST,
  MOCK_CUSTOM_POINT_LIST,
  POINT_TYPE_OPTIONS,
  RISK_LEVEL_OPTIONS
} from "../mock/inspection-point-mock";
import {
  getStatusTagStyle,
  RISK_LEVEL_STYLE
} from "../mock/hazard-governance-constants";

export default {
  name: "PhEhsInspectionPoint",
  data() {
    return {
      activeTab: "risk",
      tableLoading: false,
      riskData: [],
      customData: [],
      tableData: [],
      pointTypeOptions: POINT_TYPE_OPTIONS,
      riskLevelOptions: RISK_LEVEL_OPTIONS,
      searchForm: { keyword: "", pointType: "", riskLevel: "" },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      pageProps: { total: 0, currentPage: 1, pageSize: 10 }
    };
  },
  computed: {
    currentAllData() {
      return this.activeTab === "risk" ? this.riskData : this.customData;
    },
    tableProps() {
      if (this.activeTab === "risk") {
        return [
          {
            prop: "pointCode",
            label: "巡检点编号",
            attrs: { minWidth: 120, fixed: "left" }
          },
          {
            prop: "sourceRiskCode",
            label: "来源风险点编号",
            attrs: { minWidth: 130 }
          },
          {
            prop: "pointName",
            label: "巡检点名称",
            attrs: { minWidth: 160, showOverflowTooltip: true }
          },
          { prop: "pointType", label: "巡检点类型", attrs: { minWidth: 100 } },
          {
            prop: "areaName",
            label: "所属区域",
            attrs: { minWidth: 150, showOverflowTooltip: true }
          },
          {
            prop: "riskLevel",
            label: "风险等级",
            attrs: { minWidth: 90, align: "center" },
            slot: true
          },
          {
            prop: "measureCount",
            label: "管控措施数",
            attrs: { minWidth: 90, align: "center" }
          },
          { prop: "pointLeader", label: "点位负责人", attrs: { minWidth: 90 } },
          {
            prop: "keySite",
            label: "重点部位",
            attrs: { minWidth: 80, align: "center" },
            slot: true
          },
          {
            prop: "inspectFrequency",
            label: "排查频次",
            attrs: { minWidth: 90 }
          },
          {
            prop: "syncStatus",
            label: "同步状态",
            attrs: { minWidth: 90, align: "center" },
            slot: true
          },
          {
            prop: "status",
            label: "状态",
            attrs: { minWidth: 80, align: "center" },
            slot: true
          }
        ];
      }
      return [
        {
          prop: "pointCode",
          label: "巡检点编号",
          attrs: { minWidth: 120, fixed: "left" }
        },
        {
          prop: "pointName",
          label: "巡检点名称",
          attrs: { minWidth: 160, showOverflowTooltip: true }
        },
        { prop: "pointType", label: "巡检点类型", attrs: { minWidth: 100 } },
        {
          prop: "areaName",
          label: "所属区域",
          attrs: { minWidth: 150, showOverflowTooltip: true }
        },
        {
          prop: "location",
          label: "详细位置",
          attrs: { minWidth: 160, showOverflowTooltip: true }
        },
        { prop: "pointLeader", label: "点位负责人", attrs: { minWidth: 90 } },
        {
          prop: "rectifyPerson",
          label: "隐患整改人",
          attrs: { minWidth: 100 }
        },
        {
          prop: "keySite",
          label: "重点部位",
          attrs: { minWidth: 80, align: "center" },
          slot: true
        },
        {
          prop: "checkSheetCount",
          label: "关联检查表",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "status",
          label: "状态",
          attrs: { minWidth: 80, align: "center" },
          slot: true
        }
      ];
    }
  },
  mounted() {
    if (this.$route.query.tab === "custom") {
      this.activeTab = "custom";
    }
    this.riskData = MOCK_RISK_POINT_LIST.map(i => ({ ...i }));
    this.customData = MOCK_CUSTOM_POINT_LIST.map(i => ({ ...i }));
    this.handleSearch();
  },
  methods: {
    getStatusStyle: getStatusTagStyle,
    getRiskStyle(level) {
      const s = RISK_LEVEL_STYLE[level];
      return s
        ? { color: s.color, backgroundColor: s.bg, borderColor: s.border }
        : {};
    },
    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      return this.currentAllData.filter(row => {
        const matchType =
          !this.searchForm.pointType ||
          row.pointType === this.searchForm.pointType;
        const matchLevel =
          this.activeTab !== "risk" ||
          !this.searchForm.riskLevel ||
          row.riskLevel === this.searchForm.riskLevel;
        const matchKw =
          !kw ||
          [row.pointCode, row.pointName, row.areaName].some(v =>
            String(v)
              .toLowerCase()
              .includes(kw)
          );
        return matchType && matchLevel && matchKw;
      });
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
    handleTabChange() {
      this.searchForm = { keyword: "", pointType: "", riskLevel: "" };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    handleReset() {
      this.searchForm = { keyword: "", pointType: "", riskLevel: "" };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    handleAdd() {
      this.$router.push({ name: "PingHuEhsInspectionPointAdd" });
    },
    handleSync() {
      this.$message.success("已触发风险点位同步");
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      if (this.activeTab === "risk") {
        this.$router.push({
          name: "PingHuEhsRiskInspectionPointDetail",
          params: { id: String(row.id) }
        });
        return;
      }
      this.$router.push({
        name: "PingHuEhsCustomInspectionPointDetail",
        params: { id: String(row.id) }
      });
    },
    handleEdit(row) {
      this.$message.info(`编辑巡检点「${row.pointName}」`);
    },
    handleConfirm(row) {
      this.$message.success(`已确认巡检点「${row.pointName}」`);
      row.syncStatus = "已同步";
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../../../styles/page-tabs-left.scss";
.inspection-point-page {
  @include ph-ehs-page-tabs-left;
  .f-keyword-input {
    width: 240px;
    margin-right: 8px;
  }
  .u-search-label {
    margin: 0 4px 0 8px;
    font-size: 13px;
    color: #606266;
  }
  .f-search-actions {
    margin-left: auto;
    display: inline-flex;
    gap: 8px;
  }
  .u-status-tag,
  .u-risk-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }
  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
