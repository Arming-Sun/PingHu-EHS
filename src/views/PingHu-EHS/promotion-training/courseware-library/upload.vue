<template>
  <page-card
    :title="cpPageTitle"
    border
    :go-back="handleGoBack"
    class="courseware-upload-page"
  >
    <div class="m-breadcrumb">
      <span class="m-breadcrumb__parent">资源管理</span>
      <span class="m-breadcrumb__sep">/</span>
      <span class="m-breadcrumb__parent">课件库</span>
      <span class="m-breadcrumb__sep">/</span>
      <span class="m-breadcrumb__current">{{ cpPageTitle }}</span>
    </div>

    <el-form
      ref="uploadForm"
      :model="formData"
      :rules="formRules"
      label-width="140px"
      size="small"
      class="m-upload-form"
    >
      <div class="m-form-section">
        <div class="m-form-section__title">课件信息</div>
        <el-form-item label="课件库类型" prop="libraryType">
          <el-radio-group v-model="formData.libraryType" :disabled="!!editId">
            <el-radio
              v-for="item in libraryTabList"
              :key="item.key"
              :label="item.key"
            >
              {{ item.label }}
            </el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="所属目录" prop="categoryId">
          <el-select
            v-model="formData.categoryId"
            placeholder="请选择课件目录"
            filterable
            style="width: 100%"
          >
            <el-option
              v-for="item in categoryOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="课件名称" prop="coursewareName">
          <el-input
            v-model="formData.coursewareName"
            placeholder="请输入课件名称"
            maxlength="100"
            show-word-limit
            clearable
          />
        </el-form-item>
        <el-form-item label="课件格式" prop="format">
          <el-select
            v-model="formData.format"
            placeholder="请选择或根据文件自动识别"
            style="width: 200px"
          >
            <el-option
              v-for="item in formatUploadOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="学习时长" prop="learnDuration">
          <el-input
            v-model="formData.learnDuration"
            placeholder="如：56分57秒、15分钟、1小时12分"
            maxlength="50"
            clearable
            style="width: 360px"
          />
          <span class="u-form-tip"
            >视频类课件建议填写，文档类可填预估阅读时长</span
          >
        </el-form-item>
        <el-form-item label="是否允许下载" prop="allowDownload">
          <el-radio-group v-model="formData.allowDownload">
            <el-radio
              v-for="item in allowDownloadOptions"
              :key="item.value"
              :label="item.value"
            >
              {{ item.label }}
            </el-radio>
          </el-radio-group>
        </el-form-item>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">课件文件</div>
        <el-form-item label="上传文件" prop="coursewareFile">
          <div class="m-upload-block">
            <el-upload
              drag
              action="#"
              :auto-upload="false"
              :limit="1"
              :accept="cpAcceptTypes"
              :file-list="fileList"
              :on-change="handleFileChange"
              :on-remove="handleFileRemove"
              :on-exceed="handleFileExceed"
            >
              <i class="el-icon-upload" />
              <div class="el-upload__text">
                将文件拖到此处，或<em>点击上传</em>
              </div>
              <div slot="tip" class="el-upload__tip">
                支持 MP4、PDF、PPT、DOC 格式，单个文件不超过
                {{ maxFileSizeMb }}MB
              </div>
            </el-upload>
          </div>
        </el-form-item>
      </div>
    </el-form>

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
        {{ editId ? "保存" : "确认上传" }}
      </el-button>
    </div>
  </page-card>
</template>

<script>
import {
  LIBRARY_TAB_LIST,
  COURSEWARE_CATALOG_TREE,
  COURSEWARE_FORMAT_UPLOAD_OPTIONS,
  ALLOW_DOWNLOAD_OPTIONS,
  loadCoursewareList,
  saveCoursewareList,
  flattenCatalogOptions,
  detectFormatByFileName,
  formatFileSize,
  getMaxFileSizeMb
} from "./mock/courseware-library-mock";

const DEFAULT_FORM = () => ({
  libraryType: "group",
  categoryId: "",
  coursewareName: "",
  format: "",
  learnDuration: "",
  allowDownload: "是"
});

export default {
  name: "PhEhsPtCoursewareUpload",
  data() {
    return {
      editId: "",
      submitLoading: false,
      libraryTabList: LIBRARY_TAB_LIST,
      formatUploadOptions: COURSEWARE_FORMAT_UPLOAD_OPTIONS,
      allowDownloadOptions: ALLOW_DOWNLOAD_OPTIONS,
      categoryOptions: flattenCatalogOptions(COURSEWARE_CATALOG_TREE),
      maxFileSizeMb: getMaxFileSizeMb(),
      fileList: [],
      formData: DEFAULT_FORM(),
      formRules: {
        libraryType: [
          { required: true, message: "请选择课件库类型", trigger: "change" }
        ],
        categoryId: [
          { required: true, message: "请选择所属目录", trigger: "change" }
        ],
        coursewareName: [
          { required: true, message: "请输入课件名称", trigger: "blur" }
        ],
        format: [
          { required: true, message: "请选择课件格式", trigger: "change" }
        ],
        learnDuration: [
          { required: true, message: "请填写学习时长", trigger: "blur" }
        ],
        allowDownload: [
          { required: true, message: "请选择是否允许下载", trigger: "change" }
        ],
        coursewareFile: [
          { validator: (r, v, cb) => this.validateFile(cb), trigger: "change" }
        ]
      }
    };
  },
  computed: {
    cpPageTitle() {
      return this.editId ? "编辑课件" : "上传课件";
    },
    cpAcceptTypes() {
      return this.formatUploadOptions.map(item => item.accept).join(",");
    }
  },
  mounted() {
    this.initFromRoute();
    this.editId = this.$route.query.id || "";
    if (this.editId) {
      this.loadEditData();
    }
  },
  methods: {
    /**
     * 从路由初始化表单上下文
     */
    initFromRoute() {
      const { libraryType, categoryId } = this.$route.query;
      if (libraryType) {
        this.formData.libraryType = libraryType;
      }
      if (categoryId) {
        this.formData.categoryId = categoryId;
      }
    },
    /**
     * 加载编辑数据
     */
    loadEditData() {
      const list = loadCoursewareList();
      const row = list.find(item => item.id === this.editId);
      if (!row) {
        this.$message.warning("未找到该课件");
        return;
      }
      this.formData = {
        libraryType: row.libraryType || "group",
        categoryId: row.categoryId || "",
        coursewareName: row.coursewareName || "",
        format: row.format || "",
        learnDuration: row.learnDuration || "",
        allowDownload: row.allowDownload || "是"
      };
      if (row.fileName) {
        this.fileList = [{ name: row.fileName, uid: "cw-file-1" }];
      }
    },
    /**
     * 校验上传文件
     */
    validateFile(callback) {
      if (!this.fileList.length) {
        callback(new Error("请上传课件文件"));
        return;
      }
      callback();
    },
    /**
     * 文件变更
     */
    handleFileChange(file, list) {
      if (list.length > 1) {
        list.splice(0, list.length - 1);
      }
      const raw = file.raw;
      if (raw && raw.size / 1024 / 1024 > this.maxFileSizeMb) {
        this.$message.warning(`文件大小不能超过 ${this.maxFileSizeMb}MB`);
        this.fileList = [];
        this.$refs.uploadForm.validateField("coursewareFile");
        return;
      }
      this.fileList = list;
      const detected = detectFormatByFileName(file.name);
      if (detected) {
        this.formData.format = detected;
      }
      if (!this.formData.coursewareName && file.name) {
        const baseName = file.name.replace(/\.[^.]+$/, "");
        this.formData.coursewareName = baseName;
      }
      this.$refs.uploadForm.validateField("coursewareFile");
      this.$refs.uploadForm.validateField("format");
    },
    /**
     * 移除文件
     */
    handleFileRemove() {
      this.fileList = [];
      this.$refs.uploadForm.validateField("coursewareFile");
    },
    /**
     * 超出文件数量
     */
    handleFileExceed() {
      this.$message.warning("仅支持上传一个课件文件");
    },
    /**
     * 格式化当前时间
     */
    formatNowTime() {
      const d = new Date();
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const h = String(d.getHours()).padStart(2, "0");
      const min = String(d.getMinutes()).padStart(2, "0");
      const s = String(d.getSeconds()).padStart(2, "0");
      return `${y}-${m}-${day} ${h}:${min}:${s}`;
    },
    /**
     * 获取上传人名称
     */
    getUploaderName() {
      return this.formData.libraryType === "group"
        ? "延长石油集团"
        : "平湖园区运营部";
    },
    /**
     * 提交上传
     */
    handleSubmit() {
      this.$refs.uploadForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        const list = loadCoursewareList().map(item => ({ ...item }));
        const existRow = this.editId
          ? list.find(item => item.id === this.editId)
          : null;
        const file = this.fileList[0];
        const rawSize = file.size || (file.raw && file.raw.size) || 0;
        const record = {
          id: this.editId || `cw-${Date.now()}`,
          libraryType: this.formData.libraryType,
          categoryId: this.formData.categoryId,
          coursewareName: this.formData.coursewareName,
          format: this.formData.format,
          fileSize: rawSize
            ? formatFileSize(rawSize)
            : (existRow && existRow.fileSize) || "--",
          learnDuration: this.formData.learnDuration,
          allowDownload: this.formData.allowDownload,
          fileName: file.name,
          uploader: this.getUploaderName(),
          uploadTime: this.formatNowTime()
        };
        if (this.editId) {
          const idx = list.findIndex(item => item.id === this.editId);
          if (idx > -1) {
            list.splice(idx, 1, { ...list[idx], ...record });
          }
        } else {
          list.unshift(record);
        }
        saveCoursewareList(list);
        setTimeout(() => {
          this.submitLoading = false;
          this.$message.success(this.editId ? "保存成功" : "课件上传成功");
          this.handleGoBack();
        }, 400);
      });
    },
    /**
     * 返回课件库列表
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsPtCoursewareLibrary",
        query: {
          libraryType: this.formData.libraryType,
          categoryId: this.formData.categoryId
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.courseware-upload-page {
  .m-breadcrumb {
    margin-bottom: 16px;
    font-size: 13px;
    line-height: 20px;

    &__parent {
      color: #606266;
    }

    &__sep {
      margin: 0 6px;
      color: #c0c4cc;
    }

    &__current {
      color: #303133;
      font-weight: 500;
    }
  }

  .m-upload-form {
    max-width: 880px;
    margin: 0 auto;
  }

  .m-form-section {
    margin-bottom: 24px;
    padding: 16px 20px 4px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &__title {
      margin-bottom: 16px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      border-left: 3px solid #409eff;
    }
  }

  .m-upload-block {
    width: 100%;
    max-width: 520px;

    ::v-deep .el-upload-dragger {
      width: 100%;
    }
  }

  .u-form-tip {
    margin-left: 12px;
    font-size: 12px;
    color: #909399;
  }

  .m-form-footer {
    max-width: 880px;
    margin: 24px auto 0;
    padding-top: 16px;
    text-align: center;
    border-top: 1px solid #ebeef5;
  }
}
</style>
