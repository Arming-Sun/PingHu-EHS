# PageCard组件

## 使用方式

```html
<page-card :title="page.title" class="tenement">
  <template slot="sider">
    <p class="sider-title">楼层列表</p>
    <div class="sider-content">
      <el-tree></el-tree>
    </div>
  </template>
  <template slot="bottom">
    <el-button
      type="primary"
      :loading="loading"
      @click.native.prevent="submitForm"
      >确 定</el-button
    >
    <el-button @click="cancel">取 消</el-button>
  </template>
</page-card>
```

tab 标题：

```html
<template>
  <page-card
    :title="titles"
    :title-index.sync="titleIndex"
    style="height: 100%"
  >
    <component :is="content[titleIndex]"></component>
  </page-card>
</template>

<script>
  import bb from "./components/bb";
  import cc from "./components/cc";
  export default {
    components: { bb, cc },
    data() {
      return {
        titles: ["标题1", "标题2"],
        titleIndex: 0,
        content: ["bb", "cc"],
      };
    },
  };
</script>
```

## 组件

**Attributes**

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  title  |  标题  |  String,Array  |  页面标题  |  \-  |
|  title-index  |  标题高亮下标  |  Number  |  Number  |  0  |
|  sub-title  |  副标题  |  String  |  页面副标题  |  \-  |
|  border  |  页头下方是否有下划线  |  Boolean  |  true / false  |  false  |
|  dot  |  标题前方是否有圆点  |  Boolean  |  true / false  |  false  |
|  go-back  |  标题前方是否有返回图标，点击图标并执行方法  |  Function  |  可执行的返回方法  |  null  |

**Slot**

|  方法名称  |  说明  |
| --- | --- |
|   |  页面主题内容  |
|  header  |  顶部，标题最后侧，功能按钮区  |
|  sub-title  |  顶部，标题右侧，副标题区  |
|  sider  |  侧边栏，自动在页头下方，页面侧边添加边框  |
|  bottom  |  底部栏，一般为子页面（新增，编辑）的提交按钮区域  |