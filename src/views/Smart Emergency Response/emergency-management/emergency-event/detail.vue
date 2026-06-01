<template>
  <div class="emergency-event-detail-wrap">
    <page-card :title="pageTitle" border class="emergency-event-detail">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="基本信息" name="base">
          <detail-table
            title=""
            label-width="140px"
            :data="baseInfo"
            :props="baseProps"
          />
        </el-tab-pane>
        <el-tab-pane label="启动预案信息" name="plan">
          <detail-table
            title=""
            label-width="140px"
            :data="planInfo"
            :props="planProps"
          />
        </el-tab-pane>
        <el-tab-pane label="事件动态" name="timeline">
          <el-timeline>
            <el-timeline-item
              v-for="(log, idx) in timelineLogs"
              :key="idx"
              :timestamp="log.time"
              placement="top"
            >
              <p class="tl-title">{{ log.node }}</p>
              <p>处置人：{{ log.operator }}</p>
              <p>处置结果：{{ log.result }}</p>
              <p>状态：{{ log.status }}</p>
            </el-timeline-item>
          </el-timeline>
        </el-tab-pane>
      </el-tabs>
    </page-card>
  </div>
</template>

<script>
import { MOCK_EVENTS } from "../mock/emergency-mock";

export default {
  name: "EmergencyEventDetail",
  data() {
    return {
      activeTab: "base",
      baseInfo: {},
      planInfo: {},
      timelineLogs: []
    };
  },
  computed: {
    pageTitle() {
      return this.baseInfo.eventCode
        ? `应急事件详情 · ${this.baseInfo.eventCode}`
        : "应急事件详情";
    },
    baseProps() {
      return [
        { label: "应急事件编号", prop: "eventCode", span: 12 },
        { label: "事件名称", prop: "eventName", span: 12 },
        { label: "事件类型", prop: "eventType", span: 12 },
        { label: "事件描述", prop: "eventDescription", span: 24 },
        { label: "事发时间", prop: "eventTime", span: 12 },
        { label: "事发位置", prop: "eventLocationStr", span: 12 },
        { label: "位置说明", prop: "locationDesc", span: 24 },
        { label: "事件等级", prop: "eventLevel", span: 12 },
        { label: "事件状态", prop: "eventStatus", span: 12 },
        { label: "报事人", prop: "reporter", span: 12 },
        { label: "报事时间", prop: "reportTime", span: 12 },
        { label: "消警时间", prop: "alarmTime", span: 12 },
        { label: "关闭时间", prop: "closeTime", span: 12 }
      ];
    },
    planProps() {
      return [
        { label: "关联预案名称", prop: "planName", span: 12 },
        { label: "预案类型", prop: "planType", span: 12 },
        { label: "预案描述", prop: "planDesc", span: 24 },
        { label: "启动人", prop: "starter", span: 12 },
        { label: "启动时间", prop: "startTime", span: 12 },
        { label: "预案状态", prop: "planStatus", span: 12 }
      ];
    }
  },
  mounted() {
    this.loadDetail();
  },
  methods: {
    /**
     * 加载详情（Mock）
     */
    loadDetail() {
      const id = parseInt(this.$route.params.id, 10);
      const row = MOCK_EVENTS.find(e => e.id === id) || MOCK_EVENTS[0];
      if (!row) return;
      this.baseInfo = {
        ...row,
        eventLocationStr:
          row.longitude != null && row.latitude != null
            ? `${row.longitude}, ${row.latitude}`
            : "-",
        eventName: row.eventName || "-"
      };
      this.planInfo = {
        planName: row.eventStatus === "待处理" ? "-" : "火灾应急响应预案A",
        planType: "综合应急预案",
        planDesc: "演示数据",
        starter: row.eventStatus === "待处理" ? "-" : "李四",
        startTime: row.eventStatus === "待处理" ? "-" : "2026-04-28 18:05:00",
        planStatus: row.eventStatus === "待处理" ? "未启动" : "已激活"
      };
      this.timelineLogs = [
        {
          time: row.reportTime,
          node: "事件上报",
          operator: row.reporter,
          result: "事件已登记",
          status: "完成"
        }
      ];
      if (row.eventStatus !== "待处理") {
        this.timelineLogs.push({
          time: "2026-04-28 18:05:00",
          node: "预案启动",
          operator: "李四（大屏指挥）",
          result: "启动火灾应急响应预案A",
          status: "完成"
        });
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.emergency-event-detail-wrap {
  min-height: 100vh;
  padding: 16px;
  box-sizing: border-box;
  background: #f0f2f5;
}

.emergency-event-detail {
  ::v-deep .page-card__content {
    padding: 20px;
  }
}

.tl-title {
  font-weight: bold;
  margin-bottom: 6px;
}
</style>
