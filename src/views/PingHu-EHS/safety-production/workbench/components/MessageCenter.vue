<template>
  <el-card class="m-wb-card" shadow="hover">
    <div slot="header" class="m-wb-card__header">
      <span>消息中心</span>
      <el-button type="text" size="small">更多</el-button>
    </div>
    <div class="m-message-list">
      <div
        v-for="item in messages"
        :key="item.id"
        class="m-message-item"
        @click="handleMessageClick(item)"
      >
        <div class="m-message-item__icon" :style="{ color: item.color }">
          <i :class="item.icon" />
        </div>
        <div class="m-message-item__body">
          <div class="m-message-item__content">{{ item.content }}</div>
          <div class="m-message-item__time">{{ item.time }}</div>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
import { MESSAGE_LIST } from "../mock/workbench-mock";

export default {
  name: "MessageCenter",
  data() {
    return {
      messages: MESSAGE_LIST
    };
  },
  methods: {
    handleMessageClick(item) {
      this.$message.info(item.content);
    }
  }
};
</script>

<style lang="scss" scoped>
.m-wb-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 600;
}

.m-message-list {
  max-height: 220px;
  overflow-y: auto;
}

.m-message-item {
  display: flex;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #ebeef5;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #f5f7fa;
  }

  &__icon {
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f5f7fa;
    border-radius: 50%;
    font-size: 16px;
  }

  &__content {
    font-size: 13px;
    color: #303133;
    line-height: 1.4;
  }

  &__time {
    margin-top: 4px;
    font-size: 11px;
    color: #909399;
  }
}
</style>
