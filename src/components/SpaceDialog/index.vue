<template>
  <el-dialog
    :title="title"
    :visible.sync="visibleSync"
    :width="width"
    :fullscreen="fullscreen"
    :top="top"
    :append-to-body="appendToBody"
    :close-on-click-modal="closeOnClickModal"
    :before-close="handleClose"
    :destroy-on-close="true"
    custom-class="space-dialog"
  >
    <slot></slot>
    <div v-if="!noFooter" slot="footer" class="dialog-footer">
      <el-button @click="handleCancel">{{ cancelButtonText }}</el-button>
      <el-button
        type="primary"
        :loading="confirmLoading"
        @click="handleConfirm"
      >
        {{ confirmButtonText }}
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: "SpaceDialog",
  props: {
    // 弹窗标题
    title: {
      type: String,
      default: "提示"
    },
    // 是否显示弹窗
    visible: {
      type: Boolean,
      default: false
    },
    // 弹窗宽度
    width: {
      type: String,
      default: "50%"
    },
    // 是否全屏
    fullscreen: {
      type: Boolean,
      default: false
    },
    // 距离顶部距离
    top: {
      type: String,
      default: "15vh"
    },
    // 是否插入到body
    appendToBody: {
      type: Boolean,
      default: false
    },
    // 是否可以点击遮罩关闭
    closeOnClickModal: {
      type: Boolean,
      default: true
    },
    // 确认按钮文字
    confirmButtonText: {
      type: String,
      default: "确认"
    },
    // 取消按钮文字
    cancelButtonText: {
      type: String,
      default: "取消"
    },
    // 确认按钮加载状态
    confirmLoading: {
      type: Boolean,
      default: false
    },
    // 不显示底部按钮
    noFooter: {
      type: Boolean,
      default: false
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
    // 处理取消
    handleCancel() {
      this.$emit("cancel");
      this.visibleSync = false;
    },
    // 处理确认
    handleConfirm() {
      this.$emit("confirm");
    },
    // 关闭前的回调
    handleClose(done) {
      this.$emit("before-close");
      if (this.closeOnClickModal) {
        this.visibleSync = false;
      }
      done();
    }
  }
};
</script>

<style lang="scss">
.space-dialog {
  .el-dialog__body {
    padding: 20px;
    max-height: calc(80vh - 120px);
    overflow-y: auto;
  }

  .dialog-footer {
    text-align: right;
  }
}
</style>
