<template>
  <page-card :title="$route.meta.title" border>
    <div class="question-bank-page">
      <el-empty description="题库练习功能开发中" />
    </div>
  </page-card>
</template>

<script>
export default {
  name: "QuestionBank"
};
</script>
