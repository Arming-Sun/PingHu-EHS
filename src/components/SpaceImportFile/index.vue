<template>
  <space-dialog
    :title="dialog.title"
    width="540px"
    :visible.sync="dialog.visible"
  >
    <el-form
      ref="formData"
      :model="formData"
      label-position="top"
      class="space-form"
      :rules="rules"
    >
      <el-form-item label="所属项目" prop="projectName">
        <el-input v-model="formData.projectName" disabled></el-input>
      </el-form-item>
      <el-form-item v-if="importType" label="导入方式" prop="importHandleType">
        <el-radio-group v-model="formData.importHandleType">
          <el-radio :label="1">新增导入</el-radio>
          <el-radio :label="2">初始化导入</el-radio>
        </el-radio-group>
        <el-tooltip
          v-if="content === ''"
          effect="light"
          content="选择有序时，移动端操作巡检时，必须按顺序执行任务"
          placement="top"
          style="margin-left: 10px"
        >
          <i class="iconfont iconjieshishuoming tooltip-icon"></i>
        </el-tooltip>

        <el-tooltip
          v-if="content"
          placement="top"
          effect="light"
          style="margin-left: 10px"
        >
          <div slot="content" style="width: 300px">
            1）选择“新增导入”时，系统将校验巡更点编码是否重复，如业务类型相同，重复将导入失败
            <br />
            2）选择“初始化导入”时，系统将清空当前已有数据，以导入的表格为准（请谨慎操作，确保导入数据的完整性）
          </div>
          <i class="iconfont iconjieshishuoming tooltip-icon"></i>
        </el-tooltip>
      </el-form-item>
      <template>
        <el-form-item prop="excel" class="upload-item">
          <template #label>
            <div class="upload-label">
              文件上传
              <i>*</i>
              <span>请按照模版格式上传后缀为.xlsx的Excel文件</span>
            </div>
          </template>
          <el-row :gutter="10">
            <el-col :span="24">
              <el-upload
                ref="upload"
                action="#"
                :http-request="httpRequest"
                :on-change="handleChange"
                :before-upload="beforeUpload"
                :limit="1"
                :on-remove="handleRemove"
                :auto-upload="false"
              >
                <el-button icon="el-icon-upload2">上传文件</el-button>
                <el-button type="text" @click="downloadTemplate"
                  >模板下载</el-button
                >
              </el-upload>
            </el-col>
          </el-row>
        </el-form-item>
      </template>
    </el-form>
    <template #footer>
      <el-button type="primary" :loading="loading" @click="submit"
        >确 认</el-button
      >
      <el-button @click="handClose">取 消</el-button>
    </template>
  </space-dialog>
</template>

<script>
import { downFile } from "@/utils/exportFile";
export default {
  data() {
    return {
      dialog: {
        visible: false,
        title: "导入"
      },

      linkHref: "", //链接直接下载
      linkName: "", //链接跳转名称
      importType: true, //导入方式
      content: "",
      formData: {
        projectName: "",
        importHandleType: 1,
        excel: ""
      },
      rules: {
        projectName: [
          { required: true, message: "请选择所属项目", trigger: "change" }
        ],
        importHandleType: [
          { required: true, message: "请选择导入方式", trigger: "change" }
        ],
        excel: [
          { required: true, message: "请上传导入文件", trigger: "change" }
        ]
      },
      loading: false
    };
  },
  methods: {
    openDialog(val) {
      this.dialog.visible = true;
      this.dialog.title = val.title || "导入";
      if (!val.projectName) {
        const { name } = this.$store.state.user.activeProject;
        this.formData.projectName = name;
      }
      if (val.content) {
        this.content = val.content;
      }
      this.importType = val.importType; //导入方式
      this.rules.importHandleType[0].required = val.importType;
      this.linkHref = val.templatLink;
      this.linkName = val.linkName;
      this.formData.excel = "";
      this.$nextTick(() => {
        this.$refs.formData.clearValidate();
      });
    },
    handClose() {
      this.loading = false;
      this.dialog.visible = false;
    },
    // 上传前验证
    beforeUpload(file) {
      console.log(file);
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
    // 删除
    handleRemove() {
      this.formData.excel = "";
    },
    handleChange(file) {
      console.log(file);
      this.$refs.formData.clearValidate();
      this.formData.excel = file.raw;
    },
    httpRequest() {
      this.loading = true;
      console.log(this.formData);
      this.$emit("submitUp", { formData: this.formData });
    },
    submit() {
      this.$refs.formData.validate(valid => {
        if (valid) {
          this.$refs.upload.submit();
        }
      });
    },
    // 模板下载
    downloadTemplate(e) {
      e.stopPropagation();
      if (this.linkHref) {
        downFile(this.linkHref, `${this.linkName}模板.xlsx`);
      } else {
        this.$emit("downloadTemplate", this.formData.importHandleType);
      }
    },
    /** 导入校验 */
    beforeAvatarUpload(file) {
      const testmsg = file.name.substring(file.name.lastIndexOf(".") + 1);
      const extension = testmsg === "xlsx";
      if (!extension) {
        this.$message({
          message: "上传文件只能是xlsx格式的Excel文件!",
          type: "warning"
        });
      }
      return extension;
    }
  }
};
</script>

<style lang="scss" scoped>
.link {
  padding-left: 10px;
  font-family: PingFangSC-Regular;
  font-size: 12px;
  color: var(--bisicColor);
}
.iconfont {
  font-size: 12px;
}
::v-deep {
  .upload-item.is-required:not(.is-no-asterisk)
    .el-form-item__label-wrap
    > .el-form-item__label:before,
  .upload-item.is-required:not(.is-no-asterisk) > .el-form-item__label:before {
    content: "";
    margin-left: 0;
  }
  .upload-item.is-required:not(.is-no-asterisk)
    .el-form-item__label-wrap
    > .el-form-item__label:before,
  .upload-item.is-required:not(.is-no-asterisk) > .el-form-item__label:after {
    content: "";
    margin-left: 0;
  }
}
</style>
