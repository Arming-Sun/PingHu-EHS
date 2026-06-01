//从index.html获取接口ip
let promiseBaseUrl = {};
if (document.getElementById("property-api-config")) {
  promiseBaseUrl = document.getElementById("property-api-config").dataset;
}
window.GLOBAL = {
  baseUrl: promiseBaseUrl.baseUrl || "", //业务接口地址
  portalUrl: promiseBaseUrl.portalUrl || "", //门户接口地址
  workOrder: promiseBaseUrl.workOrderUrl || "", // 工单接口地址
  spaasUrl: promiseBaseUrl.spaasUrl || "", // 工单流程地址
  iframeUrl: promiseBaseUrl.iframeUrl || "", // 工单嵌套地址
  uploadUrl: promiseBaseUrl.uploadUrl || "", // 文件上传
  spaceUrl: promiseBaseUrl.spaceUrl || "", //空间接口地址
  messageUrl: promiseBaseUrl.messageUrl || "", //消息中心接口地址test
  messageWs: promiseBaseUrl.messageWs || "", //消息中心-websocket地址test
  iotUrl: promiseBaseUrl.iotUrl || "", //建筑接口地址
  ibpUrl: promiseBaseUrl.ibpUrl || "", //建筑抄表服务接口地址
  fileServeUrl: promiseBaseUrl.fileServeUrl, //ossUrl
  dpGwUrl: promiseBaseUrl.dpGwUrl || "",
  authenFlag: promiseBaseUrl.authenFlag || 1, //是否鉴权，有就鉴权
  pageUrl: promiseBaseUrl.pageUrl || "", // 门户访问地址
  title: "统一门户",
  MENU_URL: "",
  logOperationServer: "portal", // 操作日志服务名称
  lang: "cn", // 默认的语言
  FILE_PATH: "portal", // 文件的存储位置
  btnSwitch: true, //按钮权限开关
  tMapKey: promiseBaseUrl.tMapKey || "491ca010f672131889f9d50010592ce0",
  dateFrameConfig: {
    // 设置国际化时间选择组件值得显示
    default: {
      dateFrame: {
        year: "yyyy",
        month: "yyyy-MM",
        day: "yyyy-MM-dd",
        hour: "yyyy-MM-dd HH",
        minute: "yyyy-MM-dd HH:mm",
        second: "yyyy-MM-dd HH:mm:ss",
        half: "yyyy-MM-dd A"
      }
    },
    ar: {
      dateFrame: {
        year: "yyyy",
        month: "MM-yyyy",
        day: "dd-MM-yyyy",
        hour: "dd-MM-yyyy HH",
        minute: "dd-MM-yyyy HH:mm",
        second: "dd-MM-yyyy HH:mm:ss",
        half: "dd-MM-yyyy A"
      }
    },
    es: {
      dateFrame: {
        year: "yyyy",
        month: "MM-yyyy",
        day: "dd-MM-yyyy",
        hour: "dd-MM-yyyy HH",
        minute: "dd-MM-yyyy HH:mm",
        second: "dd-MM-yyyy HH:mm:ss",
        half: "dd-MM-yyyy A"
      }
    },
    en: {
      dateFrame: {
        year: "yyyy",
        month: "yyyy-MM",
        day: "yyyy-MM-dd",
        hour: "yyyy-MM-dd HH",
        minute: "yyyy-MM-dd HH:mm",
        second: "yyyy-MM-dd HH:mm:ss",
        half: "yyyy-MM-dd A"
      }
    }
  }
};
export default window.GLOBAL;
