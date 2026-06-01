<template>
  <el-card class="exception-handler" shadow="never">
    <div slot="header" class="card-header">
      <span>异常处理</span>
      <el-button-group>
        <el-button
          type="danger"
          size="small"
          :loading="emergencyMode"
          @click="toggleEmergencyMode"
        >
          <i :class="emergencyMode ? 'el-icon-warning' : 'el-icon-bell'"></i>
          {{ emergencyMode ? "解除应急" : "应急处置" }}
        </el-button>
      </el-button-group>
    </div>

    <div class="handler-content">
      <!-- 报警列表 -->
      <div class="alarm-list">
        <el-table
          :data="alarmList"
          border
          size="small"
          :stripe="true"
          highlight-current-row
        >
          <el-table-column prop="level" label="级别" width="80">
            <template slot-scope="scope">
              <el-tag
                :type="getAlarmType(scope.row.level)"
                size="mini"
                effect="dark"
              >
                {{ scope.row.level }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="content" label="报警内容"></el-table-column>
          <el-table-column label="操作" width="100" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                size="mini"
                @click="handleAlarm(scope.row)"
              >
                处置
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 应急处置面板 -->
      <div class="emergency-panel" :class="{ active: emergencyMode }">
        <el-collapse v-model="activeEmergency">
          <el-collapse-item
            v-for="plan in emergencyPlans"
            :key="plan.id"
            :title="plan.title"
            :name="plan.id"
          >
            <div class="emergency-steps">
              <el-steps direction="vertical" :active="1">
                <el-step
                  v-for="(step, index) in plan.steps"
                  :key="index"
                  :title="step.title"
                  :description="step.description"
                >
                </el-step>
              </el-steps>
            </div>
            <div class="emergency-controls">
              <el-button-group>
                <el-button
                  v-for="control in plan.controls"
                  :key="control.id"
                  type="danger"
                  size="mini"
                  @click="handleEmergencyControl(control)"
                >
                  <i :class="control.icon"></i>
                  {{ control.name }}
                </el-button>
              </el-button-group>
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
    </div>

    <!-- 处置建议弹窗 -->
    <el-dialog
      title="处置建议"
      :visible.sync="suggestionVisible"
      width="50%"
      custom-class="suggestion-dialog"
    >
      <div v-if="currentAlarm" class="suggestion-content">
        <div class="alarm-info">
          <h4>报警信息：</h4>
          <p>{{ currentAlarm.content }}</p>
        </div>
        <div class="suggestion-steps">
          <h4>处置建议：</h4>
          <el-steps direction="vertical" :active="1">
            <el-step
              v-for="(suggestion, index) in currentAlarm.suggestions"
              :key="index"
              :title="suggestion"
            >
            </el-step>
          </el-steps>
        </div>
      </div>
    </el-dialog>
  </el-card>
</template>

<script>
export default {
  name: "ExceptionHandler",
  data() {
    return {
      emergencyMode: false,
      activeEmergency: [],
      suggestionVisible: false,
      currentAlarm: null,
      alarmList: [
        {
          level: "紧急",
          content: "1号反应器温度超限(542.5℃)",
          suggestions: [
            "立即检查冷却系统运行状态",
            "调整进料流量降低反应负荷",
            "确认温度传感器数据准确性"
          ]
        },
        {
          level: "警告",
          content: "分馏塔压力波动(2.8MPa)",
          suggestions: [
            "检查塔顶压力调节阀运行状态",
            "核实塔釜液位",
            "调整回流比"
          ]
        }
      ],
      emergencyPlans: [
        {
          id: "fire",
          title: "火灾应急预案",
          steps: [
            { title: "步骤1", description: "立即启动消防系统" },
            { title: "步骤2", description: "切断相关区域物料供应" },
            { title: "步骤3", description: "疏散非必要人员" }
          ],
          controls: [
            { id: "fire_valve", name: "消防阀", icon: "el-icon-switch-button" },
            { id: "emergency_stop", name: "紧急停车", icon: "el-icon-error" }
          ]
        },
        {
          id: "leak",
          title: "泄漏应急预案",
          steps: [
            { title: "步骤1", description: "关闭泄漏源上下游阀门" },
            { title: "步骤2", description: "启动应急排放系统" },
            { title: "步骤3", description: "开启事故池收集" }
          ],
          controls: [
            {
              id: "emergency_valve",
              name: "紧急切断",
              icon: "el-icon-turn-off"
            },
            { id: "vent_valve", name: "泄压阀", icon: "el-icon-sort" }
          ]
        }
      ]
    };
  },
  methods: {
    getAlarmType(level) {
      const types = {
        紧急: "danger",
        警告: "warning",
        提示: "info"
      };
      return types[level];
    },
    handleAlarm(alarm) {
      this.currentAlarm = alarm;
      this.suggestionVisible = true;
    },
    toggleEmergencyMode() {
      this.emergencyMode = !this.emergencyMode;
      if (this.emergencyMode) {
        this.$message.warning("已进入应急处置模式");
      } else {
        this.$message.success("已解除应急处置模式");
      }
    },
    handleEmergencyControl(control) {
      this.$confirm(`确认执行${control.name}操作？`, "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.$message({
            type: "success",
            message: `已执行${control.name}操作`
          });
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.exception-handler {
  height: 100%;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .handler-content {
    .alarm-list {
      margin-bottom: 15px;
    }

    .emergency-panel {
      opacity: 0.5;
      transition: all 0.3s;

      &.active {
        opacity: 1;
      }

      .emergency-steps {
        padding: 10px 0;
      }

      .emergency-controls {
        margin-top: 15px;
        padding: 10px;
        background-color: #fef0f0;
        border-radius: 4px;

        .el-button {
          margin-right: 10px;

          &:last-child {
            margin-right: 0;
          }

          i {
            margin-right: 5px;
          }
        }
      }
    }
  }
}

.suggestion-dialog {
  .suggestion-content {
    .alarm-info {
      margin-bottom: 20px;

      h4 {
        margin: 0 0 10px;
        color: #303133;
      }

      p {
        margin: 0;
        padding: 10px;
        background-color: #f5f7fa;
        border-radius: 4px;
        color: #606266;
      }
    }

    .suggestion-steps {
      h4 {
        margin: 0 0 15px;
        color: #303133;
      }
    }
  }
}

::v-deep {
  .el-collapse {
    border: none;

    .el-collapse-item__header {
      font-size: 14px;
      font-weight: 500;
      color: #303133;
    }
  }

  .el-step__title {
    font-size: 13px;
  }

  .el-step__description {
    font-size: 12px;
  }
}
</style>
