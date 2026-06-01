

# 使用示例

## 1 SpaasForm 表单组件使用方法

## 完整使用示例

```html
<template>
	<space-form
		v-if="showForm"
		ref="spaceForm"
		:key="instId"
		v-bind="formOptions"
	/>
</template>
<script>
	export default {
		data() {
	    return {
				showForm: false,
	      permission: null,
				formOptions: {
					 alias: '', //必填 当autoLoadForm是true或默认值时必填,false的时候可选
	         pkId: '', //可选
	         readonly: false, //可选
	         autoLoadForm: true, //可选
					 contextData: {} //可选拓展配置
					 user: { }, //可选用户属性
					setInitData: Function,
					projectCode: {},// 项目Code
					appId_key: '' //系统的应用Id可选
					baseOptions: { //可选 默认值: metadata{} data{} wizard:1 template:''
							metadata: {},
							data: {},
							wizard: 1,
							template: "",
						},
					baseUrl: ""//可选 请求地址的前缀
				},
			}
		}
	}
</script>
```

### <a id="spaasFormConfig" href="#">SpaasForm 配置</a>

| 参数         | 说明                                             | 类型     | 可选值     | 默认值 |
| ------------ | ------------------------------------------------ | -------- | ---------- | ------ |
| permission   | 表单的属性权限                                   | Object   | -          | -      |
| contextData  | 表单上下文                                       | Object   | -          | -      |
| alias        | 表单别名(form 表单自动渲染用)                    | String   | -          | -      |
| pkId         | 表单 Id(form 表单自动渲染用)                     | String   | -          | -      |
| readonly     | 表单控件是否只读                                 | Boolean  | true,false | false  |
| autoLoadForm | 表单控件是否自动渲染（跟 alias 和 pkId）组合使用 | Boolean  | true,false | true   |
| user         | 可选用户属性                                     | Object   | -          | -      |
| setInitData  | 表单初始化执行的方法                             | Function | -          | -      |
| projectCode  | 项目 Code                                        | Object   | -          | -      |
| appId_key    | 系统的应用 Id                                    | String   | -          | -      |
| baseOptions  | 表单的属性,调用 loadForm 用                      | Object   | -          | -      |
| baseUrl      | 指定表单内部逻辑请求的 URL 前缀                  | String   | -          | -      |

### Methonds

| 方法名   | 说明     | 参数                                          | 默认值                                                                   |
| -------- | -------- | --------------------------------------------- | ------------------------------------------------------------------------ |
| loadForm | 重置表单 | baseOptions = this.baseOptions, contextData = | baseOptions: { metadata{} data{} wizard:1 template:'' } , contextData:{} |
