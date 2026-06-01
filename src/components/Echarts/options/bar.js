import echarts from "echarts";

const defaultLegend = {
  right: "3%",
  icon: "circle",
  itemHeight: 7,
  textStyle: {
    fontSize: 10,
    color: "#595959"
  }
};
const defaultGrid = {
  top: 60,
  left: "5%",
  right: "5%",
  bottom: 30,
  containLabel: true
};
const defaultXAxis = {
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
  axisPointer: {
    type: "shadow",
    color: "rgba(255, 255, 255, 0.05)"
  }
};
const defaultYAxis = {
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
const defaultColor = ["#82AFFB", "#5AD8A6", "#FF9D4D", "#FF3338"];

export default {
  // 纵向列 供配电系统总览- 各园区电量使用数统计
  getBaseBar(data = { xAxisData: [], seriesData: {} }, option = {}) {
    // 示例 data option
    // data = {
    //     "xAxisData": ["A园区", "B园区", "C园区", "D园区"],
    //     "seriesData": [{
    //         name: "总用电",
    //         data: [222, 212, 215, 205]
    //     },
    //     {
    //         name: "设备",
    //         data: [232, 202, 207, 212]
    //     },
    //     {
    //         name: "空调用电",
    //         data: [212, 208, 225, 215]
    //     }]
    // };
    const { color, itemStyle, tooltip, legend, grid, xAxis, yAxis } = option;

    const series = [];
    data.seriesData.forEach(item => {
      series.push({
        name: item.name,
        type: "bar",
        barMaxWidth: 8,
        barMinWidth: 6,
        barMinHeight: 2,
        data: item.data,
        itemStyle
      });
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
        trigger: "axis",
        formatter(params) {
          let str = `${params[0].axisValueLabel}</br>`;
          params.forEach(item => {
            str += `${item.marker} ${item.seriesName}：${item.value}</br>`;
          });
          return str;
        },
        ...tooltip
      },
      series,
      color: color || defaultColor
    };
    return JSON.parse(JSON.stringify(option));
  },
  // 纵向单列堆叠填充 供配电系统总览 - 园区实际需量使用统计
  getStackeBar(data = {}, option = {}) {
    // 示例数据;
    // data = [
    //     {
    //         name: "A园区",
    //         warningData: 450,
    //         maxData: 500,
    //         data: 600
    //     },
    //     {
    //         name: "B园区",
    //         warningData: 490,
    //         maxData: 520,
    //         data: 212
    //     },
    //     {
    //         name: "C园区",
    //         warningData: 470,
    //         maxData: 490,
    //         data: 300
    //     }
    // ];
    const { tooltip, color } = option;
    const xAxisData = [];
    const seriesData = [];
    const stackData = [];
    const lineData = [];
    data.forEach(item => {
      xAxisData.push(item.name);
      seriesData.push(item.data);
      lineData.push(item.warningData);
      stackData.push(item.maxData);
    });
    option = {
      legend: {
        ...JSON.parse(JSON.stringify(defaultLegend))
      },
      grid: {
        ...JSON.parse(JSON.stringify(defaultGrid))
      },
      xAxis: {
        ...JSON.parse(JSON.stringify(defaultXAxis)),
        type: "category",
        data: xAxisData
      },
      yAxis: {
        ...JSON.parse(JSON.stringify(defaultYAxis)),
        type: "value"
      },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "none"
        },
        ...tooltip,
        formatter(params) {
          return `${params[0].name}<br>
                    <span style="color:${params[2].color}"> 定额: ${params[1].value}</span><br>
                    <span style="color:${params[0].color}"> 瞬时最高需量: ${params[0].value}</span><br>
                    <span style="color:#FFA940"> 预警值: ${params[2].value}</span><br>
                   `;
        }
      },
      series: [
        {
          name: "",
          type: "bar",
          barWidth: 8,
          data: seriesData,
          itemStyle: {
            color: "rgba(68, 215, 182, 0.8)"
          },
          emphasis: {
            itemStyle: {
              color: "rgba(247, 167, 170, 0.6)"
            }
          },
          z: 2
        },
        {
          name: "",
          type: "bar",
          barWidth: 8,
          barGap: "-100%" /* 这里设置包含关系，只需要这一句话 */,
          data: stackData,
          itemStyle: {
            color: "#fff",
            borderWidth: 2,
            borderColor: "#E8E8E8"
          },
          emphasis: {
            itemStyle: {
              borderWidth: 1,
              borderColor: "#ccc"
            }
          },
          z: 1
        },
        {
          type: "custom",
          z: 10,
          renderItem(params, api) {
            const location = api.coord([api.value(0), api.value(1)]);
            const myLine = echarts.graphic.extendShape({
              shape: {
                x: 0,
                y: 0
              },
              buildPath(ctx, shape) {
                const p1 = [shape.x - 4, shape.y];
                const p2 = [shape.x + 4, shape.y];
                ctx.moveTo(p1[0], p1[1]);
                ctx.lineTo(p2[0], p2[1]);
                ctx.closePath();
              }
            });
            echarts.graphic.registerShape("myLine", myLine);
            return {
              type: "myLine",
              shape: {
                x: location[0],
                y: location[1]
              },
              style: {
                lineDash: [1, 2],
                stroke: "#FF3338",
                lineWidth: 1
              }
            };
          },
          data: lineData
        }
      ],
      color: color || defaultColor
    };
    return option;
  },
  getHorizontalBar(data = {}, option = {}) {
    // 示例 data option
    // data = {
    //     "xAxisData": ["A园区", "B园区", "C园区", "D园区"],
    //     "seriesData": [{
    //         name: "总用电",
    //         data: [222, 212, 215, 205]
    //     }]
    // };
    const { tooltip, grid, color, max, itemStyle } = option;

    const series = [];
    data.seriesData.forEach(item => {
      series.push({
        type: "bar",
        barMaxWidth: 8,
        barMinWidth: 6,
        showBackground: true,
        backgroundStyle: {
          color: "#F2F2F2",
          barBorderRadius: 8
        },
        name: item.name,
        data: item.data,
        itemStyle: {
          barBorderRadius: 8,
          ...itemStyle
        },
        label: {
          normal: {
            show: true,
            position: "insideBottomLeft",
            padding: [0, 0, 10, 0],
            formatter: "{b}（{c}）",
            textStyle: {
              color: "#8c8c8c",
              fontSize: 14
            }
          }
        }
      });
    });

    const tooltipFormatter = function(params, ticket) {
      let str = `${params[0].axisValueLabel}</br>`;
      params.forEach((item, index) => {
        str += `${item.marker} ${item.seriesName}：${item.value}</br>`;
      });
      return str;
    };

    option = {
      legend: {
        ...defaultLegend
      },
      grid: {
        ...defaultGrid,
        top: 0,
        bottom: 15,
        ...grid
      },
      xAxis: {
        max,
        show: false,
        type: "value"
      },
      yAxis: {
        ...defaultYAxis,
        type: "category",
        data: data.xAxisData,
        splitLine: {
          show: false
        },
        axisLabel: {
          show: false,
          interval: 0
        },
        axisPointer: {
          type: "none",
          color: "rgba(255, 255, 255, 0.5)"
        }
      },
      tooltip: {
        trigger: "axis",
        formatter: data.seriesData.length < 2 ? "{b}: {c}" : tooltipFormatter,
        ...tooltip
      },
      series,
      color: color || defaultColor
    };
    return JSON.parse(JSON.stringify(option));
  },
  // 纵向  线性渐变图
  setYBar2(data, option = {}) {
    // 示例 data option
    // data = {
    //     海康: [222, 212, 215, 205],
    //     海康2: [222, 212, 215, 205],
    //     大华: [212, 208, 225, 215]
    // };
    // option = {
    //     barBorderRadius: 0,
    //     xAxisData: ["提醒", "一般", "严重", "紧急"],
    //     optionColor: [["#82AFFB", "#B8D8FD"], ["#72D7C0", "#ABEDE2"], ["#00D7C0", "#00D7ff"]]
    // };

    const {
      xAxis,
      legend,
      grid,
      tooltip,
      xAxisData = [],
      optionColor,
      barBorderRadius = 0
    } = option;
    const series = [];
    const isLinear = typeof optionColor[0] !== "string";
    let i = 0;
    for (const key in data) {
      const arr = [];
      data[key].forEach(item => {
        arr.push({
          name: key,
          value: item,
          itemStyle: {
            barBorderRadius
          }
        });
      });
      const color = isLinear
        ? new echarts.graphic.LinearGradient(0, 1, 0, 0, [
            {
              offset: 0,
              color: optionColor[i][1]
            },
            {
              offset: 1,
              color: optionColor[i][0]
            }
          ])
        : optionColor[i];
      series.push({
        name: key,
        type: "bar",
        barMaxWidth: 8,
        barMinWidth: 6,
        data: arr,
        itemStyle: {
          color
        }
      });
      i++;
    }

    option = {
      xAxis: {
        type: "category",
        axisLine: {
          show: true,
          lineStyle: {
            color: "#e9e9e9"
          }
        },
        axisLabel: {
          color: "#595959",
          ...(xAxis && xAxis.axisLabel)
        },
        axisTick: {
          show: true
        },
        splitLine: {
          show: false
        },
        data: xAxisData
      },
      yAxis: {
        type: "value",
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
      },
      legend: {
        right: "3%",
        icon: "circle",
        textStyle: {
          fontSize: 14,
          color: "#595959"
        },
        ...legend
      },
      grid: {
        top: 60,
        left: "5%",
        right: "5%",
        bottom: 30,
        containLabel: true,
        tooltip: {
          axisPointer: {
            type: "line",
            lineStyle: {
              type: "dashed",
              color: "#e9e9e9"
            }
          }
        },
        ...grid
      },
      tooltip: {
        trigger: "axis",
        formatter(params, ticket) {
          let str = `${params[0].axisValueLabel}</br>`;
          params.forEach((item, index) => {
            str += `<span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:${
              isLinear ? optionColor[index][0] : optionColor[index]
            };"></span> ${item.seriesName}：${item.value}</br>`;
          });
          return str;
        },
        ...tooltip
      },
      series
    };
    return JSON.parse(JSON.stringify(option));
  },
  // 长方体立柱
  getBarCol(data, option) {
    const xAxisData = [];
    const seriesData = [];
    data.forEach(item => {
      xAxisData.push(item.name);
      seriesData.push(item.value);
    });

    const MyCubeRect = echarts.graphic.extendShape({
      shape: {
        x: 0,
        y: 0
      },
      buildPath(ctx, shape) {
        const { api } = shape;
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
      buildPath(ctx, shape) {
        const { api } = shape;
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
    // const { color } = option;
    option = {
      legend: {
        show: false
      },
      grid: {
        ...JSON.parse(JSON.stringify(defaultGrid))
      },
      xAxis: {
        ...JSON.parse(JSON.stringify(defaultXAxis)),
        data: xAxisData
      },
      yAxis: {
        type: "value",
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
      },
      tooltip: {
        trigger: "axis",
        formatter: "{b}: {c}"
      },
      series: [
        {
          type: "custom",
          data: seriesData,
          renderItem(params, api) {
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
                    text: seriesData[params.dataIndex],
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
        }
      ]
    };
    return option;
  },
  // 主机开机时间
  getProgressBar(data, option) {
    // const data = [{
    //     startTime: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    //     deviceCode: "1",
    //     deviceName: "1号主机"
    // },
    // {
    //     startTime: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    //     deviceCode: "2",
    //     deviceName: "2号主机"
    // },
    // {
    //     startTime: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    //     deviceCode: "3",
    //     deviceName: "3号主机"
    // },
    // {
    //     startTime: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    //     deviceCode: "4",
    //     deviceName: "4号主机"
    // },
    // {
    //     startTime: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    //     deviceCode: "5",
    //     deviceName: "5号主机"
    // }]

    // 背景色
    const markAreaDaata = [
      {
        data: [0, 8],
        color: "#B8FFCB"
      },
      {
        data: [8, 10],
        color: "#EBFFB8"
      },
      {
        data: [10, 12],
        color: "#FAF0F0"
      },
      {
        data: [12, 14],
        color: "#EBFFB8"
      },
      {
        data: [14, 16],
        color: "#FAF0F0"
      },
      {
        data: [16, 18],
        color: "#EBFFB8"
      },
      {
        data: [18, 20],
        color: "#FAF0F0"
      },
      {
        data: [20, 24],
        color: "#B8FFCB"
      }
    ];
    const markData = markAreaDaata.map(item => [
      {
        xAxis: item.data[0]
      },
      {
        xAxis: item.data[1],
        itemStyle: {
          color: item.color
        },
        emphasis: {
          itemStyle: {
            color: item.color
          }
        }
      }
    ]);

    const { xlength } = data;
    const dataList = data.list;

    const seriesData = [];
    for (let i = 0; i < xlength; i++) {
      if (i % 2 === 0) {
        seriesData.push({
          name: "辅助",
          type: "bar",
          stack: "总量",
          roundCap: true,
          itemStyle: {
            barBorderColor: "rgba(0,0,0,0)",
            color: "rgba(0,0,0,0)"
          },
          markArea: {
            data: markData
          },
          emphasis: {
            itemStyle: {
              barBorderColor: "rgba(0,0,0,0)",
              color: "rgba(0,0,0,0)"
            }
          },
          data: dataList.map(item => item.startTime[i])
        });
      } else {
        seriesData.push({
          name: "开机时长",
          type: "bar",
          stack: "总量",
          roundCap: true,
          barWidth: 6,
          label: {
            show: false
          },
          itemStyle: {
            barBorderRadius: 3,
            color: {
              type: "linear",
              x: 1,
              y: 1,
              x2: 0,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: "#5FD3A4" // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: "#84E9C0" // 100% 处的颜色
                }
              ]
            }
          },
          data: dataList.map(item => item.startTime[i])
        });
      }
    }
    option = {
      title: {
        text: ""
      },
      tooltip: {
        trigger: "item",
        axisPointer: {
          type: "shadow",
          z: 99
        },
        formatter(params) {
          if (params.seriesName === "开机时长") {
            return `${params.name}<br>
                                第 ${(params.seriesIndex + 1) /
                                  2} 次开机时长: ${params.data.toFixed(2)}小时`;
          }
        }
      },
      grid: {
        top: "3%",
        left: "3%",
        right: "4%",
        bottom: "3%",
        containLabel: true
      },
      yAxis: {
        type: "category",
        axisLine: { show: false },
        splitLine: {
          show: true,
          lineStyle: {
            type: "dashed"
          }
        },
        axisTick: { show: false },
        data: dataList.map(item => item.deviceName)
      },
      xAxis: {
        type: "value",
        min: 0,
        max: 24,
        interval: 2,
        axisLabel: {
          rotate: -40,
          formatter: "{value}:00"
        },
        splitLine: { show: false }
      },
      series: [...seriesData]
    };
    return option;
  },
  // 水池水位线
  getCylinderBar(data, option = {}) {
    // data = [
    //     {
    //         label: "1号水池水位线",
    //         max: "200",
    //         cordon: "180",
    //         value: "120"
    //     },
    //     {
    //         label: "2号水池水位线",
    //         max: "220",
    //         cordon: "200",
    //         value: "160"
    //     },
    //     {
    //         label: "3、4号水池水位线",
    //         max: "180",
    //         cordon: "160",
    //         value: "90"
    //     }
    // ];

    const xData = [];
    const maxData = [];
    const cordonData = [];
    const seriesData = [];

    data.forEach(item => {
      xData.push(item.label);
      maxData.push(item.max);
      cordonData.push(item.cordon);
      seriesData.push(item.value);
    });
    const { width = 60, color = [] } = option;
    option = {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "none"
        },
        formatter(params) {
          return `${params[0].name}<br>
                    <span style="color:${params[0].color}">${params[0].seriesName}: ${params[0].value}</span><br>
                    <span style="color:${params[3].borderColor}">${params[3].seriesName}: ${params[3].value}</span><br>
                    <span style="color:${params[5].color}">${params[5].seriesName}: ${params[5].value}</span><br>`;
        }
      },
      grid: {
        left: 0,
        top: "10%",
        right: 0,
        bottom: width / 2
      },
      xAxis: [
        {
          data: xData,
          offset: width / 6,
          axisTick: {
            show: false
          },
          axisLabel: {
            show: true,
            interval: 0
          },
          axisLine: {
            show: false
          },
          splitLine: {
            show: false
          }
        }
      ],
      yAxis: {
        show: false
      },
      series: [
        // 柱底圆片
        {
          name: "当前水位线",
          type: "pictorialBar",
          // symbol: "path://M30.9,53.2C16.8,53.2,5.3,41.7,5.3,27.6S16.8,2,30.9,2C45,2,56.4,13.5,56.4,27.6S45,53.2,30.9,53.2z",
          symbolSize: [width, width / 3], // 调整截面形状
          symbolOffset: [0, width / 6],
          symbolPosition: "start",
          itemStyle: {
            color: "#4F7AFF",
            opacity: 1
          },
          data: seriesData,
          z: 40
        },
        // 下层柱
        {
          name: "当前水位线",
          type: "bar",
          barWidth: width,
          barGap: "-100%",
          stack: "a",
          itemStyle: {
            color: {
              type: "linear",
              x: 1,
              y: 0,
              x2: 0,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: "#8BC4FF" // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: "#4F7AFF" // 100% 处的颜色
                }
              ],
              global: false // 缺省为 false
            }
          },

          data: seriesData,
          z: 30
        },
        // 下层柱顶圆片
        {
          name: "当前水位线",
          type: "pictorialBar",
          symbolSize: [width, width / 3], // 调整截面形状
          symbolOffset: [0, -width / 6],
          symbolPosition: "end",
          itemStyle: {
            color: "#4F7AFF"
          },
          data: seriesData,
          z: 50
        },
        // 警告线
        {
          name: "水位告警线",
          type: "pictorialBar",
          symbolSize: [width, width / 3], // 调整截面形状
          symbolOffset: [0, -width / 6],
          symbolPosition: "end",
          itemStyle: {
            color: "transparent",
            borderColor: "#F7B500",
            borderWidth: 2,
            borderType: "dashed"
          },
          data: cordonData,
          z: 60
        },
        // 上层柱
        {
          name: "总容量",
          type: "bar",
          barWidth: width,
          barGap: "-100%",
          itemStyle: {
            color: "#ddd",
            opacity: 0.8
          },
          emphasis: {
            itemStyle: {
              color: "#ddd",
              opacity: 0.8
            }
          },
          z: 10,
          data: maxData
        },
        // 上层柱顶圆片
        {
          name: "总容量",
          type: "pictorialBar",
          symbolSize: [width, width / 3], // 调整截面形状
          symbolOffset: [0, -width / 6],
          symbolPosition: "end",
          itemStyle: {
            color: "#ddd",
            opacity: 0.9
          },
          emphasis: {
            itemStyle: {
              color: "#ddd",
              opacity: 0.9
            }
          },
          z: 60,
          data: maxData
        }
      ]
    };
    return option;
  }
};
