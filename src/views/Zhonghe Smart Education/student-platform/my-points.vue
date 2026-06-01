<template>
  <page-card :title="$route.meta.title" border>
    <div class="my-points-page">
      <el-empty description="我的积分功能开发中" />
    </div>
  </page-card>
</template>

<script>
export default {
  name: "MyPoints"
};
</script>
