# FormBox

## 组件简介

`FormBox` 是一个通用的表单容器组件，用于创建具有统一样式的表单区块。它提供了标题栏和内容区域的基本布局结构，支持必填标识的显示，以及自定义副标题插槽。

## 组件预览

```plaintext
+------------------------+
|  标题        副标题    |  <- header
+------------------------+
|                       |
|      表单内容         |  <- content
|                       |
+------------------------+
```

## 属性 (Props)

|  属性名  |  类型  |  默认值  |  说明  |
| --- | --- | --- | --- |
|  title  |  String/Number  |  \-  |  表单区块的标题  |
|  isPermissions  |  Boolean  |  false  |  是否显示必填标识  |

## 插槽 (Slots)

|  插槽名  |  说明  |
| --- | --- |
|  default  |  表单内容区域  |
|  subTitle  |  标题栏右侧的副标题区域  |

## 样式特点

1.  **布局结构**
    
    *   整体容器使用边框包裹
        
    *   相邻的 FormBox 组件之间有 20px 的间距
        
    *   标题栏高度固定为 40px
        
2.  **标题栏样式**
    
    *   背景色：#fafafa
        
    *   底部边框
        
    *   标题文字：
        
        *   字体大小：12px
            
        *   字体粗细：bold
            
        *   颜色：使用 CSS 变量 `--contentTextColor`
            
3.  **内容区域**
    
    *   内边距：20px
        

## 使用示例

```vue
<template>
  <FormBox title="基本信息" :isPermissions="true">
    <!-- 表单内容 -->
    <el-form>
      <el-form-item label="姓名">
        <el-input v-model="form.name" />
      </el-form-item>
    </el-form>
    
    <!-- 副标题插槽 -->
    <template #subTitle>
      <span>补充信息</span>
    </template>
  </FormBox>
</template>

<script>
import FormBox from '@/components/FormBox';

export default {
  components: {
    FormBox
  },
  data() {
    return {
      form: {
        name: ''
      }
    };
  }
};
</script>
```

## 注意事项

1.  组件使用 CSS 变量进行主题配置：
    
    *   `--border2Color`：用于边框颜色
        
    *   `--contentTextColor`：用于标题文字颜色
        
2.  组件样式使用 `scoped` 作用域，不会影响其他组件
    
3.  组件采用 flex 布局，确保标题和副标题在水平方向上两端对齐