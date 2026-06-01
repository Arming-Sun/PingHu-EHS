// eslint-disable-next-line no-unused-vars

import Vue from "vue";
import App from "./App.vue";
import router from "./router";

// 启用 Mock 数据
import "./mock";
import website from "@/config/website";
import "@/assets/font/iconfont.css";

import qs from "qs";
// import '@/icons';
import SpaceTablePage, { SpaceTable } from "space-table-page";

import { PageCard, PageHead } from "page-card"; // 页面组件
import SpaceDialog from "space-dialog";
import contentmenu from "v-contextmenu";
import cusConfirm from "@/components/CusConfirm/index";
import FormBox from "@/components/FormBox/index";
import ElementUI from "element-ui";
import installElementUI from "@/plugins/element-ui";
import DetailTable from "detail-table";
import DetailDrawer from "detail-drawer";

import SpaceTree from "@/components/SpaceTree/index";
import { SpaceSelectPerson } from "@/components/SpaceSelectPerson";
import SpaceCommUploadfile from "@/components/SpaceCommUploadfile/index.vue";
import "@/style/index.scss";
import "@/style/index.js";

import VeeValidate from "vee-validate";
import VeeElement from "vee-element";

import * as echarts from "echarts"; // 全局引入
installElementUI(Vue, ElementUI);

// configure validator
const rules = {
  // add custom rules
};

const options = {
  // add custom options
};

const validator = new VeeValidate.Validator(rules, options);
Vue.use(VeeElement, validator);

Vue.config.productionTip = false;
ElementUI.Pagination.props.background = {
  default: true
};

Vue.prototype.$cusConfirm = cusConfirm;
Vue.prototype.$echarts = echarts;
Vue.prototype.$EventBus = new Vue();
Vue.use(contentmenu);
Vue.component("SpaceTablePage", SpaceTablePage);
Vue.component("PageCard", PageCard);
Vue.component("PageHead", PageHead);
Vue.component("SpaceTable", SpaceTable);
Vue.component("SpaceDialog", SpaceDialog);
Vue.component("DetailTable", DetailTable);
Vue.component("DetailDrawer", DetailDrawer);
Vue.component("FormBox", FormBox);
Vue.component("SpaceTree", SpaceTree);
Vue.component("SpaceSelectPerson", SpaceSelectPerson);
Vue.component("SpaceCommUploadfile", SpaceCommUploadfile);

new Vue({
  router,
  render: h => h(App)
}).$mount("#property");
