# DetailInfo(详情页)

## 使用方式

```vue
<template>
<DetailInfo title="消防检查报告" :props="props" :data="detailData"></DetailInfo>
</template>

<script>
import DetailInfo from '@/components/DetailInfo';

export default {
	name: 'details',
	components: { DetailInfo },
	data() {
		return {
			props: [
				{ label: '企业名称', prop: 'firmName', span: 8 },
				{ label: '检查人员', prop: 'checkPerson', span: 8 },
				{ label: '检查日期', prop: 'inspectionDate', span: 8 },
				{ label: '更新时间', prop: 'updateDate', span: 8 }
			],
			detailData: {}
		};
	}
};
</script>

<style scoped lang="scss">

</style>

```

## 组件

**Attributes**

|  参数  |  说明  |  类型  |  默认值  |
| --- | --- | --- | --- |
|  title  |  标题  |  String  |  ''  |
|  props  |  属性字段  |  Array  |  \[\]  |
|  data  |  属性值  |  Object  |  {}  |