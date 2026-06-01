<template>
  <div class="mobile-personnel-add-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">新增人员信息</h1>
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

          <el-form-item label="是否特种作业人员" prop="isSpecialWorker">
            <el-radio-group v-model="formData.isSpecialWorker">
              <el-radio label="1">是</el-radio>
              <el-radio label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </div>

        <div class="m-form-section m-form-section--upload">
          <el-form-item prop="insuranceFile">
            <template slot="label">
              <span class="u-required">*</span>投保信息(工伤)
            </template>
            <div class="m-upload-grid">
              <el-upload
                action="#"
                :auto-upload="false"
                :show-file-list="false"
                :limit="1"
                accept="image/*"
                @change="
                  (f, list) => handleUploadChange('insuranceFile', f, list)
                "
              >
                <div class="m-upload-box">
                  <i v-if="!previewMap.insuranceFile" class="el-icon-plus" />
                  <img
                    v-else
                    :src="previewMap.insuranceFile"
                    alt="投保信息"
                    class="m-upload-box__img"
                  />
                </div>
              </el-upload>
            </div>
          </el-form-item>

          <el-form-item prop="photoFile">
            <template slot="label">
              <span class="u-required">*</span>上传证件照(免冠照)
            </template>
            <div class="m-upload-grid">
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
            </div>
          </el-form-item>

          <el-form-item prop="idCardFrontFile">
            <template slot="label">
              <span class="u-required">*</span>身份证(人像面)
            </template>
            <div class="m-upload-grid">
              <el-upload
                action="#"
                :auto-upload="false"
                :show-file-list="false"
                :limit="1"
                accept="image/*"
                @change="
                  (f, list) => handleUploadChange('idCardFrontFile', f, list)
                "
              >
                <div class="m-upload-box">
                  <i v-if="!previewMap.idCardFrontFile" class="el-icon-plus" />
                  <img
                    v-else
                    :src="previewMap.idCardFrontFile"
                    alt="身份证人像面"
                    class="m-upload-box__img"
                  />
                </div>
              </el-upload>
            </div>
          </el-form-item>

          <el-form-item prop="idCardBackFile">
            <template slot="label">
              <span class="u-required">*</span>身份证(国徽面)
            </template>
            <div class="m-upload-grid">
              <el-upload
                action="#"
                :auto-upload="false"
                :show-file-list="false"
                :limit="1"
                accept="image/*"
                @change="
                  (f, list) => handleUploadChange('idCardBackFile', f, list)
                "
              >
                <div class="m-upload-box">
                  <i v-if="!previewMap.idCardBackFile" class="el-icon-plus" />
                  <img
                    v-else
                    :src="previewMap.idCardBackFile"
                    alt="身份证国徽面"
                    class="m-upload-box__img"
                  />
                </div>
              </el-upload>
            </div>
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
import { addPersonnel } from "./mock/personnel-info-mock";

export default {
  name: "PhEhsMobilePersonnelAdd",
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
    const validateFile = field => (rule, value, callback) => {
      if (!this.formData[field]) {
        callback(new Error("请上传图片"));
      } else {
        callback();
      }
    };
    return {
      submitLoading: false,
      formData: {
        name: "",
        phone: "",
        isSpecialWorker: "0",
        insuranceFile: null,
        photoFile: null,
        idCardFrontFile: null,
        idCardBackFile: null
      },
      previewMap: {
        insuranceFile: "",
        photoFile: "",
        idCardFrontFile: "",
        idCardBackFile: ""
      },
      formRules: {
        name: [{ required: true, message: "请输入人员姓名", trigger: "blur" }],
        phone: [{ required: true, validator: validatePhone, trigger: "blur" }],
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
        idCardFrontFile: [
          {
            required: true,
            validator: validateFile("idCardFrontFile"),
            trigger: "change"
          }
        ],
        idCardBackFile: [
          {
            required: true,
            validator: validateFile("idCardBackFile"),
            trigger: "change"
          }
        ]
      }
    };
  },
  beforeDestroy() {
    Object.keys(this.previewMap).forEach(key => {
      if (this.previewMap[key]) {
        URL.revokeObjectURL(this.previewMap[key]);
      }
    });
  },
  methods: {
    /**
     * 图片上传变更
     * @param {string} field - 字段名
     * @param {Object} file - 文件对象
     * @param {Array} fileList - 文件列表
     */
    handleUploadChange(field, file, fileList) {
      const raw = file.raw || file;
      if (this.previewMap[field]) {
        URL.revokeObjectURL(this.previewMap[field]);
      }
      this.formData[field] = raw;
      this.previewMap[field] = URL.createObjectURL(raw);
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
          addPersonnel({ ...this.formData });
          this.submitLoading = false;
          this.$message.success("新增人员成功");
          this.$router.push({ name: "PingHuEhsMobilePersonnelInfo" });
        }, 400);
      });
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsMobilePersonnelInfo" });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-personnel-add-page {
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

  ::v-deep .el-radio {
    margin-right: 24px;
  }
}

.u-required {
  color: #f56c6c;
  margin-right: 2px;
}

.m-upload-grid {
  ::v-deep .el-upload {
    display: block;
  }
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
  .mobile-personnel-add-page {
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
