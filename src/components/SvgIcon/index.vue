<template>
  <svg
    :class="className"
    :height="computedSize"
    :style="styleObject"
    :width="computedSize"
    class="m-svg-icon"
  >
    <use :xlink:href="`#icon-${iconName}`" />
  </svg>
</template>

<script>
// 使用SvgIcon组件，指定iconName、color、size和styleObject属性
// <svg-icon iconName="heart" color="red" size="32" :style-object="{ fill: 'blue', 'margin-right': '10px' }" />

// 	<svg-icon iconName="star" color="blue" size="24" />
export default {
  props: {
    iconName: {
      type: String,
      required: true
    },
    className: {
      type: String,
      default: "m-svg-icon"
    },
    color: {
      type: String,
      default: "currentColor"
    },
    size: {
      type: [String, Number],
      default: "14"
    },
    styleObject: {
      type: Object,
      default: () => ({})
    }
  },
  computed: {
    computedSize() {
      return typeof this.size === "number" ? `${this.size}px` : this.size;
    }
  }
};
</script>

<style scoped>
.m-svg-icon {
  fill: currentColor !important;
}
</style>
