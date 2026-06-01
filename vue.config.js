const path = require('path');

/** 应急管理系统后端（开发环境 devServer 代理目标；可在 .env.development.local 中设置 VUE_APP_EMERGENCY_API_TARGET 覆盖，勿将敏感信息提交仓库） */
const emergencyApiTarget =
  process.env.VUE_APP_EMERGENCY_API_TARGET || 'http://39.108.226.118:8080';

module.exports = {
  devServer: {
    port: 8010,
    publicPath: '/',
    proxy: {
      '/api/smart-mine': {
        target: 'http://localhost:3000', // 修改为实际的后端服务地址
        changeOrigin: true,
        pathRewrite: {
          '^/api/smart-mine': '/api/smart-mine' // 保持路径一致
        },
        timeout: 30000,
        // 处理 WebSocket
        ws: true,
        // 处理 HTTPS
        secure: false,
        // 添加请求头
        headers: {
          'X-Proxy-By': 'vue-cli'
        },
        // 代理响应事件处理
        onProxyRes: function (proxyRes, req, res) {
          // 处理跨域
          proxyRes.headers['Access-Control-Allow-Origin'] = '*';
        },
        // 代理错误处理
        onError: function (err, req, res) {
          console.error('代理请求错误:', err);
          res.writeHead(500, {
            'Content-Type': 'text/plain'
          });
          res.end('代理请求失败，请检查后端服务是否正常');
        }
      },
      // 必须写在 /api/smart-mine 之后：更具体的路径优先匹配，避免被下方 /api 抢走
      '/api': {
        target: emergencyApiTarget,
        changeOrigin: true,
        ws: true,
        secure: false
      }
    }
  },
  // 配置webpack，允许访问项目根目录下的文件
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    }
  }
};