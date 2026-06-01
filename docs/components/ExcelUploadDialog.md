# ExcelUploadDialog

## 组件介绍

这是一个用于 Excel 文件上传的对话框组件，支持文件格式验证、大小限制、模板下载等功能。

## 属性 (Props)

|  属性名  |  类型  |  默认值  |  必填  |  说明  |
| --- | --- | --- | --- | --- |
|  action  |  String  |  ''  |  是  |  上传接口地址  |
|  defaultUrl  |  String  |  ''  |  否  |  默认上传地址  |
|  existPhoneListStr  |  String  |  ''  |  否  |  已存在的电话号码列表字符串  |

## 事件 (Events)

|  事件名  |  参数  |  说明  |
| --- | --- | --- |
|  re-search  |  (res: Object)  |  上传成功后触发，返回上传结果  |
|  download-template  |  \-  |  下载模板时触发  |
|  submit-import  |  ({uploadFile: File})  |  提交导入时触发  |

## 方法 (Methods)

|  方法名  |  参数  |  说明  |
| --- | --- | --- |
|  openDialog  |  (val: {templateName: string})  |  打开上传对话框  |
|  headerInit  |  \-  |  初始化请求头，包含签名信息  |
|  handClose  |  \-  |  关闭对话框  |
|  uploadSuccess  |  (res: Object)  |  处理上传成功回调  |
|  uploadFail  |  (e: Error)  |  处理上传失败回调  |
|  submit  |  \-  |  提交表单，触发文件上传  |

## 主要功能

1.  **文件上传验证**
    
    *   仅支持 .xlsx 和 .xls 格式
        
    *   文件大小限制在 2MB 以内
        
    *   必填项验证
        
2.  **请求头处理**
    
    *   自动添加项目编码
        
    *   自动添加租户编码
        
    *   支持 Bearer token 认证
        
    *   支持自定义签名
        
3.  **UI 交互**
    
    *   支持文件上传进度展示
        
    *   上传成功/失败提示
        
    *   支持模板下载
        
    *   自定义对话框标题
        

## 使用示例

```vue
<template>
  <excel-upload-dialog
    ref="uploadDialog"
    action="/api/upload"
    :default-url="defaultUploadUrl"
    @re-search="handleSearch"
    @download-template="handleDownload"
  />
</template>

<script>
export default {
  methods: {
    openUploadDialog() {
      this.$refs.uploadDialog.openDialog({
        templateName: '导入模板.xlsx'
      });
    },
    handleSearch(res) {
      console.log('上传成功，刷新列表');
    },
    handleDownload() {
      console.log('下载模板');
    }
  }
}
</script>
```