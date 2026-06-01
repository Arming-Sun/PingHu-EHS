# buttonSet

## 使用方式

```html

<buttonSet
    :btn-data="btnData()"
    class="button_set"
    :option="{ isHidden: true, showNum: 4, trigger: 'click', placement: 'top' }"
></buttonSet>

import buttonSet from '@/components/buttonSet.vue';

  components: {
    buttonSet
  },

 methods: {
     btnData() {
      const vm = this;
      return [
        {
          name: '匹配',
          handler: function () {
            vm.fn_route__match();
          },
          v_if: function () {
            return true;
          },
          v_noBtn: vm.permission.matchBtn,
          v_disabled:
            vm.baseInfo[BASEINFO.billingStatus] != 0 ||
            !vm.baseInfo[BASEINFO.settleStatus] ||
            vm.baseInfo[BASEINFO.frozenStatus] != 0
        }
      }
    }
 }

```

## 组件

**Attributes**

|  参数  |  说明  |  类型  |  默认值  |
| --- | --- | --- | --- |
|  btnData  |  按钮数据  |  Array  |  \[\]  |
|  row  |  该行数据  |  Object  |  {}  |
|  option  |  设置  |  Object  |  {   isHidden: true,   showNum: 3,   trigger: 'click',   placement: 'left' }  |