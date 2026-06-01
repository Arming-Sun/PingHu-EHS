<template>
  <div :id="id" :style="{ height: height, width: width }"></div>
</template>

<script>
/**
 * 立方体柱状图
 * 已应用: 空调总览=>功耗对比
 */
import * as echarts from "echarts";
import echartOption from "../common";
import resize from "../mixins/resize";
import { objMerge } from "@/utils/merge";

const MyCubeRect = echarts.graphic.extendShape({
  shape: {
    x: 0,
    y: 0
  },
  buildPath: function(ctx, shape) {
    const api = shape.api;
    // 坐标系列
    const xAxisPoint = api.coord([shape.xValue, 0]);
    const p4 = [shape.x, shape.y + 5];
    const p7 = [shape.x, shape.y - 5];
    const p1 = [shape.x - 8, shape.y];
    const p6 = [shape.x + 8, shape.y];
    const p2 = [xAxisPoint[0] - 8, xAxisPoint[1]];
    const p3 = [xAxisPoint[0], xAxisPoint[1] + 5];
    // 描绘的图形
    ctx.moveTo(p4[0], p4[1]); // 4
    ctx.lineTo(p1[0], p1[1]); // 1
    ctx.lineTo(p2[0], p2[1]); // 2
    ctx.lineTo(p3[0], p3[1]); // 3
    ctx.lineTo(p4[0], p4[1]); // 4

    ctx.moveTo(p4[0], p4[1]); // 4
    ctx.lineTo(p6[0], p6[1]); // 6
    ctx.lineTo(p7[0], p7[1]); // 7
    ctx.lineTo(p1[0], p1[1]); // 1
    ctx.lineTo(p4[0], p4[1]); // 4

    ctx.closePath();
  }
});
const MyCubeShadow = echarts.graphic.extendShape({
  shape: {
    x: 0,
    y: 0
  },
  buildPath: function(ctx, shape) {
    const api = shape.api;
    const xAxisPoint = api.coord([shape.xValue, 0]);
    const p4 = [shape.x, shape.y + 5];
    const p6 = [shape.x + 8, shape.y];
    const p3 = [xAxisPoint[0], xAxisPoint[1] + 5];
    const p5 = [xAxisPoint[0] + 8, xAxisPoint[1]];

    ctx.moveTo(p4[0], p4[1]); // 4
    ctx.lineTo(p3[0], p3[1]); // 3
    ctx.lineTo(p5[0], p5[1]); // 5
    ctx.lineTo(p6[0], p6[1]); // 6
    ctx.lineTo(p4[0], p4[1]); // 4

    ctx.closePath();
  }
});
echarts.graphic.registerShape("MyCubeRect", MyCubeRect);
echarts.graphic.registerShape("MyCubeShadow", MyCubeShadow);

export default {
  mixins: [resize],
  props: {
    id: {
      // 唯一标识，同一个页面复用，需要保证id不一样
      type: String,
      default: "chart"
    },
    outOptions: {
      // 外部传入样式
      type: Object,
      default: null
    },
    colorList: {
      // 外部传入颜色
      type: Array
    },
    width: {
      type: String,
      default: "100%"
    },
    height: {
      type: String,
      default: "100%"
    }
  },
  data() {
    return {
      chart: null,
      defaultOptions: {
        // 默认样式
        legend: {
          ...echartOption.legend.legend
        },
        grid: {
          ...echartOption.grid.grid
        },
        xAxis: {
          ...echartOption.xAxis.xAxis
        },
        yAxis: {
          ...echartOption.yAxis.yAxis
        },
        tooltip: {
          trigger: "axis",
          formatter: "{b}: {c}"
        }
      }
    };
  },
  beforeDestroy() {
    // 离开页面销毁echart
    if (!this.chart) {
      return;
    }
    this.chart.dispose();
    this.chart = null;
  },
  methods: {
    // 渲染echart
    renderChart(data) {
      if (!this.chart) {
        this.chart = echarts.init(document.getElementById(this.id));
      }
      // 数据组装
      const series = {
        type: "custom",
        data: data.seriesData,
        renderItem: function(params, api) {
          const location = api.coord([api.value(0), api.value(1)]);
          return {
            type: "group",
            children: [
              {
                type: "MyCubeRect",
                shape: {
                  api,
                  xValue: api.value(0),
                  yValue: api.value(0),
                  x: location[0],
                  y: location[1]
                },
                style: {
                  stroke: "#78CEFF",
                  fill: "#78CEFF",
                  text: data.seriesData[params.dataIndex],
                  textPosition: [10, -20]
                },
                styleEmphasis: {
                  stroke: "#ABEDE2",
                  fill: "#ABEDE2"
                }
              },
              {
                type: "MyCubeShadow",
                shape: {
                  api,
                  xValue: api.value(0),
                  yValue: api.value(1),
                  x: location[0],
                  y: location[1]
                },
                style: {
                  stroke: "#68B2FF", // 边框颜色
                  fill: "#68B2FF" // 平面颜色
                },
                styleEmphasis: {
                  stroke: "#72D7C0", // 边框颜色
                  fill: "#72D7C0" // 平面颜色
                }
              }
            ]
          };
        }
      };
      const dataOptions = {
        series: [series],
        xAxis: {
          data: data.xAxisData
        }
      };
      // 最终样式
      const options = objMerge(
        this.defaultOptions,
        dataOptions,
        this.outOptions
      );
      // nextTick防止样式未组装完成就开始渲染页面
      this.$nextTick(() => {
        this.chart.setOption(options);
      });
    }
  }
};
</script>
