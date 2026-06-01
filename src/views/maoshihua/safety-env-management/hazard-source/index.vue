<template>
  <div class="hazard-source">
    <el-row :gutter="20">
      <!-- 重大危险源清单 -->
      <el-col :span="8">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>重大危险源清单</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >导出清单</el-button
            >
          </div>
          <div class="source-list">
            <div
              v-for="(item, index) in sourceList"
              :key="index"
              class="source-item"
              :class="{
                active: selectedSource && selectedSource.id === item.id
              }"
              @click="selectSource(item)"
            >
              <div class="source-header">
                <span class="source-name">{{ item.name }}</span>
                <el-tag
                  size="mini"
                  :type="item.status === 'normal' ? 'success' : 'danger'"
                >
                  {{ item.status === "normal" ? "正常" : "异常" }}
                </el-tag>
              </div>
              <div class="source-info">
                <span>{{ item.type }}</span>
                <span>{{ item.location }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 危险源详情 -->
      <el-col :span="16">
        <template v-if="selectedSource">
          <!-- 基本信息 -->
          <el-card class="box-card">
            <div slot="header" class="clearfix">
              <span>基本信息</span>
              <el-button-group style="float: right">
                <el-button size="small" type="primary" icon="el-icon-view"
                  >查看MSDS</el-button
                >
                <el-button
                  size="small"
                  type="success"
                  icon="el-icon-map-location"
                  >查看疏散路线</el-button
                >
              </el-button-group>
            </div>
            <el-descriptions :column="2" border>
              <el-descriptions-item label="危险源名称">{{
                selectedSource.name
              }}</el-descriptions-item>
              <el-descriptions-item label="危险源类型">{{
                selectedSource.type
              }}</el-descriptions-item>
              <el-descriptions-item label="位置">{{
                selectedSource.location
              }}</el-descriptions-item>
              <el-descriptions-item label="危险化学品">{{
                selectedSource.chemicals
              }}</el-descriptions-item>
              <el-descriptions-item label="储存量">{{
                selectedSource.capacity
              }}</el-descriptions-item>
              <el-descriptions-item label="周边情况">{{
                selectedSource.surroundings
              }}</el-descriptions-item>
            </el-descriptions>
          </el-card>

          <!-- 实时监控 -->
          <el-card class="box-card" style="margin-top: 20px">
            <div slot="header" class="clearfix">
              <span>实时监控</span>
              <el-button style="float: right; padding: 3px 0" type="text"
                >查看历史数据</el-button
              >
            </div>
            <el-row :gutter="20">
              <el-col :span="12">
                <div class="monitor-panel">
                  <div class="panel-header">关键参数监控</div>
                  <div class="parameter-list">
                    <div
                      v-for="(param, index) in selectedSource.parameters"
                      :key="index"
                      class="parameter-item"
                    >
                      <div class="param-info">
                        <span class="param-name">{{ param.name }}</span>
                        <span
                          class="param-value"
                          :class="{ warning: param.isWarning }"
                        >
                          {{ param.value }}
                          <span class="param-unit">{{ param.unit }}</span>
                        </span>
                      </div>
                      <div class="param-threshold">
                        阈值：{{ param.threshold }} {{ param.unit }}
                      </div>
                      <el-progress
                        :percentage="(param.value / param.threshold) * 100"
                        :status="param.isWarning ? 'exception' : 'success'"
                      ></el-progress>
                    </div>
                  </div>
                </div>
              </el-col>
              <el-col :span="12">
                <div class="monitor-panel">
                  <div class="panel-header">视频监控</div>
                  <div class="video-container">
                    <!-- 这里后续接入实际的视频组件 -->
                    <div class="video-placeholder">
                      实时视频监控画面
                    </div>
                    <div class="video-controls">
                      <el-button-group>
                        <el-button size="mini" icon="el-icon-video-play"
                          >实时</el-button
                        >
                        <el-button size="mini" icon="el-icon-video-pause"
                          >回放</el-button
                        >
                        <el-button size="mini" icon="el-icon-camera-solid"
                          >截图</el-button
                        >
                      </el-button-group>
                    </div>
                  </div>
                </div>
              </el-col>
            </el-row>
          </el-card>

          <!-- 预警记录 -->
          <el-card class="box-card" style="margin-top: 20px">
            <div slot="header" class="clearfix">
              <span>预警记录</span>
              <el-button-group style="float: right">
                <el-button size="small" type="warning" icon="el-icon-document"
                  >查看处置卡</el-button
                >
                <el-button size="small" type="danger" icon="el-icon-bell"
                  >模拟预警</el-button
                >
              </el-button-group>
            </div>
            <space-table-page
              :table-data="selectedSource.alarmRecords"
              :columns="alarmColumns"
              :pagination="{ total: 100 }"
            >
              <template #level="{ row }">
                <el-tag :type="getAlarmLevelType(row.level)">{{
                  row.level
                }}</el-tag>
              </template>
              <template #status="{ row }">
                <el-tag :type="getAlarmStatusType(row.status)">{{
                  row.status
                }}</el-tag>
              </template>
              <template #operation="{ row }">
                <el-button type="text" size="mini" @click="viewAlarmDetail(row)"
                  >查看</el-button
                >
                <el-button
                  v-if="row.status === '处理中'"
                  type="text"
                  size="mini"
                  @click="handleAlarm(row)"
                  >处置</el-button
                >
              </template>
            </space-table-page>
          </el-card>
        </template>
        <el-empty v-else description="请选择重大危险源"></el-empty>
      </el-col>
    </el-row>

    <!-- 预警处置弹窗 -->
    <space-dialog
      :visible.sync="alarmDialogVisible"
      title="预警处置"
      width="600px"
    >
      <el-form ref="alarmForm" :model="alarmForm" label-width="100px">
        <el-form-item label="处置措施" required>
          <el-input
            v-model="alarmForm.measures"
            type="textarea"
            :rows="4"
            placeholder="请输入处置措施"
          ></el-input>
        </el-form-item>
        <el-form-item label="处置结果" required>
          <el-radio-group v-model="alarmForm.result">
            <el-radio label="resolved">已解除</el-radio>
            <el-radio label="escalated">升级处理</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="alarmDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAlarmHandling">确定</el-button>
      </template>
    </space-dialog>
  </div>
</template>

<script>
export default {
  name: "HazardSource",
  data() {
    return {
      sourceList: [
        {
          id: "1",
          name: "汽油储罐区",
          type: "储罐区",
          location: "厂区东北角",
          status: "normal",
          chemicals: "汽油",
          capacity: "5000m³",
          surroundings: "距离最近居民区500米",
          parameters: [
            {
              name: "液位",
              value: 85,
              unit: "%",
              threshold: 90,
              isWarning: false
            },
            {
              name: "温度",
              value: 32,
              unit: "℃",
              threshold: 35,
              isWarning: false
            },
            {
              name: "可燃气体浓度",
              value: 12,
              unit: "ppm",
              threshold: 10,
              isWarning: true
            }
          ],
          alarmRecords: [
            {
              time: "2024-03-25 10:30",
              type: "可燃气体浓度超标",
              level: "严重",
              status: "处理中",
              handler: "张三"
            },
            {
              time: "2024-03-25 09:15",
              type: "液位过高预警",
              level: "一般",
              status: "已处理",
              handler: "李四"
            }
          ]
        },
        {
          id: "2",
          name: "氯气储罐",
          type: "危化品储存",
          location: "厂区西侧",
          status: "warning",
          chemicals: "液氯",
          capacity: "200m³",
          surroundings: "距离控制室100米",
          parameters: [
            {
              name: "压力",
              value: 0.8,
              unit: "MPa",
              threshold: 1.0,
              isWarning: false
            },
            {
              name: "温度",
              value: 28,
              unit: "℃",
              threshold: 30,
              isWarning: false
            }
          ],
          alarmRecords: []
        }
      ],
      selectedSource: null,
      alarmColumns: [
        { label: "时间", prop: "time" },
        { label: "预警类型", prop: "type" },
        { label: "预警等级", prop: "level", slot: true },
        { label: "状态", prop: "status", slot: true },
        { label: "处置人", prop: "handler" },
        { label: "操作", prop: "operation", slot: true }
      ],
      alarmDialogVisible: false,
      alarmForm: {
        measures: "",
        result: "resolved"
      },
      currentAlarm: null
    };
  },
  methods: {
    selectSource(source) {
      this.selectedSource = source;
    },
    getAlarmLevelType(level) {
      const types = {
        严重: "danger",
        较重: "warning",
        一般: "info"
      };
      return types[level] || "info";
    },
    getAlarmStatusType(status) {
      const types = {
        未处理: "danger",
        处理中: "warning",
        已处理: "success"
      };
      return types[status] || "info";
    },
    viewAlarmDetail(row) {
      this.$message.info("查看预警详情：" + row.type);
    },
    handleAlarm(row) {
      this.currentAlarm = row;
      this.alarmDialogVisible = true;
    },
    submitAlarmHandling() {
      // 提交预警处置
      this.$message.success("预警处置提交成功");
      this.alarmDialogVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
.hazard-source {
  .source-list {
    .source-item {
      padding: 15px;
      border-bottom: 1px solid #ebeef5;
      cursor: pointer;

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background-color: #f5f7fa;
      }

      &.active {
        background-color: #ecf5ff;
      }

      .source-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;

        .source-name {
          font-weight: bold;
          color: #303133;
        }
      }

      .source-info {
        font-size: 13px;
        color: #909399;
        display: flex;
        justify-content: space-between;
      }
    }
  }

  .monitor-panel {
    background: #f5f7fa;
    border-radius: 4px;
    padding: 15px;

    .panel-header {
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 15px;
      color: #303133;
    }

    .parameter-list {
      .parameter-item {
        background: #fff;
        padding: 15px;
        border-radius: 4px;
        margin-bottom: 10px;

        &:last-child {
          margin-bottom: 0;
        }

        .param-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 5px;

          .param-name {
            color: #606266;
          }

          .param-value {
            font-size: 18px;
            font-weight: bold;
            color: #67c23a;

            &.warning {
              color: #f56c6c;
            }

            .param-unit {
              font-size: 12px;
              margin-left: 2px;
            }
          }
        }

        .param-threshold {
          font-size: 12px;
          color: #909399;
          margin-bottom: 5px;
        }
      }
    }

    .video-container {
      background: #fff;
      border-radius: 4px;
      overflow: hidden;

      .video-placeholder {
        height: 250px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #000;
        color: #fff;
      }

      .video-controls {
        padding: 10px;
        text-align: center;
        background: #f5f7fa;
      }
    }
  }
}
</style>
