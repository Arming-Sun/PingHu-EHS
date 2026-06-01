# space-dialog

## 概览

安装方式 npm install --save space-dialog

引入方式（建议全局引入）

```javascript
// 全局组件
import SpaceDialog from 'space-dialog'; // 全局card组件-注册

Vue.component('SpaceDialog', SpaceDialog);
```

引用方式：

```html
<space-dialog
  :visible.sync="dialog.visible"
  :title="dialog.title"
  :submit="submit"
  :cancel="cancel"
>
  xxxx
</space-dialog>
```

## 组件

**Attributes**

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  title  |  标题  |  String  |  弹窗标题  |  \-  |
|  visible  |  控制是否显示  |  Boolean  |  true / false  |  \-  |
|  width  |  弹窗宽度  |  String  |  \-  |  50%  |
|  fullscreen  |  是否为全屏 Dialog  |  Boolean  |  true / false  |  false  |
|  top  |  Dialog CSS 中的 margin-top 值  |  String  |  \-  |  15vh  |
|  close-on-click-modal  |  是否可以通过点击 modal 关闭 Dialog  |  Boolean  |  true / false  |  false  |
|  close-on-press-escape  |  是否可以通过按下 ESC 关闭 Dialog  |  Boolean  |  true / false  |  true  |
|  submit-text  |  底部确认按钮文本  |  String  |  \-  |  确认  |
|  cancel-text  |  底部取消按钮文本  |  String  |  \-  |  取消  |
|  beforeClose  |  离开弹窗方法  |  Function  |  \-  |  \-  |
|  submit  |  底部确认按钮方法，会启用默认 submit-text  |  Function  |  \-  |  \-  |
|  cancel  |  底部取消按钮方法，会启用默认 cancel-text  |  Function  |  \-  |  \-  |

**Slot**

|  方法名称  |  说明  |
| --- | --- |
|   |  Dialog 的内容  |
|  title  |  Dialog 标题区的内容  |
|  footer  |  Dialog 按钮操作区的内容  |