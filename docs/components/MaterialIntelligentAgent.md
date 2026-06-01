# 应急物资智能管理组件

## 功能概述

应急物资智能管理组件（MaterialIntelligentAgent）是一个用于实现应急物资智能录入和智能盘点的工具。该组件采用AI技术，通过识别物资采购清单、Excel表格或物资照片，实现物资信息的自动提取和盘点。

主要功能：
1. 智能录入：通过上传物资清单或图片，自动识别物资信息并批量录入
2. 智能盘点：通过上传物资照片或扫描件，自动识别物资并与系统记录进行对比，生成盘点报告

## 组件路径

```
src/views/emergency/material/components/MaterialIntelligentAgent.vue
```

## 引入方式

```javascript
import MaterialIntelligentAgent from './components/MaterialIntelligentAgent.vue';

export default {
  components: {
    MaterialIntelligentAgent
  }
}
```

## 组件使用

### 基础用法

```html
<material-intelligent-agent
  ref="intelligentAgent"
  :visible.sync="intelligentAgentVisible"
  @close="handleIntelligentAgentClose"
/>
```

### 组件参数

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| ---- | ---- | ---- | ------ | ------ |
| visible | 是否显示弹窗 | Boolean | true/false | false |
| title | 弹窗标题 | String | - | "应急物资智能管理" |

### 事件

| 事件名称 | 说明 | 回调参数 |
| -------- | ---- | -------- |
| close | 弹窗关闭回调 | - |
| update:visible | 更新visible值 | - |

### 方法

可通过ref获取组件实例并调用内部方法：

```javascript
// 打开智能物资管理弹窗
this.$refs.intelligentAgent.dialogVisible = true;
```

## 使用示例

```javascript
<template>
  <div>
    <el-button type="success" @click="openIntelligentAgent">打开智能物资管理</el-button>
    
    <material-intelligent-agent
      ref="intelligentAgent"
      :visible.sync="intelligentAgentVisible"
      @close="handleClose"
    />
  </div>
</template>

<script>
import MaterialIntelligentAgent from './components/MaterialIntelligentAgent.vue';

export default {
  components: {
    MaterialIntelligentAgent
  },
  data() {
    return {
      intelligentAgentVisible: false
    };
  },
  methods: {
    openIntelligentAgent() {
      this.intelligentAgentVisible = true;
    },
    handleClose() {
      // 弹窗关闭后的操作，如刷新数据等
      this.fetchMaterialList();
    }
  }
};
</script>
```

## 智能物资录入功能说明

智能物资录入功能通过以下步骤实现：

1. 用户上传物资清单文件（支持图片、PDF、Excel等格式）
2. 系统自动识别文件内容，提取物资信息
3. 将识别结果展示在界面上，用户可以编辑识别结果
4. 确认无误后，用户可以将识别结果批量录入系统

## 智能盘点功能说明

智能盘点功能通过以下步骤实现：

1. 用户上传物资照片或扫描件
2. 系统自动识别照片中的物资信息
3. 与系统记录进行对比，生成盘点报告
4. 用户确认盘点结果，系统自动更新物资状态

## 注意事项

1. 智能识别功能对图片清晰度有一定要求，请确保上传的图片或文档清晰可读
2. 识别结果可能存在误差，建议用户在确认录入前检查识别结果
3. 对于特殊物资，可能需要手动编辑识别结果以确保信息准确性 