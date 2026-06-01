# Editor

## 组件介绍

这是一个基于 Vditor 的 Markdown 编辑器组件，提供了富文本编辑、预览、文件上传等功能。

## 属性 (Props)

|  属性名  |  类型  |  默认值  |  说明  |
| --- | --- | --- | --- |
|  markdownVal  |  String  |  ''  |  编辑器的初始 Markdown 内容  |

## 方法 (Methods)

|  方法名  |  参数  |  返回值  |  说明  |
| --- | --- | --- | --- |
|  setValue  |  (val: string)  |  void  |  设置编辑器内容  |
|  getValue  |  \-  |  Promise  |  获取 Markdown 内容并上传，返回文件 URL  |
|  getHtml  |  \-  |  Promise  |  获取 HTML 内容并上传，返回文件 URL  |
|  getHeadTitle  |  \-  |  Array\<{name: string, id: string}> \| boolean  |  获取文档中的 h1 标题列表  |
|  getAppendix  |  \-  |  Array\<{name: string, url: string}>  |  获取文档中的附件列表  |
|  disabled  |  \-  |  void  |  禁用编辑器  |
|  enable  |  \-  |  void  |  启用编辑器  |

## 主要功能

1.  **编辑器初始化**
    
    *   支持开发和生产环境的 CDN 配置
        
    *   可配置编辑器主题
        
    *   支持代码高亮
        
    *   支持数学公式渲染
        
    *   支持目录大纲显示
        
2.  **文件上传功能**
    
    *   支持图片、Excel、Word、PDF 等文件格式
        
    *   自定义文件名处理
        
    *   支持上传进度回调
        
    *   集成项目权限验证
        
3.  **内容处理**
    
    *   Markdown 与 HTML 格式转换
        
    *   标题自动编号
        
    *   附件提取和管理
        

## 使用示例

```vue
<template>
  <Editor 
    :markdownVal="content"
    ref="editor"
  />
</template>

<script>
export default {
  data() {
    return {
      content: '# Hello World'
    }
  },
  methods: {
    async getContent() {
      const url = await this.$refs.editor.getValue();
      console.log('Markdown URL:', url);
    }
  }
}
</script>
```

## 注意事项

1.  编辑器高度默认为 740px
    
2.  文件上传需要配置正确的 `uploadUrl`
    
3.  标题（h1）长度不能超过 30 个字符
    
4.  在使用 `setValue` 方法时，建议在 `$nextTick` 中调用
    
5.  生产环境下需要正确配置 CDN 路径