<template>
  <el-card class="m-wb-card m-data-dashboard" shadow="hover">
    <div slot="header" class="m-wb-card__header">
      <span>安全数据看板</span>
    </div>
    <el-row :gutter="12">
      <el-col v-for="panel in panels" :key="panel.key" :span="6">
        <div class="m-dash-panel">
          <div class="m-dash-panel__title">{{ panel.title }}</div>
          <div :ref="panel.chartRef" class="m-dash-panel__chart" />
          <div class="m-dash-panel__stats">
            <div v-for="s in panel.stats" :key="s.label" class="m-dash-stat">
              <span>{{ s.label }}</span>
              <span :style="{ color: s.color }">{{ s.value }}</span>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
  </el-card>
</template>

<script>
import * as echarts from "echarts";
import { DATA_DASHBOARD } from "../mock/workbench-mock";

const CHART_COLORS = ["#409eff", "#67c23a", "#e6a23c", "#f56c6c", "#909399"];

export default {
  name: "DataDashboard",
  data() {
    return {
      chartInstances: []
    };
  },
  computed: {
    panels() {
      const d = DATA_DASHBOARD;
      return [
        {
          key: "hazard",
          title: d.hazardRectify.title,
          chartRef: "hazardChart",
          chartData: d.hazardRectify.chartData,
          stats: [
            { label: "隐患总数", value: d.hazardRectify.total },
            {
              label: "销项率",
              value: d.hazardRectify.closeRate + "%",
              color: "#67c23a"
            },
            {
              label: "整改逾期",
              value: d.hazardRectify.overdue,
              color: "#f56c6c"
            }
          ]
        },
        {
          key: "operation",
          title: d.operation.title,
          chartRef: "operationChart",
          chartData: d.operation.chartData,
          stats: [
            { label: "正在作业", value: d.operation.activeTotal },
            { label: "今日许可", value: d.operation.permitToday },
            {
              label: "今日完成",
              value: d.operation.completedToday,
              color: "#67c23a"
            }
          ]
        },
        {
          key: "drill",
          title: d.drill.title,
          chartRef: "drillChart",
          chartData: d.drill.chartData,
          stats: [
            { label: "年度计划", value: d.drill.planYear + "次" },
            { label: "已完成", value: d.drill.completed },
            { label: "合格率", value: d.drill.passRate + "%", color: "#67c23a" }
          ]
        },
        {
          key: "training",
          title: d.training.title,
          chartRef: "trainingChart",
          chartData: d.training.chartData,
          stats: [
            { label: "培训计划", value: d.training.planCount + "项" },
            { label: "已完成", value: d.training.completed },
            {
              label: "通过率",
              value: d.training.passRate + "%",
              color: "#67c23a"
            }
          ]
        }
      ];
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.initCharts();
    });
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    this.chartInstances.forEach(c => c.dispose());
  },
  methods: {
    initCharts() {
      this.panels.forEach((panel, index) => {
        const el = this.$refs[panel.chartRef];
        const dom = Array.isArray(el) ? el[0] : el;
        if (!dom) return;
        const chart = echarts.init(dom);
        chart.setOption(this.buildPieOption(panel.chartData));
        this.chartInstances[index] = chart;
      });
    },
    buildPieOption(data) {
      return {
        color: CHART_COLORS,
        tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
        series: [
          {
            type: "pie",
            radius: ["45%", "70%"],
            center: ["50%", "50%"],
            avoidLabelOverlap: false,
            label: { show: false },
            data
          }
        ]
      };
    },
    handleResize() {
      this.chartInstances.forEach(c => c && c.resize());
    }
  }
};
</script>

<style lang="scss" scoped>
.m-data-dashboard {
  margin-top: 16px;

  .m-wb-card__header {
    font-size: 15px;
    font-weight: 600;
  }
}

.m-dash-panel {
  padding: 8px;
  background: #fafafa;
  border: 1px solid #ebeef5;
  border-radius: 4px;

  &__title {
    font-size: 13px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 4px;
  }

  &__chart {
    height: 120px;
  }

  &__stats {
    margin-top: 6px;
    padding-top: 6px;
    border-top: 1px dashed #ebeef5;
  }
}

.m-dash-stat {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #606266;
  line-height: 1.8;

  span:last-child {
    font-weight: 600;
    color: #303133;
  }
}
</style>
