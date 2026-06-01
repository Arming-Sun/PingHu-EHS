const xAxis = {
  type: "category",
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
    type: "shadow"
  }
};
const linePointer = {
  axisPointer: {
    type: "line",
    lineStyle: {
      type: "dashed",
      color: "#e9e9e9"
    }
  }
};
export default {
  linePointer,
  xAxis
};
