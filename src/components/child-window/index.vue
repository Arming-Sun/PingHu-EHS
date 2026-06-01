<template>
  <div class="g-child-window">
    <iframe
      v-if="origin"
      ref="childWindow"
      class="WebIframe"
      :src="fullPath"
      :width="width"
      :height="height"
      :name="name"
      noresize
      title=""
    ></iframe>
  </div>
</template>
<script>
import website from "@libs/config/website";
import WebMessage from "@libs/utils/webMessaging";
import qs from "qs";
export default {
  name: "ChildWindow",
  props: {
    // 内嵌框架域名
    origin: {
      type: String,
      default: ""
    },
    width: {
      type: String,
      default: "100%"
    },
    height: {
      type: String,
      default: "100%"
    },
    // 内嵌框架的 URL 的路径部分
    pathName: {
      type: String,
      default: ""
    },
    // 内嵌框架的URL查询参数
    search: {
      type: Object,
      default() {
        return {};
      }
    },
    // iframe 框架名
    name: {
      type: String,
      require: true
    },
    // 通过postMessage通信的参数
    childProps: {
      type: Object,
      default() {
        return {};
      }
    },
    // 内嵌 iframe 页面请求前的回调
    beforeRequest: {
      type: Function,
      default: () => null
    },
    // 内嵌 iframe 页面请求结束的回调
    afterRequest: {
      type: Function,
      default: () => null
    }
  },
  inject: {
    phone: {
      default: () => ""
    }
  },
  data() {
    return {
      childWindow: null,
      token: website.auth.getToken(),
      webMessage: null,
      connectNum: 0,
      timeout: 300 // 300ms 未收到响应，重新发送消息
    };
  },
  computed: {
    // 项目id
    projectCode() {
      return this.$store.state.phoneBar?.callAuth?.projectCode;
    },
    // 租户Id
    tenantId() {
      return this.$store.state?.user?.userInfo?.tenementCode;
    },
    // appType 应用类型  预留参数
    appType() {
      return "park";
    },
    // 用户组织、部门Id  预留参数
    curOrgId() {
      return this.projectCode;
    },
    // spaas 应用类型（spaas系统 数据隔离使用） 预留参数
    appId_key() {
      return "G001";
    },
    // fullPath 内嵌iframe页面 路径
    // fullPath 必须带上  origin 两个URL查询参数，其他参数尽量通过 postMessage 通信
    fullPath() {
      let phone = "";
      if (this.phone) {
        phone = this.phone();
      }
      let search = qs.stringify({
        ...this.search,
        phone,
        projectCode: this.$store.state.phoneBar?.callAuth?.projectCode
      });
      let pathName = this.pathName;
      let childLocalhost;
      if (window.GLOBAL.authenFlag && window.GLOBAL.authenFlag == "1") {
        childLocalhost = `${this.origin}${pathName}?`;
      } else {
        childLocalhost = `${
          this.origin
        }${pathName}?accessToken=${this.token.replace("bearer;", "")}`;
      }
      if (search) {
        if (search.match("accessToken")) {
          childLocalhost = `${this.origin}${pathName}?${search}`;
        } else {
          childLocalhost = `${childLocalhost}&${search}`;
        }
      }
      return (
        childLocalhost + "&originAppType=callCenter&origin=" + location.origin
      );
    }
  },
  watch: {
    fullPath() {
      this.postMessage();
    }
  },
  beforeDestroy() {
    this.webMessage.removeMessageListener();
  },
  mounted() {
    this.childWindow = this.$refs.childWindow.contentWindow;
    this.initWebMessage(); // 发起连接
  },
  methods: {
    initWebMessage() {
      this.webMessage = new WebMessage({
        contentWindow: this.childWindow,
        origin: this.origin,
        onMessage: this.onMessage,
        successCallback: this.successCallback
      });
    },
    onMessage(data) {
      this.childWindowChange(data);
      this.$emit("goBack", data);
    },
    successCallback() {
      let phone = "";
      if (this.phone) {
        phone = this.phone();
      }
      this.webMessage.postMessage({
        data: {
          ...this.$store.state.app.windowMessage.data, //iframe 第二层要把门户给的数据 给带第二层iframe
          extendProps: JSON.stringify({
            userInfo: {
              phone: phone || "",
              projectCode: this.$store.state.phoneBar?.callAuth?.projectCode
            }
          }),
          token: this.token.replace("bearer;", ""),
          theme: "default",
          appId_key: this.appId_key,
          projectCode: this.$store.state.phoneBar?.callAuth?.projectCode,
          tenantId: this.tenantId,
          appType: "park",
          curOrgId: this.$store.state.phoneBar?.callAuth?.projectCode,
          parkId: this.$store.state.phoneBar?.callAuth?.projectCode,
          ...this.search,
          ...this.childProps,
          signature: website.storage.getItem("signature"), // 应用信息
          privilegeList: { privilegeList: [] } //适配工单跳转
        },
        fullPath: this.fullPath
      });
    },
    postMessage(data) {
      this.webMessage.postMessage({ data });
    },
    childWindowChange(data) {
      let callback = [];
      if (data.callback) {
        callback = data.callback.split(",");
        callback.forEach(item => {
          let vmFun = this[item.trim()];
          vmFun && vmFun(data.data);
        });
      }
      data.message && this.$message(data.message);
    },
    logout(data) {
      if (window.__IFRAME_APP__ == "__IFRAME_APP__") {
        website.$webMessage &&
          website.$webMessage.postMessage({
            data: {},
            callback: "logout"
          });
      } else {
        this.$store.dispatch("user/logout", data);
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.g-child-window {
  width: 100%;
  height: calc(100% - 70px);
  overflow: hidden;
}
</style>
