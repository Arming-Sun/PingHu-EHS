<template>
  <div class="mobile-upload-record-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">上传记录</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="personData">
      <div class="m-form-panel">
        <div class="m-info-block">
          <div class="m-info-row">
            <span class="m-info-row__label">姓名：</span>
            <span class="m-info-row__value">{{ personData.name }}</span>
          </div>
          <div class="m-info-row">
            <span class="m-info-row__label">加入时间：</span>
            <span class="m-info-row__value">{{ personData.joinTime }}</span>
          </div>
          <div class="m-info-row">
            <span class="m-info-row__label">手机号：</span>
            <span class="m-info-row__value">{{ personData.phone }}</span>
          </div>
          <div class="m-info-row">
            <span class="m-info-row__label">账号：</span>
            <span class="m-info-row__value">{{ personData.account }}</span>
          </div>
          <div class="m-info-row">
            <span class="m-info-row__label">所属部门：</span>
            <span class="m-info-row__value">{{ personData.department }}</span>
          </div>
          <div class="m-info-row">
            <span class="m-info-row__label">文件名称：</span>
            <span class="m-info-row__value">{{ personData.documentName }}</span>
          </div>
        </div>

        <div class="m-upload-block">
          <div class="m-upload-block__label">
            <span class="u-required">*</span>签字文件：
          </div>
          <el-upload
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            :limit="1"
            accept="image/*,.pdf"
            @change="handleFileChange"
          >
            <div class="m-upload-box">
              <i v-if="!filePreview" class="el-icon-plus" />
              <img
                v-else-if="isImageFile"
                :src="filePreview"
                alt="签字文件"
                class="m-upload-box__img"
              />
              <div v-else class="m-upload-box__file">
                <i class="el-icon-document" />
                <span>{{ uploadFileName }}</span>
              </div>
            </div>
          </el-upload>
        </div>

        <div v-if="historyList.length" class="m-history-block">
          <div class="m-history-block__title">历史上传记录</div>
          <div
            v-for="item in historyList"
            :key="item.id"
            class="m-history-item"
          >
            <div class="m-history-item__main">
              <p class="m-history-item__name">{{ item.fileName }}</p>
              <p class="m-history-item__meta">
                {{ item.uploadTime }} · {{ item.fileSize }} · {{ item.status }}
              </p>
            </div>
            <button
              type="button"
              class="m-history-item__btn"
              @click="handlePreviewHistory(item)"
            >
              预览
            </button>
          </div>
        </div>
      </div>

      <footer class="m-app-footer">
        <button
          type="button"
          class="m-app-footer__btn"
          :disabled="submitLoading"
          @click="handleConfirm"
        >
          {{ submitLoading ? "提交中..." : "确定" }}
        </button>
      </footer>
    </template>

    <div v-else class="m-empty-page">
      <p>未找到人员信息</p>
      <button type="button" class="m-empty-page__btn" @click="handleGoBack">
        返回
      </button>
    </div>
  </div>
</template>

<script>
import {
  getResponsibilitySignById,
  getUploadRecordList,
  uploadSignedFile
} from "./mock/responsibility-sign-mock";

export default {
  name: "PhEhsMobileResponsibilityUpload",
  data() {
    return {
      personData: null,
      historyList: [],
      uploadFile: null,
      uploadFileName: "",
      filePreview: "",
      isImageFile: false,
      submitLoading: false
    };
  },
  mounted() {
    this.loadData();
  },
  beforeDestroy() {
    if (this.filePreview && this.isImageFile) {
      URL.revokeObjectURL(this.filePreview);
    }
  },
  methods: {
    /**
     * 加载人员及上传记录
     */
    loadData() {
      const id = this.$route.params.id;
      this.personData = getResponsibilitySignById(id);
      this.historyList = getUploadRecordList(id);
    },
    /**
     * 签字文件选择
     * @param {Object} file - 文件对象
     */
    handleFileChange(file) {
      const raw = file.raw || file;
      if (this.filePreview && this.isImageFile) {
        URL.revokeObjectURL(this.filePreview);
      }
      this.uploadFile = raw;
      this.uploadFileName = raw.name;
      this.isImageFile = (raw.type || "").startsWith("image/");
      if (this.isImageFile) {
        this.filePreview = URL.createObjectURL(raw);
      } else {
        this.filePreview = "file";
      }
    },
    /**
     * 格式化文件大小
     * @param {number} size - 字节数
     */
    formatFileSize(size) {
      if (!size) {
        return "—";
      }
      if (size < 1024 * 1024) {
        return `${(size / 1024).toFixed(1)}KB`;
      }
      return `${(size / 1024 / 1024).toFixed(1)}MB`;
    },
    /**
     * 确认上传
     */
    handleConfirm() {
      if (!this.uploadFile) {
        this.$message.warning("请上传签字文件");
        return;
      }
      this.submitLoading = true;
      setTimeout(() => {
        uploadSignedFile(this.$route.params.id, {
          fileName: this.uploadFileName,
          fileSize: this.formatFileSize(this.uploadFile.size)
        });
        this.submitLoading = false;
        this.$message.success("上传成功");
        this.$router.push({ name: "PingHuEhsMobileResponsibilitySign" });
      }, 400);
    },
    /**
     * 预览历史上传
     * @param {Object} item - 记录项
     */
    handlePreviewHistory(item) {
      this.$message.info(`预览「${item.fileName}」功能待开发`);
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsMobileResponsibilitySign" });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-upload-record-page {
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

.m-form-panel {
  margin-top: 44px;
  padding: 12px;
}

.m-info-block {
  padding: 16px;
  margin-bottom: 12px;
  background: #fff;
  border-radius: 10px 10px 0 0;
}

.m-info-row {
  margin-bottom: 12px;
  font-size: 14px;
  line-height: 1.5;

  &:last-child {
    margin-bottom: 0;
  }

  &__label {
    color: #606266;
  }

  &__value {
    color: #303133;
    word-break: break-all;
  }
}

.m-upload-block {
  padding: 16px;
  background: #fff;
  border-radius: 0 0 10px 10px;
  margin-bottom: 12px;

  &__label {
    margin-bottom: 12px;
    font-size: 14px;
    color: #303133;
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
    text-align: center;

    i {
      font-size: 28px;
      margin-bottom: 6px;
    }

    span {
      font-size: 11px;
      color: #909399;
      word-break: break-all;
    }
  }
}

.m-history-block {
  padding: 16px;
  background: #fff;
  border-radius: 10px;

  &__title {
    margin-bottom: 12px;
    font-size: 15px;
    font-weight: 600;
    color: #303133;
  }
}

.m-history-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f2f5;

  &:last-child {
    border-bottom: none;
  }

  &__name {
    margin: 0 0 4px;
    font-size: 14px;
    color: #303133;
  }

  &__meta {
    margin: 0;
    font-size: 12px;
    color: #909399;
  }

  &__main {
    flex: 1;
    min-width: 0;
  }

  &__btn {
    flex-shrink: 0;
    margin-left: 12px;
    border: none;
    background: transparent;
    font-size: 14px;
    color: #409eff;
    cursor: pointer;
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

.m-empty-page {
  padding: 140px 16px;
  text-align: center;
  color: #909399;

  &__btn {
    margin-top: 16px;
    padding: 8px 24px;
    border: 1px solid #409eff;
    border-radius: 4px;
    background: #fff;
    color: #409eff;
    font-size: 14px;
    cursor: pointer;
  }
}

@media (min-width: 769px) {
  .mobile-upload-record-page {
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
