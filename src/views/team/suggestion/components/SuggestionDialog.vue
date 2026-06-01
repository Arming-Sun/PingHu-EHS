<template>
  <space-dialog
    :visible.sync="visible"
    :title="title"
    width="700px"
    @confirm="handleConfirm"
  >
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="建议标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入建议标题" />
      </el-form-item>
      <el-form-item label="建议类型" prop="type">
        <el-select
          v-model="formData.type"
          placeholder="请选择建议类型"
          style="width: 100%"
        >
          <el-option label="流程优化" value="流程优化" />
          <el-option label="系统优化" value="系统优化" />
          <el-option label="安全改进" value="安全改进" />
          <el-option label="工具改进" value="工具改进" />
          <el-option label="其他建议" value="其他建议" />
        </el-select>
      </el-form-item>
      <el-form-item label="建议内容" prop="content">
        <el-input
          v-model="formData.content"
          type="textarea"
          :rows="4"
          placeholder="请输入建议内容"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="附件" prop="attachments">
        <space-comm-uploadfile
          v-model="formData.attachments"
          :limit="5"
          :file-list="fileList"
          @change="handleFileChange"
        >
          <el-button size="small" type="primary">点击上传</el-button>
          <div slot="tip" class="el-upload__tip">
            支持上传PDF、Word、Excel等文件，单个文件不超过10MB
          </div>
        </space-comm-uploadfile>
      </el-form-item>
    </el-form>
  </space-dialog>
</template>

<script>
export default {
  name: "SuggestionDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ""
    },
    form: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      formData: {
        title: "",
        type: "",
        content: "",
        attachments: []
      },
      fileList: [],
      rules: {
        title: [
          { required: true, message: "请输入建议标题", trigger: "blur" },
          { min: 2, max: 50, message: "长度在 2 到 50 个字符", trigger: "blur" }
        ],
        type: [
          { required: true, message: "请选择建议类型", trigger: "change" }
        ],
        content: [
          { required: true, message: "请输入建议内容", trigger: "blur" },
          {
            min: 10,
            max: 500,
            message: "长度在 10 到 500 个字符",
            trigger: "blur"
          }
        ]
      }
    };
  },
  watch: {
    visible(val) {
      if (!val) {
        this.$refs.form?.resetFields();
        this.formData = {
          title: "",
          type: "",
          content: "",
          attachments: []
        };
        this.fileList = [];
      }
    },
    form: {
      handler(val) {
        if (val && Object.keys(val).length) {
          this.formData = {
            ...this.formData,
            ...val
          };
          this.fileList = Array.isArray(val.attachments)
            ? val.attachments.map((file, index) => ({
                name: file.name,
                url: file.url
              }))
            : [];
        }
      },
      immediate: true
    }
  },
  methods: {
    // 文件上传变化
    handleFileChange(file, fileList) {
      this.fileList = fileList;
      this.formData.attachments = fileList.map(item => ({
        name: item.name,
        url: item.url || URL.createObjectURL(item.raw)
      }));
    },

    // 确认提交
    handleConfirm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          // 调用保存接口
          console.log("提交数据:", this.formData);
          this.$message.success("保存成功");
          this.$emit("success");
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
::v-deep {
  .el-form-item__content {
    line-height: 32px;
  }
  .el-textarea__inner {
    font-family: inherit;
  }
  .el-upload__tip {
    line-height: 1.2;
    margin-top: 5px;
  }
}
</style>
