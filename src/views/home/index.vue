<template>
  <page-card :title="$route.meta.title" border>
    <div class="home-container">
      <!-- 顶部统计卡片 -->
      <el-row :gutter="20" class="stat-row">
        <el-col
          v-for="(card, index) in topCards"
          :key="index"
          :xs="12"
          :sm="8"
          :md="6"
          :lg="3"
        >
          <div class="stat-card" :style="{ backgroundColor: card.color }">
            <div class="stat-card-icon">
              <i :class="card.icon"></i>
            </div>
            <div class="stat-card-content">
              <div class="stat-card-title">{{ card.title }}</div>
              <div class="stat-card-value">{{ card.value }}</div>
            </div>
          </div>
        </el-col>
      </el-row>

      <!-- 作业票情况统计 -->
      <el-row :gutter="20" class="module-row">
        <el-col :span="12">
          <el-card class="module-card" shadow="hover">
            <div slot="header" class="module-header">
              <span>作业票情况统计</span>
              <el-button style="float: right; padding: 3px 0" type="text"
                >查看更多</el-button
              >
            </div>
            <div id="workTicketChart" class="chart-container"></div>
            <div class="stat-list">
              <div
                v-for="(item, idx) in workTicketStats"
                :key="idx"
                class="stat-item"
              >
                <span class="stat-item-label">{{ item.label }}:</span>
                <span class="stat-item-value" :style="{ color: item.color }">{{
                  item.value
                }}</span>
              </div>
            </div>
          </el-card>
        </el-col>

        <!-- 职业卫生管理情况统计 -->
        <el-col :span="12">
          <el-card class="module-card" shadow="hover">
            <div slot="header" class="module-header">
              <span>职业卫生管理情况统计</span>
              <el-button style="float: right; padding: 3px 0" type="text"
                >查看更多</el-button
              >
            </div>
            <div id="healthChart" class="chart-container"></div>
            <div class="stat-list">
              <div
                v-for="(item, idx) in healthStats"
                :key="idx"
                class="stat-item"
              >
                <span class="stat-item-label">{{ item.label }}:</span>
                <span class="stat-item-value" :style="{ color: item.color }">{{
                  item.value
                }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <!-- 应急管理统计 -->
      <el-row :gutter="20" class="module-row">
        <el-col :span="8">
          <el-card class="module-card" shadow="hover">
            <div slot="header" class="module-header">
              <span>应急事件统计</span>
              <el-button style="float: right; padding: 3px 0" type="text"
                >查看更多</el-button
              >
            </div>
            <div id="emergencyEventChart" class="chart-container"></div>
            <div class="stat-list">
              <div
                v-for="(item, idx) in emergencyEventStats"
                :key="idx"
                class="stat-item"
              >
                <span class="stat-item-label">{{ item.label }}:</span>
                <span class="stat-item-value" :style="{ color: item.color }">{{
                  item.value
                }}</span>
              </div>
            </div>
          </el-card>
        </el-col>

        <el-col :span="8">
          <el-card class="module-card" shadow="hover">
            <div slot="header" class="module-header">
              <span>应急物资统计</span>
              <el-button style="float: right; padding: 3px 0" type="text"
                >查看更多</el-button
              >
            </div>
            <div id="emergencySuppliesChart" class="chart-container"></div>
            <div class="stat-list">
              <div
                v-for="(item, idx) in emergencySuppliesStats"
                :key="idx"
                class="stat-item"
              >
                <span class="stat-item-label">{{ item.label }}:</span>
                <span class="stat-item-value" :style="{ color: item.color }">{{
                  item.value
                }}</span>
              </div>
            </div>
          </el-card>
        </el-col>

        <el-col :span="8">
          <el-card class="module-card" shadow="hover">
            <div slot="header" class="module-header">
              <span>应急预案统计</span>
              <el-button style="float: right; padding: 3px 0" type="text"
                >查看更多</el-button
              >
            </div>
            <div id="emergencyPlanChart" class="chart-container"></div>
            <div class="stat-list">
              <div
                v-for="(item, idx) in emergencyPlanStats"
                :key="idx"
                class="stat-item"
              >
                <span class="stat-item-label">{{ item.label }}:</span>
                <span class="stat-item-value" :style="{ color: item.color }">{{
                  item.value
                }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <!-- 风险隐患统计 -->
      <el-row :gutter="20" class="module-row">
        <el-col :span="8">
          <el-card class="module-card" shadow="hover">
            <div slot="header" class="module-header">
              <span>隐患排查统计</span>
              <el-button style="float: right; padding: 3px 0" type="text"
                >查看更多</el-button
              >
            </div>
            <div id="hazardCheckChart" class="chart-container"></div>
            <div class="stat-list">
              <div
                v-for="(item, idx) in hazardCheckStats"
                :key="idx"
                class="stat-item"
              >
                <span class="stat-item-label">{{ item.label }}:</span>
                <span class="stat-item-value" :style="{ color: item.color }">{{
                  item.value
                }}</span>
              </div>
            </div>
          </el-card>
        </el-col>

        <el-col :span="8">
          <el-card class="module-card" shadow="hover">
            <div slot="header" class="module-header">
              <span>风险管控统计</span>
              <el-button style="float: right; padding: 3px 0" type="text"
                >查看更多</el-button
              >
            </div>
            <div id="riskControlChart" class="chart-container"></div>
            <div class="stat-list">
              <div
                v-for="(item, idx) in riskControlStats"
                :key="idx"
                class="stat-item"
              >
                <span class="stat-item-label">{{ item.label }}:</span>
                <span class="stat-item-value" :style="{ color: item.color }">{{
                  item.value
                }}</span>
              </div>
            </div>
          </el-card>
        </el-col>

        <el-col :span="8">
          <el-card class="module-card" shadow="hover">
            <div slot="header" class="module-header">
              <span>危险废物综合情况统计</span>
              <el-button style="float: right; padding: 3px 0" type="text"
                >查看更多</el-button
              >
            </div>
            <div id="hazardousWasteChart" class="chart-container"></div>
            <div class="stat-list">
              <div
                v-for="(item, idx) in hazardousWasteStats"
                :key="idx"
                class="stat-item"
              >
                <span class="stat-item-label">{{ item.label }}:</span>
                <span class="stat-item-value" :style="{ color: item.color }">{{
                  item.value
                }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </page-card>
</template>

<script>
import PageCard from "page-card";
import * as echarts from "echarts";

export default {
  name: "HomePage",
  components: {
    PageCard
  },
  data() {
    return {
      // 顶部统计卡片数据
      topCards: [
        {
          title: "今日作业票",
          value: 32,
          icon: "el-icon-tickets",
          color: "#409EFF"
        },
        {
          title: "待办事项",
          value: 12,
          icon: "el-icon-s-claim",
          color: "#67C23A"
        },
        {
          title: "未解决隐患",
          value: 5,
          icon: "el-icon-warning",
          color: "#E6A23C"
        },
        { title: "超期整改", value: 3, icon: "el-icon-time", color: "#F56C6C" },
        {
          title: "危废库存预警",
          value: 2,
          icon: "el-icon-warning-outline",
          color: "#909399"
        },
        {
          title: "应急物资预警",
          value: 1,
          icon: "el-icon-s-goods",
          color: "#9B59B6"
        },
        {
          title: "健康检查提醒",
          value: 8,
          icon: "el-icon-first-aid-kit",
          color: "#36AFEA"
        },
        { title: "重点风险点", value: 6, icon: "el-icon-aim", color: "#FF6B6B" }
      ],

      // 作业票统计数据
      workTicketStats: [
        { label: "今日作业票总数", value: "32", color: "#409EFF" },
        { label: "已完成", value: "18", color: "#67C23A" },
        { label: "进行中", value: "10", color: "#E6A23C" },
        { label: "待审批", value: "4", color: "#F56C6C" }
      ],

      // 职业卫生管理统计数据
      healthStats: [
        { label: "在岗人数", value: "125", color: "#409EFF" },
        { label: "已体检人数", value: "115", color: "#67C23A" },
        { label: "体检异常人数", value: "8", color: "#E6A23C" },
        { label: "待体检人数", value: "10", color: "#F56C6C" }
      ],

      // 应急事件统计数据
      emergencyEventStats: [
        { label: "今年应急事件", value: "3", color: "#409EFF" },
        { label: "应急演练次数", value: "6", color: "#67C23A" },
        { label: "未闭环事件", value: "1", color: "#F56C6C" }
      ],

      // 应急物资统计数据
      emergencySuppliesStats: [
        { label: "物资总数", value: "248", color: "#409EFF" },
        { label: "在库数量", value: "235", color: "#67C23A" },
        { label: "借出数量", value: "13", color: "#E6A23C" },
        { label: "过期物资", value: "5", color: "#F56C6C" }
      ],

      // 应急预案统计数据
      emergencyPlanStats: [
        { label: "预案总数", value: "16", color: "#409EFF" },
        { label: "已评审", value: "14", color: "#67C23A" },
        { label: "待评审", value: "2", color: "#E6A23C" }
      ],

      // 隐患排查统计数据
      hazardCheckStats: [
        { label: "本月排查次数", value: "24", color: "#409EFF" },
        { label: "发现隐患", value: "18", color: "#E6A23C" },
        { label: "已整改", value: "13", color: "#67C23A" },
        { label: "整改中", value: "5", color: "#F56C6C" }
      ],

      // 风险管控统计数据
      riskControlStats: [
        { label: "风险点总数", value: "42", color: "#409EFF" },
        { label: "红色风险", value: "6", color: "#F56C6C" },
        { label: "橙色风险", value: "12", color: "#E6A23C" },
        { label: "黄色风险", value: "24", color: "#67C23A" }
      ],

      // 危险废物综合情况统计
      hazardousWasteStats: [
        { label: "库存总量", value: "43.5吨", color: "#409EFF" },
        { label: "本月产生量", value: "12.8吨", color: "#E6A23C" },
        { label: "本月处置量", value: "10.2吨", color: "#67C23A" },
        { label: "库存预警", value: "2项", color: "#F56C6C" }
      ]
    };
  },
  mounted() {
    this.$nextTick(() => {
      this.initCharts();
    });
  },
  methods: {
    initCharts() {
      // 初始化作业票统计图表
      const workTicketChart = echarts.init(
        document.getElementById("workTicketChart")
      );
      workTicketChart.setOption({
        tooltip: {
          trigger: "item"
        },
        legend: {
          orient: "vertical",
          left: "left"
        },
        series: [
          {
            type: "pie",
            radius: "60%",
            data: [
              { value: 18, name: "已完成", itemStyle: { color: "#67C23A" } },
              { value: 10, name: "进行中", itemStyle: { color: "#E6A23C" } },
              { value: 4, name: "待审批", itemStyle: { color: "#F56C6C" } }
            ],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)"
              }
            }
          }
        ]
      });

      // 初始化职业卫生管理图表
      const healthChart = echarts.init(document.getElementById("healthChart"));
      healthChart.setOption({
        tooltip: {
          trigger: "item"
        },
        legend: {
          orient: "vertical",
          left: "left"
        },
        series: [
          {
            type: "pie",
            radius: "60%",
            data: [
              { value: 107, name: "健康", itemStyle: { color: "#67C23A" } },
              { value: 8, name: "异常", itemStyle: { color: "#E6A23C" } },
              { value: 10, name: "待体检", itemStyle: { color: "#F56C6C" } }
            ],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)"
              }
            }
          }
        ]
      });

      // 初始化应急事件统计图表
      const emergencyEventChart = echarts.init(
        document.getElementById("emergencyEventChart")
      );
      emergencyEventChart.setOption({
        xAxis: {
          type: "category",
          data: ["一月", "二月", "三月", "四月", "五月", "六月"]
        },
        yAxis: {
          type: "value"
        },
        series: [
          {
            data: [0, 1, 0, 1, 0, 1],
            type: "bar",
            itemStyle: {
              color: "#F56C6C"
            }
          }
        ]
      });

      // 初始化应急物资统计图表
      const emergencySuppliesChart = echarts.init(
        document.getElementById("emergencySuppliesChart")
      );
      emergencySuppliesChart.setOption({
        tooltip: {
          trigger: "item"
        },
        legend: {
          orient: "vertical",
          left: "left"
        },
        series: [
          {
            type: "pie",
            radius: "60%",
            data: [
              { value: 235, name: "在库", itemStyle: { color: "#67C23A" } },
              { value: 13, name: "借出", itemStyle: { color: "#E6A23C" } },
              { value: 5, name: "过期", itemStyle: { color: "#F56C6C" } }
            ],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)"
              }
            }
          }
        ]
      });

      // 初始化应急预案统计图表
      const emergencyPlanChart = echarts.init(
        document.getElementById("emergencyPlanChart")
      );
      emergencyPlanChart.setOption({
        tooltip: {
          trigger: "item"
        },
        legend: {
          orient: "vertical",
          left: "left"
        },
        series: [
          {
            type: "pie",
            radius: "60%",
            data: [
              { value: 14, name: "已评审", itemStyle: { color: "#67C23A" } },
              { value: 2, name: "待评审", itemStyle: { color: "#E6A23C" } }
            ],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)"
              }
            }
          }
        ]
      });

      // 初始化隐患排查统计图表
      const hazardCheckChart = echarts.init(
        document.getElementById("hazardCheckChart")
      );
      hazardCheckChart.setOption({
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow"
          }
        },
        legend: {
          data: ["发现隐患", "已整改"]
        },
        xAxis: {
          type: "category",
          data: ["一月", "二月", "三月", "四月", "五月", "六月"]
        },
        yAxis: {
          type: "value"
        },
        series: [
          {
            name: "发现隐患",
            type: "bar",
            itemStyle: { color: "#E6A23C" },
            data: [12, 15, 9, 18, 10, 18]
          },
          {
            name: "已整改",
            type: "bar",
            itemStyle: { color: "#67C23A" },
            data: [10, 14, 9, 16, 8, 13]
          }
        ]
      });

      // 初始化风险管控统计图表
      const riskControlChart = echarts.init(
        document.getElementById("riskControlChart")
      );
      riskControlChart.setOption({
        tooltip: {
          trigger: "item"
        },
        legend: {
          orient: "vertical",
          left: "left"
        },
        series: [
          {
            type: "pie",
            radius: "60%",
            data: [
              { value: 6, name: "红色风险", itemStyle: { color: "#F56C6C" } },
              { value: 12, name: "橙色风险", itemStyle: { color: "#E6A23C" } },
              { value: 24, name: "黄色风险", itemStyle: { color: "#67C23A" } }
            ],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)"
              }
            }
          }
        ]
      });

      // 初始化危险废物综合情况统计图表
      const hazardousWasteChart = echarts.init(
        document.getElementById("hazardousWasteChart")
      );
      hazardousWasteChart.setOption({
        tooltip: {
          trigger: "axis"
        },
        legend: {
          data: ["产生量", "处置量"]
        },
        xAxis: {
          type: "category",
          data: ["一月", "二月", "三月", "四月", "五月", "六月"]
        },
        yAxis: {
          type: "value",
          name: "吨"
        },
        series: [
          {
            name: "产生量",
            type: "line",
            itemStyle: { color: "#E6A23C" },
            data: [8.5, 9.2, 10.5, 11.3, 10.8, 12.8]
          },
          {
            name: "处置量",
            type: "line",
            itemStyle: { color: "#67C23A" },
            data: [7.8, 8.5, 9.8, 10.2, 9.5, 10.2]
          }
        ]
      });

      // 监听窗口大小变化，重绘图表
      window.addEventListener("resize", () => {
        workTicketChart.resize();
        healthChart.resize();
        emergencyEventChart.resize();
        emergencySuppliesChart.resize();
        emergencyPlanChart.resize();
        hazardCheckChart.resize();
        riskControlChart.resize();
        hazardousWasteChart.resize();
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.home-container {
  padding: 20px;

  .stat-row {
    margin-bottom: 20px;
  }

  .module-row {
    margin-bottom: 20px;
  }

  .stat-card {
    height: 100px;
    border-radius: 4px;
    padding: 15px;
    color: #fff;
    display: flex;
    align-items: center;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);

    .stat-card-icon {
      font-size: 32px;
      margin-right: 15px;
    }

    .stat-card-content {
      .stat-card-title {
        font-size: 14px;
        margin-bottom: 5px;
      }

      .stat-card-value {
        font-size: 24px;
        font-weight: bold;
      }
    }
  }

  .module-card {
    margin-bottom: 20px;

    .module-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: bold;
    }

    .chart-container {
      height: 250px;
      width: 100%;
    }

    .stat-list {
      display: flex;
      flex-wrap: wrap;
      margin-top: 15px;

      .stat-item {
        flex: 1;
        min-width: 100px;
        text-align: center;
        margin-bottom: 10px;

        .stat-item-label {
          display: block;
          font-size: 12px;
          color: #909399;
          margin-bottom: 5px;
        }

        .stat-item-value {
          font-size: 16px;
          font-weight: bold;
        }
      }
    }
  }
}
</style>
