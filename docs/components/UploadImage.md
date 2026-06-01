# UploadImage

## 概览

#### 组件描述

单图、多图片上传组件

引入方式（页面引入）

```plaintext
import uploadImg from '@/components/UploadImage/index';
components: {
  uploadImg
}
```

使用方式

```html
<uploadImg
	title=""
	check-value-flag="tenementLogo"
	:max-size="200 / 1024"
	note="支持svg格式，不大于200kb，建议70*70"
	:init-image-url.sync="form.icon"
	:fixed-number="upload.fixedNumber"
	:width="upload.width"
	:height="upload.height"
	:show="false"
	:show-remove="true"
	:type="['svg']"
/>
```

## Attributes

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  title  |  标题  |  String  |  \-  |  \-  |
|  note  |  提示文案  |  String  |  \-  |  支持jpg，jpeg，png，ico格式，不大于10MB，建议800\*600px  |
|  initImageUrl  |  单图初始化数据  |  String  |  \-  |  \-  |

*   [ ] |
    

| show | 预览弹窗是否需要遮罩层 | Boolean | true / false | true | | showRemove | 是否显示删除按钮 | Boolean | true / false | false| | multiple | 多图开关 | Boolean | true / false | false | | limit | 多图上传个数 | Number | 正整数 | 3 | | fixedNumber | 剪裁框比例设置 | Array | - | \[4, 3\]| | width | 单图剪裁框宽度 | Number | - | 178| | height | 单图剪裁框高度 | Number | - | 178| | filePath | 文件的存储位置 | String | - | portal| | maxSize | 允许上传的图片大小 (2M) | Number | - | 2| | accept | 接受上传的图片类型 | String | - | image/jpg/jpeg| | type | 允许上传的图片格式 | Array | - | \['png', 'jpeg', 'jpg', 'ico', 'svg'\]|

## Events

|  事件名称  |  说明  |  参数  |
| --- | --- | --- |
|  imgupload  |  上传成功时触发  |  \-  |