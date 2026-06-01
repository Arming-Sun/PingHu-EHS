<template>
  <div class="mobile-training-upload-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">培训记录上传</h1>
      <div class="m-app-header__right" />
    </header>

    <div class="m-form-body">
      <el-form
        ref="trainingForm"
        :model="formData"
        :rules="formRules"
        label-position="top"
        class="m-training-form"
      >
        <div class="m-form-block">
          <el-form-item prop="trainingTopic">
            <template slot="label">
              <span class="u-required">*</span>培训主题
            </template>
            <el-input
              v-model="formData.trainingTopic"
              placeholder="请输入培训主题名称"
              maxlength="80"
              clearable
            />
          </el-form-item>

          <el-form-item prop="trainingDate">
            <template slot="label">
              <span class="u-required">*</span>培训日期
            </template>
            <el-date-picker
              v-model="formData.trainingDate"
              type="date"
              placeholder="请选择培训日期"
              value-format="yyyy-MM-dd"
              style="width: 100%"
            />
          </el-form-item>

          <el-form-item prop="location">
            <template slot="label">
              <span class="u-required">*</span>培训地点
            </template>
            <el-input
              v-model="formData.location"
              placeholder="请输入培训地点"
              maxlength="100"
              clearable
            />
          </el-form-item>

          <el-form-item prop="trainer">
            <template slot="label">
              <span class="u-required">*</span>培训讲师
            </template>
            <el-input
              v-model="formData.trainer"
              placeholder="请输入培训讲师"
              maxlength="20"
              clearable
            />
          </el-form-item>

          <el-form-item prop="participants">
            <template slot="label">
              <span class="u-required">*</span>参训人员
            </template>
            <el-select
              v-model="formData.participants"
              multiple
              collapse-tags
              placeholder="请选择参训人员"
              style="width: 100%"
            >
              <el-option
                v-for="item in participantOptions"
                :key="item.id"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item label="备注" prop="remarks">
            <el-input
              v-model="formData.remarks"
              type="textarea"
              :rows="3"
              placeholder="请输入备注"
              maxlength="300"
            />
          </el-form-item>
        </div>

        <div class="m-form-block">
          <el-form-item prop="trainingRecordFile">
            <template slot="label">
              <span class="u-required">*</span>培训记录
            </template>
            <el-upload
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :limit="1"
              accept="image/*,.pdf"
              @change="
                (f, list) => handleUploadChange('trainingRecordFile', f, list)
              "
            >
              <div class="m-upload-box">
                <i v-if="!previewMap.trainingRecordFile" class="el-icon-plus" />
                <img
                  v-else-if="isImagePreview('trainingRecordFile')"
                  :src="previewMap.trainingRecordFile"
                  alt="培训记录"
                  class="m-upload-box__img"
                />
                <div v-else class="m-upload-box__file">
                  <i class="el-icon-document" />
                  <span>{{ fileNameMap.trainingRecordFile }}</span>
                </div>
              </div>
            </el-upload>
          </el-form-item>

          <el-form-item label="考核记录" prop="assessmentRecordFile">
            <el-upload
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :limit="1"
              accept="image/*,.pdf"
              @change="
                (f, list) => handleUploadChange('assessmentRecordFile', f, list)
              "
            >
              <div class="m-upload-box">
                <i
                  v-if="!previewMap.assessmentRecordFile"
                  class="el-icon-plus"
                />
                <img
                  v-else-if="isImagePreview('assessmentRecordFile')"
                  :src="previewMap.assessmentRecordFile"
                  alt="考核记录"
                  class="m-upload-box__img"
                />
                <div v-else class="m-upload-box__file">
                  <i class="el-icon-document" />
                  <span>{{ fileNameMap.assessmentRecordFile }}</span>
                </div>
              </div>
            </el-upload>
          </el-form-item>

          <el-form-item label="其他附件" prop="otherAttachmentFile">
            <el-upload
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :limit="1"
              accept="image/*,.pdf"
              @change="
                (f, list) => handleUploadChange('otherAttachmentFile', f, list)
              "
            >
              <div class="m-upload-box">
                <i
                  v-if="!previewMap.otherAttachmentFile"
                  class="el-icon-plus"
                />
                <img
                  v-else-if="isImagePreview('otherAttachmentFile')"
                  :src="previewMap.otherAttachmentFile"
                  alt="其他附件"
                  class="m-upload-box__img"
                />
                <div v-else class="m-upload-box__file">
                  <i class="el-icon-document" />
                  <span>{{ fileNameMap.otherAttachmentFile }}</span>
                </div>
              </div>
            </el-upload>
          </el-form-item>
        </div>
      </el-form>
    </div>

    <footer class="m-app-footer">
      <button
        type="button"
        class="m-app-footer__btn"
        :disabled="submitLoading"
        @click="handleSubmit"
      >
        {{ submitLoading ? "提交中..." : "提交" }}
      </button>
    </footer>
  </div>
</template>

<script>
import {
  addTrainingRecord,
  PARTICIPANT_OPTIONS
} from "./mock/safety-training-mock";

export default {
  name: "PhEhsMobileSafetyTrainingUpload",
  data() {
    const validateParticipants = (rule, value, callback) => {
      if (!value || !value.length) {
        callback(new Error("请选择参训人员"));
      } else {
        callback();
      }
    };
    const validateFile = field => (rule, value, callback) => {
      if (!this.formData[field]) {
        callback(new Error("请上传文件"));
      } else {
        callback();
      }
    };
    return {
      submitLoading: false,
      participantOptions: PARTICIPANT_OPTIONS,
      formData: {
        trainingTopic: "",
        trainingDate: "",
        location: "",
        trainer: "",
        participants: [],
        remarks: "",
        trainingRecordFile: null,
        trainingRecordFileName: "",
        assessmentRecordFile: null,
        assessmentRecordFileName: "",
        otherAttachmentFile: null,
        otherAttachmentFileName: ""
      },
      previewMap: {
        trainingRecordFile: "",
        assessmentRecordFile: "",
        otherAttachmentFile: ""
      },
      fileNameMap: {
        trainingRecordFile: "",
        assessmentRecordFile: "",
        otherAttachmentFile: ""
      },
      fileTypeMap: {
        trainingRecordFile: "",
        assessmentRecordFile: "",
        otherAttachmentFile: ""
      },
      formRules: {
        trainingTopic: [
          { required: true, message: "请输入培训主题", trigger: "blur" }
        ],
        trainingDate: [
          { required: true, message: "请选择培训日期", trigger: "change" }
        ],
        location: [
          { required: true, message: "请输入培训地点", trigger: "blur" }
        ],
        trainer: [
          { required: true, message: "请输入培训讲师", trigger: "blur" }
        ],
        participants: [
          { required: true, validator: validateParticipants, trigger: "change" }
        ],
        trainingRecordFile: [
          {
            required: true,
            validator: validateFile("trainingRecordFile"),
            trigger: "change"
          }
        ]
      }
    };
  },
  beforeDestroy() {
    Object.keys(this.previewMap).forEach(key => {
      if (this.previewMap[key] && this.fileTypeMap[key] === "image") {
        URL.revokeObjectURL(this.previewMap[key]);
      }
    });
  },
  methods: {
    /**
     * 文件上传变更
     * @param {string} field - 字段名
     * @param {Object} file - 文件对象
     */
    handleUploadChange(field, file) {
      const raw = file.raw || file;
      const nameKey = `${field}Name`;
      if (this.previewMap[field] && this.fileTypeMap[field] === "image") {
        URL.revokeObjectURL(this.previewMap[field]);
      }
      this.formData[field] = raw;
      this.formData[nameKey] = file.name;
      this.fileNameMap[field] = file.name;
      const isImage = (raw.type || "").startsWith("image/");
      this.fileTypeMap[field] = isImage ? "image" : "file";
      this.previewMap[field] = isImage ? URL.createObjectURL(raw) : "file";
      if (field === "trainingRecordFile") {
        this.$refs.trainingForm.validateField(field);
      }
    },
    /**
     * 是否图片预览
     * @param {string} field - 字段名
     */
    isImagePreview(field) {
      return this.fileTypeMap[field] === "image" && this.previewMap[field];
    },
    /**
     * 提交培训记录
     */
    handleSubmit() {
      this.$refs.trainingForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          addTrainingRecord({ ...this.formData });
          this.submitLoading = false;
          this.$message.success("培训记录上传成功");
          this.$router.push({ name: "PingHuEhsMobileSafetyTraining" });
        }, 400);
      });
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsMobileSafetyTraining" });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-training-upload-page {
  min-height: 100vh;
  background: #f5f6f8;
  padding-bottom: 80px;
}

.m-app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  background: #409eff;
  color: #fff;

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;

    i {
      font-size: 20px;
    }
  }

  &__title {
    flex: 1;
    margin: 0;
    font-size: 17px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-form-body {
  padding: 56px 12px 24px;
}

.m-form-block {
  margin-bottom: 12px;
  padding: 8px 16px 4px;
  background: #fff;
  border-radius: 8px;
}

.m-training-form {
  ::v-deep .el-form-item__label {
    padding-bottom: 8px;
    font-size: 14px;
    color: #303133;
    line-height: 1.4;
  }

  ::v-deep .el-input__inner,
  ::v-deep .el-textarea__inner {
    background: #f5f7fa;
    border-color: #e4e7ed;
    border-radius: 6px;
  }
}

.u-required {
  color: #f56c6c;
  margin-right: 2px;
}

.m-upload-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 120px;
  background: #f5f7fa;
  border: 1px dashed #dcdfe6;
  border-radius: 6px;
  overflow: hidden;
  cursor: pointer;

  i {
    font-size: 32px;
    color: #c0c4cc;
  }

  &__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__file {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px;
    font-size: 11px;
    color: #606266;
    text-align: center;

    i {
      font-size: 36px;
      color: #409eff;
      margin-bottom: 6px;
    }
  }
}

.m-app-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 12px 16px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);

  &__btn {
    width: 100%;
    height: 44px;
    border: none;
    border-radius: 22px;
    background: #409eff;
    color: #fff;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;

    &:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    &:active:not(:disabled) {
      opacity: 0.9;
    }
  }
}

@media (min-width: 769px) {
  .mobile-training-upload-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header,
  .m-app-footer {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
