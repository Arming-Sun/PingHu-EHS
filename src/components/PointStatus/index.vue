<template>
  <div class="point-box">
    <div class="icon" :class="{ red, green }"></div>
    <div class="text">{{ text || "-" }}</div>
  </div>
</template>

<script>
export default {
  props: {
    text: String,
    red: Boolean,
    green: Boolean
  }
};
</script>

<style lang="scss" scoped>
.point-box {
  display: flex;
  align-items: center;
  .icon {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-right: 5px;
    background: gray;
  }
  .text {
    font-size: 12px;
    color: var(--contentTextColor);
  }
  .red {
    background: #ff3338;
  }
  .green {
    background: #15af15;
  }
}
</style>
