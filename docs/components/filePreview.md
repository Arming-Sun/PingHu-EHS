# filePreview

## 概览

#### 组件描述

图片文件预览

引入方式（页面引入）

```plaintext
import filePreview from '@/components/preview';
components: {
  filePreview
}
```

使用方式

```html
<!-- 附件预览 -->
 <file-preview ref="filePreview"></file-preview>
```

## Attributes

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  title  |  标题  |  String  |  \-  |  预览  |

## Methonds

|  事件名称  |  说明  |  参数  |
| --- | --- | --- |
|  show  |  显示组件  |  { url: xxx, imgShow: true }  |
|  hide  |  隐藏组件  |  \-  |