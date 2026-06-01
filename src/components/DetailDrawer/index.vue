<template>
  <el-drawer
    :title="title"
    :visible.sync="visibleSync"
    :direction="direction"
    :size="size"
    :append-to-body="true"
    :destroy-on-close="true"
    :before-close="beforeClose"
  >
    <div class="detail-drawer-content">
      <slot></slot>
    </div>
  </el-drawer>
</template>

<script>
export default {
  name: "DetailDrawer",
  props: {
    // 抽屉标题
    title: {
      type: String,
      default: "详情"
    },
    // 是否显示抽屉
    visible: {
      type: Boolean,
      default: false
    },
    // 抽屉方向
    direction: {
      type: String,
      default: "rtl",
      validator: value => ["rtl", "ltr", "ttb", "btt"].includes(value)
    },
    // 抽屉尺寸
    size: {
      type: String,
      default: "30%"
    }
  },
  computed: {
    visibleSync: {
      get() {
        return this.visible;
      },
      set(val) {
        this.$emit("update:visible", val);
      }
    }
  },
  methods: {
    // 关闭前的回调
    beforeClose(done) {
      this.$emit("before-close");
      done();
    }
  }
};
</script>

<style lang="scss" scoped>
.detail-drawer-content {
  padding: 20px;
  box-sizing: border-box;
  height: 100%;
  overflow-y: auto;
}
</style>
