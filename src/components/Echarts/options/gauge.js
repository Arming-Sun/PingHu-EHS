export default {
  // 分段仪表盘
  getSectionGauge(data = {}, option = {}) {
    // 示例data
    // data = {
    //     title: '供水温度℃',
    //     value: 15,
    //     gaugeData: [
    //         {startValue: 9, endValue: 10.5, color: '#DDE1E6', msg: '过低', isShow: false},
    //         {startValue: 10.5, endValue: 14.5, color: '#4F7AFF', msg: '正常', isShow: true},
    //         {startValue: 14.5, endValue: 16.5, color: '#F7B500', msg: '警告', isShow: true},
    //         {startValue: 16.5, endValue: 18, color: '#FF3338', msg: '过高', isShow: true}
    //     ]
    // };

    // data值分发
    const seriesTitle = data.title;
    const seriesData = data.value;
    const dataList = [...data.gaugeData];

    // 数据处理
    const min = dataList[0].startValue; // 仪表盘最小值
    const max = dataList[dataList.length - 1].endValue; // 仪表盘最大值
    const allData = max - min; // 仪表盘总值
    // 仪表盘刻度分割数
    let splitNumber = 1;
    const lineStyleColor = dataList.map(item => {
      // 仪表盘最小分割数取每段数值的公约数
      splitNumber *= allData / (item.endValue - item.startValue);
      // 仪表盘分段取色
      return [(item.endValue - min) / allData, item.color];
    });
    option = {
      tooltip: {
        trigger: "item",
        formatter: function(params) {
          for (let item of dataList) {
            if (params.data < item.endValue) {
              return `${params.seriesName}<br>${item.msg}: ${params.data}`;
            }
          }
        }
      },
      series: [
        {
          name: seriesTitle,
          title: {
            show: false
          },
          type: "gauge",
          center: ["50%", "80%"],
          radius: "130%",
          startAngle: 180,
          endAngle: 0,
          min: min,
          max: max,
          splitNumber: splitNumber,
          detail: {
            fontSize: 15,
            fontWeight: "bolder",
            offsetCenter: [0, "-40%"]
          },
          axisLine: {
            lineStyle: {
              color: lineStyleColor,
              width: 8
            }
          },
          axisLabel: {
            formatter: function(value) {
              for (let item of dataList) {
                // 取第一个近似值显示出来
                if (value.toFixed(1) == item.startValue && item.isShow) {
                  item.isShow = false;
                  return value.toFixed(1);
                }
              }
            },
            color: "#999",
            distance: -50,
            fontSize: 12
          },
          splitLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          pointer: {
            length: "60%",
            width: 4
          },
          itemStyle: {
            color: "#ccc"
          },
          emphasis: {
            itemStyle: {
              color: "#ccc"
            }
          },
          data: [seriesData]
        }
      ]
    };
    return option;
  },
  // 基础仪表盘
  getBaseGauge(data = {}, option = {}) {
    // 示例data
    // const data = {
    //     title: '回水流量㎡/h',
    //     value: 300,
    //     min: 100,
    //     max: 1000,
    //     color: ['#C5E1FF', '#9FCEFF', '#79BBFF', '#66B1FF', '#54A8FF', '#409EFF']
    // }

    // data值分发
    const seriesTitle = data.title; // 仪表盘系列名
    const seriesData = data.value; // 仪表盘值
    const min = data.min; // 仪表盘最小值
    const max = data.max; // 仪表盘最大值

    // 数据处理
    // 仪表盘分段取色
    const lineStyleColor = data.color.map((item, index) => {
      let value = (index + 1) / data.color.length;
      return [value, item];
    });
    option = {
      tooltip: {
        trigger: "item",
        formatter: function(params) {
          return `${params.seriesName}: ${params.data}`;
        }
      },
      series: [
        {
          name: seriesTitle,
          title: {
            show: false
          },
          type: "gauge",
          center: ["50%", "80%"],
          radius: "130%",
          startAngle: 180,
          endAngle: 0,
          min: min,
          max: max,
          detail: {
            fontSize: 15,
            fontWeight: "bolder",
            offsetCenter: [0, "-40%"]
          },
          axisLine: {
            lineStyle: {
              color: lineStyleColor,
              width: 8
            }
          },
          axisLabel: {
            formatter: function(value) {
              if (value == min || value == max) {
                return value;
              }
            },
            color: "#999",
            distance: -50,
            fontSize: 12
          },
          splitLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          pointer: {
            length: "60%",
            width: 4
          },
          itemStyle: {
            color: "#ccc"
          },
          emphasis: {
            itemStyle: {
              color: "#ccc"
            }
          },
          data: [seriesData]
        }
      ]
    };
    return option;
  }
};
