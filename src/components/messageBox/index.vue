<template>
  <el-dialog
    :title="dialog.title"
    :visible.sync="dialog.visible"
    :append-to-body="true"
    width="500px"
    :close-on-click-modal="closeOnClickModal"
  >
    <div class="message">
      <em class="el-message-box__status el-icon-warning"></em>
      提示：文件
      <span v-if="dialog.type === 'download'">生成中</span>
      <span v-else>上传中</span>
      ，您可稍后通过右上角
      <span class="download">
        <svg-icon class="m-app-bell" name="file" />
      </span>
      <span v-if="dialog.type === 'download'">进行下载</span>
      <span v-else>查看</span>
      ，或立即
      <el-button type="text" @click="goDownload">查看详情</el-button>
    </div>

    <template #footer>
      <el-button @click="close">知道了</el-button>
    </template>
  </el-dialog>
</template>

<script>
import website from "@/config/website";
export default {
  data() {
    return {
      dialog: {
        visible: false,
        title: "提示",
        type: "download"
      },
      closeOnClickModal: false
    };
  },
  computed: {
    dialogVisible: {
      get: function() {
        return this.dialog.visible;
      },
      set: function(val) {
        this.$emit("update:visible", val);
      }
    },
    isShowDialog() {
      return this.$store?.getters?.isShowDialog;
    },
    path() {
      return this.$route?.path;
    }
  },
  watch: {
    dialogVisible(val) {
      if (val) {
        this.saveDialog(this);
      } else {
        this.spliceDialog(this);
      }
      // 前面的判断逻辑兼容空间的项目
      if (
        (window.$webMessage &&
          window.$webMessage.targetOrigin !== window.location.origin) ||
        window.__IFRAME_APP__ === "__IFRAME_APP__"
      ) {
        setTimeout(() => {
          // 弹窗套弹窗有多个遮罩层,所有遮罩层都关闭,父应用的遮罩层才关
          this.modal = document.getElementsByClassName("v-modal-leave").length;
          this.modal > 0 && this.$store.commit("app/SHOW_DIALOG", true);
          this.$webMessage.postMessage({
            data: {
              show: val ? val : this.dialogList.length,
              modal: this.modal,
              closeOnClickModal: this.closeOnClickModal,
              dialogId: this._uid,
              currentVisible: this.dialog.visible
            },
            callback: "closeDialog"
          });
        });
      }
    },
    isShowDialog(val) {
      this.dialogList.forEach((item, index) => {
        if (item._uid === val) {
          item.dialogVisible = false;
        }
      });
    },
    path() {
      this.hideDialog();
    }
  },
  beforeDestroy() {
    this.hideDialog();
  },
  mounted() {
    // 防止用户打开弹窗之后直接刷新，所以在挂载的时候清空打开的弹窗列表
    this.dialogList = [];
    sessionStorage.setItem("dialogList", JSON.stringify(this.dialogList));
  },

  methods: {
    hideDialog() {
      this.dialogList = [];
      sessionStorage.setItem("dialogList", JSON.stringify(this.dialogList));
      try {
        if (
          (window.$webMessage &&
            window.$webMessage.targetOrigin !== window.location.origin) ||
          window.__IFRAME_APP__ === "__IFRAME_APP__"
        ) {
          this.dialogVisible = false;
          this.$webMessage.postMessage({
            data: {
              show: false,
              modal: this.modal,
              closeOnClickModal: this.closeOnClickModal,
              dialogId: this._uid,
              currentVisible: this.dialog.visible
            },
            callback: "closeDialog"
          });
        }
      } catch (error) {
        console.log(555555, error);
      }
    },
    saveDialog(dialog) {
      this.dialogList = sessionStorage.getItem("dialogList")
        ? JSON.parse(sessionStorage.getItem("dialogList"))
        : [];
      this.dialogList.push({
        _uid: dialog._uid
      });
      sessionStorage.setItem("dialogList", JSON.stringify(this.dialogList));
    },
    spliceDialog(dialog) {
      this.dialogList.forEach((item, index) => {
        if (item._uid === dialog._uid) {
          this.dialogList.splice(index, 1);
        }
      });
      sessionStorage.setItem("dialogList", JSON.stringify(this.dialogList));
    },
    openDialog() {
      this.dialog.visible = true;
    },
    goDownload() {
      this.dialog.visible = false;
      this.hideDialog();
      console.log(this.dialogList);
      if (window.__IFRAME_APP__ == "__IFRAME_APP__") {
        website.$webMessage &&
          website.$webMessage.postMessage({
            data: {
              path: "/download",
              query: { type: this.dialog.type }
            },
            callback: "jumpPortal"
          });
      }
    },
    close() {
      this.dialog.visible = false;
      this.hideDialog();
    }
  }
};
</script>

<style lang="scss" scoped>
.message {
  padding-left: 40px;
  font-size: 12px;
  line-height: 22px;
  position: relative;
}
.download {
  color: var(--bisicColor);
  margin: 0 5px;
}
.el-message-box__status {
  margin-top: -2px;
  left: 0;
}
</style>
