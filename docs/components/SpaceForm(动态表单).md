# SpaceForm(动态表单)

## 使用方式

```vue
<template>
	
    <SpaceForm ref="spaceForm" :form-items="formItems" :model="form" :rules="rules">
        <template #leaderLabel>
            <el-button type="text" @click="" class="mg-left-6">
                选择
            </el-button>
        </template>
        <template #leaderInput>
            <div class="min-hei-30">
                <PersonTag v-model="form.leader" :props="tagProps" />
            </div>
        </template>

        <template #mapSelectionLabel>
            <el-button type="text" class="pos-rig" @click="">
                地图选择
            </el-button>
        </template>

        <template #mapSelectionInput>
            <div class="mapSelection">
                <el-input v-model="form.longitude" placeholder="请输入经度"></el-input>
                <el-input v-model="form.latitude" placeholder="请输入维度" class="mg-left-6"></el-input>
            </div>
        </template>
    </SpaceForm>
</template>
<script>
import { SpaceForm } from '@/components/SpaceForm';
export default {
	name: '',
	data() {
		return {
			
			form: {
				leader: []
			},
			rules: {
				teamName: [{ required: true, message: '请输入队伍名称', trigger: ['blur', 'change'] }],
				dutyMobile: [{ required: true, message: '请输入值班电话', trigger: ['blur', 'change'] }],
				leader: [
					{
						required: true,
						trigger: ['blur', 'change'],
						validator: (rule, value, callback) => {
							if (this.form.leader.length == 0) {
								callback(new Error('请选择负责人'));
							} else {
								callback();
							}
						}
					}
				],
				mapSelection: [
					{
						required: true,
						trigger: ['blur', 'change'],
						validator: (rule, value, callback) => {
							if (!this.form.longitude && !this.form.latitude) {
								callback(new Error('请选择地图位置'));
							} else {
								callback();
							}
						}
					}
				]
			}
		};
	},
	computed: {
		formItems() {
			return [
				{
					label: '队伍名称',
					prop: 'teamName',
					span: 8,
					type: 'el-input',
					attrs: {
						placeholder: '请输入队伍名称',
						maxlength: 20,
						showWordLimit: true
					}
				},
				{
					label: '值班电话',
					prop: 'dutyMobile',
					span: 8,
					type: 'el-input',
					attrs: {
						placeholder: '请输入值班电话'
					}
				},
				{
					label: '负责人',
					prop: 'leader',
					span: 8,
					slotLabel: true,
					slotInput: true
				},
				{
					label: '适用行业',
					prop: 'applyBusiness',
					span: 8,
					type: 'el-input',
					attrs: {
						placeholder: '请输入适用行业',
						maxlength: 20,
						showWordLimit: true
					}
				},
				{
					label: '详细地址',
					prop: 'address',
					span: 8,
					type: 'el-input',
					attrs: {
						placeholder: '请输入详细地址',
						maxlength: 20,
						showWordLimit: true
					}
				},
				{
					label: '地图选择',
					prop: 'mapSelection',
					span: 8,
					slotLabel: true,
					slotInput: true
				}
			];
		}
	}	
};
</script>
<style lang="scss" scoped>

</style>

```

## 组件

**Attributes**

|  参数  |  说明  |  类型  |  默认值  |  可选值  |
| --- | --- | --- | --- | --- |
|  form-items  |  表单项  |  Array  |  \[\]  |   |
|  model  |  表单数据对象  |  Object  |  {}  |   |
|  formProps  |  表单属性配置，标签的位置  |  Object  |  {labelPosition: 'top'}  |  {labelPosition:'right/left/top'}  |
|  rules  |  表单验证规则  |  Object  |  {}  |   |