# 园区平台 - 个人工作台

## 功能介绍

个人工作台是园区平台的核心功能之一，主要提供以下功能：

1. **待办提醒**：集中展示用户需要处理的各类待办事项
   - 重大危险源动态风险评估结果
   - 隐患逾期整改
   - 双重预防机制在线抽查异常
   - 作业票抽查业务

2. **最近处理**：展示用户最近处理过的事项，方便快速查看和跟踪

## 组件使用

### 路由配置

园区平台的路由配置在 `src/router/modules/park-platform.js` 文件中：

```javascript
import Layout from '@/layout'

export default {
  path: '/park-platform',
  component: Layout,
  name: 'ParkPlatform',
  meta: {
    title: '园区平台',
    icon: 'el-icon-office-building'
  },
  children: [
    {
      path: 'workspace',
      name: 'PersonalWorkspace',
      component: () => import('@/views/park-platform/workspace/index.vue'),
      meta: {
        title: '个人工作台',
        icon: 'el-icon-s-tools'
      }
    }
  ]
}
```

### API 接口

个人工作台的API接口定义在 `src/api/park-platform.js` 文件中：

```javascript
import request from '@/plugins/request'

// 获取个人工作台待办事项数据
export function getWorkspaceTodoList() {
  return request({
    url: '/api/park-platform/workspace/todo',
    method: 'get'
  })
}

// 获取个人工作台最近处理事项
export function getWorkspaceRecentList() {
  return request({
    url: '/api/park-platform/workspace/recent',
    method: 'get'
  })
}
```

### 数据格式

#### 待办事项数据格式

```javascript
[
  {
    type: 'risk-assessment', // 类型标识
    count: 3, // 待办数量
    title: '重大危险源动态风险评估' // 标题（可选，前端已定义）
  },
  {
    type: 'hazard-rectify',
    count: 5
  },
  {
    type: 'double-prevention',
    count: 2
  },
  {
    type: 'workticket-check',
    count: 4
  }
]
```

#### 最近处理事项数据格式

```javascript
[
  {
    type: '隐患整改', // 类型
    title: '1号车间电气线路老化隐患', // 标题
    status: '已完成', // 状态：已完成、已通过、已提交、处理中、已拒绝
    date: '2023-05-10 14:30:22', // 处理时间
    route: '/risk/hazard-detail', // 跳转路由
    params: { id: '1001' } // 路由参数
  }
]
```

## 使用示例

在个人工作台页面中，通过API获取待办事项和最近处理事项数据：

```javascript
import { getWorkspaceTodoList, getWorkspaceRecentList } from '@/api/park-platform'

export default {
  created() {
    this.fetchTodoData()
    this.fetchRecentData()
  },
  methods: {
    async fetchTodoData() {
      try {
        const res = await getWorkspaceTodoList()
        if (res && res.code === 200 && res.data) {
          // 处理待办数据
        }
      } catch (error) {
        console.error('获取待办数据失败', error)
      }
    },
    async fetchRecentData() {
      try {
        const res = await getWorkspaceRecentList()
        if (res && res.code === 200 && res.data) {
          this.recentItems = res.data
        }
      } catch (error) {
        console.error('获取最近处理数据失败', error)
      }
    }
  }
}
```

## 注意事项

1. 待办事项的类型标识必须与前端定义的一致，包括：
   - `risk-assessment`: 重大危险源动态风险评估
   - `hazard-rectify`: 隐患逾期整改
   - `double-prevention`: 双重预防机制在线抽查异常
   - `workticket-check`: 作业票抽查

2. 最近处理事项的状态值会影响前端显示的标签颜色：
   - `已完成`、`已通过`: 绿色
   - `已提交`: 蓝色
   - `处理中`: 黄色
   - `已拒绝`: 红色

3. 如果API接口暂未实现，前端会使用模拟数据进行展示 