# JsonEditor JSON编辑器组件

# JsonEditor JSON编辑器组件

## 组件介绍

JsonEditor 是一个基于 CodeMirror 的 JSON 编辑器组件，提供了 JSON 数据的可视化编辑功能，支持语法高亮、错误提示等功能。

## 功能特点

*   JSON 数据可视化编辑
    
*   语法高亮显示
    
*   JSON 格式验证
    
*   支持禁用状态
    
*   自动格式化
    
*   行号显示
    
*   错误提示
    

## 属性说明

|  **属性名**  |  **类型**  |  **默认值**  |  **说明**  |
| --- | --- | --- | --- |
|  value  |  Any  |  \-  |  编辑器的值，支持 v-model 双向绑定  |
|  disabled  |  Boolean  |  true  |  是否禁用编辑器  |

## 事件

|  **事件名**  |  **说明**  |  **回调参数**  |
| --- | --- | --- |
|  input  |  值变化时触发  |  当前编辑器的值  |
|  changed  |  值变化时触发  |  当前编辑器的值  |

## 方法

|  **方法名**  |  **说明**  |  **参数**  |  **返回值**  |
| --- | --- | --- | --- |
|  getValue  |  获取编辑器当前值  |  \-  |  String  |

## 使用示例

```plaintext
<template>
  <json-editor
    v-model="jsonData"
    :disabled="false"
    @changed="handleJsonChange"
  />
</template>

<script>
export default {
  data() {
    return {
      jsonData: {
        name: 'test',
        value: 123
      }
    }
  },
  methods: {
    handleJsonChange(value) {
      console.log('JSON changed:', value)
    }
  }
}
</script>

```

## 样式说明

### 默认样式

*   编辑器高度：最小 100px，最大 200px
    
*   字体大小：12px
    
*   行高：22px
    
*   边框：1px solid #eee
    

### 自定义样式类

*   `.json-editor` - 编辑器根容器
    
*   `.json-editor.disabled` - 禁用状态样式
    
*   `.CodeMirror` - CodeMirror 编辑器容器
    
*   `.CodeMirror-scroll` - 编辑器滚动区域
    

## 依赖说明

组件依赖以下外部库：

*   CodeMirror
    
*   jsonlint
    

## 注意事项

1.  组件默认是禁用状态（disabled: true）
    
2.  编辑器会自动格式化 JSON 数据
    
3.  支持 JSON 语法验证和错误提示
    
4.  禁用状态下会显示半透明遮罩层
    
5.  编辑器高度会根据内容自动调整，但有最小和最大高度限制
    

## 最佳实践

1.  建议在编辑大量 JSON 数据时使用
    
2.  可以通过 disabled 属性控制编辑器的可编辑状态
    
3.  使用 v-model 进行双向数据绑定
    
4.  可以通过 changed 事件监听 JSON 数据的变化
    
5.  建议在表单中使用时，配合表单验证使用