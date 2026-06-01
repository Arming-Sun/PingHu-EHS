<template>
  <el-tooltip :placement="placement" :disabled="isDisabled" :effect="effect">
    <div class="over-flow" @mouseover="onMouseOver(refName)">
      <span :ref="refName">
        <slot>{{ content }}</slot>
      </span>
    </div>
    <div slot="content">
      <slot>{{ content }}</slot>
    </div>
  </el-tooltip>
</template>

<script>
export default {
  name: "Tooltip",
  props: {
    refName: {
      type: String,
      default: "content"
    },
    content: {
      type: String,
      default: ""
    },
    placement: {
      type: String,
      default: "top-start"
    },
    effect: {
      type: String,
      default: "dark"
    }
  },
  data() {
    return {
      isDisabled: false // tooltip是否可见
    };
  },
  methods: {
    // 判断是否开启tooltip功能
    onMouseOver(name) {
      const $refName = this.$refs[name],
        contentWidth = $refName.offsetWidth,
        parentWidth = $refName.parentNode.offsetWidth;
      this.isDisabled = contentWidth <= parentWidth;
    }
  }
};
</script>

<style lang="scss" scoped>
.over-flow {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  & > span {
    white-space: nowrap;
    & ::v-deep > * {
      display: inline;
    }
  }
}
</style>
