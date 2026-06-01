<template>
  <space-dialog
    title="导入风险点"
    :visible.sync="dialogVisible"
    width="640px"
    @cancel="handleClose"
  >
    <div class="risk-point-import-dialog">
      <div class="m-import-tips">
        <div class="m-import-tips__title">
          <i class="el-icon-info" />
          导入说明
        </div>
        <ul class="m-import-tips__list">
          <li>请先下载模板，按模板格式填写风险点信息后再上传；</li>
          <li>仅支持上传 .xlsx、.xls 格式文件，单个文件不超过 10MB；</li>
          <li>
            带
            <span class="u-required">*</span> 的字段为必填项，请勿修改表头名称；
          </li>
          <li>
            导入方式为「新增导入」时，重复编号将跳过；「覆盖导入」将更新同名风险点；
          </li>
          <li>
            「风险区域」「风险单元」须与左侧层级树中已配置的名称完全一致，否则导入失败。
          </li>
        </ul>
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
          <el-table-column prop="field" label="字段名称" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.field }}
              <span v-if="scope.row.required" class="u-required">*</span>
            </template>
          </el-table-column>
          <el-table-column prop="remark" label="填写说明" min-width="280" />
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
          <template #label>
            <span>导入文件</span>
            <span class="u-upload-tip">请上传 Excel 文件</span>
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
      <el-button type="primary" :loading="submitLoading" @click="handleConfirm">
        开始导入
      </el-button>
    </template>
  </space-dialog>
</template>

<script>
import { exportFile } from "@/utils/exportFile";
import {
  RISK_POINT_IMPORT_TEMPLATE_FILE_NAME,
  RISK_POINT_IMPORT_TEMPLATE_COLUMNS,
  buildRiskPointImportTemplateContent,
  MOCK_IMPORT_RISK_POINT_ROWS,
  validateImportRowHierarchy
} from "../mock/risk-point-mock";

export default {
  name: "RiskPointImportDialog",
  props: {
    /** 风险区域列表（用于导入校验） */
    areas: {
      type: Array,
      default: () => []
    },
    /** 风险单元列表（用于导入校验） */
    units: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      fileList: [],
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
      templateColumns: RISK_POINT_IMPORT_TEMPLATE_COLUMNS
    };
  },
  methods: {
    /**
     * 打开导入弹窗
     */
    open() {
      this.resetForm();
      this.dialogVisible = true;
    },
    /**
     * 重置表单与上传状态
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
     * 下载导入模板（mock）
     */
    handleDownloadTemplate() {
      const content = buildRiskPointImportTemplateContent();
      const blob = new Blob([content], {
        type: "application/vnd.ms-excel;charset=utf-8"
      });
      exportFile(blob, RISK_POINT_IMPORT_TEMPLATE_FILE_NAME);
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
     * @param {Object} file - 当前文件
     * @param {Array} fileList - 文件列表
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
     * 移除已选文件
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
     * mock 上传请求
     */
    handleMockUpload() {
      this.submitLoading = true;
      setTimeout(() => {
        this.submitLoading = false;
        const rows = MOCK_IMPORT_RISK_POINT_ROWS.map(item => ({ ...item }));
        const validRows = [];
        for (let i = 0; i < rows.length; i += 1) {
          const check = validateImportRowHierarchy(
            rows[i],
            this.areas,
            this.units
          );
          if (!check.valid) {
            this.$message.error(`第 ${i + 1} 行：${check.message}`);
            return;
          }
          validRows.push(rows[i]);
        }
        if (!validRows.length) {
          this.$message.warning("没有可导入的数据");
          return;
        }
        this.$emit("success", {
          importMode: this.formData.importMode,
          rows: validRows,
          fileName: this.formData.uploadFile
            ? this.formData.uploadFile.name
            : ""
        });
        this.$message.success(`成功导入 ${validRows.length} 条风险点数据`);
        this.handleClose();
      }, 800);
    },
    /**
     * 确认导入
     */
    handleConfirm() {
      this.$refs.importForm.validate(valid => {
        if (!valid) {
          return;
        }
        if (!this.formData.uploadFile) {
          this.$message.warning("请先上传导入文件");
          return;
        }
        if (this.$refs.uploadRef) {
          this.$refs.uploadRef.submit();
        }
      });
    },
    /**
     * 关闭弹窗
     */
    handleClose() {
      this.dialogVisible = false;
      this.resetForm();
    }
  }
};
</script>

<style lang="scss" scoped>
.risk-point-import-dialog {
  .m-import-tips {
    margin-bottom: 16px;
    padding: 12px 16px;
    background: #f4f8ff;
    border: 1px solid #d9e8ff;
    border-radius: 4px;
    font-size: 13px;
    color: #606266;

    &__title {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
      font-weight: 500;
      color: #303133;

      .el-icon-info {
        color: #409eff;
      }
    }

    &__list {
      margin: 0;
      padding-left: 18px;
      line-height: 1.8;
    }
  }

  .u-required {
    color: #f56c6c;
    margin-left: 2px;
  }

  .m-template-section {
    margin-bottom: 20px;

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
    margin-top: 4px;
  }

  .u-upload-tip {
    margin-left: 8px;
    font-size: 12px;
    font-weight: normal;
    color: #909399;
  }

  .m-upload-area {
    width: 100%;

    ::v-deep .el-upload__tip {
      margin-top: 8px;
      line-height: 1.5;
      color: #909399;
    }
  }
}
</style>
