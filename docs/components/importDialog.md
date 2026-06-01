# importDialog

## 概览

#### 组件描述

导入组件

引入方式（页面引入）

```plaintext
import importDialog from '@/components/importDialog/index.vue';
components: {
  detailBox
}
```

使用方式

```html
<import-dialog
	ref="importDialog"
	:fail-document="failDocument"
	@handleImport="handleImport"
	@downloadTemplate="downloadTemplate"
	@downloadImportFailDocument="downloadImportFailDocument"
>
</import-dialog>
```

## Attributes

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  failDocument  |  错误提示  |  String  |  \-  |   |

## Events

|  事件名称  |  说明  |  参数  |
| --- | --- | --- |
|  open  |  显示组件  |  \-  |
|  close  |  隐藏组件  |  \-  |
|  handleImport  |  当用户点击提交时会触发该事件  |  \-  |
|  downloadTemplate  |  当用户点击模板下载时会触发该事件  |  \-  |
|  downloadImportFailDocument  |  当导入数据不规范,用户点击下载查看异常项时会触发该事件  |  \-  |

## Methods

|  事件名称  |  说明  |  参数  |
| --- | --- | --- |
|  open  |  用于显示组件  |  \-  |
|  close  |  用于隐藏组件  |  \-  |