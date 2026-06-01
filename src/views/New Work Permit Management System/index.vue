<template>
  <page-card :title="$route.meta.title" border class="new-work-permit-page">
    <div class="page-placeholder">
      <p class="placeholder-text">新作业票管理模块</p>
      <p class="placeholder-desc">功能开发中，敬请期待...</p>
    </div>
  </page-card>
</template>

<script>
export default {
  name: "NewWorkPermitManagement",
  data() {
    return {};
  }
};
</script>

<style lang="scss" scoped>
.new-work-permit-page {
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }
  }
}

.page-placeholder {
  min-height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;

  .placeholder-text {
    font-size: 18px;
    margin-bottom: 12px;
    color: #606266;
  }

  .placeholder-desc {
    font-size: 14px;
  }
}
</style>
