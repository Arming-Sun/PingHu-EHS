export default {
  // 获取曲线图配置
  getSmoothLineConfig({ xData, title, seriesT, seriesY }) {
    const option = {
      xAxis: {
        type: "category",
        data: xData,
        boundaryGap: false,
        axisLine: {
          lineStyle: {
            color: "#e8e8e8"
          }
        },
        axisLabel: {
          color: "#333"
        },
        axisTick: {
          show: false
        },
        splitLine: {
          show: false
        }
      },
      yAxis: {
        type: "value",
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        splitLine: {
          show: true,
          lineStyle: {
            type: "dashed"
          }
        }
      },
      title: {
        text: title,
        left: "center",
        show: false,
        textStyle: {
          fontSize: 18,
          fontWeight: 300
        }
      },
      grid: {
        show: false,
        left: 30,
        top: "6%",
        right: "3%",
        bottom: "3%",
        containLabel: true
      },
      tooltip: {
        trigger: "axis"
      },
      // 曲线的颜色
      color: ["#1890FF", "#75e341"],
      series: [
        {
          name: "今日照明用电量",
          data: seriesT,
          type: "line",
          smooth: true,
          areaStyle: {
            color: "#EBF4FF"
          }
        },
        {
          name: "昨日照明用电量",
          type: "line",
          smooth: true,
          emphasis: {
            focus: "series"
          },
          data: seriesY
        }
      ]
    };
    return option;
  }
};
