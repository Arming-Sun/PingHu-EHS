# VirtualTransfer 虚拟滚动穿梭框组件

# VirtualTransfer 虚拟滚动穿梭框组件

## 组件介绍

VirtualTransfer 是一个基于虚拟滚动的穿梭框组件，用于在两个列表之间进行数据转移。该组件具有高性能的数据处理能力，特别适合处理大量数据的场景。

## 功能特点

*   支持虚拟滚动，优化大数据量性能
    
*   支持搜索过滤
    
*   支持全选/取消全选
    
*   支持自定义数据字段映射
    
*   支持双向数据绑定
    

## 组件结构

组件由三个主要部分组成：

1.  左侧列表（源数据列表）
    
2.  中间操作按钮（左右移动）
    
3.  右侧列表（目标数据列表）
    

## 属性说明

### 主要属性

|  **属性名**  |  **类型**  |  **默认值**  |  **说明**  |
| --- | --- | --- | --- |
|  value  |  Array  |  \[\]  |  已选择的数据值数组  |
|  basedata  |  Array  |  \[\]  |  源数据数组  |
|  dataValue  |  String  |  ‘value’  |  数据值字段名  |
|  dataLabel  |  String  |  ‘label’  |  数据标签字段名  |

### 子组件 virtual-list 属性

|  **属性名**  |  **类型**  |  **默认值**  |  **说明**  |
| --- | --- | --- | --- |
|  width  |  String  |  ‘280px’  |  列表宽度  |
|  title  |  String  |  ‘全选’  |  列表标题  |
|  showSearch  |  Boolean  |  true  |  是否显示搜索框  |

## 事件

|  **事件名**  |  **说明**  |  **回调参数**  |
| --- | --- | --- |
|  input  |  数据变化时触发  |  当前选中的数据值数组  |

## 使用示例

```plaintext
<template>
  <virtual-transfer
    v-model="selectedValues"
    :basedata="sourceData"
    data-value="id"
    data-label="name"
  />
</template>

<script>
export default {
  data() {
    return {
      selectedValues: [],
      sourceData: [
        { id: 1, name: '选项1' },
        { id: 2, name: '选项2' },
        // ...
      ]
    }
  }
}
</script>

```

## 注意事项

1.  组件内部使用虚拟滚动，建议在数据量较大时使用
    
2.  数据源格式需要包含 value 和 label 字段，或通过 dataValue 和 dataLabel 属性指定对应的字段名
    
3.  组件会自动处理数据的双向绑定，通过 v-model 即可实现
    

## 样式定制

组件使用 SCSS 编写样式，可以通过以下类名进行样式覆盖：

*   `.root` - 组件根容器
    
*   `.game-btn` - 中间操作按钮区域
    
*   `.check-root` - 列表容器
    
*   `.header` - 列表头部
    
*   `.search` - 搜索框区域
    
*   `.main` - 列表主体区域
    
*   `.check-box` - 列表项容器
    

## <template\>

##   <virtual-transfer

##     v-model\="selectedValues"

##     :basedata\="sourceData"

##     data-value\="id"

##     data-label\="name"

##   /\>

## </template\>

## <script\>

## export default {

##   data() {

##     return {

##       selectedValues: \[\],

##       sourceData: \[

##         { id: 1, name: '选项1' },

##         { id: 2, name: '选项2' },

##         // ...

##       \]

##     }

##   }

## }

## </script\>

## 组件结构

组件由三个主要部分组成：

1.  index.vue - 主组件，负责整体布局和数据流转
    

1.  virtualList.vue - 虚拟列表组件，处理列表渲染和搜索功能
    

1.  listItem.vue - 列表项组件，处理单个选项的渲染和交互
    

## 功能特性

1.  **虚拟滚动**
    

*   使用 vue-virtual-scroll-list 实现
    

*   默认保持 50 个 DOM 节点，优化性能
    

1.  **搜索功能**
    

*   支持实时搜索过滤
    

*   使用正则表达式匹配
    

*   可配置是否显示搜索框
    

1.  **数据转移**
    

*   支持左右双向数据转移
    

*   支持批量选择转移
    

*   自动维护选中状态
    

1.  **样式定制**
    

*   支持自定义宽度
    

*   响应式布局
    

*   可自定义主题样式
    

## 注意事项

1.  数据源 basedata 中的每个对象必须包含 dataValue 和 dataLabel 指定的字段
    

1.  组件默认宽度为 70%，可通过 CSS 覆盖
    

1.  搜索功能默认开启，可通过 showSearch 属性关闭
    

## 性能优化

1.  使用虚拟滚动减少 DOM 节点数量
    

1.  优化大量数据情况下的时间复杂度
    

1.  使用 $nextTick 确保视图更新
    

1.  使用 v-model 双向绑定简化数据管理