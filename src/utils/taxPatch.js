import Vue from "vue";
import webMessaging from "@/plugins/libs/utils/webMessaging";
import qs from "qs";
import * as utils from "@/plugins/libs/utils/utils";
import website from "@/plugins/libs/config/website";

export const taxPatch = async (store, initFn, instance) => {
  const urlInfo = utils.getUrlInfo(window.location.href);
  const urlHash = urlInfo.hash;
  let param = {};
  // if (urlHash) {
  // 	let index = urlHash.indexOf('?');
  // 	param = qs.parse(urlHash.slice(index + 1));
  // } else {
  // 	param = qs.parse(urlInfo.search, { ignoreQueryPrefix: true });
  // }
  if (urlHash) {
    param = urlInfo.hashQuery;
  } else {
    param = qs.parse(urlInfo.search, { ignoreQueryPrefix: true });
  }
  // 作为Iframe子应用嵌入
  if (param.spaceApp) {
    window.__IFRAME_APP__ = "__IFRAME_APP__";
    // const updateMessage = res => {
    // 	console.log('child-iframe:updateMessage');
    // 	store.commit('UPDATE_MESSAGE', res.data);
    // };

    const updateMessage = res => {
      let route = res.data.routerParams;
      route && instance.router.push(route);

      try {
        if (res?.data?.signature) {
          website.storage.setItem({
            name: "signature",
            content: res.data.signature
          });
          store.commit(
            "user/SET_SIGNATUREAPPSECRET",
            res.data.signature.signatureAppSecret
          );
          store.commit("app/UPDATE_MESSAGE", res.data);
          store.commit("app/SHOW_DIALOG", res.data.showDialogMask);
          store.commit("user/SET_PRIVILEGELIST", res.data.privilegeList);
          store.commit("app/SET_ACTIVE_APP_ID", route.appId);
        }
      } catch (e) {
        console.log("eeeeeeeeeeeeeee->catch", e);
      }

      website.storage.setItem({
        name: "signature",
        content: res.data.signature
      });
      store.commit(
        "user/SET_SIGNATUREAPPSECRET",
        res.data.signature.signatureAppSecret
      );
      store.commit("app/UPDATE_MESSAGE", res.data);
      store.commit("app/SHOW_DIALOG", res.data.showDialogMask);
      store.commit("user/SET_PRIVILEGELIST", res.data.privilegeList);
      store.commit("app/SET_ACTIVE_APP_ID", route.appId);
    };
    let messageListener = res => {
      let data = res.data;
      // eslint-disable-next-line no-unused-vars
      let {
        apppId,
        token,
        route,
        theme,
        activeProject,
        activeGroup,
        signature
      } = res.data;
      store.commit(
        "user/SET_SIGNATUREAPPSECRET",
        data.signature.signatureAppSecret
      );
      website.storage.setItem({ name: "signature", content: signature });
      let buttons = store.state.app.buttons;
      buttons = Object.assign(buttons, res.data.iframebutton);
      store.commit("app/UPDATE_MESSAGE", res);
      store.commit("app/SET_BUTTONS", buttons);
      store.commit("user/SET_TOKEN", token);
      store.commit("user/SET_ACTIVEPROJECT", activeProject);
      store.commit("user/SET_ACTIVEGROUP", activeGroup);
      store.commit("user/SET_PRIVILEGELIST", data.privilegeList);

      // if (!window.__INIT__) {
      // 	initFn();
      // }

      if (!window.___INIT__) {
        let route = res.data.routerParams;
        if (route) {
          store.commit("app/SET_ACTIVE_APP_ID", route.appId);
          store.dispatch("user/getInfo", route.appId).then(() => {
            initFn(true);
            instance.router.push(route);
          });
        } else {
          initFn();
        }
      }

      messageListener = updateMessage;
    };
    Vue.use(webMessaging, {
      origin: param.origin,
      onMessage: res => messageListener(res)
    });
    website.$webMessage = Vue.prototype.$webMessage;
  } else {
    initFn();
  }
};
