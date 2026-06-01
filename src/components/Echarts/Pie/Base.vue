<template>
  <div :id="id" :style="{ height: height, width: width }"></div>
</template>

<script>
/**
 * 基础饼图
 * 1. 工单处理及时率占比
 * 2. 设备运行状态
 */
import * as echarts from "echarts";
import { objMerge } from "@/utils/merge";
import echartOption from "../common";
import resize from "../mixins/resize";

export default {
  mixins: [resize],
  props: {
    id: {
      // 唯一标识，同一个页面复用，需要保证id不一样
      type: String,
      default: "chart"
    },
    outOptions: {
      // 外部传入样式-全局样式
      type: Object,
      default: null
    },
    seriesOptions: {
      // 外部传入样式-图例样式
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
        tooltip: {
          trigger: "item",
          formatter: "{b} : <br/> {c} ({d}%)"
        },
        color: this.colorList || [...echartOption.color.pie]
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
      // 示例数据
      // data = [
      // 	{ name: '数据1', value: 1 },
      // 	{ name: '数据2', value: 2 },
      // 	{ name: '数据3 ', value: 3 },
      // 	{ name: '数据4', value: 4 }
      // ];

      // 数据组装
      const center = ["50%", "40%"];
      const radius = [
        ["79%", "80%"],
        ["55%", "70%"],
        ["50%", "56%"]
      ];
      const series = [
        {
          name: "外圈",
          type: "pie",
          center,
          hoverAnimation: false,
          clockwise: false,
          label: {
            show: false
          },
          radius: radius[1],
          ...this.seriesOptions,
          data
        },
        {
          name: "内圈",
          type: "pie",
          center,
          hoverAnimation: false,
          clockwise: false,
          label: {
            show: false
          },
          radius: radius[2],
          ...this.seriesOptions,
          data,
          itemStyle: {
            opacity: 0.7
          }
        },
        {
          name: "外边框",
          type: "pie",
          hoverAnimation: false,
          clockWise: false,
          center,
          radius: radius[0],
          label: {
            show: false
          },
          tooltip: {
            show: false
          },
          silent: true,
          ...this.seriesOptions,
          data: [
            {
              value: 0,
              select: { show: false },
              itemStyle: {
                color: "#eee",
                borderWidth: 1, // 设置边框粗细
                borderColor: "#eee" // 边框颜色
              }
            }
          ]
        }
      ];

      const dataOptions = {
        legend: {
          data: data.map(item => item.name)
        },
        series
      };

      // 最终样式
      const options = objMerge(
        this.defaultOptions,
        dataOptions,
        this.outOptions
      );
      console.log(options, "options");
      // nextTick防止样式未组装完成就开始渲染页面
      this.$nextTick(() => {
        this.chart.setOption(options);
      });
    }
  }
};
</script>
