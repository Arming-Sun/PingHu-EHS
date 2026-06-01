<template>
  <div class="mobile-hazard-inspection-execute-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">扫码检查</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="taskReady">
      <div class="m-scan-panel">
        <div class="m-scan-panel__frame">
          <i class="el-icon-full-screen m-scan-panel__icon" />
          <p class="m-scan-panel__tip">将二维码对准框内，即可自动识别检查点</p>
        </div>
        <button
          type="button"
          class="m-scan-panel__btn"
          :disabled="scanLoading"
          @click="handleMockScan"
        >
          {{ scanLoading ? "识别中..." : "模拟扫码" }}
        </button>
      </div>

      <div class="m-execute-body">
        <div class="m-execute-summary">
          <h3 class="m-execute-summary__title">{{ taskData.taskName }}</h3>
          <p class="m-execute-summary__meta">
            待排查 {{ pendingPoints.length }} / 共
            {{ taskData.inspectionPoints.length }} 个检查点
          </p>
        </div>

        <section class="m-section">
          <h3 class="m-section__title">待排查检查点</h3>
          <template v-if="pendingPoints.length">
            <div
              v-for="(point, idx) in pendingPoints"
              :key="point.id || idx"
              class="m-point-item"
              @click="handleInspectPoint(point)"
            >
              <div class="m-point-item__main">
                <span class="m-point-item__code">{{ point.pointCode }}</span>
                <span class="m-point-item__name">{{ point.pointName }}</span>
              </div>
              <span class="m-point-item__loc">{{ point.location }}</span>
              <i class="el-icon-arrow-right m-point-item__arrow" />
            </div>
          </template>
          <div v-else class="m-tab-empty">所有检查点已完成排查</div>
        </section>

        <section v-if="inspectedPoints.length" class="m-section">
          <h3 class="m-section__title">
            已排查（{{ inspectedPoints.length }}）
          </h3>
          <div
            v-for="(point, idx) in inspectedPoints"
            :key="'done-' + (point.id || idx)"
            class="m-point-item m-point-item--done"
          >
            <div class="m-point-item__main">
              <span class="m-point-item__code">{{ point.pointCode }}</span>
              <span class="m-point-item__name">{{ point.pointName }}</span>
            </div>
            <span class="m-point-item__loc"
              >{{ point.inspectTime }} · {{ point.inspector }}</span
            >
          </div>
        </section>
      </div>

      <footer class="m-app-footer">
        <button
          type="button"
          class="m-app-footer__btn m-app-footer__btn--outline"
          @click="handleGoDetail"
        >
          返回任务详情
        </button>
      </footer>
    </template>

    <div v-else class="m-empty">
      <p class="m-empty__text">任务不存在</p>
      <button type="button" class="m-empty__btn" @click="handleGoBack">
        返回
      </button>
    </div>
  </div>
</template>

<script>
import {
  getTaskById,
  updateTaskById,
  canScanInspect
} from "./mock/hazard-inspection-task-mobile-mock";

export default {
  name: "PhEhsMobileHazardInspectionTaskExecute",
  data() {
    return {
      taskReady: false,
      taskData: {},
      scanLoading: false,
      inspectLoading: false
    };
  },
  computed: {
    pendingPoints() {
      return (this.taskData.inspectionPoints || []).filter(
        p => p.status !== "已排查"
      );
    },
    inspectedPoints() {
      return (this.taskData.inspectionPoints || []).filter(
        p => p.status === "已排查"
      );
    }
  },
  mounted() {
    this.loadTask();
  },
  activated() {
    this.loadTask();
  },
  methods: {
    /**
     * 加载任务数据
     */
    loadTask() {
      const id = this.$route.params.id;
      const row = getTaskById(id);
      if (!row || !canScanInspect(row.taskStatus)) {
        this.taskReady = false;
        if (row && !canScanInspect(row.taskStatus)) {
          this.$message.warning("当前任务状态不支持扫码检查");
          this.$router.replace({
            name: "PingHuEhsMobileHazardInspectionTaskDetail",
            params: { id: String(row.id) }
          });
        }
        return;
      }
      this.taskData = row;
      this.taskReady = true;
      if (row.taskStatus === "未开始" || row.taskStatus === "待执行") {
        const started = updateTaskById(row.id, {
          taskStatus: "执行中",
          actualStartTime: this.formatNowTime()
        });
        if (started) {
          this.taskData = started;
        }
      }
    },
    /**
     * 模拟扫码识别下一个待排查点
     */
    handleMockScan() {
      if (this.scanLoading) {
        return;
      }
      if (!this.pendingPoints.length) {
        this.$message.info("暂无待排查检查点");
        return;
      }
      this.scanLoading = true;
      setTimeout(() => {
        const point = this.pendingPoints[0];
        this.scanLoading = false;
        this.$message.success(`已识别检查点：${point.pointName}`);
        this.handleInspectPoint(point);
      }, 600);
    },
    /**
     * 完成单个检查点排查
     * @param {Object} point - 检查点
     */
    handleInspectPoint(point) {
      if (this.inspectLoading || !point || point.status === "已排查") {
        return;
      }
      this.$confirm(`确认完成「${point.pointName}」的排查？`, "检查确认", {
        confirmButtonText: "确认完成",
        cancelButtonText: "取消",
        type: "info"
      })
        .then(() => this.doInspectPoint(point))
        .catch(() => {});
    },
    /**
     * 执行检查点更新
     * @param {Object} point - 检查点
     */
    doInspectPoint(point) {
      this.inspectLoading = true;
      const now = this.formatNowTime();
      const points = (this.taskData.inspectionPoints || []).map(p => {
        if (p.id === point.id) {
          return {
            ...p,
            status: "已排查",
            inspectTime: now.slice(0, 16),
            inspector: this.taskData.chargePerson || "当前用户",
            processPhotos: ["现场检查照片.jpg"]
          };
        }
        return p;
      });
      const inspected = points.filter(p => p.status === "已排查").length;
      const hazardTotal = points.reduce(
        (sum, p) => sum + (p.hazardCount || 0),
        0
      );
      const nextStatus = inspected >= points.length ? "未完成" : "执行中";

      try {
        const updated = updateTaskById(this.taskData.id, {
          inspectionPoints: points,
          taskStatus: nextStatus,
          foundHazardCount: hazardTotal,
          progress: {
            totalPoints: points.length,
            inspectedPoints: inspected,
            pendingPoints: points.length - inspected
          }
        });
        if (updated) {
          this.taskData = updated;
          this.$message.success("检查点排查完成");
          if (inspected >= points.length) {
            this.$message.info("全部检查点已排查，可返回详情结束任务");
          }
        }
      } catch (e) {
        this.$message.error("保存失败，请重试");
      } finally {
        this.inspectLoading = false;
      }
    },
    /**
     * 返回详情页
     */
    handleGoDetail() {
      this.$router.push({
        name: "PingHuEhsMobileHazardInspectionTaskDetail",
        params: { id: String(this.taskData.id) }
      });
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
.mobile-hazard-inspection-execute-page {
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

.m-scan-panel {
  padding: 16px;
  background: #fff;

  &__frame {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 180px;
    margin-bottom: 12px;
    border: 2px dashed #409eff;
    border-radius: 12px;
    background: #f5f9ff;
  }

  &__icon {
    font-size: 48px;
    color: #409eff;
    margin-bottom: 12px;
  }

  &__tip {
    margin: 0;
    padding: 0 24px;
    font-size: 13px;
    color: #909399;
    text-align: center;
    line-height: 1.5;
  }

  &__btn {
    width: 100%;
    height: 40px;
    border: none;
    border-radius: 20px;
    background: #409eff;
    color: #fff;
    font-size: 14px;
    cursor: pointer;

    &:disabled {
      opacity: 0.6;
    }
  }
}

.m-execute-body {
  padding: 12px;
}

.m-execute-summary {
  margin-bottom: 12px;
  padding: 14px 16px;
  background: #fff;
  border-radius: 10px;

  &__title {
    margin: 0 0 6px;
    font-size: 15px;
    font-weight: 600;
    color: #303133;
  }

  &__meta {
    margin: 0;
    font-size: 13px;
    color: #909399;
  }
}

.m-section {
  margin-bottom: 12px;
  padding: 14px 16px;
  background: #fff;
  border-radius: 10px;

  &__title {
    margin: 0 0 12px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }
}

.m-point-item {
  position: relative;
  padding: 12px 28px 12px 12px;
  margin-bottom: 8px;
  background: #fafafa;
  border-radius: 8px;
  border: 1px solid #ebeef5;
  cursor: pointer;

  &:last-child {
    margin-bottom: 0;
  }

  &--done {
    cursor: default;
    opacity: 0.85;
  }

  &__main {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }

  &__code {
    font-size: 11px;
    color: #c0c4cc;
    font-family: monospace;
  }

  &__name {
    font-size: 14px;
    font-weight: 500;
    color: #303133;
  }

  &__loc {
    font-size: 12px;
    color: #909399;
  }

  &__arrow {
    position: absolute;
    right: 12px;
    top: 50%;
    margin-top: -7px;
    color: #c0c4cc;
  }
}

.m-tab-empty {
  padding: 20px;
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

  &__btn {
    width: 100%;
    height: 44px;
    margin: 0;
    border: none;
    border-radius: 22px;
    background: #409eff;
    color: #fff;
    font-size: 15px;
    cursor: pointer;

    &--outline {
      background: #fff;
      color: #409eff;
      border: 1px solid #409eff;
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
    color: #c0c4cc;
  }

  &__btn {
    padding: 8px 24px;
    border: 1px solid #409eff;
    border-radius: 20px;
    background: #fff;
    color: #409eff;
    cursor: pointer;
  }
}

@media (min-width: 769px) {
  .mobile-hazard-inspection-execute-page {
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
