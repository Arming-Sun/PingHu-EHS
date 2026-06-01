<template>
  <div :id="id" :style="{ height: height, width: width }"></div>
</template>
<script>
/**
 * 照明基础饼图
 * 1. 用量分布
 * 2. 工作情况
 */
import * as echarts from "echarts";
import { objMerge } from "@/utils/merge";
import resize from "../mixins/resize";
import echartPie from "./config";
export default {
  mixins: [resize],
  props: {
    id: {
      type: String,
      default: "chart"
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
      chart: null
    };
  },
  beforeDestroy() {
    if (!this.chart) {
      return;
    }
    this.chart.dispose();
    this.chart = null;
  },
  methods: {
    renderChart(data, optionL) {
      if (!this.chart) {
        this.chart = echarts.init(document.getElementById(this.id));
      }
      const option = echartPie.getIlluminePie(data, optionL);
      this.chart.setOption(option);
    }
  }
};
</script>
