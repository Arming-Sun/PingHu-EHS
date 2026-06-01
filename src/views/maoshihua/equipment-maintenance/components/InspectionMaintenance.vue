<!--
 * @Description: 巡检与保养组件
 * @Author: AI
 * @Date: 2024-04-02
-->

<template>
  <el-card class="inspection-maintenance" shadow="hover">
    <div slot="header" class="card-header">
      <span class="title">巡检与保养</span>
      <el-radio-group v-model="activeTab" size="small">
        <el-radio-button label="plan">巡检计划</el-radio-button>
        <el-radio-button label="maintenance">保养提醒</el-radio-button>
        <el-radio-button label="record">巡检记录</el-radio-button>
      </el-radio-group>
    </div>

    <div class="content-wrapper">
      <!-- 巡检计划 -->
      <div v-show="activeTab === 'plan'" class="inspection-plan">
        <el-table :data="inspectionPlans" border stripe>
          <el-table-column prop="route" label="巡检路线"></el-table-column>
          <el-table-column prop="items" label="检查项目">
            <template slot-scope="scope">
              <el-tag
                v-for="item in scope.row.items"
                :key="item"
                size="mini"
                class="mr5"
              >
                {{ item }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column
            prop="inspector"
            label="巡检人员"
            width="100"
          ></el-table-column>
          <el-table-column
            prop="planTime"
            label="计划时间"
            width="160"
          ></el-table-column>
          <el-table-column label="操作" width="120" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                size="mini"
                @click="handleAssign(scope.row)"
                >派发</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 保养提醒 -->
      <div v-show="activeTab === 'maintenance'" class="maintenance-reminder">
        <el-table :data="maintenanceTasks" border stripe>
          <el-table-column prop="equipment" label="设备名称"></el-table-column>
          <el-table-column prop="type" label="保养类型" width="100">
            <template slot-scope="scope">
              <el-tag :type="getMaintenanceType(scope.row.type)">
                {{ scope.row.type }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column
            prop="cycle"
            label="保养周期"
            width="100"
          ></el-table-column>
          <el-table-column prop="nextTime" label="下次保养" width="160">
            <template slot-scope="scope">
              <span
                :class="{
                  'warning-text': isMaintenanceSoon(scope.row.nextTime)
                }"
              >
                {{ scope.row.nextTime }}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="120" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                size="mini"
                @click="handleCreateOrder(scope.row)"
              >
                生成工单
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 巡检记录 -->
      <div v-show="activeTab === 'record'" class="inspection-record">
        <el-table :data="inspectionRecords" border stripe>
          <el-table-column type="expand">
            <template slot-scope="props">
              <div class="record-detail">
                <div v-if="props.row.abnormal" class="abnormal-info">
                  <h4>异常情况：</h4>
                  <p>{{ props.row.abnormalDesc }}</p>
                  <div v-if="props.row.media.length" class="media-list">
                    <el-image
                      v-for="img in props.row.media"
                      :key="img.url"
                      :src="img.url"
                      :preview-src-list="[img.url]"
                      fit="cover"
                      class="media-item"
                    >
                    </el-image>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="route" label="巡检路线"></el-table-column>
          <el-table-column
            prop="inspector"
            label="巡检人员"
            width="100"
          ></el-table-column>
          <el-table-column
            prop="time"
            label="巡检时间"
            width="160"
          ></el-table-column>
          <el-table-column label="状态" width="100">
            <template slot-scope="scope">
              <el-tag :type="scope.row.abnormal ? 'danger' : 'success'">
                {{ scope.row.abnormal ? "异常" : "正常" }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </el-card>
</template>

<script>
export default {
  name: "InspectionMaintenance",

  data() {
    return {
      activeTab: "plan",
      inspectionPlans: [
        {
          route: "催化装置A区巡检路线",
          items: ["温度", "振动", "异响", "压力"],
          inspector: "张工",
          planTime: "2024-04-02 14:30"
        }
      ],
      maintenanceTasks: [
        {
          equipment: "1号进料泵",
          type: "定期保养",
          cycle: "3个月",
          nextTime: "2024-05-01"
        }
      ],
      inspectionRecords: [
        {
          route: "催化装置A区巡检路线",
          inspector: "李工",
          time: "2024-04-01 15:30",
          abnormal: true,
          abnormalDesc: "1号换热器出现异常振动",
          media: [{ url: "path/to/image1.jpg" }]
        }
      ]
    };
  },

  methods: {
    handleAssign(task) {
      this.$message.success(`已派发任务至${task.inspector}`);
    },

    handleCreateOrder(task) {
      this.$message.success(`已为${task.equipment}生成保养工单`);
    },

    getMaintenanceType(type) {
      const types = {
        定期保养: "primary",
        临时保养: "warning",
        年度大修: "danger"
      };
      return types[type];
    },

    isMaintenanceSoon(date) {
      const maintenance = new Date(date);
      const now = new Date();
      const days = (maintenance - now) / (1000 * 60 * 60 * 24);
      return days <= 7;
    }
  }
};
</script>

<style lang="scss" scoped>
.inspection-maintenance {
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
    .mr5 {
      margin-right: 5px;
    }

    .warning-text {
      color: #e6a23c;
    }

    .record-detail {
      padding: 15px 20px;

      .abnormal-info {
        h4 {
          margin: 0 0 10px;
          color: #f56c6c;
        }

        p {
          margin: 0 0 15px;
          color: #606266;
        }

        .media-list {
          display: flex;
          gap: 10px;

          .media-item {
            width: 120px;
            height: 120px;
            border-radius: 4px;
            overflow: hidden;
          }
        }
      }
    }
  }
}
</style>
