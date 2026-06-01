# AI人员心理健康度评估模块

## 模块概述

AI人员心理健康度评估模块是一个基于脑机接口技术的企业员工心理健康风险评估系统。通过结合问卷调查和脑电波数据采集，实现对员工心理健康状况的全面评估和风险预警。

## 功能特性

### 1. 评估管理
- **员工信息管理**：维护员工基本信息和评估记录
- **批量评估**：支持对多个员工进行批量心理健康评估
- **评估列表**：展示所有员工的评估结果和状态
- **搜索筛选**：支持按姓名、部门、健康状态等条件筛选

### 2. 评估流程
- **基本信息确认**：确认员工信息和评估类型
- **问卷评估**：完成心理健康相关问卷调查
- **脑机检测**：实时采集脑电波数据
- **结果分析**：AI算法分析生成评估报告

### 3. 数据展示
- **评估详情**：展示详细的评估结果和脑机数据
- **趋势分析**：展示员工心理健康状况的变化趋势
- **对比分析**：对比不同时期的评估结果
- **风险评估**：识别心理健康风险因素

### 4. 系统设置
- **评估参数配置**：设置各评估维度的权重
- **阈值设置**：配置健康状态判断阈值
- **设备配置**：配置脑机接口设备参数
- **通知设置**：配置评估提醒和通知方式

## 页面结构

```
src/views/mental-health/
├── index.vue          # 评估管理主页面
├── detail.vue         # 评估详情页面
├── assessment.vue     # 评估流程页面
├── history.vue        # 评估历史页面
└── settings.vue       # 系统设置页面
```

## 路由配置

```javascript
// src/router/mental-health.js
export default [
  {
    path: '/mental-health',
    name: 'MentalHealthManagement',
    component: () => import('@/layout'),
    meta: {
      title: 'AI人员心理健康度评估',
      icon: 'el-icon-brain'
    },
    children: [
      {
        path: '',
        name: 'MentalHealthIndex',
        component: () => import('@/views/mental-health/index'),
        meta: {
          title: '评估管理',
          icon: 'el-icon-s-data'
        }
      },
      // ... 其他子路由
    ]
  }
]
```

## API接口

### 评估管理接口

```javascript
// 获取评估列表
export function getAssessmentList(params)

// 获取评估详情
export function getAssessmentDetail(id)

// 创建评估
export function createAssessment(data)

// 批量评估
export function batchAssessment(data)
```

### 脑机数据接口

```javascript
// 获取脑机数据
export function getBrainData(params)

// 开始脑机监测
export function startBrainMonitoring(data)

// 停止脑机监测
export function stopBrainMonitoring(id)
```

### 设置管理接口

```javascript
// 获取评估设置
export function getAssessmentSettings()

// 更新评估设置
export function updateAssessmentSettings(data)

// 测试设备连接
export function testDeviceConnection(data)
```

## 组件使用示例

### 1. 评估管理页面

```vue
<template>
  <page-card :title="$route.meta.title" border :go-back="goBack">
    <div class="mental-health-dashboard">
      <!-- 概览数据卡片 -->
      <div class="overview-cards">
        <!-- 员工统计信息 -->
      </div>
      
      <!-- 搜索栏 -->
      <div class="search-section">
        <!-- 搜索条件 -->
      </div>
      
      <!-- 评估列表 -->
      <space-table-page
        :table-data="tableData"
        :table-columns="tableColumns"
        :pagination="pagination"
        :loading="loading"
        @pagination-change="handlePaginationChange"
      >
        <template #columnAfter="{ row }">
          <!-- 操作按钮 -->
        </template>
      </space-table-page>
    </div>
  </page-card>
</template>
```

### 2. 评估流程页面

```vue
<template>
  <page-card :title="$route.meta.title" border :go-back="goBack">
    <div class="mental-health-assessment">
      <!-- 评估进度 -->
      <el-steps :active="currentStep" finish-status="success">
        <!-- 步骤配置 -->
      </el-steps>
      
      <!-- 步骤内容 -->
      <div class="step-content">
        <!-- 各步骤的具体内容 -->
      </div>
      
      <!-- 操作按钮 -->
      <div class="step-actions">
        <!-- 导航按钮 -->
      </div>
    </div>
  </page-card>
</template>
```

### 3. 脑机数据展示

```vue
<template>
  <el-card class="brain-data" header="脑机数据监测">
    <div class="monitoring-status">
      <!-- 监测状态指示器 -->
    </div>
    
    <div class="monitoring-data">
      <!-- 实时数据展示 -->
    </div>
    
    <div class="monitoring-timer">
      <!-- 监测时间显示 -->
    </div>
  </el-card>
</template>
```

## 数据模型

### 评估结果数据结构

```javascript
{
  id: 1,
  employeeName: '张三',
  department: '生产部',
  position: '操作工',
  healthScore: 85,
  healthStatus: 'healthy', // healthy, risk, highRisk
  assessmentDate: '2024-01-15 10:30:00',
  nextAssessmentDate: '2024-04-15 10:30:00',
  assessor: '李医生'
}
```

### 脑机数据结构

```javascript
{
  alpha: 10.5,      // α波频率 (Hz)
  beta: 15.2,       // β波频率 (Hz)
  theta: 6.8,       // θ波频率 (Hz)
  delta: 2.1,       // δ波频率 (Hz)
  attention: 75,    // 注意力指数 (%)
  relaxation: 68    // 放松指数 (%)
}
```

### 评估设置结构

```javascript
{
  assessmentConfig: {
    overallWeight: 30.0,      // 综合评估权重
    stressWeight: 25.0,       // 压力评估权重
    anxietyWeight: 25.0,      // 焦虑评估权重
    depressionWeight: 20.0,   // 抑郁评估权重
    brainDataWeight: 40.0,    // 脑机数据权重
    questionnaireWeight: 60.0 // 问卷数据权重
  },
  thresholdSettings: {
    healthyThreshold: 80,     // 健康状态阈值
    riskThreshold: 60,        // 风险状态阈值
    highRiskThreshold: 40     // 高风险阈值
  }
}
```

## 使用注意事项

### 1. 数据安全
- 心理健康数据属于敏感信息，需要严格的数据保护措施
- 确保数据传输和存储的加密安全
- 实施访问权限控制，限制数据访问范围

### 2. 设备连接
- 确保脑机接口设备正确连接和配置
- 定期检查设备状态和连接稳定性
- 提供设备连接测试功能

### 3. 评估准确性
- 定期校准评估算法和阈值设置
- 结合专业心理医生的建议优化评估模型
- 持续收集反馈数据改进评估准确性

### 4. 用户体验
- 提供清晰的操作指引和说明
- 优化评估流程，减少用户操作复杂度
- 提供详细的结果解释和建议

## 扩展功能

### 1. 干预措施管理
- 根据评估结果自动推荐干预措施
- 跟踪干预措施的执行效果
- 生成干预效果评估报告

### 2. 预警系统
- 设置心理健康风险预警阈值
- 自动发送预警通知给相关人员
- 建立应急响应机制

### 3. 数据分析
- 提供更丰富的数据可视化图表
- 支持多维度数据分析
- 生成趋势分析报告

### 4. 移动端支持
- 开发移动端应用
- 支持移动设备数据采集
- 提供移动端评估功能 