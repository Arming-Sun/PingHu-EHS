const axios = require("axios");
const MockAdapter = require("axios-mock-adapter");
// 注释掉已删除的智慧矿山模块mock
// const { mockApi } = require("./risk-map");
const mockApi = {};

// 创建 Mock 拦截器
const mock = new MockAdapter(axios, {
  delayResponse: 1000, // 添加1秒延迟模拟网络请求
  onNoMatch: "passthrough" // 不匹配的请求直接通过
});

// 注册 Mock API
Object.entries(mockApi).forEach(([key, handler]) => {
  const [method, url] = key.split(" ");
  const urlPattern = new RegExp(url.replace(/:\w+/g, "[^/]+") + "$");

  switch (method) {
    case "GET":
      mock.onGet(urlPattern).reply(config => {
        try {
          const response = handler(config);
          return [200, response];
        } catch (error) {
          console.error("Mock API Error:", error);
          return [500, { code: 500, message: error.message }];
        }
      });
      break;
    case "POST":
      mock.onPost(urlPattern).reply(config => {
        try {
          const response = handler(config);
          return [200, response];
        } catch (error) {
          console.error("Mock API Error:", error);
          return [500, { code: 500, message: error.message }];
        }
      });
      break;
    case "PUT":
      mock.onPut(urlPattern).reply(config => {
        try {
          const response = handler(config);
          return [200, response];
        } catch (error) {
          console.error("Mock API Error:", error);
          return [500, { code: 500, message: error.message }];
        }
      });
      break;
    case "DELETE":
      mock.onDelete(urlPattern).reply(config => {
        try {
          const response = handler(config);
          return [200, response];
        } catch (error) {
          console.error("Mock API Error:", error);
          return [500, { code: 500, message: error.message }];
        }
      });
      break;
  }
});

console.log("Mock API Enabled");
