# OverViewDetails 统计数据概览组件

# OverViewDetails 统计数据概览组件

## 组件介绍

OverViewDetails 是一个设备概览详情组件，用于展示设备相关的统计信息，包括设备总数、在线数量、离线数量、告警设备数量等。该组件支持产品筛选和实时刷新功能。

## 功能特点

*   支持产品筛选
    
*   显示设备统计信息
    
*   支持数据实时刷新
    
*   支持点击跳转到设备列表
    
*   支持不同状态设备的快速筛选
    

## 属性说明

|  **属性名**  |  **类型**  |  **默认值**  |  **说明**  |
| --- | --- | --- | --- |
|  appCode  |  String  |  ‘’  |  系统参数代码  |
|  belongSystem  |  String  |  ‘’  |  所属系统  |
|  productId  |  String  |  ‘’  |  产品ID  |

## 事件

|  **事件名**  |  **说明**  |  **回调参数**  |
| --- | --- | --- |
|  refresh  |  刷新数据时触发  |  当前选择的产品ID  |

## 数据结构

### deviceCount 对象结构

```plaintext
{
  totalNum: Number,    // 设备总数
  onlineNum: Number,   // 在线设备数
  offlineNum: Number,  // 离线设备数
  alarmNum: Number     // 告警设备数
}

```

### productList 数组结构

```plaintext
[
  {
    id: String,    // 产品ID
    name: String,  // 产品名称
    code: String   // 产品代码
  }
]

```

## 使用示例

```plaintext
<template>
  <overview-details
    app-code="fire-summary"
    :product-id="currentProductId"
    @refresh="handleRefresh"
  />
</template>

<script>
export default {
  data() {
    return {
      currentProductId: ''
    }
  },
  methods: {
    handleRefresh(productId) {
      console.log('当前选择的产品ID:', productId)
    }
  }
}
</script>

```

## 功能说明

### 1. 产品筛选

*   支持从下拉列表中选择产品
    
*   包含"全部产品"选项
    
*   支持产品搜索过滤
    

### 2. 设备统计

*   设备总数：显示所有设备数量
    
*   在线总数：显示在线设备数量（绿色显示）
    
*   离线总数：显示离线设备数量（灰色显示）
    
*   告警设备总数：显示告警设备数量（红色显示）
    

### 3. 交互功能

*   点击统计数字可跳转到对应的设备列表页面
    
*   支持手动刷新数据
    
*   支持通过 URL 参数进行产品筛选
    

## 样式定制

组件使用 SCSS 编写样式，可以通过以下类名进行样式覆盖：

*   `.overview-head` - 组件根容器
    
*   `.overview-device` - 设备信息容器
    
*   `.overview-device-item` - 设备信息项
    
*   `.text-danger` - 告警状态样式
    
*   `.text-success` - 在线状态样式
    
*   `.text-disables` - 离线状态样式
    
*   `.text-warning` - 警告状态样式
    

## 注意事项

1.  组件依赖路由配置中的 meta.search 信息
    
2.  需要确保 API 接口正确配置
    
3.  组件会自动处理产品列表的获取和设备统计数据的更新
    
4.  支持通过 usePlatformApi 配置是否使用平台 API