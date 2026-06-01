<template>
  <page-card :title="$route.meta.title" class="safety-workbench-page">
    <workbench-header />
    <div class="m-wb-main">
      <div class="m-wb-main__left">
        <notice-panel />
      </div>
      <div class="m-wb-main__center">
        <todo-center />
      </div>
      <div class="m-wb-main__right">
        <message-center />
        <quick-entry class="m-wb-main__quick" />
      </div>
    </div>
    <data-dashboard />
  </page-card>
</template>

<script>
import WorkbenchHeader from "./components/WorkbenchHeader.vue";
import NoticePanel from "./components/NoticePanel.vue";
import TodoCenter from "./components/TodoCenter.vue";
import MessageCenter from "./components/MessageCenter.vue";
import QuickEntry from "./components/QuickEntry.vue";
import DataDashboard from "./components/DataDashboard.vue";

export default {
  name: "PhEhsSafetyWorkbench",
  components: {
    WorkbenchHeader,
    NoticePanel,
    TodoCenter,
    MessageCenter,
    QuickEntry,
    DataDashboard
  }
};
</script>

<style lang="scss" scoped>
.safety-workbench-page {
  ::v-deep .page-card__content {
    padding: 16px;
    background: #f0f2f5;
  }
}

.m-wb-main {
  display: flex;
  gap: 16px;
  align-items: stretch;

  &__left {
    width: 300px;
    flex-shrink: 0;
  }

  &__center {
    flex: 1;
    min-width: 0;
  }

  &__right {
    width: 320px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__quick {
    flex: 1;
  }
}

::v-deep .m-wb-card {
  .el-card__body {
    padding: 12px 16px;
  }
}
</style>
