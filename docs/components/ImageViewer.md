# ImageViewer

## 组件介绍

这是一个基于 Element UI 的图片查看器组件，支持单张和多张图片预览，具有图片放大、缩小、旋转等功能。

## 数据属性 (Data)

|  属性名  |  类型  |  默认值  |  说明  |
| --- | --- | --- | --- |
|  visible  |  Boolean  |  false  |  控制查看器的显示/隐藏  |
|  urlList   |  Array   |  \[\]  |  图片 URL 列表  |
|  current   |  Number   |  0  |  当前显示图片的索引  |

## 方法 (Methods)

|  方法名  |  参数  |  说明  |
| --- | --- | --- |
|  open  |  (urls: string \\| string\[ \], current: number = 0)  |  打开图片查看器，支持单张或多张图片  |
|  close  |  \-  |  关闭图片查看器  |

## 组件属性

|  属性名  |  类型  |  默认值  |  说明  |
| --- | --- | --- | --- |
|  zIndex  |  Number  |  9999  |  图片查看器的层级  |

## 使用示例

### 基础用法

```vue
<template>
  <div>
    <image-viewer ref="imageViewer" />
    <button @click="preview">预览图片</button>
  </div>
</template>

<script>
export default {
  methods: {
    // 预览单张图片
    previewSingle() {
      this.$refs.imageViewer.open('https://example.com/image.jpg');
    },
    
    // 预览多张图片
    previewMultiple() {
      const images = [
        'https://example.com/image1.jpg',
        'https://example.com/image2.jpg'
      ];
      this.$refs.imageViewer.open(images, 0); // 从第一张图片开始预览
    }
  }
}
</script>
```

## 功能特点

1.  支持单张图片预览
    
2.  支持多张图片预览和切换
    
3.  支持指定起始预览的图片索引
    
4.  提供图片放大、缩小功能（由 Element UI 提供）
    
5.  提供图片旋转功能（由 Element UI 提供）
    
6.  高 z-index 值确保显示在最上层
    

## 注意事项

1.  使用前需要确保项目已安装 Element UI
    
2.  组件基于 Element UI 的 image-viewer，继承了其所有功能
    
3.  传入的图片 URL 必须是有效的图片地址
    
4.  多图片预览时，current 参数不应超过图片数组的长度