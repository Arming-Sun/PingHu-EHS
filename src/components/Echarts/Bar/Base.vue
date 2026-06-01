<template>
  <div :id="id" :style="{ height: height, width: width }"></div>
</template>

<script>
/**
 * 基础柱状图
 * 已应用: 空调总览=>设备故障  空调总览=>电量对比
 * 消防：各园区消防告警数量统计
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
        xAxis: {
          ...echartOption.xAxis.xAxis
        },
        yAxis: {
          ...echartOption.yAxis.yAxis
        },
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow"
          },
          formatter(params) {
            let str = `${params[0].axisValueLabel}</br>`;
            params.forEach(item => {
              str += `${item.marker} ${item.seriesName}：${item.value}</br>`;
            });
            return str;
          }
        },
        color: this.colorList || [...echartOption.color.bar]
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
      // data = {
      // 	name: '示例',
      // 	data: [1, 2, 3, 4],
      // 	xAxis: ['数据1', '数据2', '数据3', '数据4']
      // };

      // 数据组装
      const series = [
        {
          name: data.name,
          type: "bar",
          barMinHeight: 2,
          data: data.data,
          ...this.seriesOptions
        }
      ];

      const dataOptions = {
        series,
        xAxis: {
          data: data.xAxis
        },
        yAxis: {
          data: data.xAxis
        }
      };

      // 最终样式
      const options = objMerge(
        this.defaultOptions,
        dataOptions,
        this.outOptions
      );
      console.log("options", options);
      // nextTick防止样式未组装完成就开始渲染页面
      this.$nextTick(() => {
        this.chart.setOption(options);
      });
    }
  }
};
</script>
