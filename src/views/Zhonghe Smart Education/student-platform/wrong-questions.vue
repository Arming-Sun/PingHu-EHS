<template>
  <page-card :title="$route.meta.title" border>
    <div class="wrong-questions-page">
      <el-empty description="错题库功能开发中" />
    </div>
  </page-card>
</template>

<script>
export default {
  name: "WrongQuestions"
};
</script>
