# 项目目录结构说明

## 目录树

```bash
├── public                     # 静态资源目录
│   ├── favicon.ico           # 网站图标
│   └── index.html            # HTML 模板
├── src                       # 源代码目录
│   ├── api                   # API 接口目录
│   │   └── index.js         # API 接口统一导出
│   ├── assets               # 资源文件目录
│   │   ├── images          # 图片资源
│   │   ├── icons          # 图标资源
│   │   └── styles          # 样式资源
│   ├── components          # 公共组件目录
│   │   ├── SpaceDialog    # 弹窗组件
│   │   ├── SpaceTree      # 树形组件
│   │   ├── SpaceTablePage # 表格页组件
│   │   └── FormBox        # 表单容器组件
│   ├── utils              # 工具函数目录
│   │   ├── request.js     # 请求封装
│   │   └── validate.js    # 验证工具
│   ├── router             # 路由配置目录
│   │   └── index.js       # 路由主文件
│   ├── store              # 状态管理目录
│   │   └── index.js       # Vuex store
│   ├── views              # 页面视图目录
│   │   └── components     # 页面级组件
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── tests                  # 测试用例目录
│   └── unit              # 单元测试
├── .eslintrc.js          # ESLint 配置
├── .gitignore            # Git 忽略文件
├── babel.config.js       # Babel 配置
├── package.json          # 项目依赖配置
├── README.md             # 项目说明文档
└── vue.config.js         # Vue CLI 配置
```

## 核心目录说明

### `public/`

静态资源目录，不会被 webpack 处理

-   `favicon.ico` - 网站图标
-   `index.html` - HTML 模板文件

### `src/`

项目源代码目录

#### `api/`

API 接口定义目录

-   按模块划分接口文件
-   统一由`index.js`导出
-   遵循 RESTful API 规范

#### `assets/`

静态资源目录

-   `images/` - 图片资源存放
-   `icons/` - 图标资源存放
-   `styles/` - 样式资源
    -   全局样式
    -   主题配置
    -   变量定义

#### `components/`

全局公共组件目录

-   `SpaceDialog/` - 弹窗组件
-   `SpaceTree/` - 树形组件
-   `SpaceTablePage/` - 表格页组件
-   `FormBox/` - 表单容器组件

每个组件目录结构：

```bash
ComponentName/
├── index.vue          # 组件主文件
├── README.md          # 组件文档
└── __tests__/         # 组件测试
    └── index.spec.js  # 测试用例
```

#### `utils/`

工具函数目录

-   `request.js` - axios 请求封装
-   `validate.js` - 表单验证工具

#### `router/`

路由配置目录

-   按模块划分路由配置
-   支持路由懒加载
-   统一权限控制

#### `store/`

Vuex 状态管理目录

-   按模块划分状态管理
-   支持命名空间

#### `views/`

页面级组件目录

-   按功能模块划分
-   包含页面级组件和相关子组件

#### `tests/`

单元测试目录

-   `unit/` - 单元测试用例存放目录
-   使用 Jest 测试框架
-   测试文件以.spec.js 结尾

#### `docs/`

项目文档目录

-   `components/` - 组件文档目录
    -   `SpaceDialog.md` - 弹窗组件使用文档
    -   `SpaceTablePage.md` - 表格页组件使用文档
    -   `DetailTable.md` - 详情表格组件使用文档
    -   `DrawerDetail.md` - 详情抽屉组件使用文档
    -   `SpaceWorkorder.md` - 工单组件使用文档
    -   `TaskTool.md` - 任务工具组件使用文档
    -   `PageCard.md` - 页面卡片组件使用文档
    -   `SpaceTree.md` - 树形组件使用文档
    -   `RxForm.md` - 工单表单组件使用文档
    -   `SpaceSelectPerson.md` - 人员选择组件使用文档
    -   `SpaceExcelUpload.md` - Excel 上传组件使用文档
    -   `SpaceCommUploadfile.md` - 文件上传组件使用文档
    -   `ButtonSet.md` - 按钮集合组件使用文档
-   `guide/` - 开发指南目录
    -   `getting-started.md` - 快速开始指南
    -   `development.md` - 开发指南
    -   `deployment.md` - 部署指南
-   `standards/` - 开发规范文目录
    -   `001-common.md` - 通用规范
    -   `002-front.md` - 前端开发规范
    -   `003-verificate.md` - 校验处理规范
    -   `004-api.md` - API 接口规范
    -   `005-component.md` - 组件使用规范
-   `directory-structure.md` - 目录结构说明文档
-   `changelog.md` - 更新日志

文档编写规范：

1. 组件文档结构

    - 组件说明
    - 使用场景
    - Props 说明
    - Events 说明
    - Slots 说明
    - 使用示例

2. 开发指南结构

    - 环境准备
    - 开发流程
    - 调试方法
    - 部署步骤
    - 常见问题

3. 规范文档结构
    - 规范说明
    - 具体规则
    - 示例说明
    - 注意事项

## 开发规范

### 1. 命名规范

#### 文件命名

| 类型     | 规范       | 示例                     |
| -------- | ---------- | ------------------------ |
| 组件文件 | PascalCase | `SpaceDialog.vue`        |
| 工具文件 | camelCase  | `validateForm.js`        |
| 样式文件 | kebab-case | `element-variables.scss` |

#### 目录命名

| 类型     | 规范       | 示例               |
| -------- | ---------- | ------------------ |
| 单个单词 | 全小写     | `utils`            |
| 多个单词 | kebab-case | `space-components` |

### 2. 组件开发规范

#### 基础组件规范

-   使用`Space`前缀
-   完整的文档说明
-   单元测试覆盖
-   TypeScript 类型定义

#### 组件目录结构

```bash
ComponentName/
├── index.vue          # 组件主文件
├── README.md          # 组件文档
├── types.ts           # 类型定义
└── __tests__/         # 测试目录
```

### 3. 资源引用规范

#### 路径别名

-   使用`@`别名引用 src 目录

```javascript
import request from "@/utils/request";
```

#### 资源分类

| 类型     | 存放目录        | 说明                   |
| -------- | --------------- | ---------------------- |
| 图片资源 | `assets/images` | 包含页面用到的所有图片 |
| 样式文件 | `assets/styles` | 包含全局样式和主题配置 |
| 图标文件 | `assets/icons`  | 包含自定义图标         |

### 4. API 接口规范

#### 接口管理

-   按模块划分接口文件
-   统一使用`request`工具函数
-   统一错误处理
-   统一响应格式

#### 示例结构

```javascript
// api/user.js
import request from "@/utils/request";

export const login = (data) => {
    return request({
        url: "/user/login",
        method: "post",
        data,
    });
};
```

### 5. 代码提交规范

#### Commit Message 格式

```bash
<type>(<scope>): <subject>
```

#### Type 类型

| 类型     | 说明                     |
| -------- | ------------------------ |
| feat     | 新功能                   |
| fix      | 修复 bug                 |
| docs     | 文档更新                 |
| style    | 代码格式                 |
| refactor | 重构                     |
| test     | 测试用例                 |
| chore    | 构建过程或辅助工具的变动 |

## 注意事项

### 1. 组件开发

-   确保组件的独立性和可复用性
-   编写完整的组件文档
-   添加必要的单元测试

### 2. 资源管理

-   图片资源需进行适当压缩
-   及时清理未使用的资源
-   大文件考虑 CDN 存储

### 3. 代码质量

-   遵循 ESLint 规范
-   保持代码简洁清晰
-   添加必要的注释

### 4. 性能优化

-   路由懒加载
-   组件按需加载
-   合理使用缓存
