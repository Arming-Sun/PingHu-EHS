<template>
  <page-card :title="$route.meta.title" border>
    <div class="courseware-library-page">
      <el-empty description="课件库功能开发中" />
    </div>
  </page-card>
</template>

<script>
export default {
  name: "CoursewareLibrary"
};
</script>
