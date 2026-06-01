<template>
  <div class="safety-env-management">
    <el-row
      v-if="!$route.name || $route.name === 'SafetyEnvManagement'"
      :gutter="20"
    >
      <!-- 顶部统计卡片 -->
      <el-col :span="24">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-header">
                <i class="el-icon-warning" style="color: #f56c6c;"></i>
                <span>安全隐患</span>
              </div>
              <div class="stat-body">
                <div class="stat-number">{{ stats.hazards.total }}</div>
                <div class="stat-detail">
                  <span>未整改: {{ stats.hazards.pending }}</span>
                  <span>整改中: {{ stats.hazards.processing }}</span>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-header">
                <i class="el-icon-document" style="color: #409eff;"></i>
                <span>作业票</span>
              </div>
              <div class="stat-body">
                <div class="stat-number">{{ stats.workTickets.total }}</div>
                <div class="stat-detail">
                  <span>待审批: {{ stats.workTickets.pending }}</span>
                  <span>进行中: {{ stats.workTickets.processing }}</span>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-header">
                <i class="el-icon-data-line" style="color: #67c23a;"></i>
                <span>环保指标</span>
              </div>
              <div class="stat-body">
                <div class="stat-number">
                  {{ stats.envMetrics.compliance }}%
                </div>
                <div class="stat-detail">
                  <span>达标率</span>
                  <el-tag
                    size="mini"
                    :type="
                      stats.envMetrics.status === 'normal'
                        ? 'success'
                        : 'danger'
                    "
                  >
                    {{ stats.envMetrics.status === "normal" ? "正常" : "异常" }}
                  </el-tag>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-header">
                <i class="el-icon-bell" style="color: #e6a23c;"></i>
                <span>预警信息</span>
              </div>
              <div class="stat-body">
                <div class="stat-number">{{ stats.alerts.total }}</div>
                <div class="stat-detail">
                  <span>未处理: {{ stats.alerts.unhandled }}</span>
                  <span>处理中: {{ stats.alerts.processing }}</span>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </el-col>

      <!-- 快捷入口 -->
      <el-col :span="24" style="margin-top: 20px;">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>快捷入口</span>
          </div>
          <el-row :gutter="20">
            <el-col v-for="(item, index) in quickLinks" :key="index" :span="4">
              <div class="quick-link-item" @click="navigateTo(item.path)">
                <i :class="item.icon"></i>
                <span>{{ item.title }}</span>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>

      <!-- 预警信息 -->
      <el-col :span="12" style="margin-top: 20px;">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>最新预警</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >查看更多</el-button
            >
          </div>
          <div class="alert-list">
            <div
              v-for="(alert, index) in latestAlerts"
              :key="index"
              class="alert-item"
            >
              <el-tag :type="getAlertType(alert.level)" size="mini">{{
                alert.level
              }}</el-tag>
              <span class="alert-content">{{ alert.content }}</span>
              <span class="alert-time">{{ alert.time }}</span>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 任务待办 -->
      <el-col :span="12" style="margin-top: 20px;">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>待办事项</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >查看更多</el-button
            >
          </div>
          <div class="todo-list">
            <div
              v-for="(todo, index) in todoList"
              :key="index"
              class="todo-item"
            >
              <el-tag :type="todo.type" size="mini">{{ todo.category }}</el-tag>
              <span class="todo-content">{{ todo.content }}</span>
              <span class="todo-deadline">{{ todo.deadline }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <router-view v-else />
  </div>
</template>

<script>
export default {
  name: "SafetyEnvManagement",
  data() {
    return {
      stats: {
        hazards: {
          total: 28,
          pending: 8,
          processing: 12
        },
        workTickets: {
          total: 156,
          pending: 15,
          processing: 32
        },
        envMetrics: {
          compliance: 98.5,
          status: "normal"
        },
        alerts: {
          total: 12,
          unhandled: 3,
          processing: 5
        }
      },
      quickLinks: [
        {
          title: "安全监控",
          icon: "el-icon-video-camera",
          path: "/maoshihua/safety-env-management/safety-monitoring"
        },
        {
          title: "环保数据",
          icon: "el-icon-data-line",
          path: "/maoshihua/safety-env-management/env-data"
        },
        {
          title: "作业票管理",
          icon: "el-icon-tickets",
          path: "/maoshihua/safety-env-management/work-ticket"
        },
        {
          title: "双重预防",
          icon: "el-icon-umbrella",
          path: "/maoshihua/safety-env-management/double-prevention"
        },
        {
          title: "危险源管理",
          icon: "el-icon-warning",
          path: "/maoshihua/safety-env-management/hazard-source"
        }
      ],
      latestAlerts: [
        { level: "严重", content: "储罐区可燃气体浓度超标", time: "10分钟前" },
        { level: "警告", content: "污水处理设施运行异常", time: "30分钟前" },
        { level: "提示", content: "3#装置区作业票即将到期", time: "1小时前" }
      ],
      todoList: [
        {
          category: "隐患整改",
          type: "danger",
          content: "储罐区安全阀检修",
          deadline: "今天 14:30"
        },
        {
          category: "作业审批",
          type: "warning",
          content: "高处作业票审批",
          deadline: "今天 16:00"
        },
        {
          category: "环保任务",
          type: "info",
          content: "提交月度环保报表",
          deadline: "明天 18:00"
        }
      ]
    };
  },
  methods: {
    getAlertType(level) {
      const types = {
        严重: "danger",
        警告: "warning",
        提示: "info"
      };
      return types[level] || "info";
    },
    navigateTo(path) {
      this.$router.push(path);
    }
  }
};
</script>

<style lang="scss" scoped>
.safety-env-management {
  .stat-card {
    .stat-header {
      display: flex;
      align-items: center;
      margin-bottom: 15px;

      i {
        font-size: 20px;
        margin-right: 8px;
      }
    }

    .stat-body {
      .stat-number {
        font-size: 24px;
        font-weight: bold;
        color: #303133;
        margin-bottom: 10px;
      }

      .stat-detail {
        display: flex;
        justify-content: space-between;
        font-size: 13px;
        color: #909399;
      }
    }
  }

  .quick-link-item {
    text-align: center;
    padding: 20px 0;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      background-color: #f5f7fa;
      border-radius: 4px;
    }

    i {
      font-size: 24px;
      margin-bottom: 8px;
      display: block;
      color: #409eff;
    }

    span {
      font-size: 14px;
      color: #606266;
    }
  }

  .alert-list,
  .todo-list {
    .alert-item,
    .todo-item {
      display: flex;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid #ebeef5;

      &:last-child {
        border-bottom: none;
      }

      .alert-content,
      .todo-content {
        flex: 1;
        margin: 0 10px;
        color: #606266;
      }

      .alert-time,
      .todo-deadline {
        color: #909399;
        font-size: 13px;
      }
    }
  }
}
</style>
