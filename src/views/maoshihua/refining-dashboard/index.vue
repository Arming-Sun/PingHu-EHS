<template>
  <div class="app-container">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span class="header-title">{{ $route.meta.title }}</span>
      </div>
      <div class="dashboard-wrapper">
        <!-- 实时监控面板 -->
        <div class="section monitor-section">
          <monitor-panel />
        </div>

        <!-- 操作任务和异常处理 -->
        <div class="section flex-section">
          <div class="left-panel">
            <task-center />
          </div>
          <div class="right-panel">
            <exception-handler />
          </div>
        </div>

        <!-- 装置平稳率监控 -->
        <div class="section stability-section">
          <stability-monitor />
        </div>

        <!-- 生产报表 -->
        <div class="section report-section">
          <production-report />
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import MonitorPanel from "./components/MonitorPanel.vue";
import TaskCenter from "./components/TaskCenter.vue";
import ExceptionHandler from "./components/ExceptionHandler.vue";
import ProductionReport from "./components/ProductionReport.vue";
import StabilityMonitor from "./components/StabilityMonitor.vue";

export default {
  name: "RefiningDashboard",
  components: {
    MonitorPanel,
    TaskCenter,
    ExceptionHandler,
    ProductionReport,
    StabilityMonitor
  },
  data() {
    return {};
  },
  mounted() {
    console.log("RefiningDashboard mounted");
  }
};
</script>

<style lang="scss" scoped>
.app-container {
  padding: 20px;
  background-color: #f0f2f5;
  min-height: calc(100vh - 84px);

  .box-card {
    margin-bottom: 20px;

    .header-title {
      font-size: 18px;
      font-weight: 500;
      color: #303133;
    }
  }

  .dashboard-wrapper {
    .section {
      margin-bottom: 20px;

      &:last-child {
        margin-bottom: 0;
      }
    }

    .flex-section {
      display: flex;
      gap: 20px;
      margin: 20px 0;

      .left-panel {
        flex: 2;
      }

      .right-panel {
        flex: 1;
      }
    }
  }
}

// 深度选择器，确保能覆盖子组件样式
::v-deep {
  .el-card {
    border-radius: 4px;
    border: none;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);

    .el-card__header {
      padding: 15px 20px;
      border-bottom: 1px solid #ebeef5;
    }

    .el-card__body {
      padding: 20px;
    }
  }

  .el-table {
    th {
      background-color: #f5f7fa;
      color: #606266;
      font-weight: 500;
      padding: 8px 0;
    }

    td {
      padding: 8px 0;
    }
  }

  .el-button {
    padding: 8px 15px;
    font-size: 13px;
  }
}
</style>
