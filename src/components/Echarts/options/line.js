import echarts from "echarts";

const defaultSymbol = {
  symbol: "emptyCircle",
  symbolSize: 4,
  symbolRotate: "0",
  showSymbol: false
};
const defaultLegend = {
  right: "3%",
  icon: "circle",
  itemHeight: 7,
  textStyle: {
    fontSize: 14,
    color: "#595959"
  }
};
const defaultGrid = {
  top: 60,
  left: "6%",
  right: "6%",
  bottom: 30,
  containLabel: true
};
const defaultXAxis = {
  boundaryGap: false,
  axisLine: {
    show: true,
    lineStyle: {
      color: "#e9e9e9"
    }
  },
  axisLabel: {
    color: "#595959"
  },
  axisTick: {
    show: true
  },
  splitLine: {
    show: false
  },
  splitNumber: 12,
  axisPointer: {
    type: "line",
    lineStyle: {
      type: "dashed",
      color: "#e9e9e9"
    }
  }
};
const defaultYAxis = {
  axisPointer: {
    snap: true
  },
  splitLine: {
    show: true,
    lineStyle: {
      type: "dashed",
      color: "#e9e9e9"
    }
  },
  axisLine: {
    show: false
  },
  axisLabel: {
    show: true,
    margin: 20,
    textStyle: {
      color: "#595959"
    }
  },
  axisTick: {
    show: false
  }
};
const defaultTooltip = {
  trigger: "axis",
  formatter(params, ticket) {
    let str = params[0].axisValueLabel + "</br>";
    params.forEach((item, index) => {
      if (item.seriesName) {
        str += `${item.marker} ${item.seriesName}：${item.value}</br>`;
      }
    });
    return str;
  }
};
const defaultColor = ["#82AFFB", "#5AD8A6", "#FF9D4D", "#FF3338"];
// // ! REMOVE
// var xAxisData = ["00:00", "01:00", "02:00", "03:00", "05:00", "06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "15:00", "16:00", "17:00", "18:00", "20:00", "21:00", "22:00", "23:00"];

// var seriesData = [{
//     name: "ABC1",
//     data: [331, 242, 243, 224, 245, 346, 347, 428, 449, 320, 341, 332, 443, 434, 445, 436, 347, 448, 349, 440]
// }, {
//     name: "ABC2",
//     data: [330, 240, 240, 220, 240, 340, 540, 525, 440, 320, 340, 330, 440, 530, 440, 430, 400, 440, 540, 440]
// }, {
//     name: "D",
//     data: [636, 646, 646, 626, 646, 646, 646, 626, 746, 626, 646, 636, 746, 636, 646, 736, 846, 746, 646, 646]
// }];

export default {
  getBaseLine(data = { xAxisData: [], seriesData: {} }, option = {}) {
    // // 示例数据
    // data = {
    //     "xAxisData": ["A园区", "B园区", "C园区", "D园区"],
    //     "seriesData": [{
    //         name: "电流",
    //         data: [222, 212, 215, 205]
    //     },
    //     {
    //         name: "电压",
    //         data: [232, 202, 207, 212]
    //     }]
    // };
    const { color, grid } = option;
    const series = [];
    data.seriesData.forEach(item => {
      series.push({
        type: "line",
        name: item.name,
        smooth: true,
        ...defaultSymbol,
        data: item.data
      });
    });

    option = {
      legend: {
        ...JSON.parse(JSON.stringify(defaultLegend))
      },
      grid: {
        ...JSON.parse(JSON.stringify(defaultGrid)),
        ...grid
      },
      xAxis: {
        ...JSON.parse(JSON.stringify(defaultXAxis)),
        type: "category",
        data: data.xAxisData
      },
      yAxis: {
        ...JSON.parse(JSON.stringify(defaultYAxis)),
        type: "value"
      },
      tooltip: {
        ...JSON.parse(JSON.stringify(defaultTooltip))
      },
      series: series,
      color: color || [...defaultColor]
    };
    return option;
  },
  // 折线图 供配电系统概览- 变压器负载曲线
  getLineMarkArea(
    data = { xAxisData: [], seriesData: {}, areaData: {} },
    option = {}
  ) {
    // // 示例数据
    // data = {
    //     "xAxisData": ["00:00", "04:00", "08:00", "12:00", "16:00", "18:00", "24:00"],
    //     "seriesData": [{
    //         name: "昨天",
    //         data: [301, 242, 243, 224, 245, 346, 378]
    //     },
    //     {
    //         name: "今天",
    //         data: [401, 442, 443, 424, 545, 546, 428]
    //     }],
    //     "areaData": {
    //         data: [
    //             [{ xAxis: "00:00", itemStyle: { color: "rgba(184, 255, 203, 0.2)" }}, { xAxis: "08:00" }],
    //             [{ xAxis: "08:00", itemStyle: { color: "rgba(235, 255, 184, 0.2)" }}, { xAxis: "16:00" }],
    //             [{ xAxis: "16:00", itemStyle: { color: "rgba(255, 205, 205, 0.2)" }}, { xAxis: "24:00" }]
    //         ]
    //     }
    // };
    const { color } = option;
    const series = [];
    data.seriesData.forEach((item, index) => {
      const obj = {
        name: item.name,
        type: "line",
        smooth: true,
        showSymbol: false,
        data: item.data
      };
      if (index == 0) {
        obj.markArea = data.areaData;
      }
      series.push(obj);
    });
    option = {
      legend: {
        ...defaultLegend
      },
      grid: {
        ...defaultGrid
      },
      xAxis: {
        ...defaultXAxis,
        type: "category",
        boundaryGap: false,
        data: data.xAxisData
      },
      yAxis: {
        ...defaultYAxis,
        type: "value",
        axisLabel: {
          formatter: "{value} A"
        }
      },
      tooltip: {
        ...defaultTooltip
      },
      series: series,
      color: color || defaultColor
    };
    return JSON.parse(JSON.stringify(option));
  },
  // 折线图-带控制线 供配电系统概览- 当日变配电需量控制
  getLineMarkLine(data = { xAxisData: [], seriesData: {} }, option = {}) {
    // // 示例数据;
    // data = {
    //     xAxisData: ["00:00", "04:00", "08:00", "12:00", "16:00", "18:00", "24:00"],
    //     seriesData: [
    //         {
    //             name: "控制线",
    //             data: [611, 632, 653, 664, 675, 686, 698]
    //         },
    //         {
    //             name: "ABC1#",
    //             data: [401, 422, 433, 424, 505, 516, 498],
    //             markLine: {
    //                 data: [
    //                     {
    //                         name: "",
    //                         yAxis: 400
    //                     }
    //                 ]
    //             }
    //         },
    //         {
    //             name: "ABC2#",
    //             data: [321, 332, 343, 354, 365, 376, 428],
    //             markLine: {
    //                 data: [
    //                     {
    //                         name: "",
    //                         yAxis: 500
    //                     }
    //                 ]
    //             }
    //         },
    //         {
    //             name: "D#",
    //             data: [101, 122, 133, 124, 205, 216, 198]
    //         }
    //     ]
    // };
    const { color, grid, legend, xAxis, yAxis } = option;
    const series = [];
    const defaultMarkLine = {
      symbol: "none",
      lineStyle: {
        type: "dotted"
      }
    };
    data.seriesData.forEach(item => {
      const obj = {
        type: "line",
        name: item.name,
        smooth: true,
        ...defaultSymbol,
        data: item.data
      };
      if (item.markLine) {
        obj.markLine = {
          ...defaultMarkLine,
          ...item.markLine
        };
      }
      series.push(obj);
    });

    option = {
      legend: {
        ...defaultLegend,
        ...legend
      },
      grid: {
        ...defaultGrid,
        ...grid
      },
      xAxis: {
        ...defaultXAxis,
        type: "category",
        data: data.xAxisData,
        ...xAxis
      },
      yAxis: {
        ...defaultYAxis,
        type: "value",
        ...yAxis
      },
      tooltip: {
        ...defaultTooltip
      },
      series: series,
      color: color || defaultColor
    };
    return JSON.parse(JSON.stringify(option));
  },
  // 折线图-带控制线 供配电系统概览- 当日变配电需量控制-智慧楼宇-大屏
  getLineMarkScreenLine(data = { xAxisData: [], seriesData: {} }, option = {}) {
    // // 示例数据;
    // data = {
    //     xAxisData: ["00:00", "04:00", "08:00", "12:00", "16:00", "18:00", "24:00"],
    //     seriesData: [
    //         {
    //             name: "控制线",
    //             data: [611, 632, 653, 664, 675, 686, 698]
    //         },
    //         {
    //             name: "ABC1#",
    //             data: [401, 422, 433, 424, 505, 516, 498],
    //             markLine: {
    //                 data: [
    //                     {
    //                         name: "",
    //                         yAxis: 400
    //                     }
    //                 ]
    //             }
    //         },
    //         {
    //             name: "ABC2#",
    //             data: [321, 332, 343, 354, 365, 376, 428],
    //             markLine: {
    //                 data: [
    //                     {
    //                         name: "",
    //                         yAxis: 500
    //                     }
    //                 ]
    //             }
    //         },
    //         {
    //             name: "D#",
    //             data: [101, 122, 133, 124, 205, 216, 198]
    //         }
    //     ]
    // };
    const { color, grid, legend, xAxis, yAxis } = option;
    const series = [];
    const defaultMarkLine = {
      symbol: "none",
      lineStyle: {
        type: "dotted"
      }
    };
    data.seriesData.forEach((item, index) => {
      const obj = {
        type: "line",
        name: item.name,
        smooth: true,
        lineStyle: {
          color: color[index],
          type: index === 0 ? "dashed" : "solid"
        },
        ...defaultSymbol,
        data: item.data
      };
      if (item.markLine) {
        obj.markLine = {
          ...defaultMarkLine,
          ...item.markLine,
          lineStyle: {
            color: color[index]
          }
        };
        obj.symbol = "circle";
        obj.showSymbol = true;
        obj.areaStyle = {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(139,196,255,0.1)" // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(82,146,255,0.2)" // 100% 处的颜色
              }
            ],
            global: false // 缺省为 false
          }
        };
      }
      series.push(obj);
    });

    option = {
      legend: {
        ...defaultLegend,
        ...legend
      },
      grid: {
        ...defaultGrid,
        ...grid
      },
      xAxis: {
        ...defaultXAxis,
        type: "category",
        data: data.xAxisData,
        ...xAxis
      },
      yAxis: {
        ...defaultYAxis,
        type: "value",
        ...yAxis
      },
      tooltip: {
        ...defaultTooltip
      },
      series: series,
      color: color || defaultColor
    };
    return JSON.parse(JSON.stringify(option));
  },
  // 带阴影的折线图
  getLineWithArea(data = { xAxisData: [], seriesData: {} }, option = {}) {
    // // 示例数据
    // data = {
    //     "xAxisData": ["A园区", "B园区", "C园区", "D园区"],
    //     "seriesData": [{
    //         name: "电流",
    //         data: [222, 212, 215, 205]
    //     },
    //     {
    //         name: "电压",
    //         data: [232, 202, 207, 212]
    //     }]
    // };
    const { color, grid } = option;
    const colorList = color || [...defaultColor];
    const series = [];
    data.seriesData.forEach((item, index) => {
      series.push({
        type: "line",
        name: item.name,
        areaStyle: {
          color: colorList[index],
          opacity: 0.25
        },
        ...defaultSymbol,
        data: item.data
      });
    });

    option = {
      legend: {
        ...JSON.parse(JSON.stringify(defaultLegend))
      },
      grid: {
        ...JSON.parse(JSON.stringify(defaultGrid)),
        ...grid
      },
      xAxis: {
        ...JSON.parse(JSON.stringify(defaultXAxis)),
        type: "category",
        data: data.xAxisData
      },
      yAxis: {
        ...JSON.parse(JSON.stringify(defaultYAxis)),
        type: "value"
      },
      tooltip: {
        ...JSON.parse(JSON.stringify(defaultTooltip))
      },
      series: series,
      color: colorList
    };
    return option;
  },
  // 预测图 数据实线，预测虚线 剩余冷量百分比
  getForecastLine(data = { xAxisData: [], seriesData: {} }, option = {}) {
    const { color, grid, xAxis, yAxis } = option;

    option = {
      legend: {
        ...defaultLegend
      },
      grid: {
        ...defaultGrid,
        ...grid
      },
      xAxis: {
        ...defaultXAxis,
        type: "category",
        data: data.xAxisData,
        ...xAxis
      },
      yAxis: {
        ...defaultYAxis,
        type: "value",
        ...yAxis
      },
      tooltip: {
        ...JSON.parse(JSON.stringify(defaultTooltip))
      },
      series: [
        {
          type: "line",
          name: "历史数据",
          smooth: true,
          ...defaultSymbol,
          connectNulls: true,
          data: data.seriesData[0]
        },
        {
          type: "line",
          name: "预测数据",
          lineStyle: {
            type: "dashed"
          },
          smooth: true,
          ...defaultSymbol,
          data: data.seriesData[1]
        }
      ],
      color: color || [...defaultColor]
    };
    return option;
  }
};
