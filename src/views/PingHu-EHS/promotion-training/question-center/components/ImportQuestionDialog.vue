<template>
  <space-dialog
    title="导入试题"
    :visible.sync="dialogVisible"
    width="720px"
    top="8vh"
    @cancel="handleClose"
  >
    <div class="import-question-dialog">
      <div class="m-import-tips">
        <div class="m-import-tips__title">
          <i class="el-icon-info" />
          导入说明
        </div>
        <ul class="m-import-tips__list">
          <li>请先下载模板，按模板格式填写试题信息后再上传；</li>
          <li>仅支持上传 .xlsx、.xls 格式文件，单个文件不超过 10MB；</li>
          <li>
            带
            <span class="u-required">*</span> 的字段为必填项，请勿修改表头名称；
          </li>
          <li>导入试题将归入当前所选「题库类型」与「试题目录」；</li>
          <li>「新增导入」跳过重复题面；「覆盖导入」将按题面更新已有试题。</li>
        </ul>
      </div>

      <div v-if="importContext.categoryLabel" class="m-import-context">
        <span>导入至：</span>
        <el-tag size="mini" effect="plain">{{
          importContext.bankTypeLabel
        }}</el-tag>
        <el-tag size="mini" type="info" effect="plain">{{
          importContext.categoryLabel
        }}</el-tag>
      </div>

      <div class="m-template-section">
        <div class="m-template-section__head">
          <span class="m-template-section__label">下载模板</span>
          <el-button
            type="primary"
            plain
            size="small"
            icon="el-icon-download"
            @click="handleDownloadTemplate"
          >
            下载导入模板
          </el-button>
        </div>
        <el-table
          :data="templateColumns"
          border
          size="mini"
          class="m-template-table"
        >
          <el-table-column prop="field" label="字段名称" min-width="110">
            <template slot-scope="scope">
              {{ scope.row.field }}
              <span v-if="scope.row.required" class="u-required">*</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="remark"
            label="填写说明"
            min-width="300"
            show-overflow-tooltip
          />
        </el-table>
      </div>

      <el-form
        ref="importForm"
        :model="formData"
        :rules="formRules"
        label-width="100px"
        size="small"
        class="m-import-form"
      >
        <el-form-item label="导入方式" prop="importMode">
          <el-radio-group v-model="formData.importMode">
            <el-radio label="add">新增导入</el-radio>
            <el-radio label="cover">覆盖导入</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item prop="uploadFile">
          <template slot="label">
            <span>导入文件</span>
          </template>
          <el-upload
            ref="uploadRef"
            class="m-upload-area"
            action="#"
            :auto-upload="false"
            :limit="1"
            accept=".xlsx,.xls"
            :file-list="fileList"
            :before-upload="beforeUpload"
            :on-change="handleFileChange"
            :on-remove="handleFileRemove"
            :http-request="handleMockUpload"
          >
            <el-button icon="el-icon-upload2">选择文件</el-button>
            <div slot="tip" class="el-upload__tip">
              支持 .xlsx、.xls，文件大小不超过 10MB
            </div>
          </el-upload>
        </el-form-item>
      </el-form>
    </div>

    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleConfirm"
        >开始导入</el-button
      >
    </template>
  </space-dialog>
</template>

<script>
import { exportFile } from "@/utils/exportFile";
import {
  QUESTION_IMPORT_TEMPLATE_FILE_NAME,
  QUESTION_IMPORT_TEMPLATE_COLUMNS,
  buildQuestionImportTemplateContent,
  MOCK_IMPORT_QUESTION_ROWS
} from "../mock/question-import-mock";

export default {
  name: "ImportQuestionDialog",
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      fileList: [],
      importContext: {
        bankType: "group",
        categoryId: "",
        bankTypeLabel: "",
        categoryLabel: ""
      },
      formData: {
        importMode: "add",
        uploadFile: null
      },
      formRules: {
        importMode: [
          { required: true, message: "请选择导入方式", trigger: "change" }
        ],
        uploadFile: [
          {
            validator: (rule, value, callback) => {
              if (!this.formData.uploadFile) {
                callback(new Error("请上传导入文件"));
                return;
              }
              callback();
            },
            trigger: "change"
          }
        ]
      },
      templateColumns: QUESTION_IMPORT_TEMPLATE_COLUMNS
    };
  },
  methods: {
    /**
     * 打开导入弹窗
     * @param {Object} context - 导入上下文
     */
    open(context = {}) {
      this.importContext = {
        bankType: context.bankType || "group",
        categoryId: context.categoryId || "",
        bankTypeLabel: context.bankTypeLabel || "集团公共题库",
        categoryLabel: context.categoryLabel || ""
      };
      this.resetForm();
      this.dialogVisible = true;
    },
    /**
     * 重置表单
     */
    resetForm() {
      this.submitLoading = false;
      this.fileList = [];
      this.formData = {
        importMode: "add",
        uploadFile: null
      };
      this.$nextTick(() => {
        if (this.$refs.importForm) {
          this.$refs.importForm.clearValidate();
        }
        if (this.$refs.uploadRef) {
          this.$refs.uploadRef.clearFiles();
        }
      });
    },
    /**
     * 下载导入模板
     */
    handleDownloadTemplate() {
      const content = buildQuestionImportTemplateContent();
      const blob = new Blob([content], {
        type: "application/vnd.ms-excel;charset=utf-8"
      });
      exportFile(blob, QUESTION_IMPORT_TEMPLATE_FILE_NAME);
      this.$message.success("模板下载成功");
    },
    /**
     * 上传前校验
     * @param {Object} file - 文件对象
     */
    beforeUpload(file) {
      const fileName = file.name || "";
      const isExcel = /\.xlsx$/i.test(fileName) || /\.xls$/i.test(fileName);
      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isExcel) {
        this.$message.error("只能上传 Excel 文件（.xlsx 或 .xls）");
        return false;
      }
      if (!isLt10M) {
        this.$message.error("上传文件大小不能超过 10MB");
        return false;
      }
      return true;
    },
    /**
     * 文件选择变更
     */
    handleFileChange(file, fileList) {
      if (file.status === "ready" && file.raw) {
        const valid = this.beforeUpload(file.raw);
        if (!valid) {
          this.handleFileRemove();
          return;
        }
        this.formData.uploadFile = file.raw;
        this.fileList = fileList.slice(-1);
        this.$refs.importForm.validateField("uploadFile");
      }
    },
    /**
     * 移除文件
     */
    handleFileRemove() {
      this.formData.uploadFile = null;
      this.fileList = [];
      this.$nextTick(() => {
        if (this.$refs.importForm) {
          this.$refs.importForm.validateField("uploadFile");
        }
      });
    },
    /**
     * mock 上传
     */
    handleMockUpload() {
      // 由确认按钮触发
    },
    /**
     * 确认导入
     */
    handleConfirm() {
      this.$refs.importForm.validate(valid => {
        if (!valid) {
          return;
        }
        if (!this.importContext.categoryId) {
          this.$message.warning("请先在左侧选择试题目录");
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          this.submitLoading = false;
          const rows = MOCK_IMPORT_QUESTION_ROWS.map(item => ({ ...item }));
          this.$emit("success", {
            importMode: this.formData.importMode,
            rows,
            context: { ...this.importContext }
          });
          this.$message.success(`成功导入 ${rows.length} 道试题`);
          this.dialogVisible = false;
        }, 600);
      });
    },
    /**
     * 关闭弹窗
     */
    handleClose() {
      this.dialogVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
.import-question-dialog {
  .m-import-tips {
    margin-bottom: 16px;
    padding: 12px 14px;
    background: #f4f8fc;
    border: 1px solid #dce8f5;
    border-radius: 4px;

    &__title {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;

      i {
        color: #409eff;
      }
    }

    &__list {
      margin: 0;
      padding-left: 20px;
      font-size: 13px;
      color: #606266;
      line-height: 1.8;
    }
  }

  .m-import-context {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
    font-size: 13px;
    color: #606266;
  }

  .m-template-section {
    margin-bottom: 16px;

    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }

    &__label {
      font-size: 14px;
      font-weight: 500;
      color: #303133;
    }
  }

  .m-template-table {
    width: 100%;
  }

  .m-import-form {
    margin-top: 8px;
  }

  .u-required {
    color: #f56c6c;
    margin-left: 2px;
  }

  ::v-deep .el-upload__tip {
    font-size: 12px;
    color: #909399;
    line-height: 1.5;
  }
}
</style>
