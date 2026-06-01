import NProgress from "nprogress";
import "nprogress/nprogress.css";
import qs from "qs";
import axios from "axios";
import { Message } from "element-ui";

// 获取当前环境
const isDev = process.env.NODE_ENV === "development";

const website = {
  env: {
    // 开发环境使用代理，生产环境使用实际地址
    baseUrl: isDev ? "/api" : process.env.VUE_APP_BASE_API
  }
};

// 配置 NProgress
NProgress.configure({
  showSpinner: false
});

// 创建请求实例
const createRequest = ({ axios, website, Message }) => {
  // 创建 axios 实例
  const service = axios.create({
    baseURL: website.env.baseUrl,
    timeout: 30000, // 增加超时时间到30秒
    headers: {
      "Content-Type": "application/json;charset=utf-8"
    }
  });

  // 请求队列
  const pendingRequests = new Map();

  // 生成请求标识
  const getRequestKey = config => {
    const { url, method, params, data } = config;
    return [url, method, JSON.stringify(params), JSON.stringify(data)].join(
      "&"
    );
  };

  // 添加请求到队列
  const addPendingRequest = config => {
    const requestKey = getRequestKey(config);
    config.cancelToken = new axios.CancelToken(cancel => {
      if (!pendingRequests.has(requestKey)) {
        pendingRequests.set(requestKey, cancel);
      }
    });
  };

  // 从队列移除请求
  const removePendingRequest = config => {
    const requestKey = getRequestKey(config);
    if (pendingRequests.has(requestKey)) {
      const cancel = pendingRequests.get(requestKey);
      cancel("取消重复请求");
      pendingRequests.delete(requestKey);
    }
  };

  // 请求拦截器
  service.interceptors.request.use(
    async config => {
      NProgress.start();
      const options = config.options || {};

      // 处理重复请求
      if (!options.isAllowedRepeat) {
        removePendingRequest(config);
        addPendingRequest(config);
      }

      // 处理表单数据
      if (config.method === "post" && options.isFormData) {
        config.data = qs.stringify(config.data);
        config.headers["Content-Type"] = "application/x-www-form-urlencoded";
      }

      // 添加token
      const token = localStorage.getItem("token");
      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }

      delete config.options;
      return config;
    },
    error => {
      NProgress.done();
      return Promise.reject(error);
    }
  );

  // 响应拦截器
  service.interceptors.response.use(
    response => {
      NProgress.done();
      const res = response.data;
      const httpStatus = response.status;

      // 移除已完成的请求
      removePendingRequest(response.config);

      if (httpStatus === 200) {
        const appStatus = res.code || res.returnCode;
        const successCode = [200, "200", 0, "0"];

        if (successCode.includes(appStatus) || !appStatus) {
          return res;
        }

        // 处理业务错误
        const message = res.msg || res.message || res.returnMsg || "未知错误";
        const options = response.config.options || {};

        if (!options.isInterceptError) {
          return res;
        }

        // 处理登录失效
        if (+appStatus === 401 || appStatus === "45503") {
          handleAuthError(res.data, message);
          return Promise.reject(res);
        }

        // 显示错误信息
        showErrorMessage(message);
        return Promise.reject(res);
      }

      return Promise.reject(response);
    },
    error => {
      NProgress.done();

      if (axios.isCancel(error)) {
        return Promise.reject("请求已取消");
      }

      const { response, message } = error;

      if (response) {
        const { status, data } = response;
        const errorMessage = data?.msg || message;

        // 处理网络错误
        if (message === "Network Error") {
          showErrorMessage("网络连接失败，请检查网络设置");
        } else if (message.includes("timeout")) {
          showErrorMessage("请求超时，请稍后重试");
        } else if (status === 401) {
          handleAuthError(data, errorMessage);
        } else {
          showErrorMessage(errorMessage || "请求失败，请稍后重试");
        }

        return Promise.reject(error);
      }

      showErrorMessage(message || "请求失败，请稍后重试");
      return Promise.reject(error);
    }
  );

  // 创建请求方法
  const request = (config, options = {}) => {
    const defaultOptions = {
      isAllowedRepeat: false,
      isFormData: false,
      isInterceptError: true
    };

    config.options = { ...defaultOptions, ...options };
    return service(config);
  };

  // 扩展请求方法
  request.get = (url, params, options = {}) =>
    request({ url, method: "get", params }, options);
  request.post = (url, data, options = {}) =>
    request({ url, method: "post", data }, options);
  request.formData = (url, data, options = {}) =>
    request({ url, method: "post", data }, { ...options, isFormData: true });
  request.create = options => axios.create(options);

  return request;
};

// 处理认证错误
const handleAuthError = (data, message) => {
  Message.closeAll();
  Message({
    message: message || "登录已过期，请重新登录",
    type: "error",
    duration: 2000,
    onClose: () => {
      if (data?.portalUrl) {
        window.location.href = data.portalUrl;
      } else {
        // 重定向到登录页
        window.location.href = "/login";
      }
    }
  });
};

// 显示错误信息
const showErrorMessage = message => {
  Message.closeAll();
  Message({
    message,
    type: "error",
    duration: 5000
  });
};

const request = createRequest({
  axios,
  website,
  Message
});

export default request;
