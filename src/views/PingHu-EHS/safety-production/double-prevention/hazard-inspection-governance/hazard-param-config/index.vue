<template>
  <page-card border class="hazard-param-config-page ph-ehs-tabs-left">
    <template #header>
      <el-tabs
        v-model="activeTab"
        class="m-page-tabs"
        @tab-click="handleTabChange"
      >
        <el-tab-pane label="隐患等级设置" name="hazardLevel" />
        <el-tab-pane label="隐患类型配置" name="hazardType" />
        <el-tab-pane label="检查类型配置" name="inspectionType" />
        <el-tab-pane label="整改流程配置" name="rectifyFlow" />
      </el-tabs>
    </template>

    <div class="m-toolbar">
      <el-button
        type="primary"
        icon="el-icon-plus"
        size="small"
        @click="handleAdd"
        >新增</el-button
      >
    </div>

    <el-table
      v-loading="tableLoading"
      :data="tableData"
      border
      stripe
      size="small"
      class="m-config-table"
    >
      <el-table-column type="index" label="序号" width="55" align="center" />
      <el-table-column
        v-for="col in currentColumns"
        :key="col.prop"
        :prop="col.prop"
        :label="col.label"
        :min-width="col.minWidth"
        :width="col.width"
        :align="col.align || 'left'"
        show-overflow-tooltip
      >
        <template slot-scope="scope">
          <template v-if="col.prop === 'status'">
            <span
              class="u-status-tag"
              :style="getStatusStyle(scope.row.status)"
              >{{ scope.row.status }}</span
            >
          </template>
          <template v-else-if="col.prop === 'systemBuiltIn'">
            {{ scope.row.systemBuiltIn ? "是" : "否" }}
          </template>
          <template
            v-else-if="
              col.prop === 'needSpecialPlan' || col.prop === 'needReviewer'
            "
          >
            {{ scope.row[col.prop] ? "是" : "否" }}
          </template>
          <template v-else-if="col.prop === 'levelColor'">
            <span
              class="u-color-dot"
              :style="{ background: scope.row.levelColor }"
            />
            {{ scope.row.levelColor }}
          </template>
          <template v-else>{{ scope.row[col.prop] }}</template>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="140" fixed="right" align="center">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="handleEdit(scope.row)"
            >编辑</el-button
          >
          <el-button
            type="text"
            size="small"
            class="u-danger-text"
            :disabled="scope.row.systemBuiltIn"
            @click="handleDelete(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </page-card>
</template>

<script>
import {
  MOCK_HAZARD_LEVEL_CONFIG,
  MOCK_HAZARD_TYPE_CONFIG,
  MOCK_INSPECTION_TYPE_CONFIG,
  MOCK_RECTIFY_FLOW_CONFIG
} from "../mock/hazard-param-config-mock";
import { getStatusTagStyle } from "../mock/hazard-governance-constants";

const COLUMN_MAP = {
  hazardLevel: [
    { prop: "levelCode", label: "等级编号", minWidth: 100 },
    { prop: "levelName", label: "等级名称", minWidth: 100 },
    { prop: "levelKey", label: "等级代码", minWidth: 90 },
    { prop: "levelColor", label: "等级颜色", minWidth: 100 },
    { prop: "judgeStandard", label: "判定标准", minWidth: 200 },
    { prop: "relatedRiskLevels", label: "关联风险等级", minWidth: 120 },
    { prop: "rectifyDays", label: "整改时限(天)", width: 110, align: "center" },
    { prop: "acceptDays", label: "验收时限(天)", width: 110, align: "center" },
    { prop: "approveLevel", label: "审批层级", minWidth: 90 },
    { prop: "needSpecialPlan", label: "专项方案", width: 90, align: "center" },
    { prop: "needReviewer", label: "复核人", width: 80, align: "center" },
    { prop: "sortNo", label: "排序", width: 60, align: "center" },
    { prop: "status", label: "状态", width: 80, align: "center" },
    { prop: "systemBuiltIn", label: "系统内置", width: 80, align: "center" }
  ],
  hazardType: [
    { prop: "typeCode", label: "类型编号", minWidth: 100 },
    { prop: "typeName", label: "类型名称", minWidth: 100 },
    { prop: "typeKey", label: "类型代码", minWidth: 100 },
    { prop: "gb6441", label: "GB6441对照", minWidth: 120 },
    { prop: "sortNo", label: "排序", width: 60, align: "center" },
    { prop: "status", label: "状态", width: 80, align: "center" },
    { prop: "systemBuiltIn", label: "系统内置", width: 80, align: "center" }
  ],
  inspectionType: [
    { prop: "typeCode", label: "类型编号", minWidth: 100 },
    { prop: "typeName", label: "类型名称", minWidth: 100 },
    { prop: "typeKey", label: "类型代码", minWidth: 100 },
    { prop: "measureTypes", label: "关联管控措施类型", minWidth: 140 },
    { prop: "defaultFrequency", label: "默认排查频次", minWidth: 110 },
    { prop: "sortNo", label: "排序", width: 60, align: "center" },
    { prop: "status", label: "状态", width: 80, align: "center" },
    { prop: "systemBuiltIn", label: "系统内置", width: 80, align: "center" }
  ],
  rectifyFlow: [
    { prop: "flowCode", label: "流程编号", minWidth: 100 },
    { prop: "flowName", label: "流程名称", minWidth: 140 },
    { prop: "hazardLevel", label: "适用隐患等级", minWidth: 110 },
    { prop: "steps", label: "流程步骤", minWidth: 280 },
    { prop: "overdueUpgrade", label: "超期升级通知", minWidth: 200 },
    { prop: "status", label: "状态", width: 80, align: "center" }
  ]
};

export default {
  name: "PhEhsHazardParamConfig",
  data() {
    return {
      activeTab: "hazardLevel",
      tableLoading: false,
      levelData: [],
      typeData: [],
      inspectionTypeData: [],
      flowData: [],
      tableData: []
    };
  },
  computed: {
    currentColumns() {
      return COLUMN_MAP[this.activeTab] || [];
    },
    currentAllData() {
      const map = {
        hazardLevel: this.levelData,
        hazardType: this.typeData,
        inspectionType: this.inspectionTypeData,
        rectifyFlow: this.flowData
      };
      return map[this.activeTab] || [];
    }
  },
  mounted() {
    this.levelData = MOCK_HAZARD_LEVEL_CONFIG.map(i => ({ ...i }));
    this.typeData = MOCK_HAZARD_TYPE_CONFIG.map(i => ({ ...i }));
    this.inspectionTypeData = MOCK_INSPECTION_TYPE_CONFIG.map(i => ({ ...i }));
    this.flowData = MOCK_RECTIFY_FLOW_CONFIG.map(i => ({ ...i }));
    this.loadTable();
  },
  methods: {
    getStatusStyle: getStatusTagStyle,
    loadTable() {
      this.tableLoading = true;
      this.tableData = this.currentAllData.map(i => ({ ...i }));
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    handleTabChange() {
      this.loadTable();
    },
    handleAdd() {
      this.$message.info("新增配置功能待开发");
    },
    handleEdit(row) {
      this.$message.info(
        `编辑「${row.levelName || row.typeName || row.flowName}」`
      );
    },
    handleDelete(row) {
      if (row.systemBuiltIn) return;
      this.$confirm("确认删除该配置？", "提示", { type: "warning" })
        .then(() => this.$message.success("删除成功"))
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../../../styles/page-tabs-left.scss";
.hazard-param-config-page {
  @include ph-ehs-page-tabs-left;
  .m-toolbar {
    margin-bottom: 12px;
  }
  .m-config-table {
    width: 100%;
  }
  .u-status-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }
  .u-color-dot {
    display: inline-block;
    width: 12px;
    height: 12px;
    border-radius: 2px;
    margin-right: 4px;
    vertical-align: middle;
  }
  .u-danger-text {
    color: #f56c6c;
  }
  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
