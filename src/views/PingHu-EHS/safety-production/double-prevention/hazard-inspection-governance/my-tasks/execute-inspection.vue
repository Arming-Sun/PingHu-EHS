<template>
  <page-card
    v-if="pageReady"
    title="执行排查"
    border
    :go-back="handleGoBack"
    class="execute-inspection-page"
  >
    <!-- 任务信息 -->
    <div class="m-task-bar">
      <div class="m-task-bar__info">
        <span class="u-task-code">{{ taskData.taskCode }}</span>
        <span class="u-divider">|</span>
        <span class="u-plan-name" :title="taskData.planName">{{
          taskData.planName
        }}</span>
        <el-tag size="mini" effect="plain"
          >{{ taskData.inspectMode }}排查</el-tag
        >
        <el-tag size="mini" type="info" effect="plain">{{
          taskData.inspector
        }}</el-tag>
      </div>
      <div class="m-task-bar__progress">
        <span
          >检查进度：{{ progress.checkedItems }}/{{ progress.totalItems }}</span
        >
        <el-progress
          :percentage="progressPercent"
          :stroke-width="8"
          style="width: 160px; margin-left: 12px"
        />
        <span v-if="progress.unqualifiedItems" class="u-unqualified">
          不合格 {{ progress.unqualifiedItems }} 项
        </span>
        <span v-if="progress.reportedCount" class="u-reported">
          已上报 {{ progress.reportedCount }} 项
        </span>
      </div>
    </div>

    <div class="m-main-layout">
      <!-- 左侧巡检点 -->
      <div class="m-point-sidebar">
        <div class="m-point-sidebar__title">
          巡检点（{{ inspectionPoints.length }}）
        </div>
        <div
          v-for="(point, idx) in inspectionPoints"
          :key="point.id"
          :class="[
            'm-point-item',
            {
              'is-active': currentPointIndex === idx,
              'is-done': point.status === '已排查'
            }
          ]"
          @click="handleSelectPoint(idx)"
        >
          <span class="m-point-item__index">{{ point.index }}</span>
          <div class="m-point-item__body">
            <div class="m-point-item__name">{{ point.pointName }}</div>
            <div class="m-point-item__sub">{{ point.riskPointName }}</div>
          </div>
          <i
            v-if="point.status === '已排查'"
            class="el-icon-circle-check m-point-item__icon"
          />
          <i
            v-else-if="currentPointIndex === idx"
            class="el-icon-location-outline m-point-item__icon is-active"
          />
        </div>
      </div>

      <!-- 右侧检查内容 -->
      <div v-if="cpCurrentPoint" class="m-inspect-panel">
        <div class="m-inspect-panel__head">
          <div>
            <h3 class="m-inspect-panel__title">
              {{ cpCurrentPoint.pointName }}
            </h3>
            <div class="m-inspect-panel__meta">
              <span>关联风险点：{{ cpCurrentPoint.riskPointName }}</span>
              <span
                class="u-risk-tag"
                :style="getRiskLevelStyle(cpCurrentPoint.riskLevel)"
              >
                {{ cpCurrentPoint.riskLevel }}
              </span>
            </div>
          </div>
        </div>

        <el-collapse v-model="activeCollapse" class="m-hazard-collapse">
          <el-collapse-item
            v-for="hs in cpCurrentPoint.hazardSources"
            :key="hs.id"
            :name="hs.id"
          >
            <template slot="title">
              <span class="m-collapse-title">
                <i class="el-icon-warning-outline" />
                危险源：{{ hs.hazardSourceName }}
                <el-tag size="mini" type="info" effect="plain">{{
                  hs.accidentType
                }}</el-tag>
              </span>
            </template>

            <div
              v-for="measure in hs.measures"
              :key="measure.id"
              class="m-measure-block"
            >
              <div class="m-measure-block__head">
                <span class="u-measure-type">{{ measure.measureType }}</span>
                <span class="u-measure-content">{{
                  measure.measureContent
                }}</span>
              </div>
              <el-table
                :data="measure.checkItems"
                border
                size="small"
                class="m-check-table"
              >
                <el-table-column
                  type="index"
                  label="序号"
                  width="55"
                  align="center"
                />
                <el-table-column
                  prop="checkContent"
                  label="检查内容"
                  min-width="160"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="checkStandard"
                  label="检查标准"
                  min-width="180"
                  show-overflow-tooltip
                />
                <el-table-column label="检查结果" width="140" align="center">
                  <template slot-scope="scope">
                    <el-radio-group
                      v-model="scope.row.result"
                      size="small"
                      @change="val => handleResultChange(scope.row, val)"
                    >
                      <el-radio label="yes">是</el-radio>
                      <el-radio label="no">否</el-radio>
                    </el-radio-group>
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="110" align="center">
                  <template slot-scope="scope">
                    <el-button
                      v-if="scope.row.result === 'no'"
                      type="text"
                      size="small"
                      :class="{ 'is-reported': scope.row.reported }"
                      @click="handleHazardReport(hs, measure, scope.row)"
                    >
                      {{ scope.row.reported ? "已上报" : "隐患上报" }}
                    </el-button>
                    <span v-else class="u-empty-op">--</span>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-collapse-item>
        </el-collapse>

        <div class="m-panel-footer">
          <el-button
            :disabled="currentPointIndex <= 0"
            @click="handlePrevPoint"
          >
            上一巡检点
          </el-button>
          <el-button
            v-if="currentPointIndex < inspectionPoints.length - 1"
            type="primary"
            @click="handleNextPoint"
          >
            下一巡检点
          </el-button>
          <el-button
            v-else
            type="primary"
            :loading="submitLoading"
            @click="handleCompleteTask"
          >
            完成排查
          </el-button>
        </div>
      </div>
    </div>

    <hazard-report-dialog
      ref="hazardReportDialog"
      @confirm="handleReportConfirm"
    />
  </page-card>
</template>

<script>
import HazardReportDialog from "./components/HazardReportDialog.vue";
import {
  getExecuteInspectionTaskById,
  calcTaskProgress,
  isPointCompleted
} from "./mock/execute-inspection-mock";

const RISK_LEVEL_STYLE = {
  重大风险: { color: "#f56c6c", bg: "#fef0f0", border: "#fbc4c4" },
  较大风险: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" },
  一般风险: { color: "#e6c23c", bg: "#fdfce6", border: "#f5e6a3" },
  低风险: { color: "#409eff", bg: "#ecf5ff", border: "#b3d8ff" }
};

export default {
  name: "PhEhsExecuteInspection",
  components: {
    HazardReportDialog
  },
  data() {
    return {
      pageReady: false,
      submitLoading: false,
      taskData: null,
      inspectionPoints: [],
      currentPointIndex: 0,
      activeCollapse: [],
      progress: {
        totalItems: 0,
        checkedItems: 0,
        unqualifiedItems: 0,
        reportedCount: 0
      },
      pendingReportItem: null
    };
  },
  computed: {
    /**
     * 当前巡检点
     */
    cpCurrentPoint() {
      return this.inspectionPoints[this.currentPointIndex] || null;
    },
    /**
     * 检查进度百分比
     */
    progressPercent() {
      if (!this.progress.totalItems) {
        return 0;
      }
      return Math.round(
        (this.progress.checkedItems / this.progress.totalItems) * 100
      );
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
     * 初始化页面
     */
    initPage() {
      const idStr =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!idStr) {
        this.$message.error("缺少任务参数");
        this.handleGoBack();
        return;
      }
      const data = getExecuteInspectionTaskById(idStr);
      if (!data) {
        this.$message.error("未找到排查任务数据");
        this.handleGoBack();
        return;
      }
      this.taskData = data;
      this.inspectionPoints = data.inspectionPoints.map(p => ({
        ...p,
        hazardSources: p.hazardSources.map(hs => ({
          ...hs,
          measures: hs.measures.map(m => ({
            ...m,
            checkItems: m.checkItems.map(item => ({ ...item }))
          }))
        }))
      }));
      this.currentPointIndex = data.currentPointIndex || 0;
      this.activeCollapse = this.cpCurrentPoint
        ? this.cpCurrentPoint.hazardSources.map(hs => hs.id)
        : [];
      this.refreshProgress();
      this.pageReady = true;
    },
    /**
     * 刷新检查进度
     */
    refreshProgress() {
      this.progress = calcTaskProgress(this.inspectionPoints);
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
     * 选择巡检点
     * @param {number} index - 索引
     */
    handleSelectPoint(index) {
      if (this.taskData.inspectMode === "顺序") {
        const maxAllowed = this.getMaxAllowedPointIndex();
        if (index > maxAllowed) {
          this.$message.warning("顺序排查模式下，请先完成当前巡检点检查");
          return;
        }
      }
      this.currentPointIndex = index;
      this.activeCollapse = this.cpCurrentPoint
        ? this.cpCurrentPoint.hazardSources.map(hs => hs.id)
        : [];
    },
    /**
     * 顺序模式下允许访问的最大点位索引
     */
    getMaxAllowedPointIndex() {
      for (let i = 0; i < this.inspectionPoints.length; i += 1) {
        if (!isPointCompleted(this.inspectionPoints[i])) {
          return i;
        }
      }
      return this.inspectionPoints.length - 1;
    },
    /**
     * 检查结果变更
     * @param {Object} row - 检查项
     * @param {string} val - 结果值
     */
    handleResultChange(row, val) {
      if (val === "yes") {
        row.reported = false;
        row.hazardCode = "";
      }
      this.refreshProgress();
    },
    /**
     * 打开隐患上报弹窗
     * @param {Object} hazardSource - 危险源
     * @param {Object} measure - 管控措施
     * @param {Object} checkItem - 检查项
     */
    handleHazardReport(hazardSource, measure, checkItem) {
      if (checkItem.reported) {
        this.$message.info(`该检查项已上报，隐患编号：${checkItem.hazardCode}`);
        return;
      }
      this.pendingReportItem = { hazardSource, measure, checkItem };
      this.$refs.hazardReportDialog.open({
        task: this.taskData,
        point: this.cpCurrentPoint,
        hazardSourceName: hazardSource.hazardSourceName,
        measureType: measure.measureType,
        checkItem
      });
    },
    /**
     * 隐患上报确认
     * @param {Object} payload - 上报结果
     */
    handleReportConfirm(payload) {
      const item = this.pendingReportItem && this.pendingReportItem.checkItem;
      if (item) {
        item.reported = true;
        item.hazardCode = payload.hazardCode;
      }
      this.pendingReportItem = null;
      this.refreshProgress();
      if (this.taskData) {
        this.taskData.foundHazardCount =
          (this.taskData.foundHazardCount || 0) + 1;
      }
    },
    /**
     * 校验当前点位检查是否完整
     */
    validateCurrentPoint() {
      const point = this.cpCurrentPoint;
      if (!point) {
        return false;
      }
      let incomplete = 0;
      let unreported = 0;
      (point.hazardSources || []).forEach(hs => {
        (hs.measures || []).forEach(m => {
          (m.checkItems || []).forEach(item => {
            if (!item.result) {
              incomplete += 1;
            }
            if (item.result === "no" && !item.reported) {
              unreported += 1;
            }
          });
        });
      });
      if (incomplete > 0) {
        this.$message.warning(
          `还有 ${incomplete} 项检查未完成，请填写检查结果`
        );
        return false;
      }
      if (unreported > 0) {
        this.$message.warning("存在不合格检查项未上报隐患，请先完成隐患上报");
        return false;
      }
      point.status = "已排查";
      return true;
    },
    /**
     * 上一巡检点
     */
    handlePrevPoint() {
      if (this.currentPointIndex > 0) {
        this.currentPointIndex -= 1;
        this.activeCollapse = this.cpCurrentPoint.hazardSources.map(
          hs => hs.id
        );
      }
    },
    /**
     * 下一巡检点
     */
    handleNextPoint() {
      if (!this.validateCurrentPoint()) {
        return;
      }
      this.refreshProgress();
      if (this.currentPointIndex < this.inspectionPoints.length - 1) {
        this.currentPointIndex += 1;
        this.activeCollapse = this.cpCurrentPoint.hazardSources.map(
          hs => hs.id
        );
      }
    },
    /**
     * 完成排查任务
     */
    handleCompleteTask() {
      if (!this.validateCurrentPoint()) {
        return;
      }
      const allDone = this.inspectionPoints.every(p => isPointCompleted(p));
      if (!allDone) {
        this.$message.warning("尚有巡检点未完成检查");
        return;
      }
      this.$confirm(
        "确认提交本次排查任务？提交后任务将标记为已完成。",
        "提示",
        {
          type: "warning"
        }
      )
        .then(() => {
          this.submitLoading = true;
          setTimeout(() => {
            this.submitLoading = false;
            this.$message.success("排查任务已完成");
            this.handleGoBack();
          }, 500);
        })
        .catch(() => {});
    },
    /**
     * 返回我的任务列表
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsMyTasks",
        query: { tab: "inspection" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.execute-inspection-page {
  .m-task-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
    padding: 12px 16px;
    background: #f5f7fa;
    border-radius: 4px;
    font-size: 13px;

    &__info {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;

      .u-task-code {
        font-weight: 600;
        color: #303133;
      }

      .u-divider {
        color: #dcdfe6;
      }

      .u-plan-name {
        max-width: 320px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: #606266;
      }
    }

    &__progress {
      display: flex;
      align-items: center;
      color: #606266;

      .u-unqualified {
        margin-left: 12px;
        color: #f56c6c;
      }

      .u-reported {
        margin-left: 8px;
        color: #67c23a;
      }
    }
  }

  .m-main-layout {
    display: flex;
    gap: 16px;
    min-height: 480px;
  }

  .m-point-sidebar {
    flex-shrink: 0;
    width: 220px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background: #fff;

    &__title {
      padding: 12px 14px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      border-bottom: 1px solid #ebeef5;
      background: #fafbfc;
    }
  }

  .m-point-item {
    display: flex;
    align-items: center;
    padding: 10px 12px;
    cursor: pointer;
    border-bottom: 1px solid #f0f2f5;
    transition: background 0.2s;

    &:hover {
      background: #f5f7fa;
    }

    &.is-active {
      background: #ecf5ff;
      border-left: 3px solid #409eff;
    }

    &.is-done .m-point-item__name {
      color: #67c23a;
    }

    &__index {
      flex-shrink: 0;
      width: 22px;
      height: 22px;
      margin-right: 8px;
      line-height: 22px;
      text-align: center;
      font-size: 12px;
      color: #909399;
      background: #f0f2f5;
      border-radius: 50%;
    }

    &.is-active &__index {
      color: #fff;
      background: #409eff;
    }

    &__body {
      flex: 1;
      min-width: 0;
    }

    &__name {
      font-size: 13px;
      font-weight: 500;
      color: #303133;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    &__sub {
      margin-top: 2px;
      font-size: 12px;
      color: #909399;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    &__icon {
      flex-shrink: 0;
      font-size: 16px;
      color: #67c23a;

      &.is-active {
        color: #409eff;
      }
    }
  }

  .m-inspect-panel {
    flex: 1;
    min-width: 0;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background: #fff;
    padding: 16px;

    &__head {
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid #ebeef5;
    }

    &__title {
      margin: 0 0 8px;
      font-size: 16px;
      font-weight: 600;
      color: #303133;
    }

    &__meta {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 13px;
      color: #606266;
    }
  }

  .u-risk-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  .m-hazard-collapse {
    border: none;

    ::v-deep .el-collapse-item__header {
      font-size: 14px;
      background: #f8fbff;
      padding-left: 12px;
    }

    ::v-deep .el-collapse-item__wrap {
      border-bottom: none;
    }
  }

  .m-collapse-title {
    display: flex;
    align-items: center;
    gap: 8px;

    .el-icon-warning-outline {
      color: #e6a23c;
    }
  }

  .m-measure-block {
    margin-bottom: 16px;

    &__head {
      margin-bottom: 8px;
      padding: 8px 12px;
      background: #fafbfc;
      border-radius: 4px;
      font-size: 13px;
    }

    .u-measure-type {
      font-weight: 600;
      color: #409eff;
      margin-right: 8px;
    }

    .u-measure-content {
      color: #606266;
    }
  }

  .m-check-table {
    width: 100%;

    ::v-deep .el-radio {
      margin-right: 8px;
    }
  }

  .m-panel-footer {
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid #ebeef5;
    text-align: right;
  }

  .u-empty-op {
    color: #c0c4cc;
    font-size: 12px;
  }

  .is-reported {
    color: #67c23a !important;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
