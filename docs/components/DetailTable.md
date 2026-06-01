# detail-table组件

### 使用方式：

```html
<detail-table
  title="测试标题"
  label-width="120"
  :data="baseInfo"
  :props="baseOption"
>
  <template #projectName="{data}">
    <p style="color: red;">{{ data.projectName }}</p>
  </template>
</detail-table>
```
```javascript
export default {
  data() {
    return {
      baseInfo: {
        projectName: "科兴科学",
        roomName: "1栋A1单元-1F配电室",
        roomCode: "KXKXY-JF-PDS-00001",
        roomType: "配电室",
        roomLocation: "科兴科学园1栋A1单元-1F配电室",
        description: "123",
      },
      baseOption: [
        { label: "项目名称", prop: "projectName", span: 24 },
        { label: "机房名称", prop: "roomName", span: 12 },
        { label: "机房编码", prop: "roomCode", span: 12 },
        { label: "机房类型", prop: "roomType", span: 8 },
        { label: "机房位置", prop: "roomLocation", span: 8 },
        {
          label: "二维码",
          event: this.showQrCode,
          eventText: "查看",
          span: 8,
        },
      ],
    };
  },
};
```

## 组件

**Attributes**

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  title  |  标题  |  String  |  标题  |  \-  |
|  data  |  数据源  |  Object  |  数据源  |  null  |
|  props  |  配置项  |  Array  |  参考下表  |  \-  |
|  label-width  |  属性名栏宽度，输入 120，表示宽度 120px  |  String  |  自然数  |  114  |
|  label-empty  |  属性值为空字符串，null，undefined 时显示的内容  |  String  |  \-  |  空字符串  |

**Props**

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  label  |  属性名  |  String  |  \-  |  \-  |
|  value  |  属性值，数据源 data 对应的 key  |  String  |  \-  |  \-  |
|  span  |  栅格占据的列数  |  String  |  1-24 的整数  |  8  |
|  eventText  |  属性值变成事件按钮名  |  String  |  \-  |  \-  |
|  event  |  点击时间按钮触发的方法  |  Function  |  \-  |  \-  |
|  renderHtml  |  value 是否渲染为 html  |  Boolean  |  true/false  |  false  |

**Slot**