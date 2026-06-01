<template>
  <el-drawer
    class="space-drawer"
    :class="{ 'has-footer': $slots.footer }"
    :title="title"
    :size="size"
    :visible.sync="drawerVisible"
    :direction="direction"
    :before-close="close"
    :destroy-on-close="destroyOnClose"
    :modal="modal"
    :modal-append-to-body="modalAppendToBody"
    :wrapper-closable="wrapperClosable"
    :close-on-press-escape="closeOnPressEscape"
  >
    <div class="el-drawer__body-content">
      <slot></slot>
    </div>
    <div v-if="$slots.footer" class="el-drawer__footer">
      <slot name="footer"></slot>
    </div>
  </el-drawer>
</template>

<script>
export default {
  props: {
    title: {
      // 标题
      type: String,
      default: "提示"
    },
    visible: {
      // 显示与隐藏
      type: Boolean,
      default: false
    },
    modal: {
      // 是否需要遮罩层
      type: Boolean,
      default: true
    },
    direction: {
      // Drawer 打开的方向
      type: String, // rtl / ltr / ttb / btt
      default: "rtl"
    },
    size: {
      // Drawer 窗体的大小, 当使用 number 类型时, 以像素为单位, 当使用 string 类型时, 请传入 'x%', 否则便会以 number 类型解释
      type: [String, Number],
      default: "30%"
    },
    modalAppendToBody: {
      // 遮罩层是否插入至 body 元素上，若为 false，则遮罩层会插入至 Drawer 的父元素上
      type: Boolean,
      default: true
    },
    wrapperClosable: {
      // 是否点击modal层关闭弹窗
      type: Boolean,
      default: true
    },
    closeOnPressEscape: {
      // 是否键入ESC关闭弹窗
      type: Boolean,
      default: true
    },
    destroyOnClose: {
      // 关闭时销毁 Dialog 中的元素
      type: Boolean,
      default: true
    },
    beforeClose: {
      // 关闭弹窗时的回调
      type: Function,
      default: null
    },
    submitText: {
      // 底部确认按钮文本
      type: String,
      default: "确认"
    },
    cancelText: {
      // 底部取消按钮文本
      type: String,
      default: "取消"
    },
    submit: {
      // 底部确认方法
      type: Function,
      default: null
    },
    cancel: {
      // 底部取消方法
      type: Function,
      default: null
    }
  },
  data() {
    return {};
  },
  computed: {
    drawerVisible: {
      get: function() {
        return this.visible;
      },
      set: function(val) {
        this.$emit("update:visible", val);
      }
    },
    isShowDialog() {
      return this.$store?.getters?.isShowDialog;
    }
  },
  watch: {
    drawerVisible(val) {
      // 前面的判断逻辑兼容空间的项目
      if (
        (window.$webMessage &&
          window.$webMessage.targetOrigin !== window.location.origin) ||
        window.__IFRAME_APP__ === "__IFRAME_APP__"
      ) {
        this.$webMessage.postMessage({
          data: {
            show: val,
            closeOnClickModal: this.closeOnClickModal
          },
          callback: "closeDialog"
        });
      }
    },
    isShowDialog(val) {
      this.dialogVisible = false;
      setTimeout(() => {
        this.$store.commit("app/SHOW_DIALOG", true);
      }, 300);
    }
  },
  methods: {
    close(done) {
      if (this.beforeClose) {
        this.beforeClose();
      }
      done();
    }
  }
};
</script>

<style lang="scss" scoped>
.space-drawer ::v-deep {
  .el-drawer__header {
    padding: 14px 20px;
    background-color: #fafafa;
    margin: 0;
    > span {
      font-size: 14px;
      line-height: 22px;
      color: var(--mainTextColor);
      font-weight: bold;
    }
    .el-drawer__close-btn {
      height: 22px;
      padding: 0;
      &:hover .el-icon-close {
        color: var(--bisicColor);
      }
      .el-icon-close {
        font-size: 14px;
        line-height: 22px;
      }
    }
  }
  .el-drawer__body {
    position: relative;
    .el-drawer__body-content {
      position: relative;
      overflow: auto;
      height: calc(100vh - 100px);
      padding: 20px;
    }
  }
  .el-dialog__footer {
    padding: 10px 20px;
    box-shadow: 0 -1px 2px 0 rgba(0, 0, 0, 0.06);
  }
}
.space-drawer.has-footer ::v-deep {
  .el-drawer__body {
    .el-drawer__footer {
      position: absolute;
      width: 100%;
      padding: 0 20px;
      height: 50px;
      box-shadow: 0 -1px 2px 0 rgba(0, 0, 0, 0.06);
      display: flex;
      justify-content: flex-end;
      align-items: center;
      .control {
        margin-left: auto;
      }
    }
  }
}
</style>
