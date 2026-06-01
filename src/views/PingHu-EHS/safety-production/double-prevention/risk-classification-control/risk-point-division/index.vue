<template>
  <page-card border class="risk-point-division-page">
    <template #header>
      <div class="m-page-tabs">
        <div
          :class="['m-page-tab', { 'is-active': activeTab === 'list' }]"
          @click="switchTab('list')"
        >
          风险点划分
        </div>
        <div
          v-if="addTabVisible"
          :class="['m-page-tab', { 'is-active': activeTab === 'add' }]"
          @click="switchTab('add')"
        >
          <span>新增风险点</span>
          <i
            class="el-icon-close m-page-tab__close"
            @click.stop="closeAddTab"
          />
        </div>
      </div>
    </template>
    <template v-if="activeTab === 'list'" #sider>
      <div class="m-hierarchy-panel">
        <div class="m-hierarchy-panel__head">
          <span class="m-hierarchy-panel__title">风险层级</span>
          <el-button type="text" size="small" @click="handleAddArea">
            + 区域
          </el-button>
        </div>
        <div
          :class="['m-hierarchy-all', { 'is-active': !selectedUnitId }]"
          @click="handleShowAllPoints"
        >
          <i class="el-icon-menu" />
          <span>全部风险点</span>
          <span class="u-count">{{ allData.length }}</span>
        </div>
        <space-tree
          ref="hierarchyTree"
          :data="hierarchyTreeData"
          :filter="true"
          search-text="请输入区域/单元名称"
          node-key="id"
          :props="treeProps"
          :default-expanded-keys="defaultExpandedKeys"
          :set-default-key="selectedUnitId"
          class="m-hierarchy-tree"
          :node-click="handleTreeNodeClick"
        >
          <template #default="{ data }">
            <div class="m-tree-node">
              <span class="m-tree-node__label" :title="data.label">
                <i
                  :class="
                    data.nodeType === 'area'
                      ? 'el-icon-office-building'
                      : 'el-icon-folder'
                  "
                />
                {{ data.label }}
              </span>
              <span class="m-tree-node__actions" @click.stop>
                <el-button
                  v-if="data.nodeType === 'area'"
                  type="text"
                  size="mini"
                  title="新增风险单元"
                  @click="handleAddUnit(data)"
                >
                  <i class="el-icon-plus" />
                </el-button>
                <el-button
                  v-if="data.nodeType === 'area'"
                  type="text"
                  size="mini"
                  title="编辑区域"
                  @click="handleEditArea(data)"
                >
                  <i class="el-icon-edit" />
                </el-button>
                <el-button
                  v-if="data.nodeType === 'area' && canDeleteArea(data.id)"
                  type="text"
                  size="mini"
                  title="删除区域"
                  @click="handleDeleteArea(data)"
                >
                  <i class="el-icon-delete" />
                </el-button>
                <el-button
                  v-if="data.nodeType === 'unit'"
                  type="text"
                  size="mini"
                  title="编辑单元"
                  @click="handleEditUnit(data)"
                >
                  <i class="el-icon-edit" />
                </el-button>
                <el-button
                  v-if="data.nodeType === 'unit' && canDeleteUnit(data.id)"
                  type="text"
                  size="mini"
                  title="删除单元"
                  @click="handleDeleteUnit(data)"
                >
                  <i class="el-icon-delete" />
                </el-button>
              </span>
            </div>
          </template>
        </space-tree>
      </div>
    </template>
    <!-- 列表 -->
    <template v-if="activeTab === 'list'">
      <div class="m-stat-cards">
        <div class="m-stat-card">
          <div class="m-stat-card__content">
            <div class="m-stat-card__value">
              {{ statistics.createdCount }}个
            </div>
            <div class="m-stat-card__label">已创建风险点</div>
          </div>
          <i class="el-icon-s-flag m-stat-card__icon" />
        </div>
        <div class="m-stat-card">
          <div class="m-stat-card__content">
            <div class="m-stat-card__value">
              {{ statistics.identifiedCount }}个
            </div>
            <div class="m-stat-card__label">已辨识风险点</div>
          </div>
          <i class="el-icon-s-claim m-stat-card__icon" />
        </div>
      </div>
      <div v-if="selectedUnitId" class="m-filter-tip">
        <span>当前筛选：{{ currentUnitLabel }}</span>
        <el-button type="text" @click="handleShowAllPoints">查看全部</el-button>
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
              :class="
                searchExpanded ? 'el-icon-arrow-up' : 'el-icon-arrow-right'
              "
            />
          </el-button>
          <template v-if="searchExpanded">
            <span class="u-search-label">风险点编号：</span>
            <el-input
              v-model="searchForm.riskPointCode"
              placeholder="请输入风险点编号"
              clearable
              class="search-item"
              style="width: 180px"
              @keyup.enter.native="handleSearch"
            />
            <span class="u-search-label">风险点类型：</span>
            <el-select
              v-model="searchForm.riskPointType"
              placeholder="请选择风险点类型"
              clearable
              class="search-item"
              style="width: 160px"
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
              style="width: 180px"
              @keyup.enter.native="handleSearch"
            />
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
          </template>
          <div class="f-search-actions">
            <el-button type="primary" @click="handleAdd">新增</el-button>
            <el-button type="primary" plain @click="handleImport">
              导入风险点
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
        <template #columnAfter>
          <el-table-column label="操作" width="180" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" @click="handleDetail(scope.row)">
                详情
              </el-button>
              <el-button type="text" @click="handleEdit(scope.row)">
                编辑
              </el-button>
              <el-dropdown
                trigger="click"
                @command="cmd => handleMore(cmd, scope.row)"
              >
                <el-button type="text">
                  更多<i class="el-icon-arrow-down el-icon--right" />
                </el-button>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item command="copy">复制</el-dropdown-item>
                  <el-dropdown-item command="delete">删除</el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </template>
          </el-table-column>
        </template>
      </space-table-page>
    </template>
    <!-- 新增风险点 -->
    <template v-else-if="activeTab === 'add'">
      <div class="m-add-header">
        <el-button type="text" icon="el-icon-arrow-left" @click="closeAddTab">
          返回
        </el-button>
        <span class="m-add-header__title">新增风险点</span>
      </div>
      <risk-point-add-form
        ref="riskPointAddForm"
        :parent-context="addFormParentContext"
        @submit="handleAddSubmit"
        @cancel="closeAddTab"
      />
    </template>
    <risk-area-form-dialog
      ref="riskAreaFormDialog"
      @submit="handleAreaSubmit"
    />
    <risk-unit-form-dialog
      ref="riskUnitFormDialog"
      @submit="handleUnitSubmit"
    />
    <risk-point-import-dialog
      ref="riskPointImportDialog"
      :areas="riskAreas"
      :units="riskUnits"
      @success="handleImportSuccess"
    />
  </page-card>
</template>
<script>
import RiskPointAddForm from "./components/RiskPointAddForm.vue";
import RiskPointImportDialog from "./components/RiskPointImportDialog.vue";
import RiskAreaFormDialog from "./components/RiskAreaFormDialog.vue";
import RiskUnitFormDialog from "./components/RiskUnitFormDialog.vue";
import {
  MOCK_RISK_POINTS,
  MOCK_RISK_AREAS,
  MOCK_RISK_UNITS,
  RISK_POINT_TYPE_OPTIONS,
  NODE_TYPE,
  buildRiskHierarchyTree,
  enrichRiskPointRow,
  genRiskPointCode,
  getNextRiskPointSeqInArea,
  countPointsByUnitId,
  validateImportRowHierarchy
} from "./mock/risk-point-mock";
export default {
  name: "PhEhsRiskPointDivision",
  components: {
    RiskPointAddForm,
    RiskPointImportDialog,
    RiskAreaFormDialog,
    RiskUnitFormDialog
  },
  data() {
    return {
      activeTab: "list",
      addTabVisible: false,
      tableLoading: false,
      searchExpanded: true,
      tableData: [],
      allData: [],
      riskAreas: [],
      riskUnits: [],
      selected: [],
      selectedUnitId: "",
      defaultExpandedKeys: [],
      statistics: {
        createdCount: 0,
        identifiedCount: 0
      },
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
      treeProps: { label: "label", children: "children" }
    };
  },
  computed: {
    /**
     * 左侧层级树数据
     */
    hierarchyTreeData() {
      return buildRiskHierarchyTree(this.riskAreas, this.riskUnits);
    },
    /**
     * 当前选中单元展示名
     */
    currentUnitLabel() {
      const unit = this.riskUnits.find(item => item.id === this.selectedUnitId);
      if (!unit) {
        return "";
      }
      const area = this.riskAreas.find(item => item.id === unit.areaId);
      return `${area ? area.areaName : ""} / ${unit.unitName}`;
    },
    /**
     * 新增表单父级上下文
     */
    addFormParentContext() {
      const unit = this.riskUnits.find(item => item.id === this.selectedUnitId);
      if (!unit) {
        return {
          riskUnitId: "",
          riskAreaId: "",
          riskAreaName: "",
          riskUnitName: "",
          locationLabel: "--"
        };
      }
      const area = this.riskAreas.find(item => item.id === unit.areaId);
      return {
        riskUnitId: unit.id,
        riskAreaId: area ? area.id : "",
        riskAreaName: area ? area.areaName : "",
        riskUnitName: unit.unitName,
        locationLabel: unit.locationLabel || "--"
      };
    },
    /**
     * 表格列配置
     */
    tableProps() {
      return [
        {
          prop: "riskPointCode",
          label: "风险点编号",
          attrs: { minWidth: 130 }
        },
        {
          prop: "riskAreaName",
          label: "风险区域",
          attrs: { minWidth: 110 }
        },
        {
          prop: "riskUnitName",
          label: "风险单元",
          attrs: { minWidth: 120 }
        },
        {
          prop: "riskPointType",
          label: "风险点类型",
          attrs: { minWidth: 100 }
        },
        {
          prop: "riskPointName",
          label: "风险点名称",
          attrs: { minWidth: 140 }
        },
        {
          prop: "illustration",
          label: "图示",
          attrs: { minWidth: 80, align: "center" }
        },
        {
          prop: "evaluationMethod",
          label: "评估方法",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "riskPointDesc",
          label: "风险点描述",
          attrs: { minWidth: 160 }
        },
        {
          prop: "updateFrequency",
          label: "更新频率",
          attrs: { minWidth: 90, align: "center" }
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
      this.riskAreas = MOCK_RISK_AREAS.map(item => ({ ...item }));
      this.riskUnits = MOCK_RISK_UNITS.map(item => ({ ...item }));
      this.allData = MOCK_RISK_POINTS.map(item =>
        enrichRiskPointRow({ ...item }, this.riskAreas, this.riskUnits)
      );
      this.defaultExpandedKeys = this.riskAreas.map(item => item.id);
      this.selectedUnitId = "";
      this.refreshTree();
      this.updateStatistics();
      this.handleSearch();
    },
    /**
     * 刷新树组件
     */
    refreshTree() {
      this.$nextTick(() => {
        if (this.$refs.hierarchyTree && this.$refs.hierarchyTree.$refs.tree) {
          this.$refs.hierarchyTree.$refs.tree.setCurrentKey(
            this.selectedUnitId || null
          );
        }
      });
    },
    /**
     * 更新统计卡片
     */
    updateStatistics() {
      this.statistics.createdCount = this.allData.length;
      this.statistics.identifiedCount = this.allData.length;
    },
    /**
     * 切换页签
     * @param {string} tab - 页签标识
     */
    switchTab(tab) {
      if (tab === "add" && !this.selectedUnitId) {
        this.$message.warning("请先在左侧树中选择风险单元");
        return;
      }
      this.activeTab = tab;
    },
    /**
     * 树节点点击：区域展开/收起，单元筛选列表
     * @param {Object} data - 节点数据
     * @param {Object} node - 树节点
     */
    handleTreeNodeClick(data, node) {
      if (!data || !node) {
        return;
      }
      if (data.nodeType === NODE_TYPE.AREA) {
        node.expanded = !node.expanded;
        return;
      }
      if (data.nodeType === NODE_TYPE.UNIT) {
        this.selectedUnitId = data.id;
        this.pageProps.currentPage = 1;
        this.handleSearch();
      }
    },
    /**
     * 显示全部风险点
     */
    handleShowAllPoints() {
      this.selectedUnitId = "";
      this.pageProps.currentPage = 1;
      this.refreshTree();
      this.handleSearch();
    },
    /**
     * 是否可删除区域（无下属单元）
     * @param {string} areaId - 区域 id
     */
    canDeleteArea(areaId) {
      return !this.riskUnits.some(item => item.areaId === areaId);
    },
    /**
     * 是否可删除单元（无下属风险点）
     * @param {string} unitId - 单元 id
     */
    canDeleteUnit(unitId) {
      return countPointsByUnitId(unitId, this.allData) === 0;
    },
    /**
     * 打开新增区域弹窗
     */
    handleAddArea() {
      this.$refs.riskAreaFormDialog.openAdd();
    },
    /**
     * 编辑区域
     * @param {Object} data - 树节点数据
     */
    handleEditArea(data) {
      const area = this.riskAreas.find(item => item.id === data.id);
      if (area) {
        this.$refs.riskAreaFormDialog.openEdit(area);
      }
    },
    /**
     * 删除区域（仅无单元时）
     * @param {Object} data - 树节点数据
     */
    handleDeleteArea(data) {
      if (!this.canDeleteArea(data.id)) {
        this.$message.warning("该区域下存在风险单元，请先删除所有风险单元");
        return;
      }
      this.$confirm(`确认删除风险区域「${data.label}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          this.riskAreas = this.riskAreas.filter(item => item.id !== data.id);
          this.$message.success("删除成功");
          this.refreshTree();
        })
        .catch(() => {});
    },
    /**
     * 区域表单提交
     * @param {Object} payload - 表单数据
     */
    handleAreaSubmit(payload) {
      const name = payload.areaName.trim();
      const duplicate = this.riskAreas.some(
        item =>
          item.areaName === name &&
          (payload.mode !== "edit" || item.id !== payload.id)
      );
      if (duplicate) {
        this.$message.warning("风险区域名称已存在");
        return;
      }
      if (payload.mode === "edit") {
        const area = this.riskAreas.find(item => item.id === payload.id);
        if (area) {
          area.areaName = name;
          this.allData = this.allData.map(row => {
            if (row.riskAreaId === area.id) {
              return { ...row, riskAreaName: name };
            }
            return row;
          });
        }
        this.$message.success("编辑成功");
      } else {
        const newArea = {
          id: `area-${Date.now()}`,
          areaName: name,
          sort: this.riskAreas.length + 1
        };
        this.riskAreas.push(newArea);
        this.defaultExpandedKeys.push(newArea.id);
        this.$message.success("新增成功");
      }
      this.refreshTree();
      this.handleSearch();
    },
    /**
     * 打开新增单元弹窗
     * @param {Object} data - 区域节点数据
     */
    handleAddUnit(data) {
      const area = this.riskAreas.find(item => item.id === data.id);
      if (area) {
        this.$refs.riskUnitFormDialog.openAdd(area);
      }
    },
    /**
     * 编辑单元
     * @param {Object} data - 树节点数据
     */
    handleEditUnit(data) {
      const unit = this.riskUnits.find(item => item.id === data.id);
      if (unit) {
        this.$refs.riskUnitFormDialog.openEdit(unit, data.areaName);
      }
    },
    /**
     * 删除单元（仅无风险点时）
     * @param {Object} data - 树节点数据
     */
    handleDeleteUnit(data) {
      if (!this.canDeleteUnit(data.id)) {
        this.$message.warning("该单元下存在风险点，请先删除所有风险点");
        return;
      }
      this.$confirm(`确认删除风险单元「${data.label}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          this.riskUnits = this.riskUnits.filter(item => item.id !== data.id);
          if (this.selectedUnitId === data.id) {
            this.selectedUnitId = "";
          }
          this.$message.success("删除成功");
          this.refreshTree();
          this.handleSearch();
        })
        .catch(() => {});
    },
    /**
     * 单元表单提交
     * @param {Object} payload - 表单数据
     */
    handleUnitSubmit(payload) {
      const duplicate = this.riskUnits.some(
        item =>
          item.areaId === payload.areaId &&
          item.unitName === payload.unitName &&
          (payload.mode !== "edit" || item.id !== payload.id)
      );
      if (duplicate) {
        this.$message.warning("同一区域下单元名称已存在");
        return;
      }
      if (payload.mode === "edit") {
        const unit = this.riskUnits.find(item => item.id === payload.id);
        if (unit) {
          Object.assign(unit, {
            unitName: payload.unitName,
            unitType: payload.unitType,
            location: payload.location,
            locationLabel: payload.locationLabel
          });
          this.allData = this.allData.map(row => {
            if (row.riskUnitId === unit.id) {
              return enrichRiskPointRow(
                { ...row, riskUnitId: unit.id },
                this.riskAreas,
                this.riskUnits
              );
            }
            return row;
          });
        }
        this.$message.success("编辑成功");
      } else {
        this.riskUnits.push({
          id: `unit-${Date.now()}`,
          areaId: payload.areaId,
          unitName: payload.unitName,
          unitType: payload.unitType,
          location: payload.location,
          locationLabel: payload.locationLabel
        });
        this.$message.success("新增成功");
      }
      this.refreshTree();
      this.handleSearch();
    },
    /**
     * 获取筛选后的列表
     */
    getFilteredList() {
      const { riskPointCode, riskPointType, riskPointName } = this.searchForm;
      return this.allData.filter(row => {
        const matchUnit =
          !this.selectedUnitId || row.riskUnitId === this.selectedUnitId;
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
        return matchUnit && matchCode && matchType && matchName;
      });
    },
    /**
     * 列表查询（mock 筛选 + 分页）
     */
    handleSearch() {
      this.tableLoading = true;
      const list = this.getFilteredList();
      this.pageProps.total = list.length;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.tableData = list.slice(start, start + this.pageProps.pageSize);
      this.tableLoading = false;
    },
    /**
     * 重置筛选条件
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
     * 打开新增页签
     */
    handleAdd() {
      if (!this.selectedUnitId) {
        this.$message.warning("请先在左侧树中选择风险单元后再新增风险点");
        return;
      }
      this.addTabVisible = true;
      this.activeTab = "add";
      this.$nextTick(() => {
        if (this.$refs.riskPointAddForm) {
          this.$refs.riskPointAddForm.resetForm(this.selectedUnitId);
        }
      });
    },
    /**
     * 关闭新增页签
     */
    closeAddTab() {
      this.activeTab = "list";
      this.addTabVisible = false;
    },
    /**
     * 新增提交
     * @param {Object} form - 表单数据
     */
    handleAddSubmit(form) {
      const unit = this.riskUnits.find(item => item.id === form.riskUnitId);
      const area = unit
        ? this.riskAreas.find(item => item.id === unit.areaId)
        : null;
      const areaName = area ? area.areaName : "";
      const seq = getNextRiskPointSeqInArea(
        areaName,
        this.allData,
        this.riskUnits,
        this.riskAreas
      );
      const newRow = enrichRiskPointRow(
        {
          id: String(Date.now()),
          riskUnitId: form.riskUnitId,
          riskPointCode: genRiskPointCode(areaName, seq),
          riskPointType: form.riskPointType,
          riskPointName: form.riskPointName,
          illustration: "--",
          evaluationMethod: form.evaluationMethod,
          riskLevel: form.riskLevel,
          dutyDeptLabel: form.dutyDeptLabel,
          dutyPersonId: form.dutyPersonId,
          dutyPersonName: form.dutyPersonName,
          riskPointDesc: form.riskPointDesc || "--",
          updateFrequency: "1年"
        },
        this.riskAreas,
        this.riskUnits
      );
      this.allData.unshift(newRow);
      this.updateStatistics();
      this.$message.success("新增成功");
      this.closeAddTab();
      this.handleSearch();
    },
    /**
     * 打开导入风险点弹窗
     */
    handleImport() {
      if (this.$refs.riskPointImportDialog) {
        this.$refs.riskPointImportDialog.open();
      }
    },
    /**
     * 导入成功回调（mock）
     * @param {Object} payload - 导入结果
     */
    handleImportSuccess(payload) {
      const { rows = [], importMode } = payload || {};
      if (!rows.length) {
        return;
      }
      rows.forEach((row, index) => {
        const check = validateImportRowHierarchy(
          row,
          this.riskAreas,
          this.riskUnits
        );
        if (!check.valid) {
          this.$message.error(check.message);
          return;
        }
        const { area, unit } = check;
        const seq = getNextRiskPointSeqInArea(
          area.areaName,
          this.allData,
          this.riskUnits,
          this.riskAreas
        );
        const newRow = enrichRiskPointRow(
          {
            id: String(Date.now() + index),
            riskUnitId: unit.id,
            riskPointCode: genRiskPointCode(area.areaName, seq + index),
            riskPointType: row.riskPointType,
            riskPointName: row.riskPointName,
            illustration: row.illustration || "--",
            evaluationMethod: row.evaluationMethod,
            riskLevel: row.riskLevel,
            dutyDeptLabel: row.dutyDeptLabel,
            dutyPersonName: row.dutyPersonName,
            riskPointDesc: row.riskPointDesc || "--",
            updateFrequency: row.updateFrequency || "1年"
          },
          this.riskAreas,
          this.riskUnits
        );
        if (importMode === "cover") {
          const existIndex = this.allData.findIndex(
            item => item.riskPointName === newRow.riskPointName
          );
          if (existIndex > -1) {
            newRow.id = this.allData[existIndex].id;
            newRow.riskPointCode = this.allData[existIndex].riskPointCode;
            this.allData.splice(existIndex, 1, newRow);
            return;
          }
        }
        this.allData.unshift(newRow);
      });
      this.updateStatistics();
      this.handleSearch();
    },
    /**
     * 批量操作
     * @param {string} command - 操作命令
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
        this.$confirm("确认删除所选风险点？", "提示", {
          type: "warning"
        })
          .then(() => {
            const ids = this.selected.map(item => item.id);
            this.allData = this.allData.filter(row => !ids.includes(row.id));
            this.updateStatistics();
            this.selected = [];
            this.$message.success("删除成功");
            this.handleSearch();
          })
          .catch(() => {});
      }
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      this.$router.push({
        name: "PingHuEhsRiskPointDivisionDetail",
        params: { id: String(row.id) }
      });
    },
    /**
     * 编辑
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      this.$message.info(`编辑：${row.riskPointName}`);
    },
    /**
     * 更多操作
     * @param {string} command - 命令
     * @param {Object} row - 行数据
     */
    handleMore(command, row) {
      if (command === "copy") {
        this.$message.info(`复制：${row.riskPointName}`);
        return;
      }
      if (command === "delete") {
        this.$confirm(`确认删除风险点「${row.riskPointName}」？`, "提示", {
          type: "warning"
        })
          .then(() => {
            this.allData = this.allData.filter(item => item.id !== row.id);
            this.updateStatistics();
            this.$message.success("删除成功");
            this.handleSearch();
          })
          .catch(() => {});
      }
    }
  }
};
</script>
<style lang="scss" scoped>
@import "../../../styles/page-tabs-left.scss";
.risk-point-division-page {
  @include ph-ehs-page-tabs-left;
  ::v-deep .page-card-body.has-sider .page-card-sider__content {
    width: 280px;
    min-width: 280px;
    padding: 12px;
    border-right: 1px solid #ebeef5;
  }
  ::v-deep .page-card-body.has-sider .page-card__content {
    padding: 16px;
  }
  .m-page-tabs {
    gap: 4px;
  }
  .m-page-tab {
    display: inline-flex;
    align-items: center;
    padding: 0 16px;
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
    &__close {
      margin-left: 8px;
      font-size: 12px;
      color: #909399;
      &:hover {
        color: #f56c6c;
      }
    }
  }
  .m-hierarchy-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 400px;
    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
    }
    &__title {
      font-size: 14px;
      font-weight: 500;
      color: #303133;
    }
  }
  .m-hierarchy-all {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
    padding: 8px 10px;
    font-size: 13px;
    color: #606266;
    border-radius: 4px;
    cursor: pointer;
    transition: background 0.2s;
    &:hover,
    &.is-active {
      background: #ecf5ff;
      color: #409eff;
    }
    .u-count {
      margin-left: auto;
      font-size: 12px;
      color: #909399;
    }
  }
  .m-hierarchy-tree {
    flex: 1;
    overflow: auto;
    ::v-deep .search-input {
      margin: 0 0 8px;
      width: 100%;
    }
  }
  .m-tree-node {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
    padding-right: 4px;
    &__label {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      i {
        margin-right: 4px;
        color: #909399;
      }
    }
    &__actions {
      flex-shrink: 0;
      opacity: 0;
      transition: opacity 0.2s;
      .el-button {
        padding: 2px;
        margin-left: 0;
      }
    }
    &:hover .m-tree-node__actions {
      opacity: 1;
    }
  }
  .m-filter-tip {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
    padding: 8px 12px;
    font-size: 13px;
    color: #606266;
    background: #f4f8ff;
    border-radius: 4px;
  }
  .m-add-header {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #ebeef5;
    .el-button {
      padding-left: 0;
      font-size: 14px;
    }
    &__title {
      margin-left: 4px;
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }
  }
  .m-stat-cards {
    display: flex;
    gap: 16px;
    margin-bottom: 16px;
  }
  .m-stat-card {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 88px;
    padding: 16px 24px;
    border-radius: 4px;
    background: linear-gradient(135deg, #3a7bd5 0%, #2563b8 100%);
    color: #fff;
    box-shadow: 0 2px 8px rgba(37, 99, 184, 0.25);
    &__value {
      font-size: 28px;
      font-weight: 600;
      line-height: 1.2;
    }
    &__label {
      margin-top: 6px;
      font-size: 14px;
      opacity: 0.92;
    }
    &__icon {
      font-size: 48px;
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
  ::v-deep .el-table th {
    background-color: #e8f1fc !important;
    color: #303133;
    font-weight: 600;
  }
  ::v-deep .el-table--striped .el-table__body tr.el-table__row--striped td {
    background: #f5f9ff;
  }
}
</style>
