<template>
  <div class="m-ticket-base-info">
    <div
      v-for="field in fields"
      :key="field.prop"
      class="m-ticket-base-info__row"
    >
      <span class="m-ticket-base-info__label">{{ field.label }}</span>
      <span class="m-ticket-base-info__value">{{
        formatValue(field.prop)
      }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "MobileTicketBaseInfo",
  props: {
    /** 作业票数据 */
    data: {
      type: Object,
      default: () => ({})
    },
    /** 展示字段配置 */
    fields: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    /**
     * 格式化展示值
     * @param {string} prop - 字段名
     */
    formatValue(prop) {
      const val = this.data[prop];
      if (val === null || val === undefined || val === "") {
        return "—";
      }
      return val;
    }
  }
};
</script>

<style lang="scss" scoped>
.m-ticket-base-info {
  padding: 4px 16px 12px;
  background: #fff;
  border-radius: 8px;

  &__row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #f0f2f5;
    font-size: 14px;
    line-height: 1.5;

    &:last-child {
      border-bottom: none;
    }
  }

  &__label {
    flex-shrink: 0;
    max-width: 38%;
    color: #909399;
    padding-right: 12px;
  }

  &__value {
    flex: 1;
    color: #303133;
    text-align: right;
    word-break: break-all;
  }
}
</style>
