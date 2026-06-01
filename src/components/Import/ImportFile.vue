<template>
  <space-dialog
    :title="dialog.title"
    :visible.sync="dialog.visible"
    width="520px"
  >
    <el-form
      ref="baseInfo"
      :model="baseInfo"
      label-position="top"
      :rules="rules"
    >
      <el-form-item prop="uploadFile">
        <template #label>
          <div class="upload-label">
            文件上传
            <span>请按照模版格式上传后缀为.xlsx的Excel文件</span>
          </div>
        </template>
        <el-upload
          ref="upload"
          class="upload-demo"
          action="#"
          :http-request="httpRequest"
          :on-change="handleChange"
          :before-upload="beforeUpload"
          :limit="1"
          :auto-upload="false"
        >
          <el-button size="small" icon="el-icon-upload2">文件上传</el-button>
          <el-button type="text" @click.capture="downloadTemplate"
            >模板下载</el-button
          >
        </el-upload>
      </el-form-item>
    </el-form>
    <template slot="footer">
      <el-button type="primary" :loading="loading" @click="submit"
        >确 定</el-button
      >
    </template>
  </space-dialog>
</template>

<script>
export default {
  data() {
    return {
      baseInfo: {
        uploadFile: ""
      },
      fileList: [],
      dialog: {
        visible: false,
        title: "导入",
        name: ""
      },
      loading: false,
      rules: {
        uploadFile: [
          { required: true, message: "请上传导入文件", trigger: "change" }
        ]
      }
    };
  },
  methods: {
    openDialog() {
      this.dialog.visible = true;
      this.loading = false;
      this.baseInfo.uploadFile = "";
      this.fileList = [];
    },
    handleClose() {
      this.loading = false;
      this.dialog.visible = false;
    },
    // 上传前验证
    beforeUpload(file) {
      const isExcel =
        file.name.indexOf(".xlsx") > -1 || file.name.indexOf(".xls") > -1;
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isExcel) {
        this.$message.error("请上传Excel文件");
      }
      if (!isLt2M) {
        this.$message.error("上传的文件不能大于2M");
      }
      return isExcel && isLt2M;
    },

    beforeRemove(file, fileList) {
      this.baseInfo.uploadFile = "";
    },
    /** 模板下载 */
    downloadTemplate(e) {
      e.stopPropagation();
      this.$emit("download-template");
      // api.downloadTemplate().then(res => {
      // 	// 兼容IE浏览器
      // 	if (!!window.ActiveXObject || 'ActiveXObject' in window) {
      // 		const blob = new Blob([res]);
      // 		window.navigator.msSaveOrOpenBlob(blob, '资产模板.xlsx');
      // 	} else {
      // 		// // 获取文件名
      // 		const objectUrl = window.URL.createObjectURL(new Blob([res]));
      // 		// 文件地址
      // 		const link = document.createElement('a');
      // 		link.download = '资产模板.xlsx';
      // 		link.href = objectUrl;
      // 		link.click();
      // 	}
      // });
    },
    handleChange(file) {
      this.baseInfo.uploadFile = file.raw;
    },
    httpRequest(file) {
      const params = new FormData();
      params.append("file", this.baseInfo.uploadFile);

      this.$refs.baseInfo.validate(valid => {
        if (valid) {
          this.loading = true; // 保存按钮保持loading状态
          this.$emit("submit-import", { uploadFile: this.baseInfo.uploadFile });
        } else {
          return false;
        }
      });
    },
    submit() {
      this.$refs.baseInfo.validate(valid => {
        if (valid) {
          this.$refs.upload.submit();
        } else {
          return false;
        }
      });
    }
  }
};
</script>
<style lang="scss" scoped>
::v-deep .upload-label {
  float: right;
}
::v-deep .upload-label span {
  color: hsl(0, 0%, 55%);
  margin-left: 10px;
  font-weight: normal;
}
::v-deep .el-upload-list__item-name {
  font-size: 12px;
}
.result-title {
  margin-top: 20px;
  margin-bottom: 10px;
  color: #000;
}
::v-deep .filedes {
  padding: 60px;
  background: #f2f2f7;
  color: var(--contentTextColor);
  line-height: 24px;
  span {
    color: #ff3338;
  }
  a {
    color: var(--bisicColor);
  }
}
::v-deep .el-form-item {
  margin-bottom: 0;
}
::v-deep .el-form--label-top .el-form-item__label {
  line-height: 30px;
  padding: 0;
}
</style>
