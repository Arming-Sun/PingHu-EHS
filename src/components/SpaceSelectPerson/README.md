# SpaceSelectPerson

## 概览

此组件为业务型组件，主要是为了方便使用，并非功能性组件，内部包含借口地址。
目前支持部门/人员，岗位，角色三个选择类型，后续可能会引入更多元素，可自行添加，或者联系fatekao@qq.com

引入方式
```javascript

import { SpaceSelectPerson } from 'space-select-person';

```
引用方式：

``` vue
<template>
	<space-select-person ref="selectPerson" @get-data="getPerson" :category-hide="hideCategorys"></space-select-person>
</template>

<script>
export default {
	components: { SpaceSelectPerson },
	data() {
		return {
			// 需要隐藏的选择类型，内置三个分别为
			// userGroup-部门/人员    position-选岗位    role-选角色
			// 如果需要隐藏岗位和角色，hideCategorys=['position', 'role']
			hideCategorys: [],
		};
	},
	mounted() {
		// type: 0=个人   1=角色   2=部门   3=岗位
		let users = [
			{type: 1, code: 'xxx', name: 'xxx'},
			{type: 2, code: 'xxx', name: 'xxx'},
		]
		// 打开选择人员弹窗
		this.$refs.selectPerson.openDialog(users);
	},
	getPerson(users) {
		console.log(users)
	},
};
</script>
```

## 组件

**Attributes**

| 参数        | 说明              | 类型    | 可选值 | 默认值      |
| ----------  | ----------------- | ------ | ----- | ---------- |
| get-data    | 获取数据          | Array   | - | - |
| category-hide | 传入需要隐藏的选择类型  | Array | userGroup-部门/人员    position-选岗位    role-选角色 | [] |

