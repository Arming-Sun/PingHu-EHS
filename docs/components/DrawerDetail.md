# drawer-detail 组件

## 页面中使用

```html
<template>
  <div>
    <div @click="showDetail">详情</div>
    <detail-drawer title="详情" ref="detail" :data="detailOptions"></detail-drawer>
  </div>
</template>

<script>
export default {
  name: 'Demo',
  data () {
    return {
      detailOptions: [
        {
          label: '配置1',
          value: '配置1'
        },
        {
          label: '配置2',
          value: '配置2'
        }
      ]
    }
  },
  methods: {
    showDetail () {
      this.$refs.detail.showDrawer()
    }
  }
}
</script>

<style></style>

```

### Attributes

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  title  |  详情标题  |  String  |  —  |  —  |
|  data  |  展示的数据  |  Array  |  —  |  —  |
|  customBtn  |  是否自定义底部操作按钮  |  Boolean  |  —  |  false  |
|  showFooter  |  是否显示底部操作按钮  |  Boolean  |  —  |  false  |
|  showEditBtn  |  是否显示编辑按钮  |  Boolean  |  —  |  true  |

### Events

|  事件名称  |  说明  |  参数  |
| --- | --- | --- |
|  handleEdit  |  当用户点击详情图标时触发该事件  |  —  |

### Methods

|  方法名  |  说明  |  参数  |
| --- | --- | --- |
|  showDrawer  |  显示组件  |  —  |
|  hideDrawer  |  隐藏组件  |  —  |