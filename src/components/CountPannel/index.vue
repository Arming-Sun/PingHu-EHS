<template>
  <div class="count-pannel">
    <div
      v-for="(item, index) in list"
      :key="index"
      class="count-item"
      :class="{ 'line-right': item.lineRight, active: index === activeIndex }"
      @click="handleClick(index)"
    >
      <div class="label">{{ item.label }}</div>
      <div class="value">{{ item.value }}</div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      activeIndex: 0
    };
  },
  methods: {
    handleClick(index) {
      this.activeIndex = index;
      this.$emit("tap", index);
    }
  }
};
</script>

<style lang="scss" scoped>
$borderColor: #e9e9e9;
$activeColor: #4f7aff;
$labelColor: #8c8c8c;
$valueColor: #595959;

.count-pannel {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  border-radius: 2px;
  overflow: hidden;
  .count-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border: 1px solid $borderColor;
    padding: 20px 0;
    border-left-color: transparent;
    border-right-color: transparent;
    &:first-child {
      border-right-color: transparent;
      border-left-color: $borderColor;
    }
    &:last-child {
      border-left-color: transparent;
      border-right-color: $borderColor;
    }

    &.line-right {
      position: relative;
      &:after {
        position: absolute;
        content: "";
        width: 1px;
        height: -moz-fit-content;
        height: 54px;
        top: 50%;
        right: 0;
        margin-top: -27px;
        background: #e9e9e9;
      }
    }
    &.active {
      border-color: $activeColor;
      background: rgba(79, 122, 255, 0.08);
      .value {
        font-family: PingFangSC-Regular;
        font-size: 20px;
        color: $activeColor;
        text-align: center;
        font-weight: 400;
      }
    }
    &:hover {
      cursor: pointer;
      opacity: 0.8;
    }
    .label {
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: $labelColor;
      text-align: center;
      font-weight: 400;
    }
    .value {
      margin-top: 4px;
      font-family: PingFangSC-Regular;
      font-size: 20px;
      color: $valueColor;
      text-align: center;
      font-weight: 400;
    }
  }
}
</style>
