# 前端项目 Demo

## 准备工作

-   安装 nodejs（v16.20.2）
-   安装 Git

## 启动步骤

安装好 node 版本后，在`项目根目录`下，按`ctrk + j` 打开终端：

-   拉取代码

```bash
git clone -b demo http://gitlab.space.com/pm/space-pm-view.git
```

-   安装依赖

```bash
npm install
```

-   运行项目

```bash
npm run serve
```

项目跑起来后，默认访问地址为：`http://localhost:8010`

## 目录结构说明

```
├── public                  # 静态资源目录
│   ├── favicon.ico         # 网站图标
│   └── index.html          # HTML 模板
├── docs                    # 项目文档目录
│   ├── api                 # 接口文档
│   ├── components          # 组件文档目录
│   │   ├── SpaceDialog.md         # 弹窗组件使用文档
│   │   ├── SpaceTablePage.md      # 表格页组件使用文档
│   │   ├── DetailTable.md         # 详情表格组件使用文档
│   │   ├── DrawerDetail.md        # 详情抽屉组件使用文档
│   │   ├── SpaceWorkorder.md      # 工单组件使用文档
│   │   ├── TaskTool.md            # 任务工具组件使用文档
│   │   ├── PageCard.md            # 页面卡片组件使用文档
│   │   ├── SpaceTree.md           # 树形组件使用文档
│   │   ├── RxForm.md              # 工单表单组件使用文档
│   │   ├── SpaceSelectPerson.md   # 人员选择组件使用文档
│   │   ├── SpaceExcelUpload.md    # Excel 上传组件使用文档
│   │   ├── SpaceCommUploadfile.md # 文件上传组件使用文档
│   │   ├── ButtonSet.md           # 按钮集合组件使用文档
│   ├── prd                 # 产品文档
├── src                     # 源代码目录
│   ├── api                 # API 接口目录
│   │   └── index.js        # API 接口统一导出
│   ├── assets              # 资源文件目录
│   │   ├── images          # 图片资源
│   │   ├── icons           # 图标资源
│   │   └── styles          # 样式资源
│   ├── components          # 公共组件目录
│   │   ├── SpaceDialog     # 弹窗组件
│   │   ├── SpaceTree       # 树形组件
│   │   ├── SpaceTablePage  # 表格页组件
│   │   └── FormBox         # 表单容器组件
│   ├── utils               # 工具函数目录
│   │   ├── request.js      # 请求封装
│   │   └── validate.js     # 验证工具
│   ├── router              # 路由配置目录
│   │   └── index.js        # 路由主文件
│   ├── store               # 状态管理目录
│   │   └── index.js        # Vuex store
│   ├── views               # 页面视图目录
│   │   └── components      # 页面级组件
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件
├── tests                   # 测试用例目录
│   └── unit                # 单元测试
├── .eslintrc.js            # ESLint 配置
├── .gitignore              # Git 忽略文件
├── babel.config.js         # Babel 配置
├── package.json            # 项目依赖配置
├── README.md               # 项目说明文档
└── vue.config.js           # Vue CLI 配置
```
