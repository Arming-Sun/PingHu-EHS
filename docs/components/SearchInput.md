# SearchInput

# SearchInput 组件文档

## 组件概述

SearchInput 是一个自定义搜索输入框组件，结合了输入框和搜索按钮功能，提供了友好的用户界面和交互体验。

## 基本用法

```plaintext
<search-input v-model="searchText" @search="handleSearch" />

```

## 属性

|  **属性名**  |  **类型**  |  **默认值**  |  **说明**  |
| --- | --- | --- | --- |
|  value  |  String  |  ‘’  |  输入框的值，可通过v-model绑定  |

## 事件

|  **事件名**  |  **说明**  |
| --- | --- |
|  search  |  点击搜索按钮或按下回车键时触发  |
|  update:value  |  输入值变化时触发，用于支持v-model  |

## 组件截图

![image.png](https://alidocs.oss-cn-zhangjiakou.aliyuncs.com/res/XNkOM5rp0KZbEOY7/img/33d0a83f-526b-4348-b26d-f5c691706e9d.png)