export default {
  props: {
    id: {
      type: String,
      default: "chart"
    },
    options: {
      type: Object,
      default: null
    },
    colorList: {
      type: Array,
      default: []
    },
    width: {
      type: String,
      default: "100%"
    },
    height: {
      type: String,
      default: "100%"
    }
  }
};
