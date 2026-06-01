# SvgIcon

**组件描述**

SvgIcon是一个用于显示SVG图标的Vue组件。它通过引用SVG符号并应用样式属性来展示图标，支持自定义大小、类名和样式。

**组件属性**

|  **属性名**  |  **类型**  |  **是否必须**  |  **默认值**  |  **说明**  |
| --- | --- | --- | --- | --- |
|  name  |  String  |  是  |  \-  |  图标名称，用于构建SVG引用路径 #icon-{name}  |
|  svgClass  |  String  |  否  |  ''  |  附加到SVG元素的自定义类名  |
|  width  |  Number/String  |  否  |  ''  |  图标宽度，可以是数字(自动添加px)或带单位的字符串  |
|  height  |  Number/String  |  否  |  ''  |  图标高度，可以是数字(自动添加px)或带单位的字符串  |
|  size  |  Number/String  |  否  |  ''  |  图标字体大小，可以是数字(自动添加px)或带单位的字符串  |

**计算属性**

|  **属性名**  |  **返回值**  |  **说明**  |
| --- | --- | --- |
|  iconName  |  String  |  返回SVG图标的引用路径 #icon-{name}  |
|  position  |  Object  |  返回包含width、height和fontSize的样式对象  |

**事件**  
组件通过 v-on="$listeners" 将所有事件监听器透传给SVG元素，因此支持标准的DOM事件。

**样式**  
组件默认样式设置：  
宽度和高度默认为1em  
垂直对齐偏移-0.15em  
填充颜色继承当前文本颜色(currentColor)  
隐藏溢出内容  
使用inline-block布局

**使用示例**

```text
<template>
  <div>
    <!-- 基本使用 -->
    <SvgIcon name="example" />
    
    <!-- 自定义大小和类名 -->
    <SvgIcon name="user" size="24" svgClass="custom-icon" />
    
    <!-- 指定宽高 -->
    <SvgIcon name="settings" width="32" height="32" />
    
    <!-- 带单位的尺寸设置 -->
    <SvgIcon name="home" width="2rem" height="2rem" />
  </div>
</template>

```

**注意事项**  
使用此组件前需确保已正确引入并注册了相应的SVG图标  
图标渲染大小受父元素字体大小影响，除非明确设置了width、height或size属性