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
  //照明当前工作情况 饼图
  getIlluminePie(data = {}, option = {}) {
    const {
      legend,
      tooltip,
      type = false,
      color = [],
      roseType = "radius",
      center = ["30%", "50%"],
      radius = ["40%", "80%"]
    } = option;
    const label = {
      formatter: function(params) {
        const values = params.data;

        const formatter = [
          `{z|}{icon|}{b|${values.name}}  {per|${values.value}%}`,
          `{z|}{icon|}{b|${values.name}}{c|${values.value}}  {per|${params.data.per}%}`
        ];
        if (type) {
          return formatter[0];
        } else {
          return formatter[1];
        }
      },
      backgroundColor: "#FFFFFF",
      borderColor: "#E9E9E9",
      boxShadow: [0, 0, 8, 0, 0.08],
      borderWidth: 1,
      borderRadius: 4,

      rich: {
        //空白
        z: {
          padding: [0, 3],
          backgroundColor: "#fff"
        },
        // 圆点
        icon: {
          width: 5,
          height: 5,
          backgroundColor: "auto",
          borderRadius: 10
        },
        b: {
          padding: [5, 4],
          color: "#595959",
          fontSize: 14,
          fontWeight: "bold",
          lineHeight: 50
        },
        c: {
          color: "#595959",
          padding: [3, 4]
        },
        per: {
          color: "#595959",
          padding: [3, 4],
          borderRadius: 4,
          lineHeight: 18
        }
      }
    };
    let seriesData = [
      {
        name: "照明分布图",
        type: "pie",
        radius: ["40%", "60%"],
        left: "25%",
        bottom: "5%",
        labelLine: {
          length: 30
        },
        label: label,
        data: data
      }
    ];
    option = {
      color: (color.length && color) || defaultColor,
      tooltip: {
        trigger: "item",
        formatter: type ? "{b} : {c}% " : "{b} : {c} {d}%"
      },
      legend: {
        ...defaultLegend,
        ...legend,
        type: "scroll",
        icon: "circle", // 图例项的icon（默认方形）
        orient: "vertical",
        left: 0,
        top: "20%",
        bottom: 10
      },
      series: seriesData
    };
    return option;
  }
};
