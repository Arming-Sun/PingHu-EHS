<template>
  <page-card :title="$route.meta.title" border>
    <div class="exam-paper-library-page">
      <el-empty description="试卷库管理功能开发中" />
    </div>
  </page-card>
</template>

<script>
export default {
  name: "ExamPaperLibrary"
};
</script>
