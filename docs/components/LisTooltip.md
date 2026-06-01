# LisTooltip

## 组件简介

`LisTooltip` 是一个基于 Element UI 的 `el-tooltip` 封装的智能文本提示组件。它能够自动检测文本是否溢出，仅在文本内容超出容器宽度时才显示 tooltip 提示。

## 功能特点

*   自动检测文本溢出
    
*   支持自定义提示内容
    
*   支持多种提示位置
    
*   支持不同主题效果
    
*   支持自定义引用名称
    

## 属性 (Props)

|  属性名  |  类型  |  默认值  |  说明  |
| --- | --- | --- | --- |
|  refName  |  String  |  'content'  |  组件引用名称  |
|  content  |  String  |  ''  |  显示的文本内容  |
|  placement  |  String  |  'top-start'  |  tooltip 显示位置  |
|  effect  |  String  |  'dark'  |  tooltip 主题样式  |

### placement 可选值

```javascript
[
  'top',
  'top-start',
  'top-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'left',
  'left-start',
  'left-end',
  'right',
  'right-start',
  'right-end'
]
```

### effect 可选值

*   `dark` - 深色主题
    
*   `light` - 浅色主题
    

## 插槽 (Slots)

|  插槽名  |  说明  |
| --- | --- |
|  default  |  自定义显示内容，会同时作用于文本显示区域和 tooltip 提示内容  |

## 事件 (Events)

|  事件名  |  参数  |  说明  |
| --- | --- | --- |
|  mouseover  |  refName  |  鼠标悬停时触发，用于检测文本是否溢出  |

## 样式特点

1.  **文本容器样式**
    
    *   单行文本溢出省略
        
    *   不换行
        
    *   溢出部分显示省略号
        
2.  **内联元素处理**
    
    *   强制内部元素以内联方式显示
        
    *   使用 `::v-deep` 确保样式穿透
        

## 使用示例

### 基础用法

```vue
<template>
  <LisTooltip content="这是一段可能会溢出的文本内容">
  </LisTooltip>
</template>

<script>
import LisTooltip from '@/components/LisTooltip';

export default {
  components: {
    LisTooltip
  }
};
</script>
```

### 自定义内容

```vue
<template>
  <LisTooltip>
    <div>
      <span>自定义</span>
      <i class="el-icon-info"></i>
    </div>
  </LisTooltip>
</template>
```

### 自定义位置和主题

```vue
<template>
  <LisTooltip
    placement="bottom"
    effect="light"
    content="这是一段提示文本"
  >
  </LisTooltip>
</template>
```

## 最佳实践

1.  **合适的使用场景**
    
    *   表格单元格文本溢出提示
        
    *   按钮或链接文本溢出提示
        
    *   标题文本溢出提示
        
2.  **性能优化建议**
    
    *   避免在频繁更新的列表中大量使用
        
    *   合理设置 `refName` 避免冲突
        

## 注意事项

1.  组件依赖 Element UI 的 `el-tooltip` 组件
    
2.  确保父容器具有确定的宽度
    
3.  内容更新后可能需要手动触发溢出检测
    
4.  使用自定义内容时需注意内联元素的样式处理