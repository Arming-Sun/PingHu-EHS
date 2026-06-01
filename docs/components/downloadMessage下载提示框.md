# downloadMessage下载提示框

## 使用方式

```vue
<template>
    <downloadMessage ref="downloadMessage" />
</template>

<script>
import downloadMessage from '@/components/downloadMessage'

export default {
	components: { downloadMessage },
	data() {
	},
	methods: {
        open(){
          this.$refs.downloadMessage.openDialog();
        },
        close(){
          this.$refs.downloadMessage.close();
        },
		handleExport() {
			this.$refs.downloadMessage.openDialog();
        }
    }
};
</script>

<style scoped></style>

```

## 使用refs 方法

|  **名称**  |  **说明**  |
| --- | --- |
|  this.$refs.downloadMessage.openDialog();  |  打开下载弹框  |
|  this.$refs.downloadMessage.close();  |  关闭下载弹框  |