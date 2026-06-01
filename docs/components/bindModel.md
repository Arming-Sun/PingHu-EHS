# bindModel

## 使用方式

```html

	<bindModel
          ref="bindModel"
          :key="bindModelDialog.visible"
          style="height: 460px"
          :modelData="modelData"
          :pricingType="pricingType"
          :price="row.price">
    </bindModel>


import bindModel from '@/views/priceCenter/priceManage/components/bindModel';

  components: {
    bindModel
  },

 methods: {
 }

```

## 组件

**Attributes**

|  参数  |  说明  |  类型  |  默认值  |
| --- | --- | --- | --- |
|  modelData  |  默认选中  |  Array  |  \[\]  |
|  pricingType  |  定价类型  |  String  |  ''  |
|  price  |  价格  |  Number  |  \-1  |

## 使用refs获取值

|  **名称**  |  **说明**  |
| --- | --- |
|  checkedArr  |  所选的模型  |
|  unitPriceTotal  |  设置的租金单价  |