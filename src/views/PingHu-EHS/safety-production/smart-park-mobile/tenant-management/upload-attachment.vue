<template>
  <div class="mobile-upload-attachment-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">上传附件</h1>
      <div class="m-app-header__right" />
    </header>

    <div class="m-form-body">
      <el-form
        ref="attachmentForm"
        :model="formData"
        :rules="formRules"
        label-position="top"
        class="m-attachment-form"
      >
        <div class="m-form-section">
          <el-form-item label="营业执照有效期" prop="licenseValidity">
            <el-date-picker
              v-model="formData.licenseValidity"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="yyyy-MM-dd"
              style="width: 100%"
            />
          </el-form-item>
        </div>

        <div class="m-form-section m-form-section--upload">
          <el-form-item prop="businessLicense">
            <template slot="label">
              <span class="u-required">*</span>营业执照
            </template>
            <el-upload
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :limit="1"
              accept="image/*,.pdf"
              @change="
                (f, list) => handleUploadChange('businessLicense', f, list)
              "
            >
              <div class="m-upload-box">
                <template v-if="previewMap.businessLicense">
                  <img
                    v-if="isImagePreview('businessLicense')"
                    :src="previewMap.businessLicense"
                    alt="营业执照"
                    class="m-upload-box__img"
                  />
                  <div v-else class="m-upload-box__file">
                    <i class="el-icon-document" />
                    <span>{{ formData.businessLicenseName }}</span>
                  </div>
                </template>
                <i v-else class="el-icon-plus" />
              </div>
            </el-upload>
          </el-form-item>

          <el-form-item prop="safetyAgreement">
            <template slot="label">
              <span class="u-required">*</span>安全协议
            </template>
            <el-upload
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :limit="1"
              accept="image/*,.pdf"
              @change="
                (f, list) => handleUploadChange('safetyAgreement', f, list)
              "
            >
              <div class="m-upload-box">
                <template v-if="previewMap.safetyAgreement">
                  <img
                    v-if="isImagePreview('safetyAgreement')"
                    :src="previewMap.safetyAgreement"
                    alt="安全协议"
                    class="m-upload-box__img"
                  />
                  <div v-else class="m-upload-box__file">
                    <i class="el-icon-document" />
                    <span>{{ formData.safetyAgreementName }}</span>
                  </div>
                </template>
                <i v-else class="el-icon-plus" />
              </div>
            </el-upload>
          </el-form-item>

          <el-form-item label="其他附件">
            <el-upload
              action="#"
              :auto-upload="false"
              :show-file-list="true"
              multiple
              accept="image/*,.pdf,.doc,.docx"
              :file-list="otherFileList"
              @change="handleOtherUploadChange"
            >
              <div class="m-upload-trigger">
                <i class="el-icon-plus" />
                <span>添加其他附件</span>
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
        {{ submitLoading ? "保存中..." : "保存" }}
      </button>
    </footer>
  </div>
</template>

<script>
import {
  getTenantAttachmentById,
  saveTenantAttachment
} from "./mock/tenant-mobile-mock";

export default {
  name: "PhEhsMobileTenantUploadAttachment",
  data() {
    const validateFile = field => (rule, value, callback) => {
      if (!this.formData[field]) {
        callback(new Error("请上传文件"));
      } else {
        callback();
      }
    };
    return {
      tenantId: "",
      submitLoading: false,
      formData: {
        licenseValidity: [],
        businessLicense: null,
        businessLicenseName: "",
        safetyAgreement: null,
        safetyAgreementName: "",
        otherAttachments: []
      },
      previewMap: {
        businessLicense: "",
        safetyAgreement: ""
      },
      otherFileList: [],
      formRules: {
        businessLicense: [
          {
            required: true,
            validator: validateFile("businessLicense"),
            trigger: "change"
          }
        ],
        safetyAgreement: [
          {
            required: true,
            validator: validateFile("safetyAgreement"),
            trigger: "change"
          }
        ]
      }
    };
  },
  beforeDestroy() {
    Object.keys(this.previewMap).forEach(key => {
      if (this.previewMap[key] && this.previewMap[key].startsWith("blob:")) {
        URL.revokeObjectURL(this.previewMap[key]);
      }
    });
  },
  mounted() {
    this.tenantId = this.$route.params.id;
    this.loadAttachment();
  },
  methods: {
    /**
     * 加载已有附件数据
     */
    loadAttachment() {
      const data = getTenantAttachmentById(this.tenantId);
      if (data.licenseValidity && data.licenseValidity.length) {
        this.formData.licenseValidity = [...data.licenseValidity];
      }
      if (data.businessLicense) {
        this.formData.businessLicense = data.businessLicense;
        this.formData.businessLicenseName = data.businessLicense.name;
      }
      if (data.safetyAgreement) {
        this.formData.safetyAgreement = data.safetyAgreement;
        this.formData.safetyAgreementName = data.safetyAgreement.name;
      }
      if (data.otherAttachments && data.otherAttachments.length) {
        this.otherFileList = data.otherAttachments.map(item => ({
          name: item.name,
          uid: item.id
        }));
        this.formData.otherAttachments = [...data.otherAttachments];
      }
    },
    /**
     * 是否为图片预览
     * @param {string} field - 字段名
     */
    isImagePreview(field) {
      const name =
        field === "businessLicense"
          ? this.formData.businessLicenseName
          : this.formData.safetyAgreementName;
      return /\.(jpg|jpeg|png|gif|webp)$/i.test(name || "");
    },
    /**
     * 单文件上传变更
     * @param {string} field - 字段名
     * @param {Object} file - 文件对象
     * @param {Array} fileList - 文件列表
     */
    handleUploadChange(field, file, fileList) {
      const raw = file.raw || file;
      const nameKey = `${field}Name`;
      if (
        this.previewMap[field] &&
        this.previewMap[field].startsWith("blob:")
      ) {
        URL.revokeObjectURL(this.previewMap[field]);
      }
      this.formData[field] = { name: file.name, file: raw };
      this.formData[nameKey] = file.name;
      if (/\.(jpg|jpeg|png|gif|webp)$/i.test(file.name)) {
        this.previewMap[field] = URL.createObjectURL(raw);
      } else {
        this.previewMap[field] = "file";
      }
      this.$refs.attachmentForm.validateField(field);
    },
    /**
     * 其他附件上传变更
     * @param {Object} file - 文件对象
     * @param {Array} fileList - 文件列表
     */
    handleOtherUploadChange(file, fileList) {
      this.otherFileList = fileList;
      this.formData.otherAttachments = fileList.map((f, index) => ({
        id: f.uid || index + 1,
        name: f.name
      }));
    },
    /**
     * 保存附件
     */
    handleSubmit() {
      this.$refs.attachmentForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          saveTenantAttachment(this.tenantId, {
            licenseValidity: this.formData.licenseValidity,
            businessLicense: this.formData.businessLicense,
            safetyAgreement: this.formData.safetyAgreement,
            otherAttachments: this.formData.otherAttachments
          });
          this.submitLoading = false;
          this.$message.success("附件保存成功");
          this.handleGoBack();
        }, 400);
      });
    },
    /**
     * 返回承租方履历
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsMobileTenantDetail",
        params: { id: String(this.tenantId) }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-upload-attachment-page {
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
  padding: 56px 0 24px;
}

.m-form-section {
  margin-bottom: 12px;
  padding: 4px 16px 8px;
  background: #fff;

  &--upload {
    padding-bottom: 16px;
  }
}

.m-attachment-form {
  ::v-deep .el-form-item__label {
    padding-bottom: 8px;
    font-size: 14px;
    color: #303133;
    line-height: 1.4;
  }

  ::v-deep .el-date-editor {
    width: 100%;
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
  width: 100%;
  max-width: 200px;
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
    font-size: 12px;
    color: #606266;
    text-align: center;
    word-break: break-all;

    i {
      font-size: 36px;
      margin-bottom: 8px;
      color: #409eff;
    }
  }
}

.m-upload-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border: 1px dashed #dcdfe6;
  border-radius: 6px;
  color: #409eff;
  font-size: 14px;
  cursor: pointer;

  i {
    font-size: 18px;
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
  .mobile-upload-attachment-page {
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
