<template>
  <page-card :title="$route.meta.title" border class="emergency-dashboard-page">
    <el-alert
      title="应急大屏已在新的浏览器标签中打开（若未打开请检查浏览器弹窗拦截）。"
      type="info"
      :closable="false"
      show-icon
    />
    <div class="emergency-dashboard-page__actions">
      <el-button type="primary" @click="openFullScreen">
        打开应急大屏
      </el-button>
    </div>
  </page-card>
</template>

<script>
export default {
  name: "EmergencyDashboardPage",
  mounted() {
    this.openFullScreen();
  },
  methods: {
    /**
     * 在新标签打开无 Layout 的应急大屏页
     */
    openFullScreen() {
      const url = this.$router.resolve({
        name: "EmergencyScreenStandalone"
      }).href;
      window.open(url, "_blank");
    }
  }
};
</script>

<style lang="scss" scoped>
.emergency-dashboard-page {
  ::v-deep .page-card__content {
    padding: 20px;
  }
}

.emergency-dashboard-page__actions {
  margin-top: 16px;
}
</style>
