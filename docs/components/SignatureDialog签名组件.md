# SignatureDialog签名组件

## 使用方式

```vue
<template>
    <SignatureDialog ref="signatureRef" @getResultImg="getResultImg" />
</template>

<script>
import SignatureDialog from '@/components/SignatureDialog';

export default {
	components: { SignatureDialog },
	data() {
		resultImg: '',
	},
	methods: {
        open(){
          this.$refs.signatureRef.open();
        },
        close(){
          this.$refs.signatureRef.close();
        },
		getResultImg(val) {
			this.resultImg = val;
        }
    }
};
</script>

<style scoped></style>

```

## 回调方法

|  方法名  |  说明  |
| --- | --- |
|  getResultImg(val)  |  确定之后回调, 获取签名数据  |

## 使用refs 方法

|  **名称**  |  **说明**  |
| --- | --- |
|  this.$refs.signatureRef.open();  |  打开签名  |
|  this.$refs.signatureRef.close();  |  关闭签名  |