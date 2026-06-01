<template>
  <div class="double-prevention">
    <el-row :gutter="20">
      <!-- 风险地图 -->
      <el-col :span="16">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>风险地图</span>
            <el-button-group style="float: right">
              <el-button size="small" type="primary" icon="el-icon-edit"
                >更新风险等级</el-button
              >
              <el-button size="small" type="success" icon="el-icon-download"
                >导出风险清单</el-button
              >
            </el-button-group>
          </div>
          <div class="risk-map">
            <!-- 这里后续接入实际的地图组件 -->
            <div class="map-container">
              <div class="map-placeholder">
                厂区平面图
                <div
                  v-for="(point, index) in riskPoints"
                  :key="index"
                  class="risk-point"
                  :style="{ left: point.x + '%', top: point.y + '%' }"
                  :class="point.level"
                  @click="showRiskDetail(point)"
                >
                  <el-tooltip :content="point.name" placement="top">
                    <i class="el-icon-warning"></i>
                  </el-tooltip>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 风险点详情 -->
      <el-col :span="8">
        <el-card v-if="selectedRisk" class="box-card">
          <div slot="header" class="clearfix">
            <span>风险点详情</span>
            <el-button
              style="float: right; padding: 3px 0"
              type="text"
              @click="selectedRisk = null"
              >关闭</el-button
            >
          </div>
          <div class="risk-detail">
            <div class="detail-item">
              <label>风险点名称：</label>
              <span>{{ selectedRisk.name }}</span>
            </div>
            <div class="detail-item">
              <label>风险等级：</label>
              <el-tag :type="getRiskLevelType(selectedRisk.level)">{{
                selectedRisk.level
              }}</el-tag>
            </div>
            <div class="detail-item">
              <label>风险描述：</label>
              <p>{{ selectedRisk.description }}</p>
            </div>
            <div class="detail-item">
              <label>管控措施：</label>
              <ul>
                <li
                  v-for="(measure, index) in selectedRisk.measures"
                  :key="index"
                >
                  {{ measure }}
                </li>
              </ul>
            </div>
            <div class="detail-item">
              <label>责任人：</label>
              <span>{{ selectedRisk.responsible }}</span>
            </div>
            <div class="detail-item">
              <label>更新记录：</label>
              <div class="update-records">
                <div
                  v-for="(record, index) in selectedRisk.updateRecords"
                  :key="index"
                  class="record-item"
                >
                  <div class="record-time">{{ record.time }}</div>
                  <div class="record-content">{{ record.content }}</div>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 隐患治理闭环分析 -->
    <el-row style="margin-top: 20px">
      <el-col :span="24">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>隐患治理闭环分析</span>
            <el-radio-group
              v-model="hazardStatus"
              size="small"
              style="margin-left: 20px"
            >
              <el-radio-button label="all">全部</el-radio-button>
              <el-radio-button label="pending">未整改</el-radio-button>
              <el-radio-button label="processing">整改中</el-radio-button>
              <el-radio-button label="completed">已整改</el-radio-button>
              <el-radio-button label="verified">验收通过</el-radio-button>
            </el-radio-group>
          </div>
          <space-table-page
            :table-data="hazardList"
            :columns="hazardColumns"
            :pagination="{ total: 100 }"
          >
            <template #level="{ row }">
              <el-tag :type="getHazardLevelType(row.level)">{{
                row.level
              }}</el-tag>
            </template>
            <template #status="{ row }">
              <el-tag :type="getHazardStatusType(row.status)">{{
                row.status
              }}</el-tag>
            </template>
            <template #progress="{ row }">
              <el-progress :percentage="row.progress"></el-progress>
            </template>
            <template #operation="{ row }">
              <el-button type="text" size="mini" @click="viewHazardDetail(row)"
                >查看</el-button
              >
              <el-button
                v-if="row.status === '整改中'"
                type="text"
                size="mini"
                @click="updateHazardProgress(row)"
                >更新进度</el-button
              >
              <el-button
                v-if="row.status === '已整改'"
                type="text"
                size="mini"
                @click="verifyHazard(row)"
                >验收</el-button
              >
            </template>
          </space-table-page>
        </el-card>
      </el-col>
    </el-row>

    <!-- 进度更新弹窗 -->
    <space-dialog
      :visible.sync="progressDialogVisible"
      title="更新整改进度"
      width="500px"
    >
      <el-form ref="progressForm" :model="progressForm" label-width="100px">
        <el-form-item label="完成进度" required>
          <el-slider
            v-model="progressForm.progress"
            :step="10"
            show-stops
          ></el-slider>
        </el-form-item>
        <el-form-item label="整改说明">
          <el-input
            v-model="progressForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入整改说明"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="progressDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitProgress">确定</el-button>
      </template>
    </space-dialog>
  </div>
</template>

<script>
export default {
  name: "DoublePrevention",
  data() {
    return {
      riskPoints: [
        {
          x: 30,
          y: 40,
          name: "储罐区",
          level: "high",
          description: "易燃易爆危险品储存区域",
          measures: [
            "储罐区安装泄漏检测仪",
            "每日巡检1次",
            "定期检查安全阀状态"
          ],
          responsible: "张三",
          updateRecords: [
            {
              time: "2024-03-20",
              content: "风险等级由红色降为橙色，原因：完成安全设施升级改造"
            }
          ]
        },
        {
          x: 60,
          y: 30,
          name: "装置区",
          level: "medium",
          description: "化工生产装置区域",
          measures: ["安装可燃气体检测仪", "每班巡检2次", "定期检查设备状态"],
          responsible: "李四",
          updateRecords: [
            {
              time: "2024-03-15",
              content: "风险等级由橙色降为黄色，原因：完成自动化改造"
            }
          ]
        }
      ],
      selectedRisk: null,
      hazardStatus: "all",
      hazardList: [
        {
          id: "1",
          title: "储罐区安全阀失效",
          level: "重大",
          findTime: "2024-03-25",
          status: "整改中",
          responsible: "张三",
          deadline: "2024-03-30",
          progress: 60
        },
        {
          id: "2",
          title: "装置区管道泄漏",
          level: "较大",
          findTime: "2024-03-24",
          status: "已整改",
          responsible: "李四",
          deadline: "2024-03-29",
          progress: 100
        }
      ],
      hazardColumns: [
        { label: "隐患内容", prop: "title" },
        { label: "风险等级", prop: "level", slot: true },
        { label: "发现时间", prop: "findTime" },
        { label: "状态", prop: "status", slot: true },
        { label: "责任人", prop: "responsible" },
        { label: "整改期限", prop: "deadline" },
        { label: "整改进度", prop: "progress", slot: true },
        { label: "操作", prop: "operation", slot: true }
      ],
      progressDialogVisible: false,
      progressForm: {
        progress: 0,
        description: ""
      },
      currentHazard: null
    };
  },
  methods: {
    getRiskLevelType(level) {
      const types = {
        high: "danger",
        medium: "warning",
        low: "info"
      };
      return types[level] || "info";
    },
    getHazardLevelType(level) {
      const types = {
        重大: "danger",
        较大: "warning",
        一般: "info",
        低风险: "success"
      };
      return types[level] || "info";
    },
    getHazardStatusType(status) {
      const types = {
        未整改: "danger",
        整改中: "warning",
        已整改: "success",
        验收通过: "info"
      };
      return types[status] || "info";
    },
    showRiskDetail(point) {
      this.selectedRisk = point;
    },
    viewHazardDetail(row) {
      this.$message.info("查看隐患详情：" + row.title);
    },
    updateHazardProgress(row) {
      this.currentHazard = row;
      this.progressForm.progress = row.progress;
      this.progressDialogVisible = true;
    },
    verifyHazard(row) {
      this.$message.info("验收隐患整改：" + row.title);
    },
    submitProgress() {
      // 提交进度
      this.$message.success("进度更新成功");
      this.progressDialogVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
.double-prevention {
  .risk-map {
    .map-container {
      height: 500px;
      background: #f5f7fa;
      position: relative;
      border-radius: 4px;

      .map-placeholder {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        color: #909399;
        position: relative;
      }

      .risk-point {
        position: absolute;
        cursor: pointer;

        &.high i {
          color: #f56c6c;
        }

        &.medium i {
          color: #e6a23c;
        }

        &.low i {
          color: #909399;
        }

        i {
          font-size: 24px;
        }
      }
    }
  }

  .risk-detail {
    .detail-item {
      margin-bottom: 15px;

      label {
        font-weight: bold;
        color: #606266;
        margin-bottom: 5px;
        display: block;
      }

      p {
        margin: 5px 0;
        color: #606266;
      }

      ul {
        margin: 5px 0;
        padding-left: 20px;

        li {
          color: #606266;
          margin-bottom: 5px;
        }
      }

      .update-records {
        .record-item {
          margin-bottom: 10px;
          padding-bottom: 10px;
          border-bottom: 1px dashed #ebeef5;

          &:last-child {
            border-bottom: none;
          }

          .record-time {
            font-size: 12px;
            color: #909399;
            margin-bottom: 5px;
          }

          .record-content {
            color: #606266;
          }
        }
      }
    }
  }
}
</style>
