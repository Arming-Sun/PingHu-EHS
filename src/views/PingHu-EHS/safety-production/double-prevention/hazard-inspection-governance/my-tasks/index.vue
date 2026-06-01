<template>
  <page-card border class="my-tasks-page ph-ehs-tabs-left">
    <template #header>
      <el-tabs
        v-model="activeTab"
        class="m-page-tabs"
        @tab-click="handleTabChange"
      >
        <el-tab-pane label="隐患排查" name="inspection" />
        <el-tab-pane label="隐患整改" name="rectification" />
        <el-tab-pane label="隐患随手拍" name="snapshot" />
      </el-tabs>
    </template>

    <!-- 隐患随手拍：统计卡片 -->
    <div v-if="activeTab === 'snapshot'" class="m-snapshot-stat-cards">
      <div
        v-for="card in snapshotStatCards"
        :key="card.key"
        class="m-snapshot-stat-card"
      >
        <div class="m-snapshot-stat-card__icon">
          <i :class="card.icon" />
        </div>
        <div class="m-snapshot-stat-card__content">
          <div class="m-snapshot-stat-card__label">{{ card.label }}</div>
          <div class="m-snapshot-stat-card__value">{{ card.count }}</div>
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
      :table-index="activeTab !== 'snapshot'"
      index-lable="序号"
      size="small"
    >
      <template #search>
        <!-- 隐患随手拍筛选 -->
        <template v-if="activeTab === 'snapshot'">
          <span class="u-search-label">隐患等级：</span>
          <el-select
            v-model="searchForm.hazardLevel"
            placeholder="请选择"
            clearable
            style="width: 140px"
            @change="handleSearch"
          >
            <el-option
              v-for="item in snapshotLevelOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-model="searchForm.keyword"
            placeholder="请输入隐患分类/隐患等级/上报人员模糊搜索"
            clearable
            prefix-icon="el-icon-search"
            class="f-keyword-input f-keyword-input--snapshot"
            @keyup.enter.native="handleSearch"
          />
          <el-button @click="handleReset">重置</el-button>
        </template>
        <!-- 其他标签页筛选 -->
        <template v-else>
          <el-input
            v-model="searchForm.keyword"
            :placeholder="searchPlaceholder"
            clearable
            prefix-icon="el-icon-search"
            class="f-keyword-input"
            @keyup.enter.native="handleSearch"
          />
          <span class="u-search-label">任务状态：</span>
          <el-select
            v-model="searchForm.taskStatus"
            clearable
            style="width: 130px"
            @change="handleSearch"
          >
            <el-option
              v-for="item in currentStatusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <el-button @click="handleReset">重置</el-button>
        </template>
      </template>

      <template #taskStatus="{ row }">
        <span
          class="u-status-tag"
          :style="
            getStatusStyle(
              row.taskStatus || row.rectifyStatus || row.auditStatus
            )
          "
        >
          {{ row.taskStatus || row.rectifyStatus || row.auditStatus }}
        </span>
      </template>

      <template #hazardLevel="{ row }">
        <span
          v-if="row.hazardLevel"
          :class="[
            'u-level-tag',
            row.hazardLevel.includes('重大') ? 'is-major' : ''
          ]"
        >
          {{ row.hazardLevel }}
        </span>
        <span v-else class="u-empty-text">--</span>
      </template>

      <template #hazardCategory="{ row }">
        <span v-if="row.hazardCategory">{{ row.hazardCategory }}</span>
        <span v-else class="u-empty-text">--</span>
      </template>

      <template #auditor="{ row }">
        <span v-if="row.auditor">{{ row.auditor }}</span>
        <span v-else class="u-empty-text">--</span>
      </template>

      <template #auditStatus="{ row }">
        <span class="u-status-tag" :style="getStatusStyle(row.auditStatus)">
          {{ row.auditStatus }}
        </span>
      </template>

      <template #confirmStatus="{ row }">
        <span class="u-status-tag" :style="getStatusStyle(row.confirmStatus)">
          {{ row.confirmStatus }}
        </span>
      </template>

      <template #overdueFlag="{ row }">
        <el-tag v-if="row.overdueFlag" type="danger" size="mini">超期</el-tag>
        <span v-else>-</span>
      </template>

      <template #columnAfter>
        <el-table-column
          label="操作"
          :width="
            activeTab === 'snapshot'
              ? 140
              : activeTab === 'rectification'
              ? 120
              : 160
          "
          fixed="right"
        >
          <template slot-scope="scope">
            <template v-if="activeTab === 'inspection'">
              <el-button
                type="text"
                size="small"
                @click="handleExecute(scope.row)"
                >执行排查</el-button
              >
              <el-button
                type="text"
                size="small"
                @click="handleDetail(scope.row)"
                >详情</el-button
              >
            </template>
            <template v-else-if="activeTab === 'rectification'">
              <el-button
                type="text"
                size="small"
                @click="handleRectify(scope.row)"
                >整改</el-button
              >
              <el-button
                type="text"
                size="small"
                @click="handleDetail(scope.row)"
                >详情</el-button
              >
            </template>
            <template v-else>
              <el-button
                type="text"
                size="small"
                @click="handleSnapshotDetail(scope.row)"
                >详情</el-button
              >
              <span class="u-op-divider">|</span>
              <el-button
                type="text"
                size="small"
                :disabled="scope.row.auditStatus === '已审核'"
                :class="{
                  'is-disabled-op': scope.row.auditStatus === '已审核'
                }"
                @click="handleSnapshotAudit(scope.row)"
              >
                审核
              </el-button>
            </template>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <snapshot-audit-dialog
      ref="snapshotAuditDialog"
      @confirm="handleAuditConfirm"
    />
    <snapshot-detail-dialog ref="snapshotDetailDialog" />
  </page-card>
</template>

<script>
import SnapshotAuditDialog from "./components/SnapshotAuditDialog.vue";
import SnapshotDetailDialog from "./components/SnapshotDetailDialog.vue";
import {
  MOCK_INSPECTION_TASKS,
  MOCK_RECTIFY_TASKS,
  MOCK_SNAPSHOT_AUDITS,
  INSPECTION_TASK_STATUS_OPTIONS,
  RECTIFY_TASK_STATUS_OPTIONS,
  SNAPSHOT_HAZARD_LEVEL_OPTIONS,
  SNAPSHOT_STAT
} from "../mock/my-tasks-mock";
import { getStatusTagStyle } from "../mock/hazard-governance-constants";

export default {
  name: "PhEhsMyTasks",
  components: {
    SnapshotAuditDialog,
    SnapshotDetailDialog
  },
  data() {
    return {
      activeTab: "inspection",
      tableLoading: false,
      inspectionData: [],
      rectifyData: [],
      snapshotData: [],
      tableData: [],
      searchForm: { keyword: "", taskStatus: "", hazardLevel: "" },
      snapshotLevelOptions: SNAPSHOT_HAZARD_LEVEL_OPTIONS,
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
    snapshotStatCards() {
      const s = SNAPSHOT_STAT;
      return [
        {
          key: "total",
          label: "隐患随手拍数量",
          count: s.total,
          icon: "el-icon-camera-solid"
        },
        {
          key: "audited",
          label: "已审核",
          count: s.audited,
          icon: "el-icon-circle-check"
        },
        {
          key: "pending",
          label: "未审核",
          count: s.pending,
          icon: "el-icon-remove-outline"
        }
      ];
    },
    currentStatusOptions() {
      if (this.activeTab === "rectification")
        return RECTIFY_TASK_STATUS_OPTIONS;
      return INSPECTION_TASK_STATUS_OPTIONS;
    },
    currentAllData() {
      if (this.activeTab === "rectification") return this.rectifyData;
      if (this.activeTab === "snapshot") return this.snapshotData;
      return this.inspectionData;
    },
    searchPlaceholder() {
      const map = {
        inspection: "任务编号/计划名称",
        rectification: "任务编号/隐患编号/隐患名称"
      };
      return map[this.activeTab];
    },
    tableProps() {
      if (this.activeTab === "rectification") {
        return [
          {
            prop: "taskCode",
            label: "任务编号",
            attrs: { minWidth: 130, fixed: "left" }
          },
          {
            prop: "hazardCode",
            label: "关联隐患编号",
            attrs: { minWidth: 140 }
          },
          {
            prop: "hazardName",
            label: "隐患名称",
            attrs: { minWidth: 180, showOverflowTooltip: true }
          },
          {
            prop: "hazardLevel",
            label: "隐患等级",
            attrs: { minWidth: 90, align: "center" },
            slot: true
          },
          { prop: "hazardType", label: "隐患类型", attrs: { minWidth: 90 } },
          {
            prop: "rectifyStatus",
            label: "整改状态",
            attrs: { minWidth: 100, align: "center" },
            slot: true
          },
          { prop: "rectifyPerson", label: "整改人", attrs: { minWidth: 80 } },
          {
            prop: "rectifyDeadline",
            label: "整改期限",
            attrs: { minWidth: 100 }
          },
          {
            prop: "rectifyMeasures",
            label: "整改措施",
            attrs: { minWidth: 160, showOverflowTooltip: true }
          },
          {
            prop: "overdueFlag",
            label: "超期",
            attrs: { minWidth: 70, align: "center" },
            slot: true
          },
          {
            prop: "returnCount",
            label: "退回次数",
            attrs: { minWidth: 80, align: "center" }
          }
        ];
      }
      if (this.activeTab === "snapshot") {
        return [
          {
            prop: "reporter",
            label: "上报人员",
            attrs: { minWidth: 90, fixed: "left" }
          },
          {
            prop: "hazardUnit",
            label: "隐患单位",
            attrs: { minWidth: 140, showOverflowTooltip: true }
          },
          {
            prop: "hazardLocation",
            label: "隐患位置",
            attrs: { minWidth: 150, showOverflowTooltip: true }
          },
          {
            prop: "hazardDesc",
            label: "隐患描述",
            attrs: { minWidth: 160, showOverflowTooltip: true }
          },
          {
            prop: "hazardCategory",
            label: "隐患分类",
            attrs: { minWidth: 120, showOverflowTooltip: true },
            slot: true
          },
          {
            prop: "hazardLevel",
            label: "隐患等级",
            attrs: { minWidth: 120, align: "center" },
            slot: true
          },
          { prop: "reportTime", label: "上报时间", attrs: { minWidth: 140 } },
          {
            prop: "auditStatus",
            label: "审核状态",
            attrs: { minWidth: 90, align: "center" },
            slot: true
          },
          {
            prop: "confirmStatus",
            label: "隐患确认",
            attrs: { minWidth: 90, align: "center" },
            slot: true
          },
          {
            prop: "auditor",
            label: "审核人员",
            attrs: { minWidth: 90 },
            slot: true
          }
        ];
      }
      return [
        {
          prop: "taskCode",
          label: "任务编号",
          attrs: { minWidth: 130, fixed: "left" }
        },
        { prop: "planCode", label: "关联计划编号", attrs: { minWidth: 130 } },
        {
          prop: "planName",
          label: "计划名称",
          attrs: { minWidth: 200, showOverflowTooltip: true }
        },
        {
          prop: "inspectMode",
          label: "排查模式",
          attrs: { minWidth: 80, align: "center" }
        },
        {
          prop: "taskStatus",
          label: "任务状态",
          attrs: { minWidth: 90, align: "center" },
          slot: true
        },
        { prop: "inspector", label: "排查人", attrs: { minWidth: 80 } },
        {
          prop: "planInspectTime",
          label: "计划排查时间",
          attrs: { minWidth: 150 }
        },
        {
          prop: "pointCount",
          label: "巡检点数",
          attrs: { minWidth: 80, align: "center" }
        },
        {
          prop: "checkItemCount",
          label: "检查项数",
          attrs: { minWidth: 80, align: "center" }
        },
        {
          prop: "foundHazardCount",
          label: "发现隐患数",
          attrs: { minWidth: 100, align: "center" }
        }
      ];
    }
  },
  mounted() {
    if (this.$route.query.tab === "snapshot") {
      this.activeTab = "snapshot";
    }
    this.inspectionData = MOCK_INSPECTION_TASKS.map(i => ({ ...i }));
    this.rectifyData = MOCK_RECTIFY_TASKS.map(i => ({ ...i }));
    this.snapshotData = MOCK_SNAPSHOT_AUDITS.map(i => ({ ...i }));
    this.handleSearch();
  },
  methods: {
    getStatusStyle: getStatusTagStyle,
    /**
     * 当前时间格式化
     */
    formatNowTime() {
      const d = new Date();
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const h = String(d.getHours()).padStart(2, "0");
      const min = String(d.getMinutes()).padStart(2, "0");
      const s = String(d.getSeconds()).padStart(2, "0");
      return `${y}-${m}-${day} ${h}:${min}:${s}`;
    },
    /**
     * 随手拍列表筛选
     */
    getSnapshotFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const level = this.searchForm.hazardLevel;
      return this.snapshotData.filter(row => {
        const matchLevel = !level || row.hazardLevel === level;
        const matchKw =
          !kw ||
          [
            row.hazardCategory,
            row.hazardLevel,
            row.reporter,
            row.hazardDesc
          ].some(v =>
            String(v || "")
              .toLowerCase()
              .includes(kw)
          );
        return matchLevel && matchKw;
      });
    },
    getFilteredList() {
      if (this.activeTab === "snapshot") {
        return this.getSnapshotFilteredList();
      }
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const status = this.searchForm.taskStatus;
      return this.currentAllData.filter(row => {
        const statusVal = row.taskStatus || row.rectifyStatus;
        const matchStatus = !status || statusVal === status;
        const fields = Object.values(row).map(v =>
          String(v || "").toLowerCase()
        );
        const matchKw = !kw || fields.some(v => v.includes(kw));
        return matchStatus && matchKw;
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
      this.searchForm = { keyword: "", taskStatus: "", hazardLevel: "" };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    handleReset() {
      this.searchForm = { keyword: "", taskStatus: "", hazardLevel: "" };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    handleExecute(row) {
      if (row.taskStatus === "已完成") {
        this.$message.warning("该任务已完成，无法再次执行排查");
        return;
      }
      this.$router.push({
        name: "PingHuEhsExecuteInspection",
        params: { id: String(row.id) }
      });
    },
    handleRectify(row) {
      this.$message.info(`整改任务「${row.taskCode}」，功能待开发`);
    },
    handleDetail(row) {
      this.$message.info(`查看详情，功能待开发`);
    },
    /**
     * 随手拍详情
     */
    handleSnapshotDetail(row) {
      this.$refs.snapshotDetailDialog.open(row);
    },
    /**
     * 随手拍审核
     */
    handleSnapshotAudit(row) {
      if (row.auditStatus === "已审核") {
        return;
      }
      this.$refs.snapshotAuditDialog.open(row);
    },
    /**
     * 审核确认回调
     * @param {Object} payload - 审核结果
     */
    handleAuditConfirm(payload) {
      const { row, auditType, form } = payload;
      const target = this.snapshotData.find(item => item.id === row.id);
      if (!target) {
        return;
      }
      target.auditStatus = "已审核";
      target.confirmStatus = auditType === "hazard" ? "已确认" : "已确认";
      target.auditor = "当前用户";
      target.auditTime = this.formatNowTime();
      if (auditType === "hazard") {
        target.hazardDesc = form.hazardDesc;
        target.hazardCategory = form.hazardCategory;
        target.hazardCategoryPath = form.hazardCategory
          ? `基础管理 > ${form.hazardCategory}`
          : "";
        target.hazardLevel = form.hazardLevel;
        target.hazardLocation = form.hazardLocation;
        target.formalHazardLocation = form.hazardLocation;
        target.rectifyPerson = form.rectifyPersonName;
        target.legalBasis = "--";
        target.complianceRequirement = "--";
        target.legalText = "--";
      }
      this.$message.success(
        auditType === "hazard" ? "审核通过，已转入隐患流程" : "已确认为非隐患"
      );
      this.handleSearch();
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../../../styles/page-tabs-left.scss";

.my-tasks-page {
  @include ph-ehs-page-tabs-left;

  .m-snapshot-stat-cards {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 16px;
  }

  .m-snapshot-stat-card {
    flex: 1;
    min-width: 200px;
    display: flex;
    align-items: center;
    padding: 18px 24px;
    background: #fff;
    border-radius: 4px;
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.06);

    &__icon {
      flex-shrink: 0;
      width: 52px;
      height: 52px;
      margin-right: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26px;
      color: #409eff;
      background: #ecf5ff;
      border-radius: 8px;
    }

    &__label {
      font-size: 14px;
      color: #606266;
      margin-bottom: 6px;
    }

    &__value {
      font-size: 28px;
      font-weight: 600;
      line-height: 1;
      color: #f0a020;
    }
  }

  .f-keyword-input {
    width: 280px;
    margin-right: 8px;

    &--snapshot {
      width: 360px;
    }
  }

  .u-search-label {
    margin: 0 4px 0 8px;
    font-size: 13px;
    color: #606266;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  .u-level-tag {
    font-size: 12px;

    &.is-major {
      color: #f56c6c;
    }
  }

  .u-empty-text {
    color: #c0c4cc;
  }

  .u-op-divider {
    margin: 0 4px;
    color: #dcdfe6;
    font-size: 12px;
  }

  .is-disabled-op {
    color: #c0c4cc !important;
    cursor: not-allowed;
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
