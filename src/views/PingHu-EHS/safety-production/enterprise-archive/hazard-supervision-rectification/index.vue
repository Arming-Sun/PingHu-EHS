<template>
  <page-card border class="hazard-supervision-page">
    <template #sider>
      <div class="m-unit-panel">
        <div class="m-unit-panel__title">
          <i class="el-icon-office-building" />
          <span>所属单位</span>
        </div>
        <space-tree
          :data="unitTreeData"
          :filter="true"
          search-text="搜索"
          node-key="id"
          :props="treeProps"
          :default-expand-all="true"
          :set-default-key="selectedUnitId"
          class="m-unit-tree"
          @node-click="handleUnitNodeClick"
        />
      </div>
    </template>

    <div class="m-stat-cards">
      <div v-for="card in statCards" :key="card.key" class="m-stat-card">
        <div class="m-stat-card__icon" :class="card.iconClass">
          <i :class="card.icon" />
        </div>
        <div class="m-stat-card__content">
          <div class="m-stat-card__label">{{ card.label }}</div>
          <div class="m-stat-card__value" :style="{ color: card.color }">
            {{ card.count }}
          </div>
        </div>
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
      :table-index="true"
      index-lable="序号"
      size="small"
    >
      <template #search>
        <div class="m-search-rows">
          <div class="m-search-row">
            <span class="u-search-label">隐患单位：</span>
            <el-select
              v-model="searchForm.hazardUnit"
              placeholder="请选择"
              clearable
              style="width: 150px"
              @change="handleSearch"
            >
              <el-option
                v-for="item in hazardUnitOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <span class="u-search-label">隐患级别：</span>
            <el-select
              v-model="searchForm.hazardLevel"
              placeholder="请选择"
              clearable
              style="width: 120px"
              @change="handleSearch"
            >
              <el-option
                v-for="item in hazardLevelOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <el-input
              v-model="searchForm.keyword"
              placeholder="请输入隐患单位/隐患类别/级别"
              clearable
              maxlength="50"
              show-word-limit
              prefix-icon="el-icon-search"
              class="f-keyword-input"
              @keyup.enter.native="handleSearch"
            />
            <span class="u-search-label">整改状态：</span>
            <el-select
              v-model="searchForm.rectifyStatus"
              placeholder="请选择"
              clearable
              style="width: 120px"
              @change="handleSearch"
            >
              <el-option
                v-for="item in rectifyStatusOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
          <div class="m-search-row">
            <span class="u-search-label">是否超期：</span>
            <el-select
              v-model="searchForm.isOverdue"
              placeholder="请选择"
              clearable
              style="width: 120px"
              @change="handleSearch"
            >
              <el-option
                v-for="item in overdueOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <span class="u-search-label">上报时间：</span>
            <el-date-picker
              v-model="searchForm.reportTimeRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="yyyy-MM-dd"
              size="small"
              style="width: 260px"
              @change="handleSearch"
            />
          </div>
        </div>
      </template>

      <template #operatingUnit="{ row }">
        <span>{{ row.operatingUnit || "--" }}</span>
      </template>

      <template #hazardUnitCol="{ row }">
        <span>{{ row.hazardUnit || "--" }}</span>
      </template>

      <template #hazardDesc="{ row }">
        <span class="u-ellipsis" :title="row.hazardDesc">{{
          row.hazardDesc
        }}</span>
      </template>

      <template #rectifyStatus="{ row }">
        <span
          class="u-status-tag"
          :style="getRectifyStatusStyle(row.rectifyStatus)"
        >
          {{ row.rectifyStatus }}
        </span>
      </template>

      <template #overdueText="{ row }">
        <span :class="row.isOverdue ? 'u-overdue-danger' : ''">{{
          row.overdueText
        }}</span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="120" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >详情</el-button
            >
            <el-button
              type="text"
              size="small"
              :disabled="scope.row.rectifyStatus === '已整改'"
              @click="handleUrge(scope.row)"
            >
              催促
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  MOCK_UNIT_TREE,
  MOCK_HAZARD_SUPERVISION_LIST,
  HAZARD_LEVEL_OPTIONS,
  RECTIFY_STATUS_OPTIONS,
  OVERDUE_OPTIONS,
  HAZARD_UNIT_OPTIONS,
  getUnitIdScope,
  getRectifyStatusStyle
} from "./mock/hazard-supervision-mock";

export default {
  name: "PhEhsEaHazardSupervisionRectification",
  data() {
    return {
      unitTreeData: MOCK_UNIT_TREE,
      treeProps: { label: "label", children: "children" },
      selectedUnitId: "root",
      hazardUnitOptions: HAZARD_UNIT_OPTIONS,
      hazardLevelOptions: HAZARD_LEVEL_OPTIONS,
      rectifyStatusOptions: RECTIFY_STATUS_OPTIONS,
      overdueOptions: OVERDUE_OPTIONS,
      allData: [],
      tableData: [],
      filteredList: [],
      tableLoading: false,
      searchForm: {
        hazardUnit: "",
        hazardLevel: "",
        keyword: "",
        rectifyStatus: "",
        isOverdue: "",
        reportTimeRange: ["2026-02-04", "2026-03-06"]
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
          prop: "operatingUnit",
          label: "项目经营单位",
          attrs: { minWidth: 130, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "hazardUnitCol",
          label: "隐患单位",
          attrs: { minWidth: 140, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "hazardSource",
          label: "隐患来源",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "hazardLocation",
          label: "隐患位置",
          attrs: { minWidth: 110, showOverflowTooltip: true }
        },
        {
          prop: "hazardDesc",
          label: "隐患描述",
          attrs: { minWidth: 200, showOverflowTooltip: true },
          slot: true
        },
        { prop: "hazardCategory", label: "隐患类别", attrs: { minWidth: 110 } },
        {
          prop: "hazardLevel",
          label: "隐患级别",
          attrs: { minWidth: 90, align: "center" }
        },
        { prop: "reportTime", label: "上报时间", attrs: { minWidth: 155 } },
        {
          prop: "rectifyStatus",
          label: "整改状态",
          attrs: { minWidth: 90, align: "center" },
          slot: true
        },
        {
          prop: "overdueText",
          label: "是否超期",
          attrs: { minWidth: 90, align: "center" },
          slot: true
        }
      ]
    };
  },
  computed: {
    statCards() {
      const list = this.filteredList;
      const total = list.length;
      const rectified = list.filter(i => i.rectifyStatus === "已整改").length;
      const unrectified = list.filter(i => i.rectifyStatus !== "已整改").length;
      const overdue = list.filter(i => i.isOverdue).length;
      return [
        {
          key: "total",
          label: "隐患数量",
          count: total,
          color: "#409eff",
          icon: "el-icon-warning",
          iconClass: "is-blue"
        },
        {
          key: "rectified",
          label: "已整改",
          count: rectified,
          color: "#67c23a",
          icon: "el-icon-document-checked",
          iconClass: "is-green"
        },
        {
          key: "unrectified",
          label: "未整改",
          count: unrectified,
          color: "#f56c6c",
          icon: "el-icon-document",
          iconClass: "is-red"
        },
        {
          key: "overdue",
          label: "超期数量",
          count: overdue,
          color: "#e6a23c",
          icon: "el-icon-time",
          iconClass: "is-yellow"
        }
      ];
    }
  },
  mounted() {
    this.allData = MOCK_HAZARD_SUPERVISION_LIST.map(item => ({ ...item }));
    this.handleSearch();
  },
  methods: {
    getRectifyStatusStyle,
    handleUnitNodeClick(data) {
      this.selectedUnitId = data.id;
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const unitScope = getUnitIdScope(this.selectedUnitId);
      const [start, end] = this.searchForm.reportTimeRange || [];
      return this.allData.filter(row => {
        const matchUnit = !unitScope || unitScope.includes(row.unitId);
        const matchHazardUnit =
          !this.searchForm.hazardUnit ||
          row.hazardUnit === this.searchForm.hazardUnit;
        const matchLevel =
          !this.searchForm.hazardLevel ||
          row.hazardLevel === this.searchForm.hazardLevel;
        const matchStatus =
          !this.searchForm.rectifyStatus ||
          row.rectifyStatus === this.searchForm.rectifyStatus;
        const matchOverdue =
          !this.searchForm.isOverdue ||
          (this.searchForm.isOverdue === "yes"
            ? row.isOverdue
            : !row.isOverdue);
        const dateStr = (row.reportTime || "").slice(0, 10);
        const matchDate =
          !start || !end || (dateStr >= start && dateStr <= end);
        const fields = [
          row.hazardUnit,
          row.hazardCategory,
          row.hazardLevel,
          row.hazardDesc,
          row.hazardLocation
        ];
        const matchKw =
          !kw ||
          fields.some(v =>
            String(v || "")
              .toLowerCase()
              .includes(kw)
          );
        return (
          matchUnit &&
          matchHazardUnit &&
          matchLevel &&
          matchStatus &&
          matchOverdue &&
          matchDate &&
          matchKw
        );
      });
    },
    handleSearch() {
      this.tableLoading = true;
      this.filteredList = this.getFilteredList();
      this.pageProps.total = this.filteredList.length;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.tableData = this.filteredList.slice(
        start,
        start + this.pageProps.pageSize
      );
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    handleDetail(row) {
      this.$message.info(`查看隐患详情：${row.hazardDesc}`);
    },
    handleUrge(row) {
      this.$confirm(
        `确认催促「${row.hazardUnit || row.hazardDesc}」尽快整改？`,
        "催促整改",
        {
          type: "warning"
        }
      )
        .then(() => this.$message.success("催促通知已发送"))
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.hazard-supervision-page {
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
      }
    }
  }

  .m-unit-tree {
    flex: 1;
    overflow: auto;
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
    padding: 16px 20px;
    background: #fff;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &__icon {
      flex-shrink: 0;
      width: 48px;
      height: 48px;
      margin-right: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      border-radius: 8px;

      &.is-blue {
        color: #409eff;
        background: #ecf5ff;
      }
      &.is-green {
        color: #67c23a;
        background: #f0f9eb;
      }
      &.is-red {
        color: #f56c6c;
        background: #fef0f0;
      }
      &.is-yellow {
        color: #e6a23c;
        background: #fdf6ec;
      }
    }

    &__label {
      font-size: 13px;
      color: #909399;
      margin-bottom: 6px;
    }

    &__value {
      font-size: 26px;
      font-weight: 600;
      line-height: 1;
    }
  }

  .m-search-rows {
    width: 100%;
  }

  .m-search-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    margin-bottom: 8px;

    &:last-child {
      margin-bottom: 0;
    }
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
    width: 280px;
    margin-right: 8px;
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
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  .u-overdue-danger {
    color: #f56c6c;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
