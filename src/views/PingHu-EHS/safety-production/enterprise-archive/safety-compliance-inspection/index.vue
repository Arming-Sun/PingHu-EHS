<template>
  <page-card border class="safety-compliance-inspection-page">
    <template #sider>
      <div class="m-unit-panel">
        <div class="m-unit-panel__title">
          <i class="el-icon-office-building" />
          <span>所属单位</span>
        </div>
        <space-tree
          :data="unitTreeData"
          :filter="true"
          search-text="请输入单位名称"
          node-key="id"
          :props="treeProps"
          :default-expand-all="true"
          :set-default-key="selectedUnitId"
          class="m-unit-tree"
          @node-click="handleUnitNodeClick"
        />
      </div>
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
      index-lable="序号"
      size="small"
    >
      <template #search>
        <span class="u-search-label">资源类型：</span>
        <el-select
          v-model="searchForm.resourceType"
          placeholder="请选择资源类型"
          clearable
          style="width: 160px"
          @change="handleSearch"
        >
          <el-option
            v-for="item in resourceTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <span class="u-search-label">搜索查询：</span>
        <el-input
          v-model="searchForm.keyword"
          placeholder="请输入关键词查询"
          clearable
          prefix-icon="el-icon-search"
          class="f-keyword-input"
          @keyup.enter.native="handleSearch"
        />
      </template>

      <template #customerNature="{ row }">
        <span
          v-if="row.customerNature && row.customerNature !== '--'"
          class="u-nature-tag"
          :class="
            row.customerNature === '企业客户'
              ? 'is-enterprise'
              : 'is-individual'
          "
        >
          {{ row.customerNature }}
        </span>
        <span v-else class="u-empty-text">--</span>
      </template>

      <template #chargePerson="{ row }">
        <span>{{ row.chargePerson || "--" }}</span>
      </template>

      <template #projectName="{ row }">
        <span>{{ row.projectName || "--" }}</span>
      </template>

      <template #resourceTypeCol="{ row }">
        <span>{{ row.resourceType || "--" }}</span>
      </template>

      <template #onTimeRate="{ row }">
        <span>{{ formatRate(row.onTimeRate) }}</span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="100" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >查看详情</el-button
            >
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  RESOURCE_TYPE_OPTIONS,
  MOCK_UNIT_TREE,
  MOCK_COMPLIANCE_INSPECTION_LIST,
  getUnitIdScope
} from "./mock/safety-compliance-inspection-mock";

export default {
  name: "PhEhsEaSafetyComplianceInspection",
  data() {
    return {
      unitTreeData: MOCK_UNIT_TREE,
      treeProps: { label: "label", children: "children" },
      selectedUnitId: "root",
      resourceTypeOptions: RESOURCE_TYPE_OPTIONS,
      allData: [],
      tableData: [],
      tableLoading: false,
      searchForm: {
        resourceType: "",
        keyword: ""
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
      tableProps: [
        {
          prop: "customerName",
          label: "客户名称",
          attrs: { minWidth: 170, showOverflowTooltip: true, fixed: "left" }
        },
        {
          prop: "customerNature",
          label: "客户性质",
          attrs: { minWidth: 100, align: "center" },
          slot: true
        },
        {
          prop: "chargePerson",
          label: "客户负责人",
          attrs: { minWidth: 100, align: "center" },
          slot: true
        },
        {
          prop: "operatingUnit",
          label: "项目经营单位",
          attrs: { minWidth: 130, showOverflowTooltip: true }
        },
        {
          prop: "projectName",
          label: "项目名称",
          attrs: { minWidth: 160, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "resourceTypeCol",
          label: "资源类型",
          attrs: { minWidth: 100, align: "center" },
          slot: true
        },
        {
          prop: "completedTasks",
          label: "已完成检查任务数",
          attrs: { minWidth: 130, align: "center" }
        },
        {
          prop: "hazardFound",
          label: "发现隐患数",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "rectifiedCount",
          label: "已整改数",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "unrectifiedCount",
          label: "未整改数",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "onTimeRate",
          label: "按期整改率",
          attrs: { minWidth: 110, align: "center" },
          slot: true
        }
      ]
    };
  },
  mounted() {
    this.allData = MOCK_COMPLIANCE_INSPECTION_LIST.map(item => ({ ...item }));
    this.handleSearch();
  },
  methods: {
    /**
     * 单位树节点点击
     * @param {Object} data - 节点数据
     */
    handleUnitNodeClick(data) {
      this.selectedUnitId = data.id;
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 格式化整改率
     * @param {number} rate - 比率
     */
    formatRate(rate) {
      const num = Number(rate);
      if (Number.isNaN(num)) {
        return "0.00%";
      }
      return `${num.toFixed(2)}%`;
    },
    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const resourceType = this.searchForm.resourceType;
      const unitScope = getUnitIdScope(this.selectedUnitId);
      return this.allData.filter(row => {
        const matchUnit = !unitScope || unitScope.includes(row.unitId);
        const matchType = !resourceType || row.resourceType === resourceType;
        const fields = [
          row.customerName,
          row.chargePerson,
          row.operatingUnit,
          row.projectName,
          row.customerNature
        ];
        const matchKw =
          !kw ||
          fields.some(v =>
            String(v || "")
              .toLowerCase()
              .includes(kw)
          );
        return matchUnit && matchType && matchKw;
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
    handleDetail(row) {
      this.$message.info(`查看详情：${row.customerName}`);
    }
  }
};
</script>

<style lang="scss" scoped>
.safety-compliance-inspection-page {
  ::v-deep .page-card-body.has-sider .page-card-sider__content {
    width: 260px;
    min-width: 260px;
    padding: 16px 12px;
    border-right: 1px solid #ebeef5;
  }

  ::v-deep .page-card-body.has-sider .page-card__content {
    padding: 16px;
  }

  .m-unit-panel {
    height: 100%;
    display: flex;
    flex-direction: column;

    &__title {
      display: flex;
      align-items: center;
      margin-bottom: 12px;
      font-size: 14px;
      font-weight: 500;
      color: #303133;

      i {
        margin-right: 6px;
        color: #409eff;
        font-size: 16px;
      }
    }
  }

  .m-unit-tree {
    flex: 1;
    overflow: auto;
  }

  .u-search-label {
    margin: 0 4px 0 12px;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;

    &:first-child {
      margin-left: 0;
    }
  }

  .f-keyword-input {
    width: 220px;
  }

  .u-nature-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;

    &.is-enterprise {
      color: #409eff;
      background: #ecf5ff;
      border-color: #b3d8ff;
    }

    &.is-individual {
      color: #e6a23c;
      background: #fdf6ec;
      border-color: #f5dab1;
    }
  }

  .u-empty-text {
    color: #c0c4cc;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
