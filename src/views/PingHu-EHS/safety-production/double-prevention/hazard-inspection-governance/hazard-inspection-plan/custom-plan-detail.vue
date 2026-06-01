<template>
  <page-card
    v-if="detailReady"
    title="自定义点位排查详情"
    border
    :go-back="handleGoBack"
    class="custom-plan-detail-page"
  >
    <div class="m-detail-header">
      <div class="m-detail-header__main">
        <h2 class="m-detail-header__name">{{ detailData.planName }}</h2>
        <div class="m-detail-header__meta">
          <span class="u-meta-item">编号：{{ detailData.planCode }}</span>
          <el-tag size="small" effect="plain">{{
            detailData.inspectSubType
          }}</el-tag>
          <span class="u-meta-item">{{ detailData.planTimeRange }}</span>
          <span
            class="u-status-tag"
            :style="getPlanStatusStyle(detailData.planStatus)"
          >
            {{ detailData.planStatus }}
          </span>
        </div>
      </div>
      <div class="m-detail-header__stats">
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.pointCount }}</span>
          <span class="m-stat-item__label">巡查点位数</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.checkItemCount
          }}</span>
          <span class="m-stat-item__label">检查事项数</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.issuedTaskCount
          }}</span>
          <span class="m-stat-item__label">已下发任务</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.completedTaskCount
          }}</span>
          <span class="m-stat-item__label">已完成任务</span>
        </div>
      </div>
    </div>

    <detail-table
      title="计划基本信息"
      :data="detailData"
      :props="baseInfoProps"
      label-width="140px"
    >
      <template #planStatus="{ data }">
        <span
          class="u-status-tag u-status-tag--inline"
          :style="getPlanStatusStyle(data.planStatus)"
        >
          {{ data.planStatus }}
        </span>
      </template>
    </detail-table>

    <div class="m-detail-tabs-wrap">
      <el-tabs v-model="activeTab" class="m-page-tabs">
        <el-tab-pane :label="`巡查点位清单(${pointCount})`" name="points" />
        <el-tab-pane :label="`下发任务记录(${taskCount})`" name="tasks" />
      </el-tabs>

      <div v-show="activeTab === 'points'" class="m-tab-panel">
        <el-table
          :data="detailData.patrolPoints || []"
          border
          size="small"
          stripe
        >
          <el-table-column
            prop="index"
            label="序号"
            width="55"
            align="center"
          />
          <el-table-column
            prop="pointName"
            label="巡查点位"
            min-width="160"
            show-overflow-tooltip
          />
          <el-table-column
            prop="checkSheetName"
            label="检查表"
            min-width="200"
            show-overflow-tooltip
          />
          <el-table-column
            prop="checkItemCount"
            label="检查事项数"
            width="110"
            align="center"
          />
          <el-table-column
            prop="location"
            label="所在位置"
            min-width="140"
            show-overflow-tooltip
          />
        </el-table>
      </div>

      <div v-show="activeTab === 'tasks'" class="m-tab-panel">
        <el-table
          v-if="taskCount"
          :data="detailData.taskRecords || []"
          border
          size="small"
          stripe
        >
          <el-table-column
            prop="taskCode"
            label="任务编号"
            min-width="140"
            show-overflow-tooltip
          />
          <el-table-column
            prop="planInspectTime"
            label="计划排查时间"
            min-width="160"
            align="center"
          />
          <el-table-column label="任务状态" width="100" align="center">
            <template slot-scope="scope">
              <span
                class="u-status-tag u-status-tag--inline"
                :style="getTaskStatusStyle(scope.row.taskStatus)"
              >
                {{ scope.row.taskStatus }}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="inspector"
            label="检查负责人"
            width="110"
            align="center"
          />
          <el-table-column
            prop="pointCount"
            label="巡查点位数"
            width="100"
            align="center"
          />
          <el-table-column
            prop="checkItemCount"
            label="检查事项数"
            width="100"
            align="center"
          />
          <el-table-column
            prop="foundHazardCount"
            label="发现隐患数"
            width="100"
            align="center"
          />
          <el-table-column
            prop="actualEndTime"
            label="实际完成时间"
            min-width="160"
            align="center"
          >
            <template slot-scope="scope">
              {{ scope.row.actualEndTime || "--" }}
            </template>
          </el-table-column>
        </el-table>
        <el-empty v-else description="暂无下发任务记录" />
      </div>
    </div>
  </page-card>
</template>

<script>
import {
  getCustomPlanDetailById,
  CUSTOM_PLAN_STATUS_STYLE,
  TASK_STATUS_STYLE
} from "./mock/custom-plan-detail-mock";

export default {
  name: "PhEhsCustomPlanDetail",
  data() {
    return {
      detailReady: false,
      detailData: null,
      activeTab: "points"
    };
  },
  computed: {
    /**
     * 巡查点位数量
     */
    pointCount() {
      return this.detailData && this.detailData.patrolPoints
        ? this.detailData.patrolPoints.length
        : 0;
    },
    /**
     * 下发任务数量
     */
    taskCount() {
      return this.detailData && this.detailData.taskRecords
        ? this.detailData.taskRecords.length
        : 0;
    },
    /**
     * 基本信息展示配置
     */
    baseInfoProps() {
      return [
        { label: "计划编号", prop: "planCode", span: 8 },
        { label: "计划名称", prop: "planName", span: 16 },
        { label: "计划起止时间", prop: "planTimeRange", span: 8 },
        { label: "计划状态", prop: "planStatus", span: 8, slot: true },
        { label: "检查对象", prop: "inspectionObject", span: 8 },
        { label: "检查频次", prop: "frequency", span: 8 },
        { label: "频次类型", prop: "frequencyTypeLabel", span: 8 },
        { label: "是否分组检查", prop: "groupTypeLabel", span: 8 },
        { label: "检查负责人", prop: "personInCharge", span: 8 },
        { label: "计划制定人", prop: "planMaker", span: 8 },
        { label: "创建时间", prop: "createTime", span: 8 },
        { label: "最近任务时间", prop: "lastTaskTime", span: 8 },
        { label: "检查要求", prop: "requirements", span: 24 }
      ];
    }
  },
  watch: {
    "$route.params.id"() {
      this.initPage();
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化详情页
     */
    initPage() {
      const idStr =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!idStr) {
        this.$message.error("缺少计划参数");
        this.handleGoBack();
        return;
      }
      this.detailReady = false;
      try {
        const detail = getCustomPlanDetailById(idStr);
        if (!detail) {
          this.$message.error("未找到自定义点位排查计划数据");
          this.handleGoBack();
          return;
        }
        this.detailData = detail;
        this.activeTab = "points";
        this.detailReady = true;
      } catch (err) {
        console.error("自定义点位排查详情加载失败:", err);
        this.$message.error("页面数据加载失败，请刷新重试");
      }
    },
    /**
     * 获取计划状态样式
     * @param {string} status - 计划状态
     */
    getPlanStatusStyle(status) {
      const style = CUSTOM_PLAN_STATUS_STYLE[status];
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
     * 获取任务状态样式
     * @param {string} status - 任务状态
     */
    getTaskStatusStyle(status) {
      const style = TASK_STATUS_STYLE[status];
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
     * 返回隐患排查计划列表（自定义标签）
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsHazardInspectionPlan",
        query: { tab: "custom" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.custom-plan-detail-page {
  .m-detail-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 20px;
    padding: 20px 24px;
    background: linear-gradient(135deg, #2d8f6f 0%, #1e6b52 100%);
    border-radius: 4px;
    color: #fff;

    &__name {
      margin: 0 0 12px;
      font-size: 20px;
      font-weight: 600;
      line-height: 1.3;
    }

    &__meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 13px;

      .u-meta-item {
        margin-right: 4px;
        opacity: 0.92;
      }

      ::v-deep .el-tag {
        border-color: rgba(255, 255, 255, 0.5);
        background: rgba(255, 255, 255, 0.15);
        color: #fff;
      }

      .u-status-tag {
        border: 1px solid rgba(255, 255, 255, 0.5);
        background: rgba(255, 255, 255, 0.2);
        color: #fff;
      }
    }

    &__stats {
      display: flex;
      gap: 20px;
      flex-shrink: 0;
    }
  }

  .m-stat-item {
    text-align: center;
    min-width: 72px;

    &__value {
      display: block;
      font-size: 24px;
      font-weight: 600;
      line-height: 1.2;
    }

    &__label {
      display: block;
      margin-top: 4px;
      font-size: 12px;
      opacity: 0.85;
    }
  }

  .m-detail-tabs-wrap {
    margin-top: 8px;
  }

  .m-page-tabs {
    ::v-deep .el-tabs__header {
      margin-bottom: 16px;
    }
  }

  .m-tab-panel {
    min-height: 120px;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 10px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;

    &--inline {
      vertical-align: middle;
    }
  }

  ::v-deep .el-table th {
    background-color: #eef3f9 !important;
    color: #303133;
    font-weight: 600;
  }
}
</style>
