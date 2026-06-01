<template>
  <page-card :title="$route.meta.title" border>
    <div class="messages-page">
      <el-empty description="消息中心功能开发中" />
    </div>
  </page-card>
</template>

<script>
export default {
  name: "Messages"
};
</script>
