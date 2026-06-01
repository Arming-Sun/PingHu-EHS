<template>
  <div :id="id" :style="{ height: height, width: width }"></div>
</template>

<script>
/**
 * 曲线图
 * 已应用: 照明系统
 */
import * as echarts from "echarts";
import { mergeDeep, objMerge } from "@/utils/merge";
// import { line } from '@/components/echarts/common/color';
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
          ...echartOption.legend.noIconLegend
        },
        grid: {
          ...echartOption.grid.grid
        },
        xAxis: {
          ...echartOption.xAxis.xAxis,
          ...echartOption.xAxis.linePointer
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
        color: this.colorList || [...echartOption.color.line]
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
      const series = []; // series样式
      let itemOption = null; // series中item样式
      if (this.outOptions && this.outOptions.itemOption) {
        itemOption = this.outOptions.itemOption;
        /** 删除outOptions.itemOption后 后续调用会导致该样式属性丢失 */
        // delete this.outOptions.itemOption; // 删除item样式，防止合并时污染
      }
      data.seriesData.forEach(item => {
        const config = mergeDeep(
          {
            type: "line",
            name: item.name,
            smooth: true,
            ...echartOption.series.emptyCircleSymbol,
            data: item.data
          },
          itemOption
        );
        series.push(config);
      });
      const dataOptions = {
        series,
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
