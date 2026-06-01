<template>
  <div class="live-course-page">
    <div class="page-title">直播课</div>
    <!-- 顶部 Banner -->
    <div class="top-banner">
      <img
        src="/众和培训平台视图文件/ZHlogo.jpg"
        alt="人和家和幸福众和"
        class="banner-img"
      />
    </div>
    <el-empty description="直播课功能开发中" />
  </div>
</template>

<script>
export default {
  name: "LiveCourse"
};
</script>

<style lang="scss" scoped>
.live-course-page {
  padding: 24px;
  background: #f5f7fa;
  min-height: calc(100vh - 60px);

  .page-title {
    font-size: 24px;
    font-weight: 600;
    color: #333;
    margin-bottom: 24px;
  }

  .top-banner {
    position: relative;
    width: 100%;
    height: 180px;
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 24px;
    background: #e4e7ed;

    .banner-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
}
</style>
