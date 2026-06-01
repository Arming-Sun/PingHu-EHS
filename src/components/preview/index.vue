<template>
  <space-dialog
    width="620px"
    title="文件预览"
    :visible.sync="dialogVisible"
    destroy-on-close
  >
    <img
      v-if="dialogContent.imgShow"
      class="file-img"
      :src="dialogContent.url"
      alt=""
    />
    <iframe
      v-else
      class="file-preview"
      :src="dialogContent.url"
      frameborder="0"
    ></iframe>
    <template slot="footer"></template>
  </space-dialog>
</template>

<script>
export default {
  data() {
    return {
      dialogVisible: false,
      dialogContent: {
        url: "",
        imgShow: true
      }
    };
  },
  methods: {
    show(data) {
      this.dialogVisible = true;
      this.dialogContent = data;
    },
    hide() {
      this.dialogVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
.file-img {
  margin: 0 auto;
  width: 100%;
  height: 500px;
}
.file-preview {
  width: 100%;
  height: 660px;
}
</style>
