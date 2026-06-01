<template>
  <el-upload
    class="space-comm-uploadfile"
    action=""
    :file-list="fileList"
    :limit="limit"
    :multiple="multiple"
    :before-upload="beforeUpload"
    :http-request="customUpload"
    :on-exceed="handleExceed"
    :on-remove="onRemove"
  >
    <slot></slot>
    <slot name="tip"></slot>
  </el-upload>
</template>

<script>
export default {
  name: "SpaceCommUploadfile",
  props: {
    fileList: {
      type: Array,
      default: () => []
    },
    limit: {
      type: Number,
      default: 5
    },
    multiple: {
      type: Boolean,
      default: false
    },
    onSuccess: {
      type: Function,
      default: () => {}
    },
    onRemove: {
      type: Function,
      default: () => {}
    },
    acceptTypes: {
      type: String,
      default: ".doc,.docx,.pdf,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.zip,.rar"
    },
    maxSize: {
      type: Number,
      default: 10, // 默认10MB
      validator: function(value) {
        // maxSize 单位为 MB
        return value > 0;
      }
    }
  },
  methods: {
    handleExceed(files, fileList) {
      this.$message.warning(
        `当前限制选择 ${this.limit} 个文件，本次选择了 ${
          files.length
        } 个文件，共选择了 ${files.length + fileList.length} 个文件`
      );
    },
    beforeUpload(file) {
      // 文件大小限制（使用 maxSize prop，单位为 MB）
      const fileSizeMB = file.size / 1024 / 1024;
      const maxSizeMB = this.maxSize;
      if (fileSizeMB >= maxSizeMB) {
        // 如果限制大于等于1024MB，显示为GB
        if (maxSizeMB >= 1024) {
          const maxSizeGB = (maxSizeMB / 1024).toFixed(1);
          this.$message.error(`上传文件大小不能超过 ${maxSizeGB}GB!`);
        } else {
          this.$message.error(`上传文件大小不能超过 ${maxSizeMB}MB!`);
        }
        return false;
      }

      // 文件类型检查
      const fileName = file.name.toLowerCase();
      const extension = fileName.substring(fileName.lastIndexOf("."));
      const isAcceptable = this.acceptTypes.indexOf(extension) >= 0;
      if (!isAcceptable) {
        this.$message.error("不支持的文件类型!");
        return false;
      }

      return true;
    },
    customUpload(params) {
      const { file } = params;

      // 模拟文件上传过程
      setTimeout(() => {
        // 构建响应数据
        const response = {
          code: 200,
          data: {
            fileUrl: URL.createObjectURL(file),
            fileName: file.name
          },
          message: "上传成功"
        };

        // 添加到文件列表
        const uploadFile = {
          name: file.name,
          url: response.data.fileUrl,
          response: response.data
        };

        // 调用成功回调
        this.onSuccess(response, uploadFile, [...this.fileList, uploadFile]);
      }, 1000);
    }
  }
};
</script>

<style lang="scss" scoped>
.space-comm-uploadfile {
  width: 100%;
}
</style>
