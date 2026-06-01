<template>
  <div class="mobile-personnel-cert-add-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">新增人员证书</h1>
      <div class="m-app-header__right" />
    </header>

    <div class="m-form-body">
      <el-form
        ref="certForm"
        :model="formData"
        :rules="formRules"
        class="m-cert-form"
      >
        <div class="m-form-block">
          <el-form-item prop="personnelName" class="m-form-row">
            <template slot="label">
              <span class="u-required">*</span>人员姓名
            </template>
            <el-select
              v-model="formData.personnelName"
              placeholder="请选择人员"
              filterable
              class="m-form-row__control"
            >
              <el-option
                v-for="item in personnelOptions"
                :key="item.id"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item prop="certType" class="m-form-row">
            <template slot="label">
              <span class="u-required">*</span>证书类型
            </template>
            <el-select
              v-model="formData.certType"
              placeholder="请选择证书类型"
              class="m-form-row__control"
            >
              <el-option
                v-for="item in certTypeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item prop="certName" class="m-form-row">
            <template slot="label">
              <span class="u-required">*</span>证书名称
            </template>
            <el-input
              v-model="formData.certName"
              placeholder="请输入证书名称"
              maxlength="50"
              clearable
              class="m-form-row__control"
            />
          </el-form-item>

          <el-form-item prop="certNo" class="m-form-row">
            <template slot="label">
              <span class="u-required">*</span>证书编号
            </template>
            <el-input
              v-model="formData.certNo"
              placeholder="请输入证书编号"
              maxlength="50"
              clearable
              class="m-form-row__control"
            />
          </el-form-item>

          <el-form-item prop="issueOrg" class="m-form-row">
            <template slot="label">
              <span class="u-required">*</span>发证机构
            </template>
            <el-input
              v-model="formData.issueOrg"
              placeholder="请输入发证机构"
              maxlength="80"
              clearable
              class="m-form-row__control"
            />
          </el-form-item>

          <el-form-item prop="issueDate" class="m-form-row">
            <template slot="label">
              <span class="u-required">*</span>发证日期
            </template>
            <el-date-picker
              v-model="formData.issueDate"
              type="date"
              placeholder="请选择发证日期"
              value-format="yyyy-MM-dd"
              class="m-form-row__control"
            />
          </el-form-item>

          <el-form-item
            prop="validDateRange"
            class="m-form-row m-form-row--range"
          >
            <template slot="label">
              <span class="u-required">*</span>证书有效期
            </template>
            <el-date-picker
              v-model="formData.validDateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="yyyy-MM-dd"
              class="m-form-row__control m-form-row__control--range"
            />
          </el-form-item>
        </div>

        <div class="m-form-block">
          <el-form-item
            prop="certPhotoFile"
            class="m-form-row m-form-row--upload"
          >
            <template slot="label">
              <span class="u-required">*</span>证书照片
            </template>
            <el-upload
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :limit="1"
              accept="image/*"
              @change="handlePhotoChange"
            >
              <div class="m-upload-box">
                <i v-if="!photoPreview" class="el-icon-plus" />
                <img
                  v-else
                  :src="photoPreview"
                  alt="证书照片"
                  class="m-upload-box__img"
                />
              </div>
            </el-upload>
          </el-form-item>
        </div>

        <div class="m-form-block">
          <el-form-item
            prop="inquiryUrl"
            class="m-form-row m-form-row--vertical"
          >
            <template slot="label">证书查询地址：</template>
            <el-input
              v-model="formData.inquiryUrl"
              type="textarea"
              :rows="3"
              placeholder="请粘贴证书查询地址"
              maxlength="500"
              class="m-form-row__textarea"
            />
          </el-form-item>

          <el-form-item prop="needReview" class="m-form-row">
            <template slot="label">
              <span class="u-required">*</span>需要复审
            </template>
            <el-radio-group v-model="formData.needReview">
              <el-radio label="1">是</el-radio>
              <el-radio label="0">否</el-radio>
            </el-radio-group>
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
  addPersonnelCert,
  CERT_TYPE_OPTIONS,
  PERSONNEL_NAME_OPTIONS
} from "./mock/personnel-certificate-mock";

export default {
  name: "PhEhsMobilePersonnelCertAdd",
  data() {
    const validateDateRange = (rule, value, callback) => {
      if (!value || value.length !== 2) {
        callback(new Error("请选择证书有效期"));
      } else {
        callback();
      }
    };
    const validatePhoto = (rule, value, callback) => {
      if (!this.formData.certPhotoFile) {
        callback(new Error("请上传证书照片"));
      } else {
        callback();
      }
    };
    return {
      submitLoading: false,
      personnelOptions: PERSONNEL_NAME_OPTIONS,
      certTypeOptions: CERT_TYPE_OPTIONS,
      photoPreview: "",
      formData: {
        personnelName: "",
        certType: "",
        certName: "",
        certNo: "",
        issueOrg: "",
        issueDate: "",
        validDateRange: [],
        certPhotoFile: null,
        inquiryUrl: "",
        needReview: "0"
      },
      formRules: {
        personnelName: [
          { required: true, message: "请选择人员", trigger: "change" }
        ],
        certType: [
          { required: true, message: "请选择证书类型", trigger: "change" }
        ],
        certName: [
          { required: true, message: "请输入证书名称", trigger: "blur" }
        ],
        certNo: [
          { required: true, message: "请输入证书编号", trigger: "blur" }
        ],
        issueOrg: [
          { required: true, message: "请输入发证机构", trigger: "blur" }
        ],
        issueDate: [
          { required: true, message: "请选择发证日期", trigger: "change" }
        ],
        validDateRange: [
          { required: true, validator: validateDateRange, trigger: "change" }
        ],
        certPhotoFile: [
          { required: true, validator: validatePhoto, trigger: "change" }
        ],
        needReview: [
          { required: true, message: "请选择是否需要复审", trigger: "change" }
        ]
      }
    };
  },
  beforeDestroy() {
    if (this.photoPreview) {
      URL.revokeObjectURL(this.photoPreview);
    }
  },
  methods: {
    /**
     * 证书照片上传
     * @param {Object} file - 文件
     */
    handlePhotoChange(file) {
      const raw = file.raw || file;
      if (this.photoPreview) {
        URL.revokeObjectURL(this.photoPreview);
      }
      this.formData.certPhotoFile = raw;
      this.photoPreview = URL.createObjectURL(raw);
      this.$refs.certForm.validateField("certPhotoFile");
    },
    /**
     * 提交表单
     */
    handleSubmit() {
      this.$refs.certForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        const [validStartDate, validEndDate] = this.formData.validDateRange;
        setTimeout(() => {
          addPersonnelCert({
            ...this.formData,
            validStartDate,
            validEndDate
          });
          this.submitLoading = false;
          this.$message.success("新增人员证书成功");
          this.$router.push({ name: "PingHuEhsMobilePersonnelCertificate" });
        }, 400);
      });
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsMobilePersonnelCertificate" });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-personnel-cert-add-page {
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
  padding: 4px 16px;
  background: #fff;
  border-radius: 8px;
}

.m-cert-form {
  ::v-deep .m-form-row {
    margin-bottom: 0;
    padding: 12px 0;
    border-bottom: 1px solid #f0f2f5;

    &:last-child {
      border-bottom: none;
    }

    .el-form-item__label {
      float: none;
      display: block;
      width: 100% !important;
      text-align: left;
      padding: 0 0 8px;
      line-height: 1.4;
      font-size: 14px;
      color: #303133;
    }

    .el-form-item__content {
      margin-left: 0 !important;
    }

    &--range .el-form-item__content {
      width: 100%;
    }

    &--vertical .el-form-item__label {
      padding-bottom: 8px;
    }

    &--upload .el-form-item__content {
      line-height: 1;
    }
  }

  ::v-deep .el-input__inner,
  ::v-deep .el-textarea__inner {
    background: #f5f7fa;
    border-color: #e4e7ed;
    border-radius: 6px;
  }

  ::v-deep .m-form-row__control {
    width: 100%;
  }

  ::v-deep .m-form-row__control--range {
    width: 100% !important;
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
  .mobile-personnel-cert-add-page {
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
