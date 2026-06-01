<!--
 * @Description: 故障维修组件
 * @Author: AI
 * @Date: 2024-04-02
-->

<template>
  <el-card class="fault-repair" shadow="hover">
    <div slot="header" class="card-header">
      <span class="title">故障维修</span>
      <el-radio-group v-model="activeTab" size="small">
        <el-radio-button label="workorder">维修工单</el-radio-button>
        <el-radio-button label="record">维修记录</el-radio-button>
        <el-radio-button label="analysis">故障分析</el-radio-button>
      </el-radio-group>
    </div>

    <div class="content-wrapper">
      <!-- 维修工单 -->
      <div v-show="activeTab === 'workorder'" class="repair-workorder">
        <el-table :data="repairOrders" border stripe>
          <el-table-column type="expand">
            <template slot-scope="props">
              <div class="order-detail">
                <el-descriptions :column="2" border>
                  <el-descriptions-item label="故障描述">{{
                    props.row.description
                  }}</el-descriptions-item>
                  <el-descriptions-item label="设备位置">{{
                    props.row.location
                  }}</el-descriptions-item>
                  <el-descriptions-item label="报修时间">{{
                    props.row.reportTime
                  }}</el-descriptions-item>
                  <el-descriptions-item label="预计修复时间">{{
                    props.row.estimatedTime
                  }}</el-descriptions-item>
                </el-descriptions>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="equipment" label="故障设备"></el-table-column>
          <el-table-column
            prop="type"
            label="故障类型"
            width="120"
          ></el-table-column>
          <el-table-column prop="priority" label="紧急程度" width="100">
            <template slot-scope="scope">
              <el-tag :type="getPriorityType(scope.row.priority)">
                {{ scope.row.priority }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template slot-scope="scope">
              <el-tag :type="getStatusType(scope.row.status)">
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="120" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                size="mini"
                @click="handleRepair(scope.row)"
                >处理</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 维修记录 -->
      <div v-show="activeTab === 'record'" class="repair-record">
        <el-timeline>
          <el-timeline-item
            v-for="record in repairRecords"
            :key="record.id"
            :type="record.type"
            :timestamp="record.time"
            :color="getTimelineColor(record.type)"
          >
            <el-card class="record-card">
              <h4>{{ record.equipment }} - {{ record.faultType }}</h4>
              <div class="record-content">
                <p><strong>故障原因：</strong>{{ record.cause }}</p>
                <p><strong>维修方案：</strong>{{ record.solution }}</p>
                <p><strong>更换部件：</strong>{{ record.parts.join("、") }}</p>
                <p><strong>维修时长：</strong>{{ record.duration }}</p>
                <div v-if="record.images.length" class="repair-images">
                  <el-image
                    v-for="img in record.images"
                    :key="img.url"
                    :src="img.url"
                    :preview-src-list="[img.url]"
                    fit="cover"
                    class="repair-image"
                  >
                  </el-image>
                </div>
              </div>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </div>

      <!-- 故障分析 -->
      <div v-show="activeTab === 'analysis'" class="fault-analysis">
        <el-row :gutter="20">
          <el-col :span="12">
            <div class="analysis-card">
              <h4>故障类型分布</h4>
              <div class="chart-placeholder">
                <!-- 这里放饼图组件 -->
                故障类型分布图
              </div>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="analysis-card">
              <h4>故障原因分析</h4>
              <div class="chart-placeholder">
                <!-- 这里放鱼骨图组件 -->
                故障原因分析图
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
  </el-card>
</template>

<script>
export default {
  name: "FaultRepair",

  data() {
    return {
      activeTab: "workorder",
      repairOrders: [
        {
          id: 1,
          equipment: "1号进料泵",
          type: "泵泄漏",
          priority: "紧急",
          status: "待处理",
          description: "机械密封处发现明显泄漏",
          location: "催化装置A区",
          reportTime: "2024-04-02 10:30",
          estimatedTime: "2024-04-02 16:00"
        }
      ],
      repairRecords: [
        {
          id: 1,
          equipment: "2号换热器",
          faultType: "换热效率低",
          cause: "管束结垢严重",
          solution: "化学清洗+机械清理",
          parts: ["密封圈", "法兰垫"],
          duration: "4小时",
          time: "2024-04-01",
          type: "success",
          images: [{ url: "path/to/image1.jpg" }]
        }
      ]
    };
  },

  methods: {
    getPriorityType(priority) {
      const types = {
        紧急: "danger",
        重要: "warning",
        普通: "info"
      };
      return types[priority];
    },

    getStatusType(status) {
      const types = {
        待处理: "danger",
        处理中: "warning",
        已完成: "success"
      };
      return types[status];
    },

    getTimelineColor(type) {
      const colors = {
        success: "#67C23A",
        warning: "#E6A23C",
        danger: "#F56C6C"
      };
      return colors[type];
    },

    handleRepair(order) {
      this.$message.success(`开始处理工单：${order.equipment}`);
    }
  }
};
</script>

<style lang="scss" scoped>
.fault-repair {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .title {
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }
  }

  .content-wrapper {
    .order-detail {
      padding: 15px 20px;
    }

    .record-card {
      h4 {
        margin: 0 0 10px;
        color: #303133;
      }

      .record-content {
        p {
          margin: 8px 0;
          color: #606266;

          strong {
            color: #303133;
          }
        }

        .repair-images {
          margin-top: 15px;
          display: flex;
          gap: 10px;

          .repair-image {
            width: 120px;
            height: 120px;
            border-radius: 4px;
            overflow: hidden;
          }
        }
      }
    }

    .analysis-card {
      background: #fff;
      border-radius: 4px;
      padding: 20px;
      margin-bottom: 20px;

      h4 {
        margin: 0 0 15px;
        color: #303133;
      }

      .chart-placeholder {
        height: 300px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f5f7fa;
        border-radius: 4px;
        color: #909399;
      }
    }
  }
}
</style>
