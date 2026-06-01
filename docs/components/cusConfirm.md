# cusConfirm

## 概览

#### 组件描述

自定义确认弹窗,支持自定义提示文案样式

引入方式（建议全局引入）

```javascript
// 全局提示框
import cusConfirm from '@/components/cus-confirm/index';

Vue.prototype.$cusConfirm = cusConfirm;
```

使用方式：

```html
this.$cusConfirm({
	title: 'xx',
	message: 'xxx',
	type: 'warning'
}).then(() => {
		xxx
});
```

## 组件属性

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  title  |  标题  |  String  |  \-  |  提示  |
|  message  |  提示文字  |  String  |  \-  |  确定要删除该数据吗？  |
|  cancelText  |  取消按钮文案  |  String  |  \-  |  取 消  |
|  confirmText  |  确认按钮文案  |  String  |  \-  |  确 定  |
|  confirmShowl  |  是否显示确认按钮  |  Boolean  |  true / false  |  true  |
|  cancelShow  |  是否显示取消按钮  |  Boolean  |  true / false  |  true  |
|  cancelBtnType  |  取消按钮类型  |  String  |  primary/success/info/warning/danger/text  |  \-  |
|  confirmBtnType  |  确认按钮类型  |  String  |  primary/success/info/warning/danger/text  |  primary  |
|  type  |  提示图标类型  |  String  |  info/warning/danger/success  |  warning  |
|  htmlMessage  |  是否自定义消息提示框  |  Boolean  |  true / false  |  false  |