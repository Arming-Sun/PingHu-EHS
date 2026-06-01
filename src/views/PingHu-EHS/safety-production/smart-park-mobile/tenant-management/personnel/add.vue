<template>
  <div class="mobile-tenant-personnel-add-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">{{ pageTitle }}</h1>
      <div class="m-app-header__right" />
    </header>

    <div class="m-form-body">
      <el-form
        ref="personnelForm"
        :model="formData"
        :rules="formRules"
        label-position="top"
        class="m-personnel-form"
      >
        <div class="m-form-section">
          <el-form-item prop="name">
            <template slot="label">
              <span class="u-required">*</span>人员姓名
            </template>
            <el-input
              v-model="formData.name"
              placeholder="请输入人员姓名"
              maxlength="20"
              clearable
            />
          </el-form-item>

          <el-form-item prop="phone">
            <template slot="label">
              <span class="u-required">*</span>手机号
            </template>
            <el-input
              v-model="formData.phone"
              placeholder="请输入手机号"
              maxlength="11"
              clearable
            />
          </el-form-item>

          <el-form-item prop="idNumber">
            <template slot="label">
              <span class="u-required">*</span>身份证号码
            </template>
            <el-input
              v-model="formData.idNumber"
              placeholder="请输入身份证号码"
              maxlength="18"
              clearable
            />
          </el-form-item>

          <el-form-item prop="idCardValidity">
            <template slot="label">
              <span class="u-required">*</span>身份证有效期
            </template>
            <el-date-picker
              v-model="formData.idCardValidity"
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
          <el-form-item prop="insuranceFile">
            <template slot="label">
              <span class="u-required">*</span>投保信息
            </template>
            <el-upload
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :limit="1"
              accept="image/*,.pdf"
              @change="
                (f, list) => handleUploadChange('insuranceFile', f, list)
              "
            >
              <div class="m-upload-box">
                <template v-if="previewMap.insuranceFile">
                  <img
                    v-if="isImageField('insuranceFile')"
                    :src="previewMap.insuranceFile"
                    alt="投保信息"
                    class="m-upload-box__img"
                  />
                  <div v-else class="m-upload-box__file">
                    <i class="el-icon-document" />
                    <span>{{ fileNameMap.insuranceFile }}</span>
                  </div>
                </template>
                <i v-else class="el-icon-plus" />
              </div>
            </el-upload>
          </el-form-item>

          <el-form-item prop="photoFile">
            <template slot="label">
              <span class="u-required">*</span>证件照
            </template>
            <el-upload
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :limit="1"
              accept="image/*"
              @change="(f, list) => handleUploadChange('photoFile', f, list)"
            >
              <div class="m-upload-box">
                <i v-if="!previewMap.photoFile" class="el-icon-plus" />
                <img
                  v-else
                  :src="previewMap.photoFile"
                  alt="证件照"
                  class="m-upload-box__img"
                />
              </div>
            </el-upload>
          </el-form-item>

          <el-form-item prop="idCardFile">
            <template slot="label">
              <span class="u-required">*</span>身份证
            </template>
            <el-upload
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :limit="1"
              accept="image/*"
              @change="(f, list) => handleUploadChange('idCardFile', f, list)"
            >
              <div class="m-upload-box">
                <i v-if="!previewMap.idCardFile" class="el-icon-plus" />
                <img
                  v-else
                  :src="previewMap.idCardFile"
                  alt="身份证"
                  class="m-upload-box__img"
                />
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
  getTenantPersonnelById,
  addTenantPersonnel,
  updateTenantPersonnel
} from "../mock/tenant-personnel-mock";

export default {
  name: "PhEhsMobileTenantPersonnelAdd",
  data() {
    const validatePhone = (rule, value, callback) => {
      if (!value) {
        callback(new Error("请输入手机号"));
      } else if (!/^1\d{10}$/.test(value)) {
        callback(new Error("请输入正确的手机号"));
      } else {
        callback();
      }
    };
    const validateIdNumber = (rule, value, callback) => {
      if (!value) {
        callback(new Error("请输入身份证号码"));
      } else if (!/^\d{17}[\dXx]$/.test(value)) {
        callback(new Error("请输入正确的身份证号码"));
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
    const validateDateRange = (rule, value, callback) => {
      if (!value || !value.length) {
        callback(new Error("请选择身份证有效期"));
      } else {
        callback();
      }
    };
    return {
      tenantId: "",
      personId: "",
      isEditMode: false,
      submitLoading: false,
      formData: {
        name: "",
        phone: "",
        idNumber: "",
        idCardValidity: [],
        insuranceFile: null,
        photoFile: null,
        idCardFile: null
      },
      previewMap: {
        insuranceFile: "",
        photoFile: "",
        idCardFile: ""
      },
      fileNameMap: {
        insuranceFile: ""
      },
      formRules: {
        name: [{ required: true, message: "请输入人员姓名", trigger: "blur" }],
        phone: [{ required: true, validator: validatePhone, trigger: "blur" }],
        idNumber: [
          { required: true, validator: validateIdNumber, trigger: "blur" }
        ],
        idCardValidity: [
          { required: true, validator: validateDateRange, trigger: "change" }
        ],
        insuranceFile: [
          {
            required: true,
            validator: validateFile("insuranceFile"),
            trigger: "change"
          }
        ],
        photoFile: [
          {
            required: true,
            validator: validateFile("photoFile"),
            trigger: "change"
          }
        ],
        idCardFile: [
          {
            required: true,
            validator: validateFile("idCardFile"),
            trigger: "change"
          }
        ]
      }
    };
  },
  computed: {
    /**
     * 是否为编辑模式
     */
    cpIsEdit() {
      return this.isEditMode;
    },
    /**
     * 页面标题
     */
    pageTitle() {
      return this.cpIsEdit ? "编辑人员信息" : "新增人员信息";
    }
  },
  beforeDestroy() {
    Object.keys(this.previewMap).forEach(key => {
      if (this.previewMap[key] && this.previewMap[key].startsWith("blob:")) {
        URL.revokeObjectURL(this.previewMap[key]);
      }
    });
  },
  mounted() {
    this.tenantId = this.$route.params.tenantId;
    this.personId = this.$route.params.personId || "";
    this.isEditMode = this.$route.name === "PingHuEhsMobileTenantPersonnelEdit";
    if (this.isEditMode) {
      this.loadPersonData();
    }
  },
  methods: {
    /**
     * 加载编辑人员数据
     */
    loadPersonData() {
      const person = getTenantPersonnelById(this.tenantId, this.personId);
      if (!person) {
        this.$message.warning("未找到人员信息");
        this.handleGoBack();
        return;
      }
      this.formData.name = person.name;
      this.formData.phone = person.phone;
      this.formData.idNumber = person.idNumber;
      this.formData.idCardValidity = Array.isArray(person.idCardValidity)
        ? [...person.idCardValidity]
        : [];
      if (person.insuranceInfo && person.insuranceInfo.includes("已投保")) {
        this.formData.insuranceFile = { mock: true };
        this.fileNameMap.insuranceFile = "投保信息.pdf";
        this.previewMap.insuranceFile = "file";
      }
    },
    /**
     * 是否为图片字段预览
     * @param {string} field - 字段名
     */
    isImageField(field) {
      const name = this.fileNameMap[field] || "";
      return /\.(jpg|jpeg|png|gif|webp)$/i.test(name);
    },
    /**
     * 文件上传变更
     * @param {string} field - 字段名
     * @param {Object} file - 文件对象
     * @param {Array} fileList - 文件列表
     */
    handleUploadChange(field, file, fileList) {
      const raw = file.raw || file;
      if (
        this.previewMap[field] &&
        this.previewMap[field].startsWith("blob:")
      ) {
        URL.revokeObjectURL(this.previewMap[field]);
      }
      this.formData[field] = raw;
      this.fileNameMap[field] = file.name;
      if (/\.(jpg|jpeg|png|gif|webp)$/i.test(file.name)) {
        this.previewMap[field] = URL.createObjectURL(raw);
      } else {
        this.previewMap[field] = "file";
      }
      this.$refs.personnelForm.validateField(field);
    },
    /**
     * 提交表单
     */
    handleSubmit() {
      this.$refs.personnelForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          const payload = { ...this.formData };
          if (this.cpIsEdit) {
            updateTenantPersonnel(this.tenantId, this.personId, payload);
            this.$message.success("编辑人员成功");
          } else {
            addTenantPersonnel(this.tenantId, payload);
            this.$message.success("新增人员成功");
          }
          this.submitLoading = false;
          this.handleGoBack();
        }, 400);
      });
    },
    /**
     * 返回人员列表
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsMobileTenantPersonnel",
        params: { tenantId: String(this.tenantId) }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-tenant-personnel-add-page {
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

.m-personnel-form {
  ::v-deep .el-form-item__label {
    padding-bottom: 8px;
    font-size: 14px;
    color: #303133;
    line-height: 1.4;
  }

  ::v-deep .el-input__inner {
    height: 40px;
    line-height: 40px;
    background: #f5f7fa;
    border-color: #e4e7ed;
    border-radius: 6px;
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

    i {
      font-size: 36px;
      margin-bottom: 8px;
      color: #409eff;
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
  .mobile-tenant-personnel-add-page {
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
