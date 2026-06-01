<template>
  <div class="person-tag">
    <div v-for="(i, idx) in persons" :key="idx" class="item">
      <i class="iconfont" :class="getIconByType(i[props.type])"></i>
      <p>{{ i[props.name] }}</p>
      <i
        v-if="isShowDel(i)"
        class="iconfont iconguanbi"
        @click="deletePerson(idx)"
      ></i>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    value: {
      type: Array,
      default: () => []
    },
    disabled: {
      type: Boolean,
      default: true
    },
    fromGroup: {
      // 是否来源保养集团基础设置
      type: Boolean,
      default: false
    },
    props: {
      type: Object,
      default: () => ({
        type: "type",
        code: "code",
        name: "name"
      })
    }
  },
  data() {
    return {};
  },
  computed: {
    persons: {
      get: function() {
        console.log(this.value);
        return this.value;
      },
      set: function(val) {
        this.$emit("input", val);
      }
    }
  },
  methods: {
    isShowDel(row) {
      // 保养集团不可编辑
      if (row.fromBloc && row.fromBloc === 1 && this.fromGroup) {
        return false;
      }
      // if (row.fromBloc && row.fromBloc === 1 && !this.fromGroup) {
      // 	return false;
      // }
      // 保养计划位集团时，不可编辑删除
      if (this.disabled) {
        return true;
      }
      return false;
    },
    // 删除选择人员
    deletePerson(idx) {
      this.persons.splice(idx, 1);
    },
    // 选择人员icon图标
    getIconByType(type) {
      switch (type) {
        case 0:
          return "icongeren";
        case 1:
          return "iconjiaose";
        case 2:
          return "iconbumen";
        case 3:
          return "icongangwei";
        case 4:
          return "iconshebeirenyuan";
        default:
          return "";
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.person-tag {
  display: flex;
  flex-wrap: wrap;
  .item {
    padding: 0 8px;
    font-size: 12px;
    height: 24px;
    color: var(--contentTextColor);
    background: #fafafa;
    border: 1px solid var(--border1Color);
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    &:not(:last-child) {
      margin-right: 8px;
    }
    i {
      font-size: 12px;
      color: var(--contentTextColor);
      &:first-child {
        margin-right: 4px;
      }
      &:last-child {
        transform: scale(0.75);
        margin-left: 4px;
        cursor: pointer;
      }
    }
  }
}
</style>
