<template>
  <el-card class="m-wb-card" shadow="hover">
    <div slot="header" class="m-wb-card__header">
      <span>{{ panelTitle }}</span>
    </div>
    <el-tabs v-model="activeTab" class="m-notice-tabs">
      <el-tab-pane :label="tabTodoLabel" name="todo">
        <div class="m-notice-list">
          <div
            v-for="item in todoNotices"
            :key="item.id"
            class="m-notice-item"
            @click="handleNoticeClick(item)"
          >
            <div class="m-notice-item__title">{{ item.title }}</div>
            <div class="m-notice-item__meta">
              <el-tag size="mini" type="info">{{ item.type }}</el-tag>
              <span>{{ item.time }}</span>
            </div>
          </div>
        </div>
      </el-tab-pane>
      <el-tab-pane :label="tabWarningLabel" name="warning">
        <div class="m-notice-list">
          <div
            v-for="item in warningNotices"
            :key="item.id"
            class="m-notice-item"
            @click="handleNoticeClick(item)"
          >
            <div class="m-notice-item__title">{{ item.title }}</div>
            <div class="m-notice-item__meta">
              <el-tag size="mini" :type="getWarningTagType(item.level)">{{
                item.level
              }}</el-tag>
              <span>{{ item.time }}</span>
            </div>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
    <div class="m-group-section">
      <div class="m-group-section__title">{{ groupTitle }}</div>
      <div class="m-notice-list m-notice-list--compact">
        <div
          v-for="item in groupAnnounces"
          :key="item.id"
          class="m-notice-item"
          @click="handleNoticeClick(item)"
        >
          <div class="m-notice-item__title">{{ item.title }}</div>
          <div class="m-notice-item__meta">
            <span>{{ item.publisher }}</span>
            <span>{{ item.time }}</span>
          </div>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
import {
  TODO_NOTICES,
  WARNING_NOTICES,
  GROUP_ANNOUNCES
} from "../mock/workbench-mock";

export default {
  name: "NoticePanel",
  data() {
    return {
      activeTab: "todo",
      todoNotices: TODO_NOTICES,
      warningNotices: WARNING_NOTICES,
      groupAnnounces: GROUP_ANNOUNCES,
      panelTitle: "\u901a\u77e5\u516c\u544a",
      tabTodoLabel: "\u5f85\u529e\u901a\u77e5",
      tabWarningLabel: "\u9884\u8b66\u4fe1\u606f",
      groupTitle: "\u96c6\u56e2\u901a\u77e5\u516c\u544a"
    };
  },
  methods: {
    getWarningTagType(level) {
      const map = {
        重大: "danger",
        较大: "warning",
        一般: "warning",
        提示: "info"
      };
      return map[level] || "info";
    },
    handleNoticeClick(item) {
      this.$message.info("\u67e5\u770b\uff1a" + item.title);
    }
  }
};
</script>

<style lang="scss" scoped>
.m-wb-card {
  height: 100%;

  &__header {
    font-size: 15px;
    font-weight: 600;
    color: #303133;
  }
}

.m-notice-tabs {
  ::v-deep .el-tabs__header {
    margin-bottom: 8px;
  }
}

.m-notice-list {
  max-height: 180px;
  overflow-y: auto;

  &--compact {
    max-height: 120px;
  }
}

.m-notice-item {
  padding: 8px 0;
  border-bottom: 1px solid #ebeef5;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #f5f7fa;
  }

  &__title {
    font-size: 13px;
    color: #303133;
    line-height: 1.4;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  &__meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 6px;
    font-size: 12px;
    color: #909399;
  }
}

.m-group-section {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #ebeef5;

  &__title {
    margin-bottom: 8px;
    font-size: 13px;
    font-weight: 600;
    color: #606266;
  }
}
</style>
