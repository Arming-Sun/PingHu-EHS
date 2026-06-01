<template>
  <div class="mobile-hazard-inspection-detail-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">排查任务详情</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="detailReady">
      <div class="m-detail-summary">
        <h2 class="m-detail-summary__title">{{ detailData.taskName }}</h2>
        <div class="m-detail-summary__meta">
          <span class="m-detail-summary__code">{{ detailData.taskCode }}</span>
          <span class="m-detail-summary__type">{{ detailData.taskType }}</span>
          <span class="m-detail-summary__status" :style="statusStyle">{{
            detailData.taskStatus
          }}</span>
        </div>
      </div>

      <div class="m-detail-body">
        <section class="m-section">
          <h3 class="m-section__title">任务信息</h3>
          <div v-for="item in basicFields" :key="item.prop" class="m-info-item">
            <span class="m-info-item__label">{{ item.label }}</span>
            <span class="m-info-item__value">{{
              cpBasicInfo[item.prop] || "—"
            }}</span>
          </div>
        </section>

        <section class="m-section">
          <h3 class="m-section__title">检查点进度</h3>
          <div class="m-progress-grid">
            <div class="m-progress-card">
              <span class="m-progress-card__num">{{
                cpProgress.totalPoints
              }}</span>
              <span class="m-progress-card__label">总检查点</span>
            </div>
            <div class="m-progress-card m-progress-card--done">
              <span class="m-progress-card__num">{{
                cpProgress.inspectedPoints
              }}</span>
              <span class="m-progress-card__label">已排查</span>
            </div>
            <div class="m-progress-card m-progress-card--pending">
              <span class="m-progress-card__num">{{
                cpProgress.pendingPoints
              }}</span>
              <span class="m-progress-card__label">待排查</span>
            </div>
          </div>
          <div class="m-progress-bar">
            <div
              class="m-progress-bar__fill"
              :style="{ width: cpProgressPercent + '%' }"
            />
          </div>
          <p class="m-progress-bar__text">完成进度 {{ cpProgressPercent }}%</p>
        </section>

        <section class="m-section">
          <h3 class="m-section__title">
            检查点记录（{{ detailData.inspectionPoints.length }}）
          </h3>
          <template v-if="detailData.inspectionPoints.length">
            <div
              v-for="(point, idx) in detailData.inspectionPoints"
              :key="point.id || idx"
              class="m-point-card"
            >
              <div class="m-point-card__head">
                <span class="m-point-card__code">{{ point.pointCode }}</span>
                <span
                  class="m-point-card__status"
                  :class="{ 'is-done': point.status === '已排查' }"
                >
                  {{ point.status }}
                </span>
              </div>
              <h4 class="m-point-card__name">{{ point.pointName }}</h4>
              <div class="m-point-card__row">
                <span class="m-point-card__label">隐患数</span>
                <span
                  class="m-point-card__value"
                  :class="{ 'is-warn': point.hazardCount > 0 }"
                >
                  {{ point.hazardCount }}
                </span>
              </div>
              <div class="m-point-card__row">
                <span class="m-point-card__label">点位位置</span>
                <span class="m-point-card__value">{{
                  point.location || "—"
                }}</span>
              </div>
              <div class="m-point-card__row">
                <span class="m-point-card__label">点位负责人</span>
                <span class="m-point-card__value">{{
                  point.chargePerson || "—"
                }}</span>
              </div>
              <div class="m-point-card__row">
                <span class="m-point-card__label">检查时间</span>
                <span class="m-point-card__value">{{
                  point.inspectTime || "—"
                }}</span>
              </div>
              <div class="m-point-card__row">
                <span class="m-point-card__label">检查人</span>
                <span class="m-point-card__value">{{
                  point.inspector || "—"
                }}</span>
              </div>
              <div class="m-point-card__row">
                <span class="m-point-card__label">检查表</span>
                <span class="m-point-card__value">{{
                  point.checkSheet || "—"
                }}</span>
              </div>
              <div
                v-if="point.processPhotos && point.processPhotos.length"
                class="m-point-card__photos"
              >
                <span class="m-point-card__label">过程照片</span>
                <div class="m-photo-tags">
                  <span
                    v-for="(photo, pIdx) in point.processPhotos"
                    :key="pIdx"
                    class="m-photo-tag"
                  >
                    <i class="el-icon-picture-outline" /> {{ photo }}
                  </span>
                </div>
              </div>
            </div>
          </template>
          <div v-else class="m-tab-empty">暂无检查点记录</div>
        </section>
      </div>

      <footer
        v-if="cpShowFooter"
        class="m-app-footer"
        :class="{ 'm-app-footer--double': cpCanScan && cpCanEnd }"
      >
        <button
          v-if="cpCanScan"
          type="button"
          class="m-app-footer__btn m-app-footer__btn--outline"
          @click="handleScanInspect"
        >
          <i class="el-icon-full-screen" /> 扫码检查
        </button>
        <button
          v-if="cpCanEnd"
          type="button"
          class="m-app-footer__btn"
          :disabled="endLoading"
          @click="handleEndTask"
        >
          {{ endLoading ? "提交中..." : "结束任务" }}
        </button>
      </footer>
    </template>

    <div v-else class="m-empty">
      <p class="m-empty__text">任务不存在或已删除</p>
      <button type="button" class="m-empty__btn" @click="handleGoBack">
        返回列表
      </button>
    </div>
  </div>
</template>

<script>
import {
  getTaskById,
  updateTaskById,
  getTaskStatusStyle,
  canScanInspect,
  canEndTask
} from "./mock/hazard-inspection-task-mobile-mock";

export default {
  name: "PhEhsMobileHazardInspectionTaskDetail",
  data() {
    return {
      detailReady: false,
      detailData: {},
      endLoading: false,
      basicFields: [
        { prop: "taskName", label: "任务名称" },
        { prop: "taskStatus", label: "任务状态" },
        { prop: "taskValidity", label: "任务时效" },
        { prop: "taskType", label: "任务类型" },
        { prop: "inspectObject", label: "检查对象" },
        { prop: "chargePerson", label: "检查负责人" },
        { prop: "planTimeRange", label: "任务起止时间" },
        { prop: "participants", label: "检查参与人" },
        { prop: "inspectMode", label: "排查模式" },
        { prop: "foundHazardCount", label: "发现隐患数" }
      ]
    };
  },
  computed: {
    statusStyle() {
      return getTaskStatusStyle(this.detailData.taskStatus);
    },
    cpBasicInfo() {
      const d = this.detailData;
      return {
        taskName: d.taskName,
        taskStatus: d.taskStatus,
        taskValidity: d.taskValidity,
        taskType: d.taskType,
        inspectObject: d.inspectObject,
        chargePerson: d.chargePerson,
        planTimeRange: `${d.planStartTime || "—"} ~ ${d.planEndTime || "—"}`,
        participants: d.participants,
        inspectMode:
          d.inspectMode === "顺序"
            ? "顺序排查"
            : d.inspectMode === "无序"
            ? "无序排查"
            : d.inspectMode,
        foundHazardCount:
          d.foundHazardCount != null ? String(d.foundHazardCount) : "0"
      };
    },
    cpProgress() {
      return (
        this.detailData.progress || {
          totalPoints: 0,
          inspectedPoints: 0,
          pendingPoints: 0
        }
      );
    },
    cpProgressPercent() {
      const total = this.cpProgress.totalPoints || 0;
      if (!total) {
        return 0;
      }
      return Math.round((this.cpProgress.inspectedPoints / total) * 100);
    },
    cpCanScan() {
      return canScanInspect(this.detailData.taskStatus);
    },
    cpCanEnd() {
      return canEndTask(this.detailData.taskStatus);
    },
    cpShowFooter() {
      return this.cpCanScan || this.cpCanEnd;
    }
  },
  mounted() {
    this.loadDetail();
  },
  activated() {
    this.loadDetail();
  },
  methods: {
    /**
     * 加载任务详情
     */
    loadDetail() {
      const id = this.$route.params.id;
      const row = getTaskById(id);
      if (!row) {
        this.detailReady = false;
        return;
      }
      this.detailData = row;
      this.detailReady = true;
    },
    /**
     * 跳转扫码检查页
     */
    handleScanInspect() {
      if (!this.cpCanScan) {
        return;
      }
      this.$router.push({
        name: "PingHuEhsMobileHazardInspectionTaskExecute",
        params: { id: String(this.detailData.id) }
      });
    },
    /**
     * 结束任务
     */
    handleEndTask() {
      if (!this.cpCanEnd || this.endLoading) {
        return;
      }
      const pending = this.cpProgress.pendingPoints;
      if (pending > 0) {
        this.$confirm(
          `仍有 ${pending} 个检查点待排查，确定要结束任务吗？`,
          "结束任务",
          {
            confirmButtonText: "确定结束",
            cancelButtonText: "取消",
            type: "warning"
          }
        )
          .then(() => this.doEndTask())
          .catch(() => {});
        return;
      }
      this.$confirm("确认结束该隐患排查任务？", "结束任务", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => this.doEndTask())
        .catch(() => {});
    },
    /**
     * 执行结束任务
     */
    doEndTask() {
      this.endLoading = true;
      const now = this.formatNowTime();
      try {
        const updated = updateTaskById(this.detailData.id, {
          taskStatus: "已完成",
          actualEndTime: now
        });
        if (updated) {
          this.$message.success("任务已结束");
          this.detailData = updated;
        } else {
          this.$message.error("结束任务失败，请重试");
        }
      } catch (e) {
        this.$message.error("操作异常，请稍后重试");
      } finally {
        this.endLoading = false;
      }
    },
    /**
     * 当前时间格式化
     */
    formatNowTime() {
      const d = new Date();
      const pad = n => String(n).padStart(2, "0");
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
        d.getDate()
      )} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    },
    /**
     * 返回上一页
     */
    handleGoBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-hazard-inspection-detail-page {
  max-width: 414px;
  min-height: 100vh;
  margin: 0 auto;
  background: #f0f2f5;
  padding-bottom: calc(68px + env(safe-area-inset-bottom, 0px));
  box-sizing: border-box;
}

.m-app-header {
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  background: #409eff;
  color: #fff;

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;

    i {
      font-size: 20px;
    }
  }

  &__title {
    flex: 1;
    margin: 0;
    padding: 0 40px;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-detail-summary {
  padding: 14px 16px;
  background: #fff;
  border-bottom: 1px solid #f0f2f5;

  &__title {
    margin: 0 0 8px;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    font-size: 12px;
    color: #909399;
  }

  &__code {
    font-family: monospace;
  }

  &__type {
    padding: 2px 8px;
    color: #409eff;
    background: #ecf5ff;
    border: 1px solid #b3d8ff;
    border-radius: 2px;
  }

  &__status {
    padding: 2px 8px;
    border-radius: 2px;
    border: 1px solid transparent;
  }
}

.m-detail-body {
  padding: 12px;
}

.m-section {
  margin-bottom: 12px;
  padding: 14px 16px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  &__title {
    margin: 0 0 12px;
    padding-left: 8px;
    font-size: 15px;
    font-weight: 600;
    color: #303133;
    border-left: 3px solid #409eff;
  }
}

.m-info-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 13px;
  border-bottom: 1px solid #f5f7fa;

  &:last-child {
    border-bottom: none;
  }

  &__label {
    flex-shrink: 0;
    margin-right: 12px;
    color: #909399;
  }

  &__value {
    text-align: right;
    color: #303133;
    word-break: break-all;
  }
}

.m-progress-grid {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
}

.m-progress-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 8px;
  background: #f5f7fa;
  border-radius: 8px;

  &--done {
    background: #f0f9eb;

    .m-progress-card__num {
      color: #67c23a;
    }
  }

  &--pending {
    background: #fdf6ec;

    .m-progress-card__num {
      color: #e6a23c;
    }
  }

  &__num {
    font-size: 22px;
    font-weight: 700;
    color: #409eff;
    line-height: 1.2;
  }

  &__label {
    margin-top: 4px;
    font-size: 12px;
    color: #909399;
  }
}

.m-progress-bar {
  height: 8px;
  background: #ebeef5;
  border-radius: 4px;
  overflow: hidden;

  &__fill {
    height: 100%;
    background: linear-gradient(90deg, #409eff, #66b1ff);
    border-radius: 4px;
    transition: width 0.3s;
  }

  &__text {
    margin: 8px 0 0;
    font-size: 12px;
    color: #909399;
    text-align: center;
  }
}

.m-point-card {
  margin-bottom: 12px;
  padding: 12px;
  background: #fafafa;
  border-radius: 8px;
  border: 1px solid #ebeef5;

  &:last-child {
    margin-bottom: 0;
  }

  &__head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
  }

  &__code {
    font-size: 11px;
    color: #c0c4cc;
    font-family: monospace;
  }

  &__status {
    padding: 2px 8px;
    font-size: 11px;
    color: #e6a23c;
    background: #fdf6ec;
    border-radius: 2px;

    &.is-done {
      color: #67c23a;
      background: #f0f9eb;
    }
  }

  &__name {
    margin: 0 0 8px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }

  &__row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 4px;
    font-size: 12px;
  }

  &__label {
    flex-shrink: 0;
    color: #909399;
  }

  &__value {
    text-align: right;
    color: #606266;
    word-break: break-all;

    &.is-warn {
      color: #f56c6c;
      font-weight: 600;
    }
  }

  &__photos {
    margin-top: 8px;
    font-size: 12px;

    .m-point-card__label {
      display: block;
      margin-bottom: 6px;
    }
  }
}

.m-photo-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.m-photo-tag {
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  font-size: 11px;
  color: #409eff;
  background: #ecf5ff;
  border-radius: 4px;

  i {
    margin-right: 4px;
  }
}

.m-tab-empty {
  padding: 24px;
  text-align: center;
  font-size: 13px;
  color: #c0c4cc;
}

.m-app-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1001;
  max-width: 414px;
  margin: 0 auto;
  padding: 12px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  box-sizing: border-box;

  &--double {
    display: flex;
    gap: 10px;

    .m-app-footer__btn {
      flex: 1;
    }
  }

  &__btn {
    width: 100%;
    height: 44px;
    margin: 0;
    border: none;
    border-radius: 22px;
    background: #409eff;
    color: #fff;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;

    &--outline {
      background: #fff;
      color: #409eff;
      border: 1px solid #409eff;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &:active:not(:disabled) {
      opacity: 0.9;
    }

    i {
      margin-right: 4px;
    }
  }
}

.m-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 16px;

  &__text {
    margin: 0 0 16px;
    font-size: 14px;
    color: #c0c4cc;
  }

  &__btn {
    padding: 8px 24px;
    border: 1px solid #409eff;
    border-radius: 20px;
    background: #fff;
    color: #409eff;
    font-size: 14px;
    cursor: pointer;
  }
}

@media (min-width: 769px) {
  .mobile-hazard-inspection-detail-page {
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-footer {
    left: 50%;
    right: auto;
    width: 100%;
    transform: translateX(-50%);
  }
}
</style>
