<template>
  <div class="m-wb-header">
    <div class="m-wb-header__greet">
      <div class="m-wb-header__avatar">
        <i class="el-icon-user-solid" />
      </div>
      <div class="m-wb-header__text">
        <div class="m-wb-header__title">{{ cpGreetTitle }}</div>
        <div class="m-wb-header__sub">{{ subTitle }}</div>
      </div>
    </div>
    <div class="m-wb-header__stats">
      <div
        v-for="item in stats"
        :key="item.key"
        class="m-wb-stat-card"
        :style="{ background: item.bg }"
      >
        <div class="m-wb-stat-card__icon" :style="{ color: item.color }">
          <i :class="item.icon" />
        </div>
        <div class="m-wb-stat-card__body">
          <div class="m-wb-stat-card__label">{{ item.label }}</div>
          <div class="m-wb-stat-card__value" :style="{ color: item.color }">
            {{ item.value }}
          </div>
        </div>
        <span v-if="item.unread" class="m-wb-stat-card__badge"
          >{{ unreadLabel }} {{ item.unread }}</span
        >
      </div>
    </div>
  </div>
</template>

<script>
import { HEADER_STATS } from "../mock/workbench-mock";

export default {
  name: "WorkbenchHeader",
  props: {
    userName: { type: String, default: "\u7ba1\u7406\u5458" }
  },
  data() {
    return {
      subTitle:
        "\u6b22\u8fce\u4f7f\u7528\u5b89\u5168\u751f\u4ea7\u7ba1\u7406\u7cfb\u7edf\u5de5\u4f5c\u53f0",
      unreadLabel: "\u672a\u8bfb"
    };
  },
  computed: {
    stats() {
      return HEADER_STATS;
    },
    greetText() {
      const h = new Date().getHours();
      if (h < 12) return "\u4e0a\u5348\u597d";
      if (h < 18) return "\u4e0b\u5348\u597d";
      return "\u665a\u4e0a\u597d";
    },
    cpGreetTitle() {
      return this.greetText + "\uff0c" + this.userName;
    }
  }
};
</script>

<style lang="scss" scoped>
.m-wb-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  margin-bottom: 16px;
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  &__greet {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  &__avatar {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
    border-radius: 50%;
    color: #fff;
    font-size: 24px;
  }
  &__title {
    font-size: 18px;
    font-weight: 600;
    color: #303133;
  }
  &__sub {
    margin-top: 4px;
    font-size: 13px;
    color: #909399;
  }
  &__stats {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }
}
.m-wb-stat-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 140px;
  padding: 12px 16px;
  border-radius: 4px;
  &__icon {
    font-size: 28px;
  }
  &__label {
    font-size: 12px;
    color: #606266;
  }
  &__value {
    font-size: 22px;
    font-weight: 700;
    line-height: 1.2;
  }
  &__badge {
    position: absolute;
    top: 6px;
    right: 8px;
    font-size: 10px;
    color: #909399;
  }
}
</style>
