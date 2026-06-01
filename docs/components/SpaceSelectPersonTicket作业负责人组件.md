# SpaceSelectPersonTicket作业负责人组件

## 使用方式

```vue
<template>
   <SpaceSelectPersonTicket
			ref="personRef"
			:policy-list="policyList"
			:show-qualification-certificate="true"
			@get-data="getData"
		/>
</template>

<script>
import SpaceSelectPersonTicket from '@/components/SpaceSelectPersonTicket';

export default {
	components: { SpaceSelectPersonTicket },
	data() {
		model: '',
	},
	methods: {
      	openSpaceSelectPerson() {
          this.$refs.personRef.openDialog();
        },
        closeSpaceSelectPerson() {
          this.$refs.personRef.dialog.visible=false;
        },
		getData(val=[]) {
			this.model = val;
        }
    }
};
</script>

<style scoped></style>

```

## 回调方法

|  方法名  |  说明  |
| --- | --- |
|  getData(val)  |  确定之后回调, 获取选择的人员数据  |

## 使用refs 方法

|  **名称**  |  **说明**  |
| --- | --- |
|  this.$refs.personRef.openDialog()  |  打开人员弹框  |
|  closeSpaceSelectPerson()  |  关闭 人员弹框  |