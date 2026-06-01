<template>
  <page-card :title="$route.meta.title" border class="g-ph-ehs-page">
    <div class="m-placeholder">页面内容待补充</div>
  </page-card>
</template>

<script>
/**
 * 平湖 EHS - 安全生产 - 相关方管理（占位页）
 */
export default {
  name: "PhEhsSafetyRelatedPartyManagement"
};
</script>

<style lang="scss" scoped>
.g-ph-ehs-page {
  .m-placeholder {
    padding: 48px 24px;
    color: #909399;
    font-size: 14px;
    text-align: center;
  }
}
</style>
