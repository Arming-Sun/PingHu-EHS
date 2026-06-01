<template>
  <el-card class="task-center" shadow="never">
    <div slot="header" class="card-header">
      <span>操作任务中心</span>
      <el-radio-group v-model="activeTab" size="small">
        <el-radio-button label="pending">待执行操作</el-radio-button>
        <el-radio-button label="history">操作记录</el-radio-button>
        <el-radio-button label="guide">作业指导书</el-radio-button>
      </el-radio-group>
    </div>

    <div class="task-content">
      <!-- 待执行操作 -->
      <div v-show="activeTab === 'pending'" class="task-list">
        <el-table :data="pendingTasks" border size="small" :stripe="true">
          <el-table-column prop="priority" label="优先级" width="80">
            <template slot-scope="scope">
              <el-tag
                :type="getPriorityType(scope.row.priority)"
                size="mini"
                effect="plain"
              >
                {{ scope.row.priority }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="task" label="任务内容"></el-table-column>
          <el-table-column
            prop="deadline"
            label="截止时间"
            width="160"
          ></el-table-column>
          <el-table-column label="操作" width="120" align="center">
            <template slot-scope="scope">
              <el-button type="text" size="mini" @click="handleTask(scope.row)"
                >执行</el-button
              >
              <el-button type="text" size="mini" @click="viewGuide(scope.row)"
                >查看指导</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 操作记录 -->
      <div v-show="activeTab === 'history'" class="operation-history">
        <el-table :data="operationLogs" border size="small" :stripe="true">
          <el-table-column
            prop="time"
            label="操作时间"
            width="160"
          ></el-table-column>
          <el-table-column
            prop="operator"
            label="操作人"
            width="100"
          ></el-table-column>
          <el-table-column prop="operation" label="操作内容"></el-table-column>
          <el-table-column label="参数变更" width="200">
            <template slot-scope="scope">
              <div class="param-change">
                <span class="old-value">{{ scope.row.oldValue }}</span>
                <i class="el-icon-arrow-right"></i>
                <span class="new-value">{{ scope.row.newValue }}</span>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 作业指导书 -->
      <div v-show="activeTab === 'guide'" class="operation-guide">
        <div class="guide-container">
          <div class="guide-tree">
            <el-tree
              :data="guideTree"
              :props="defaultProps"
              highlight-current
              @node-click="handleGuideClick"
            >
              <span slot-scope="{ node, data }" class="custom-tree-node">
                <i :class="data.icon || 'el-icon-document'"></i>
                <span>{{ node.label }}</span>
              </span>
            </el-tree>
          </div>
        </div>
      </div>
    </div>

    <!-- 作业指导详情弹窗 -->
    <el-dialog
      title="作业指导详情"
      :visible.sync="dialogVisible"
      width="60%"
      custom-class="guide-dialog"
    >
      <div v-if="currentGuide" class="guide-detail">
        <h3>{{ currentGuide.title }}</h3>
        <div class="guide-steps">
          <el-steps :active="1" direction="vertical" finish-status="success">
            <el-step
              v-for="(step, index) in currentGuide.steps"
              :key="index"
              :title="step.title"
              :description="step.description"
            >
            </el-step>
          </el-steps>
        </div>
        <div v-if="currentGuide.notes" class="guide-notes">
          <h4><i class="el-icon-warning-outline"></i> 注意事项：</h4>
          <ul>
            <li v-for="(note, index) in currentGuide.notes" :key="index">
              {{ note }}
            </li>
          </ul>
        </div>
      </div>
    </el-dialog>
  </el-card>
</template>

<script>
export default {
  name: "TaskCenter",
  data() {
    return {
      activeTab: "pending",
      dialogVisible: false,
      currentGuide: null,
      pendingTasks: [
        {
          priority: "高",
          task: "切换进料流程至2号进料泵",
          deadline: "2024-04-02 14:30:00"
        },
        {
          priority: "中",
          task: "调整催化剂添加量至2.5kg/h",
          deadline: "2024-04-02 16:00:00"
        },
        {
          priority: "低",
          task: "取样检测产品质量指标",
          deadline: "2024-04-02 17:30:00"
        }
      ],
      operationLogs: [
        {
          time: "2024-04-02 13:15:00",
          operator: "张工",
          operation: "调整反应温度",
          oldValue: "535.0℃",
          newValue: "538.5℃"
        },
        {
          time: "2024-04-02 12:30:00",
          operator: "李工",
          operation: "切换进料泵",
          oldValue: "1号泵",
          newValue: "2号泵"
        }
      ],
      guideTree: [
        {
          label: "常规操作指导",
          icon: "el-icon-folder",
          children: [
            {
              label: "进料切换操作",
              icon: "el-icon-document",
              type: "guide",
              content: {
                title: "进料切换操作指导",
                steps: [
                  { title: "步骤1", description: "确认备用泵状态正常" },
                  { title: "步骤2", description: "打开备用泵出口阀门" },
                  { title: "步骤3", description: "逐步调节流量至目标值" }
                ],
                notes: [
                  "切换过程中需保持系统压力稳定",
                  "观察泵的振动和温度变化",
                  "确保切换过程平稳无波动"
                ]
              }
            }
          ]
        }
      ],
      defaultProps: {
        children: "children",
        label: "label"
      }
    };
  },
  methods: {
    getPriorityType(priority) {
      const types = {
        高: "danger",
        中: "warning",
        低: "info"
      };
      return types[priority];
    },
    handleTask(task) {
      this.$message.info(`开始执行任务：${task.task}`);
    },
    viewGuide(task) {
      this.$message.info("查看作业指导");
    },
    handleGuideClick(data) {
      if (data.type === "guide") {
        this.currentGuide = data.content;
        this.dialogVisible = true;
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.task-center {
  height: 100%;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .task-content {
    min-height: 400px;
  }

  .param-change {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    .old-value {
      color: #909399;
      text-decoration: line-through;
    }

    .new-value {
      color: #67c23a;
    }
  }

  .guide-container {
    display: flex;
    height: 400px;

    .guide-tree {
      width: 250px;
      border-right: 1px solid #ebeef5;
      padding-right: 20px;
      overflow-y: auto;

      ::v-deep .custom-tree-node {
        display: flex;
        align-items: center;
        gap: 8px;

        i {
          font-size: 16px;
          color: #909399;
        }
      }
    }
  }
}

.guide-dialog {
  .guide-detail {
    h3 {
      margin: 0 0 20px;
      padding-bottom: 10px;
      border-bottom: 1px solid #ebeef5;
      color: #303133;
    }

    .guide-steps {
      margin: 20px 0;
    }

    .guide-notes {
      margin-top: 20px;
      padding: 15px;
      background-color: #fdf6ec;
      border-radius: 4px;

      h4 {
        margin: 0 0 10px;
        color: #e6a23c;
        display: flex;
        align-items: center;
        gap: 5px;
      }

      ul {
        margin: 0;
        padding-left: 20px;

        li {
          line-height: 1.8;
          color: #606266;
        }
      }
    }
  }
}
</style>
