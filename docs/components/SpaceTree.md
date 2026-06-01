# SpaceTree 空间树组件

## 组件说明

SpaceTree 是一个基于 Element UI 的 Tree 组件进行封装的树形控件，支持搜索过滤、右键菜单、节点选择等功能。

## 组件用法

```vue
<template>
	<space-tree :data="treeData" :props="defaultProps" :filter="true" @node-click="handleNodeClick" />
</template>
```

## Props 属性说明

|  参数  |  说明  |  类型  |  默认值  |
| --- | --- | --- | --- |
|  data  |  展示的数据  |  Array  |  \[ \]  |
|  emptyText  |  内容为空时展示的文本  |  String  |  ‘’  |
|  filter  |  是否显示过滤搜索框  |  Boolean  |  false  |
|  defaultExpandedKeys  |  默认展开节点的 keys  |  Array  |  \[ \]  |
|  props  |  配置选项，包含 label、key、children 的配置  |  Object  |  { label: ‘label’, key: ‘key’, children: ‘children’ }  |
|  defaultExpandAll  |  是否默认展开所有节点  |  Boolean  |  false  |
|  setDefaultKey  |  设置默认选中的节点 key  |  String  |  ‘’  |
|  nodeKey  |  节点数据的唯一标识字段  |  String  |  ‘id’  |
|  searchText  |  搜索框的占位文本  |  String  |  ‘请输入’  |
|  filterName  |  过滤时匹配的字段名  |  String  |  ‘label’  |
|  showCheckbox  |  是否显示复选框  |  Boolean  |  false  |
|  checkOnClickNode  |  是否在点击节点时选中节点  |  Boolean  |  false  |
|  checkedKeys  |  默认勾选的节点 key 数组  |  Array  |  \[ \]  |

## Events 事件说明

|  事件名称  |  说明  |  回调参数  |
| --- | --- | --- |
|  node-click  |  节点被点击时的回调  |  (node, data)  |
|  check  |  当复选框被点击时触发  |  (node, checkedStatus)  |
|  check-change  |  节点选中状态发生变化时的回调  |  (data, checked, indeterminate)  |
|  node-contextmenu  |  右键点击节点时触发  |  (event, data, node)  |

## Slots 插槽说明

|  插槽名称  |  说明  |  作用域参数  |
| --- | --- | --- |
|  default  |  自定义树节点内容  |  { node, data }  |
|  contextmenu  |  自定义右键菜单内容  |  { data, node }  |

## Methods 方法说明

|  方法名  |  说明  |  参数  |
| --- | --- | --- |
|  getCurrentNode  |  获取当前被选中节点  |  \-  |
|  filterNode  |  节点过滤方法  |  (value, data)  |

## 示例代码

```vue
<template>
	<space-tree
		:data="treeData"
		:props="defaultProps"
		:filter="true"
		:show-checkbox="true"
		:default-expanded-keys="['1', '2']"
		@node-click="handleNodeClick"
		@check="handleCheck"
	>
		<template #default="{ node, data }">
			<span>{{ data.label }}</span>
		</template>
		<template #contextmenu="{ data, node }">
			<v-contextmenu-item @click="handleContextMenu(data)">
				操作选项
			</v-contextmenu-item>
		</template>
	</space-tree>
</template>

<script>
export default {
	data() {
		return {
			treeData: [
				{
					id: '1',
					label: '一级节点',
					children: [
						{
							id: '1-1',
							label: '二级节点'
						}
					]
				}
			],
			defaultProps: {
				label: 'label',
				key: 'id',
				children: 'children'
			}
		};
	},
	methods: {
		handleNodeClick(data, node) {
			console.log('节点被点击：', data);
		},
		handleCheck(data, checked) {
			console.log('节点选中状态：', checked);
		},
		handleContextMenu(data) {
			console.log('右键菜单点击：', data);
		}
	}
};
</script>
```

## 注意事项

1.  组件依赖 Element UI 的 Tree 组件，使用前请确保已安装相关依赖
    
2.  使用右键菜单功能时，需要配合 v-contextmenu 组件使用
    
3.  过滤搜索功能默认匹配节点的 label 字段，可通过 filterName 属性自定义匹配字段
    
4.  节点的唯一标识默认使用 'id' 字段，可通过 nodeKey 属性自定义