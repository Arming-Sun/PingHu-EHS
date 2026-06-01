<template>
  <div class="page-head">
    {{ $route.meta.title }}
    <slot></slot>
  </div>
</template>
<style lang="scss" scoped>
.page-head {
  width: 100%;
  padding: 0px 20px;
  height: 50px;
  line-height: 50px;
  color: var(--mainTextColor);
  font-size: 14px;
  font-weight: bold;
  background-color: #fff;
  margin-bottom: 10px;
  box-sizing: border-box;
}
</style>
