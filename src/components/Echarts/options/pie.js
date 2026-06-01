import echarts from "echarts";

const defaultLegend = {
  icon: "circle",
  orient: "vertical",
  top: "middle",
  itemHeight: 7,
  right: "0"
};
const defaultColor = [
  "#AC83FF",
  "#8394FF",
  "#70A5FF",
  "#69BEFF",
  "#44D7B6",
  "#FF83B8",
  "#FF8383",
  "#FF9883",
  "#FFBC83",
  "#FFD883"
];

export default {
  // 环状图  供配电系统总览- 各园区每日用电量峰谷期分布
  getPie(data = {}, option = {}) {
    // 示例数据
    // data = [
    //     { value: 30, name: "已用空间" },
    //     { value: 30, name: "已用空间2" },
    //     { value: 40, name: "可用空间" }
    // ];
    const {
      legend,
      tooltip,
      color = [],
      defultWidth = 100,
      center = ["30%", "50%"],
      radius = [
        ["79%", "80%"],
        ["50%", "65%"],
        ["45%", "51%"]
      ]
    } = option;
    option = {
      color: (color.length && color) || defaultColor,
      legend: {
        ...defaultLegend,
        selectedMode: false,
        right: "20%",
        ...legend
      },
      tooltip: {
        trigger: "item",
        formatter: "{b} : <br/> {c} ({d}%)",
        ...tooltip
      },
      series: [
        {
          name: "外圈",
          type: "pie",
          center,
          hoverAnimation: false,
          clockwise: false,
          label: {
            show: false
          },
          width: `${defultWidth}%`,
          radius: radius[1],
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
          width: `${defultWidth}%`,
          radius: radius[2],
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
          data: [
            {
              value: 0,
              itemStyle: {
                color: "#eee",
                borderWidth: 1, // 设置边框粗细
                borderColor: "#eee" // 边框颜色
              }
            }
          ]
        }
      ]
    };

    return option;
  },
  // 玫瑰图
  getRosePie(data = {}, option = {}) {
    // 示例数据
    // data = [
    //     { value: 30, name: "烟感" },
    //     { value: 30, name: "声光报警器" },
    //     { value: 40, name: "广播" }
    //     { value: 40, name: "其他" }
    // ];
    const {
      legend,
      tooltip,
      color = [],
      roseType = "radius",
      center = ["30%", "50%"],
      radius = ["40%", "80%"]
    } = option;
    option = {
      color: (color.length && color) || defaultColor,
      legend: {
        ...defaultLegend,
        right: "20%",
        ...legend
      },
      tooltip: {
        trigger: "item",
        formatter: "{b} : <br/> {c} ({d}%)",
        ...tooltip
      },
      series: [
        {
          name: "南丁格尔玫瑰图",
          type: "pie",
          label: {
            show: false
          },
          radius,
          center,
          roseType,
          data
        }
      ]
    };
    return option;
  },
  // 扇形渐变色
  getBasePie(data = {}, option = {}) {
    const colorList = [
      {
        type: "linear",
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [
          {
            offset: 0,
            color: "rgba(255, 157, 77, 0.85)" // 0% 处的颜色
          },
          {
            offset: 1,
            color: "rgba(255, 204, 132, 0.85)" // 100% 处的颜色
          }
        ]
      },
      {
        type: "linear",
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [
          {
            offset: 0,
            color: "rgba(82, 146, 255, 1)" // 0% 处的颜色
          },
          {
            offset: 1,
            color: "rgba(139, 196, 255, 1)" // 100% 处的颜色
          }
        ]
      }
    ];
    // const seriesData1 = [
    //     { value: 60, name: "已用冷量" },
    //     { value: 40, name: "剩余冷量" }
    // ];
    const seriesData = [...data.data];
    const seriesTitle = data.title;
    option = {
      title: {
        show: false,
        text: seriesTitle,
        left: "left",
        top: "top",
        textStyle: {
          color: "#000",
          fontSize: 12,
          fontWeight: "normal",
          fontFamily: "PingFangSC"
        }
      },
      tooltip: {
        trigger: "item",
        formatter: "{a} <br/>{b} : {c} ({d}%)"
      },
      legend: {
        orient: "horizontal",
        left: "center",
        bottom: "bottom",
        itemWidth: 6, // icon大小
        icon: "circle", // 图例项的icon（默认方形）
        data: seriesData.map(item => item.name)
      },
      series: [
        {
          name: seriesTitle,
          type: "pie",
          clockwise: false,
          minAngle: 10,
          radius: "75%",
          center: ["50%", "45%"],
          data: seriesData,
          label: {
            normal: {
              position: "inside",
              formatter: "{d}%"
            }
          },
          itemStyle: {
            // 图形样式
            borderColor: "#fff",
            borderWidth: 5,
            color(params) {
              return colorList[params.dataIndex];
            }
          }
        }
      ]
    };
    return option;
  },
  // 智慧楼宇大屏，透明-边框
  getScreenBasePie(data = {}, option = {}) {
    const colorList = [
      {
        borderColor: "rgba(242,226,140,1)",
        color: "rgba(242,226,140,0.4)",
        shadowColor: "rgba(242,226,140,0.64)"
      },
      {
        borderColor: "rgba(91,224,124,1)",
        color: "rgba(91,224,124,0.4)",
        shadowColor: "rgba(91,224,124,0.64)"
      }
    ];
    // const data1 = [
    //     { value: 60, name: "已用冷量" },
    //     { value: 40, name: "剩余冷量" }
    // ];
    const seriesData = [];
    data.data.forEach((item, idx) => {
      seriesData.push({
        ...item,
        selected: idx === 0,
        itemStyle: {
          // 图形样式
          borderColor: colorList[idx].borderColor,
          borderWidth: 2,
          shadowBlur: 30,
          shadowColor: colorList[idx].shadowColor,
          color: colorList[idx].color
        }
      });
    });
    const seriesTitle = data.title;
    option = {
      title: {
        show: false,
        text: seriesTitle,
        left: "center",
        top: "top",
        textStyle: {
          color: "rgba(255,255,255,0.5)",
          fontSize: 12,
          fontWeight: "normal",
          fontFamily: "PingFangSC"
        }
      },
      tooltip: {
        trigger: "item",
        formatter: "{a} <br/>{b} : {c} ({d}%)"
      },
      legend: {
        orient: "horizontal",
        left: "center",
        bottom: "bottom",
        itemWidth: 6, // icon大小
        icon: "circle", // 图例项的icon（默认方形）
        textStyle: {
          color: "rgba(255,255,255,0.5)"
        }
      },
      series: [
        {
          name: seriesTitle,
          type: "pie",
          clockwise: false,
          minAngle: 50,
          radius: "60%",
          center: ["50%", "45%"],
          data: seriesData,
          label: {
            normal: {
              position: "inside",
              formatter: "{d}%"
            }
          }
        }
      ]
    };
    return option;
  },
  // 智慧楼宇大屏，同心圆-四分之三
  getConcentricPie(data = {}, option = {}) {
    const colorList = ["#5BE07C", "#F2E18B", "#FF6365"];

    // 同心圆总值
    let sumValue = 0;
    data.data.forEach(item => (sumValue += item.value));

    const seriesData = [];
    data.data.forEach((item, idx) => {
      seriesData.push({
        name: data.title,
        type: "pie",
        clockWise: false,
        hoverAnimation: false,
        minAngle: 10,
        radius: [`${73 - idx * 15}%`, `${68 - idx * 15}%`],
        center: ["50%", "50%"],
        label: {
          show: false
        },
        labelLine: {
          show: false
        },
        data: [
          item,
          {
            value: sumValue - item.value,
            name: "背景",
            itemStyle: {
              color: "rgba(255,255,255,0.10)"
            },
            tooltip: {
              show: false
            },
            hoverAnimation: false
          },
          {
            value: sumValue / 4,
            name: "透明区",
            itemStyle: {
              color: "rgba(0,0,0,0)"
            }
          }
        ]
      });
    });
    const seriesTitle = data.title;
    option = {
      color: colorList,
      title: {
        show: false,
        text: seriesTitle,
        left: "center",
        top: "top",
        textStyle: {
          color: "rgba(255,255,255,0.5)",
          fontSize: 12,
          fontWeight: "normal",
          fontFamily: "PingFangSC"
        }
      },
      tooltip: {
        trigger: "item",
        formatter: "{a} <br/>{b} : {c} ({d}%)"
      },
      legend: {
        show: false,
        orient: "horizontal",
        left: "center",
        bottom: "bottom",
        itemWidth: 6, // icon大小
        icon: "circle", // 图例项的icon（默认方形）
        textStyle: {
          color: "rgba(255,255,255,0.5)"
        }
      },
      series: seriesData
    };
    return option;
  }
};
