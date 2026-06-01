# space-workorder

# 使用示例

## 工单轨迹

### 使用指南

```html
<template>
  <workorder-progress
    ref="progress"
    :inst-id="instId"
    :toekn="token"
    :process-state="processState"
    :spaas-api-config="spaasApiConfig"
  >
		<!-- <template #default="{progressMap, progressSource}">
			{{ JSON.stringify(progressSource) }}
		</template> -->
		<!-- <template #empty="{status}">
			<span>{{ status }}</span>
		</template> -->
	</workorder-progress>
</template>
<script>
  import { SpaceWorkorderProgress as WorkorderProgress } from 'space-workorder';
  // 引入自定义http请求方法
  import Request from 'customRequest';
  export default {
    components: {
      WorkorderProgress
    },
    data() {
      return {
        token: '',
        instId: '',
        processState: '',
        spaasApiConfig: {
          request: Request,
          baseUrl: '/api'
        }
      }
    }
  }
</script>
```

### Attributes

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  token  |  用户 token，用户附件下载，图片显示。若无附件可不传  |  string  |  \-  |  \-  |
|  instId  |  流程实例ID  |  string  |  \-  |  \-  |
|  processState  |  流程实例状态  |  string/number  |  \-  |  \-  |
|  pending  |  正在加载数据时的提示语  |  string  |  \-  |  数据加载中···  |
|  reject  |  加载数据失败时的提示语  |  string  |  \-  |  数据加载失败  |
|  empty  |  数据加载完成，但空数据时的提示语  |  string  |  \-  |  暂无数据  |
|  spaasApiConfig  |  接口配置[参考下表](#spaasApiConfig)  |  object  |  \-  |  \-  |

### [Attributes spaasApiConfig](#)

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  request  |  自定义HTTP请求对象  |  Object  |  \-  |  \-  |
|  baseUrl  |  baseUrl  |  string  |  \-  |  \-  |
|  getHistory  |  自定义轨迹接口  |  Function(instId, {pageNo, pageSize})  |  \-  |  \-  |

### Methonds

|  方法名  |  说明  |  参数  |
| --- | --- | --- |
|  reload  |  重置数据  |  \-  |

### Slots

|  Name  |  说明  |  参数  |
| --- | --- | --- |
|  defautl  |  自定义轨迹列表  |  {progressMap, progressSource} - 处理之后的轨迹列表`progressMap`,接口返回的轨迹列表`progressSource`  |
|  empty  |  自定义空数据的展示  |  {status} - 当前组件加载数据的状态(`pending`:正在加载，`reject`:加载失败，`empty`:加载完成，但数据为空)  |

## 流程任务审批组件

### 使用指南

```html
<template>
  <task-tool
    :inst-id="instId"
    :toekn="token"
    :user-info="userInfo"
    :before-open="beforeOpen"
    :before-btns-change="beforeBtnsChange"
    :spaas-api-config="spaasApiConfig"
    :after-request="afterRequest"
    :before-request="beforeRequest"
  ></task-tool>
</template>
<script>
  import { SpaceTaskTool as TaskTool } from 'space-workorder';
  // 引入自定义http请求方法
  import Request from 'customRequest';
  export default {
    components: {
      TaskTool
    },
    data() {
      return {
        token: '',
        instId: '',
        userInfo: {},
        spaasApiConfig: {
          request: Request,
          baseUrl: '/api'
        }
      }
    },
    methods: {
      // 执行默认操作之前事件，参数为 按钮配置、默认事件的回调函数
      beforeOpen(options, done) {
        // console.log(options)
        // done()
      },
      // 生成按钮组前事件，参数为按钮集合
      beforeBtnsChange(btns) {
        // console.log(btns)
      },
      // 审批操作执行完之后的回调
      afterRequest({ btn, res }) {
        // console.log(btn, res)
      },
      // 审批操作执行前的回调
      beforeRequest({ btn }) {
        // console.log(btn, res)
      }
    }
  }
</script>
```

### Attributes

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  token  |  用户 token  |  string  |  \-  |  \-  |
|  instId  |  流程实例ID  |  string  |  \-  |  \-  |
|  userInfo  |  用户信息。当前版本主要用用户的ID的`userInfo.userId`,其他信息可忽略  |  object  |  \-  |  \-  |
|  beforeOpen  |  执行默认操作的前置事件  |  Function(options,done)  |  \-  |  \-  |

*   [ ] | - | - |
    

| before-request | 审批操作执行前的回调, 该函数返回 false 时，组件内部不会调用审批接口，需使用者自行调用`btn.submit`方法 | Function({ btn }) | - | - | | after-request | 审批操作执行完之后的回调 | Function({ btn, res }) | - | - | | spaasApiConfig | 接口配置[参考下表](#spaasApiConfig)| Object | - | - |

### [Attributes spaasApiConfig](#)

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  request  |  自定义HTTP请求对象  |  Object  |  \-  |  \-  |
|  baseUrl  |  baseUrl  |  string  |  \-  |  \-  |
|  getInst  |  自定义流程接口  |  Function(instId)  |  \-  |  \-  |
|  getTaskInfo  |  自定义流程任务明细接口  |  Function(taskId)  |  \-  |  \-  |

### Methonds

|  方法名  |  说明  |  参数  |
| --- | --- | --- |
|  reload  |  重置数据  |  \-  |

### Slots

|  Name  |  说明  |  参数  |
| --- | --- | --- |
|  defautl  |  自定义按钮  |   |

## 完整使用示例

```html
<template>
  <div class="workorder-details">
    <space-panel class="m-details-panel" :border="true" title="工单详情" :go-back="goBack">
      <template #header>
        <task-tool
          ref="taskTool"
          :token="token"
          :inst-id="instId"
          :spaas-api-config="spaasApiConfig"
          :after-request="afterApproval"
          :before-request="beforeApproval"
        >
          <el-button>自定义按钮</el-button>
        </task-tool>
      </template>
    </space-panel>
    <section class="m-workorder-progress" label="工单轨迹">
      <workorder-progress
        ref="progress"
        :inst-id="instId"
        :process-state="processState"
        :toekn="token"
        :spaas-api-config="spaasApiConfig"
        class="workorder-progress"
      >
        <!-- <template #default="{progressMap, progressSource}">
          {{ JSON.stringify(progressSource) }}
        </template> -->
        <!-- <template #empty="{status}">
          <span>{{ status }}</span>
        </template> -->
      </workorder-progress>
    </section>
  </div>
</template>
<script>
import { SpaceWorkorderProgress as WorkorderProgress, SpaceTaskTool as TaskTool } from 'space-workorder';
import { request } from '@/plugins';
export default {
  name: 'WorkorderDetailsPage',
  components: {
    WorkorderProgress,
    TaskTool
  },
  data() {
    return {
      token: '',
      instId: '', // 流程实例Id
      processState: '', // 流程状态
      spaasApiConfig: {
        request,
        baseUrl: 'http://spaas-uat.spaceplat.com/api'
      }
    };
  },
  methods: {
    // 执行审批操作后
    async afterApproval({ btn, res }) {
      this.$refs.taskTool.reload(); // 更新审批按钮
      this.$refs.progress.reload(); // 更新工单轨迹
      // console.log({ btn, res })
    },
    // 执行审批操作前
    beforeApproval({ btn }) {
      // console.log(btn);
    }
  }
};
</script>

```