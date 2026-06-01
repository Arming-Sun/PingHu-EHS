# TicketTemplate作业票模版

```vue
<template>
   <PreviewDialog ref="previewDialog"></PreviewDialog>
</template>

<script>
import PreviewDialog from '@/components/PreviewDialog';

export default {
	components: { PreviewDialog },
	data() {
		model: '',
	},
	methods: {
      	handlePreview() {
          this.$refs.previewDialog.open();
        }
    }
};
</script>

<style scoped></style>

```

## 使用refs 方法

|  **名称**  |  **说明**  |
| --- | --- |
|   this.$refs.previewDialog.open()  |  打开预览弹框  |