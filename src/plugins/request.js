import axios from "axios";

// 创建axios实例
const service = axios.create({
  baseURL: "",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json;charset=UTF-8"
  }
});

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 在请求发送之前做一些处理
    return config;
  },
  error => {
    // 对请求错误做些什么
    console.log(error);
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data;
    return res;
  },
  error => {
    // 对响应错误做点什么
    console.log("响应错误：", error);
    return Promise.reject(error);
  }
);

// 请求函数
export function request(config) {
  return service(config);
}

export default service;
