<template>
  <!-- 自定义确认弹窗样式 -->
  <el-dialog
    v-if="isShow"
    :width="content.width"
    :title="content.title"
    :visible.sync="content.show"
    :before-close="close"
  >
    <i :class="'icon el-icon-' + content.type + ' ' + content.type" />
    <span>{{ content.message }}</span>
    <div slot="footer" class="dialog-footer">
      <el-button
        v-if="content.confirmShow"
        :type="content.confirmBtnType"
        @click="ok"
      >
        {{ content.confirmText }}
      </el-button>

      <el-button
        v-if="content.cancelShow"
        :type="content.cancelBtnType"
        @click="close"
      >
        {{ content.cancelText }}
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: "Confirm",
  data() {
    return {
      // 弹窗内容
      isShow: true,
      content: {
        width: "440px",
        title: "提示",
        message: "确定要删除该数据吗？",
        cancelText: "取 消",
        confirmText: "确 定",
        confirmShow: true,
        cancelShow: true,
        cancelBtnType: "",
        confirmBtnType: "primary",
        type: "warning",
        show: false
      }
    };
  },
  methods: {
    close() {},
    ok() {}
  }
};
</script>

<style lang="scss" scoped>
@import "@/style/config.scss";
::v-deep {
  .el-dialog__header {
    padding: 13px 20px !important;
    background: #fafafa;
    .el-dialog__title {
      font-family: PingFangSC-Medium !important;
      font-size: 14px !important;
      color: var(--mainTextColor) !important;
      line-height: 24px !important;
    }
    .el-dialog__headerbtn {
      top: 14px;
    }
  }
  .el-dialog__body {
    padding: 30px 20px 40px 20px !important;
    display: flex;
    align-items: center;
    .icon {
      font-size: 18px;
    }
    .warning {
      color: $warning;
    }
    .danger {
      color: $danger;
    }
    .success {
      color: $success;
    }
    .info {
      color: $Offline;
    }
    span {
      padding-left: 10px;
      font-family: PingFangSC-Regular !important;
      font-size: 12px !important;
      color: var(--contentTextColor) !important;
      line-height: 20px !important;
    }
  }
  .el-dialog__footer {
    padding: 10px 20px !important;
    box-shadow: 0px -1px 2px 0px rgb(0 0 0 / 6%);
  }
}
</style>
