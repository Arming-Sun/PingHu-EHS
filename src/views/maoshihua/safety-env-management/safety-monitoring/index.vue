<template>
  <div class="safety-monitoring">
    <el-row :gutter="20">
      <!-- 视频监控 -->
      <el-col :span="16">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>视频监控</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >查看更多</el-button
            >
          </div>
          <div class="video-grid">
            <div
              v-for="(item, index) in videoList"
              :key="index"
              class="video-item"
            >
              <div class="video-container">
                <!-- 这里后续接入实际的视频流组件 -->
                <div class="video-placeholder">摄像头 {{ item.name }}</div>
              </div>
              <div class="video-info">
                <span>{{ item.location }}</span>
                <el-tag
                  size="mini"
                  :type="item.status === 'normal' ? 'success' : 'danger'"
                >
                  {{ item.status === "normal" ? "正常" : "异常" }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 隐患管理 -->
      <el-col :span="8">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>隐患管理</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >查看更多</el-button
            >
          </div>
          <el-tabs v-model="activeTab">
            <el-tab-pane label="未整改" name="pending">
              <div
                v-for="(item, index) in hazardList"
                :key="index"
                class="hazard-item"
              >
                <div class="hazard-title">
                  <el-tag :type="getHazardTagType(item.level)" size="mini">{{
                    item.level
                  }}</el-tag>
                  <span>{{ item.title }}</span>
                </div>
                <div class="hazard-info">
                  <span>发现时间：{{ item.findTime }}</span>
                  <span>责任人：{{ item.responsible }}</span>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="整改中" name="processing">
              <!-- 整改中的隐患列表 -->
            </el-tab-pane>
            <el-tab-pane label="已完成" name="completed">
              <!-- 已完成的隐患列表 -->
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>

    <!-- 违章记录 -->
    <el-row style="margin-top: 20px">
      <el-col :span="24">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>违章记录</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >查看更多</el-button
            >
          </div>
          <space-table-page
            :table-data="violationList"
            :columns="violationColumns"
            :pagination="false"
          >
            <template #status="{ row }">
              <el-tag :type="row.status === '已处理' ? 'success' : 'warning'">{{
                row.status
              }}</el-tag>
            </template>
          </space-table-page>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: "SafetyMonitoring",
  data() {
    return {
      activeTab: "pending",
      videoList: [
        { name: "CAM-001", location: "储罐区-A", status: "normal" },
        { name: "CAM-002", location: "装置区-B", status: "normal" },
        { name: "CAM-003", location: "危化品仓库", status: "warning" },
        { name: "CAM-004", location: "装卸区", status: "normal" }
      ],
      hazardList: [
        {
          level: "重大",
          title: "储罐区安全阀失效",
          findTime: "2024-03-25 10:30",
          responsible: "张三"
        },
        {
          level: "较大",
          title: "危化品仓库通风设施异常",
          findTime: "2024-03-25 09:15",
          responsible: "李四"
        }
      ],
      violationList: [
        {
          time: "2024-03-25 08:30",
          location: "储罐区-A",
          type: "未穿劳保用品",
          person: "王五",
          status: "已处理",
          result: "警告处分"
        },
        {
          time: "2024-03-25 09:45",
          location: "装置区-B",
          type: "违规动火",
          person: "赵六",
          status: "处理中",
          result: "-"
        }
      ],
      violationColumns: [
        { label: "时间", prop: "time" },
        { label: "地点", prop: "location" },
        { label: "违章类型", prop: "type" },
        { label: "违章人员", prop: "person" },
        { label: "状态", prop: "status", slot: true },
        { label: "处理结果", prop: "result" }
      ]
    };
  },
  methods: {
    getHazardTagType(level) {
      const types = {
        重大: "danger",
        较大: "warning",
        一般: "info",
        低风险: "success"
      };
      return types[level] || "info";
    }
  }
};
</script>

<style lang="scss" scoped>
.safety-monitoring {
  .video-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    padding: 10px;
  }

  .video-item {
    .video-container {
      height: 200px;
      background: #f5f7fa;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 10px;
    }

    .video-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 10px;
    }
  }

  .hazard-item {
    padding: 10px 0;
    border-bottom: 1px solid #ebeef5;

    &:last-child {
      border-bottom: none;
    }

    .hazard-title {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 5px;
    }

    .hazard-info {
      font-size: 12px;
      color: #909399;
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
