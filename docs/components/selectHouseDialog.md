# selectHouseDialog

## 使用方式

```html

	
<selectHouseDialog ref="selectHouseDialog" @selectHouseData="selectHouseData"></selectHouseDialog>


import selectHouseDialog from '@/views/priceCenter/priceManage/Dialog/selectHouseDialog';

  components: {
    selectHouseDialog
  },

 methods: {
//   新增资源
		selectHouse() {
			this.$refs.selectHouseDialog.openDialog(this.tableData);
		},
	// 选择资源
		selectHouseData(val) {
			this.tableData2 = val.map(item => {
				return {
					...item,
					resourceCode: item.internalCode,
					resourceName: item.cascadeName,
					area: item.area
				};
			});
			this.$refs.selectHouseDialog.cancel();
		},

 }

```

## 回调方法

|  方法名  |  说明  |
| --- | --- |
|  selectHouseData(val)  |  确定之后回调, 获取选中的值  |

## 使用refs 方法

|  **名称**  |  **说明**  |
| --- | --- |
|  this.$refs.selectHouseDialog.openDialog(arr)  |  arr 需要回显的资源  |
|  this.$refs.selectHouseDialog.cancel()  |  关闭弹框  |