const website = {
  title: "保养报表", // 项目名称
  clientId: "investment", // 与服务端约定的授权参数
  frontView: "pmsDisplayBoradView",
  clientSecret: "37b21fa497b3f46996f10458b9ebe8a4", // 与服务端约定的授权参数
  appKey: "Intelligent",
  static: false, // 是否为静态应用
  // lang: 'cn', // 默认的语言
  lang: sessionStorage.getItem("space_lang") ?? "cn",
  keepAlive: 5, // keep-alive 组件缓存的最大数量，
  isKeepAlive: false,
  fixedTags: [
    {
      path: "/",
      name: "Home",
      key: "Home",
      meta: {
        title: "首页",
        key: "Home",
        icon: "shouye",
        fixed: true
      }
    }
  ], // 固定页签
  // 菜单数据解析
  formatMenus: {
    path: "resourceContent", // 路由地址
    children: "privilegeList", // 子级菜单
    icon: "iconCls", // 菜单图标
    title: "resourceName", // 菜单名称
    key: "resourceCode", // 菜单唯一值
    type: "webPageStyle" // 菜单类型
  },
  signatureTerminalType: "pc", // signatureTerminal 类型，默认PC 必须配置
  signatureIgnore: false, // 是否关闭加密,默认 false。 signatureIgnore=true 关闭 必须配置
  excludeAssetFilter: [], // 指定部分特殊的动态加载的微应用资源（css/js) 不被 qiankun 劫持处理，填写 origin
  // 自定义全局配置 函数接受两个参数【auth, storage】(参数参考：axios)
  // eslint-disable-next-line no-unused-vars
  request(auth, storage, store) {
    return {
      headers: {
        language:
          store.getters.lang ?? sessionStorage.getItem("space_lang") ?? "",
        ["x-time-zone"]: Intl.DateTimeFormat().resolvedOptions().timeZone,
        Authorization: `Bearer ${auth.getToken()}`, // token 参数名。 解决各个应用请求头中的 Token 参数名称不一致。
        accessToken: `Bearer ${auth.getToken()}`,
        projectSpCode: store.getters.userInfo?.personCode,
        ["x-space-projectcodes"]: store.getters.activeProject.code
          ? store.getters.activeProject?.code
          : store.getters.activeProject,
        parkId: store.getters.activeProject.code
          ? store.getters.activeProject?.code
          : store.getters.activeProject
      }
      // timeout: 5000,
      // baseURL: ''
    };
  },
  // 环境变量配置
  env: {
    // 生产环境
    production: {
      // 默认模式
      // default: {
      // 	workOrder: `${window.GLOBAL.workOrder}`, // 工单接口地址
      // 	spaasUrl: `${window.GLOBAL.spaasUrl}`, //工单流程地址
      // 	iframeUrl: `${window.GLOBAL.iframeUrl}`, // 工单嵌套地址
      // 	messageUrl: `${window.GLOBAL.messageUrl}`, // 消息弹窗-接口
      // 	messageWs: `${window.GLOBAL.messageWs}`, // 消息弹窗-websocket
      // 	baseUrl: `${window.GLOBAL.baseUrl}`,
      // 	uploadUrl: `${window.GLOBAL.uploadUrl}`, // 文件上传
      // 	portalUrl: `${window.GLOBAL.portalUrl}/portal/v1`, // 统一门户
      // 	portalUrlSpace: `${window.GLOBAL.portalUrl}/space/v1`, // 统一门户
      // 	spaceUrl: `${window.GLOBAL.spaceUrl}`, // 统一门户
      // 	iotUrl: `${window.GLOBAL.iotUrl}`, //建筑接口地址
      // 	fileServeUrl: `${window.GLOBAL.fileServeUrl}`, //ossUrl
      // 	ibpUrl: `${window.GLOBAL.ibpUrl}`, //建筑抄表服务接口地址
      // 	authenFlag: `${window.GLOBAL.authenFlag}`,
      // 	dpGwUrl: `${window.GLOBAL.dpGwUrl}`,
      // 	pageUrl: `${window.GLOBAL.pageUrl}`
      // }
    },
    // 开发环境
    // development: {
    // 	workOrder: 'http://spaas-idev.space.com', // 工单接口地址
    // 	iframeUrl: 'http://spaas-idev.space.com', // 工单嵌套地址
    // 	spaasUrl: 'http://spaas-idev.space.com',
    // 	uploadUrl: 'http://pms-common-gateway-web.fat.svc.spaceiot.local:8000', // 文件上传
    // 	isMock: false // 开启mock
    // }
    // sit
    development: {
      workOrder: "http://spaas-sit.space.com", // 工单接口地址
      iframeUrl: "http://spaas-sit.space.com", // 工单嵌套地址
      baseUrl: "",
      portalUrl: `http://portal-gateway-sit.space.com/portal/v1`,
      portalUrlSpace: `http://portal-gateway-sit.space.com/space/v1`,
      uploadUrl: "", // 文件上传
      isMock: false // 开启mock
    }
    // dev
    // development: {
    // 	workOrder: 'http://spaas-sit.space.com', // 工单接口地址
    // 	iframeUrl: 'http://spaas-sit.space.com', // 工单嵌套地址
    // 	baseUrl: '',
    // 	portalUrl: `https://portal-gw-dev.spaceplat.com/portal/v1`,
    // 	portalUrlSpace: `https://portal-gw-dev.spaceplat.com/space/v1`,
    // 	uploadUrl: 'http://pms-gateway-web-sit.spaceplat.com', // 文件上传
    // 	isMock: false // 开启mock
    // }

    // uat
    // development: {
    // 	workOrder: 'http://spaas-uat.spaceplat.com', // 工单接口地址
    // 	iframeUrl: 'http://spaas-uat.spaceplat.com', // 工单嵌套地址
    // 	messageUrl: 'http://message-gateway-uat.space plat.com', // 消息弹窗-接口
    // 	messageWs: 'http://message-channel-uat.spaceplat.com', // 消息弹窗-websocket
    // 	baseUrl: 'http://iot-gateway-web-uat.spaceplat.com',
    // 	uploadUrl: 'http://iot-gateway-web-uat.spaceplat.com', // 文件上传
    // 	isMock: false // 开启mock
    // }
    // 线上
    // development: {
    // 	workOrder: 'https://spaas.spaceplat.com', // 工单接口地址
    // 	iframeUrl: 'https://spaas.spaceplat.com', // 工单嵌套地址
    // 	messageUrl: 'https://message-gateway-prod.spaceplat.com', // 消息弹窗-接口
    // 	messageWs: 'https://message-channel-prod.spaceplat.com', // 消息弹窗-websocket
    // 	baseUrl: 'https://iot-gateway-web.spaceplat.com',
    // 	uploadUrl: 'https://iot-gateway-web.spaceplat.com', // 文件上传
    // 	isMock: false // 开启mock
    // }
    // sim
    // development: {
    //     // workOrder: 'http://spaas-sit.space.com', // 工单接口地址
    //     // iframeUrl: 'http://spaas-sit.space.com', // 工单嵌套地址
    //     // messageUrl: 'http://message-gateway.sit.svc.public.local:8550', // 消息弹窗-接口
    //     // messageWs: 'http://message-channel.sit.svc.public.local:9292', // 消息弹窗-websocket
    //     // baseUrl: 'http://gateway-web.sit.svc.spaceiot.local:8000',
    //     // uploadUrl: 'http://gateway-web.sit.svc.spaceiot.local:8000', // 文件上传
    //     // isMock: false // 开启mock

    //     workOrder: '', // 工单接口地址
    //     iframeUrl: '', // 工单嵌套地址
    //     messageUrl: '', // 消息弹窗-接口
    //     messageWs: '', // 消息弹窗-websocket
    //     baseUrl: '',
    //     uploadUrl: '', // 文件上传
    //     isMock: false // 开启mock
    // }
  },
  // 忽略请求V3菜单接口
  routes: ["/MaintenanceBoard/Design", "/MaintenanceBoard/Preview"]
};
export default website;
