<template>
  <div class="form-box">
    <div v-if="title" class="header">
      <div class="title">
        {{ title }}
        <i v-if="isPermissions" class="required"></i>
      </div>
      <slot name="subTitle" />
    </div>
    <div class="content">
      <slot />
    </div>
  </div>
</template>
<script>
export default {
  props: {
    title: {},
    isPermissions: {
      type: Boolean,
      default: false
    }
  },

  data() {
    return {};
  },

  mounted() {},

  methods: {}
};
</script>
<style lang="scss" scoped>
@mixin form-box {
  border: 1px solid var(--border2Color);
  & + .form-box {
    margin-top: 20px;
  }
  > .header {
    background: #fafafa;
    border-bottom: 1px solid var(--border2Color);
    height: 40px;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .title {
      font-size: 12px;
      color: var(--contentTextColor);
      font-weight: bold;
    }
  }
  > .content {
    padding: 20px;
  }
}
.form-box {
  @include form-box;
}
</style>
