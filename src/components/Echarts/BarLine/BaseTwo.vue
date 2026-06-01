<template>
  <div :id="id" :style="{ height: height, width: width }"></div>
</template>

<script>
/**
 * 基础柱状图折线图
 * 1. 综合巡更-》报表统计分析-》业务巡更点完成统计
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
    },
    legendRight: {
      type: String,
      default: "50%"
    },
    legendTop: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      chart: null,
      defaultOptions: {
        // 默认样式
        legend: {
          ...echartOption.legend.legend,
          right: this.legendRight,
          top: this.legendTop
        },
        grid: {
          ...echartOption.grid.grid
        },
        xAxis: {
          ...echartOption.xAxis.xAxis
        },
        tooltip: {
          trigger: "axis"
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
      // data = {
      // 	list: [
      // 		{
      // 			name: '示例1',
      // 			type: 'bar',
      // 			color: ['#7CADFF', '#B8D8FD'],
      // 			unit: '次',
      //      stack: '堆叠1',
      // 			data: [3, 4, 6, 7, 11, 12, 17, 14, 8, 9, 7, 3]
      // 		},
      // 		{
      // 			name: '示例5',
      // 			type: 'bar',
      // 			color: ['#7CADFF', '#B8D8FD'],
      // 			unit: '次',
      //      stack: '堆叠1',
      // 			data: [3, 4, 6, 7, 11, 12, 17, 14, 8, 9, 7, 3]
      // 		},
      // 		{
      // 			name: '示例2',
      // 			type: 'line',
      // 			color: '#FF8383',
      // 			unit: '元',
      // 			data: [25, 80, 90, 140, 149, 125, 180, 160, 112, 80, 110, 120]
      // 		},
      // 		{
      // 			name: '示例3',
      // 			type: 'line',
      // 			color: '#44D7B6',
      // 			unit: '元',
      // 			data: [50, 90, 160, 125, 80, 120, 160, 80, 70, 140, 180, 150]
      // 		}
      // 	],
      // 	xAxis: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
      // };

      // 数据组装
      const series = data.list.map((item, index) => {
        console.log(this.color);
        return {
          name: item.name,
          type: item.type,
          data: item.data,
          barWidth: item.barWidth,
          yAxisIndex: index,
          stack: item.stack || index,
          itemStyle: {
            color: this.defaultOptions.color[index]
          },

          ...this.seriesOptions
        };
      });

      const yAxis = data.list.map((item, index) => {
        return {
          show: !item.hideYAxis,
          ...echartOption.yAxis.yAxis,
          name: item.hideYAxis ? "" : `${item.name}: ${item.unit}`,
          nameTextStyle: {
            align: index === 0 ? "right" : "left",
            color: "#8C8C8C",
            fontSize: 12,
            lineHeight: 50
          },
          offset: index === 2 ? 50 : 0
        };
      });

      const dataOptions = {
        series,
        xAxis: {
          data: data.xAxis
        },
        yAxis
      };

      // 最终样式
      const options = objMerge(
        this.defaultOptions,
        dataOptions,
        this.outOptions
      );
      console.log(options);
      // nextTick防止样式未组装完成就开始渲染页面
      this.$nextTick(() => {
        this.chart.setOption(options);
      });
    }
  }
};
</script>
