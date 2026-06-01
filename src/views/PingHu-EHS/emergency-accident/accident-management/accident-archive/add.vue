<template>
  <page-card
    :title="cpPageTitle"
    border
    :go-back="handleGoBack"
    class="accident-archive-add-page"
  >
    <el-form
      ref="archiveForm"
      :model="formData"
      :rules="formRules"
      label-width="200px"
      size="small"
      class="m-archive-form"
    >
      <el-form-item label="事故名称" prop="accidentName">
        <el-input
          v-model="formData.accidentName"
          placeholder="请输入事故名称"
          maxlength="100"
          clearable
        >
          <el-button
            slot="append"
            icon="el-icon-plus"
            title="关联已有事故"
            @click="handleLinkAccident"
          />
        </el-input>
      </el-form-item>

      <el-form-item label="事发单位" prop="incidentUnit">
        <el-select
          v-model="formData.incidentUnit"
          placeholder="请选择"
          clearable
          filterable
          style="width: 100%"
        >
          <el-option
            v-for="item in incidentUnitOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="事故位置" prop="accidentLocation">
        <el-input
          v-model="formData.accidentLocation"
          placeholder="请选择事故位置"
          maxlength="200"
          clearable
        >
          <el-button slot="append" @click="handleSelectLocation"
            >选择</el-button
          >
        </el-input>
      </el-form-item>

      <el-form-item label="事发时间" prop="occurTime">
        <el-date-picker
          v-model="formData.occurTime"
          type="datetime"
          placeholder="请输入事发时间"
          value-format="yyyy-MM-dd HH:mm:ss"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="事故等级" prop="accidentLevel">
        <el-radio-group v-model="formData.accidentLevel">
          <el-radio
            v-for="item in accidentLevelRadioOptions"
            :key="item.value"
            :label="item.value"
          >
            {{ item.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="事故事件类型" prop="eventTypes">
        <el-checkbox-group
          v-model="formData.eventTypes"
          class="m-event-type-group"
        >
          <el-checkbox
            v-for="item in eventTypeOptions"
            :key="item"
            :label="item"
          >
            {{ item }}
          </el-checkbox>
        </el-checkbox-group>
      </el-form-item>

      <el-form-item label="安全生产事故报告" prop="safetyReportFile">
        <div class="m-upload-block">
          <el-upload
            action="#"
            :auto-upload="false"
            :limit="1"
            :file-list="safetyReportFileList"
            :on-change="handleSafetyReportChange"
            :on-remove="handleSafetyReportRemove"
            :on-exceed="handleSafetyReportExceed"
          >
            <el-button type="primary" size="small">点击上传</el-button>
          </el-upload>
          <p class="u-upload-tip">一个文件，大小不超过30MB</p>
        </div>
      </el-form-item>

      <el-form-item
        label="事故调查及处理工作中应归档的文件材料"
        prop="archiveFiles"
      >
        <div class="m-upload-block">
          <el-upload
            action="#"
            :auto-upload="false"
            :file-list="archiveFileList"
            :on-change="handleArchiveFileChange"
            :on-remove="handleArchiveFileRemove"
            :show-file-list="false"
            multiple
          >
            <el-button type="primary" size="small">点击上传</el-button>
          </el-upload>
          <el-table
            v-if="archiveFileTable.length"
            :data="archiveFileTable"
            border
            size="small"
            class="m-archive-file-table"
          >
            <el-table-column
              prop="name"
              label="文件名"
              min-width="240"
              show-overflow-tooltip
            />
            <el-table-column
              prop="sizeText"
              label="大小"
              width="120"
              align="center"
            />
            <el-table-column label="操作" width="80" align="center">
              <template slot-scope="scope">
                <el-button
                  type="text"
                  size="small"
                  class="u-danger-text"
                  @click="handleRemoveArchiveFile(scope.$index)"
                >
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-form-item>
    </el-form>

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >确认</el-button
      >
    </div>

    <el-dialog
      title="选择事故位置"
      :visible.sync="locationDialogVisible"
      width="480px"
      append-to-body
    >
      <el-input
        v-model="locationKeyword"
        placeholder="搜索地点"
        clearable
        prefix-icon="el-icon-search"
        size="small"
        class="m-location-search"
      />
      <ul class="m-location-list">
        <li
          v-for="item in cpFilteredLocations"
          :key="item.value"
          class="m-location-list__item"
          @click="handleConfirmLocation(item)"
        >
          {{ item.label }}
        </li>
        <li v-if="!cpFilteredLocations.length" class="m-location-list__empty">
          暂无匹配地点
        </li>
      </ul>
    </el-dialog>

    <el-dialog
      title="关联事故名称"
      :visible.sync="linkDialogVisible"
      width="520px"
      append-to-body
    >
      <ul class="m-link-list">
        <li
          v-for="name in linkableAccidentNames"
          :key="name"
          class="m-link-list__item"
          @click="handleConfirmLinkName(name)"
        >
          {{ name }}
        </li>
      </ul>
    </el-dialog>
  </page-card>
</template>

<script>
import {
  INCIDENT_UNIT_OPTIONS,
  ACCIDENT_LOCATION_OPTIONS,
  ACCIDENT_LEVEL_RADIO_OPTIONS,
  ACCIDENT_EVENT_TYPE_CHECKBOX_OPTIONS,
  LINKABLE_ACCIDENT_NAME_OPTIONS,
  loadArchiveListFromStorage,
  saveArchiveListToStorage,
  MOCK_ACCIDENT_ARCHIVE_LIST
} from "./mock/accident-archive-mock";

const DEFAULT_FORM = () => ({
  accidentName: "",
  incidentUnit: "",
  accidentLocation: "",
  occurTime: "",
  accidentLevel: "一般事故",
  eventTypes: []
});

const MAX_REPORT_SIZE_MB = 30;

export default {
  name: "PhEhsEaAccidentArchiveAdd",
  data() {
    return {
      editId: "",
      submitLoading: false,
      locationDialogVisible: false,
      linkDialogVisible: false,
      locationKeyword: "",
      incidentUnitOptions: INCIDENT_UNIT_OPTIONS,
      locationOptions: ACCIDENT_LOCATION_OPTIONS,
      accidentLevelRadioOptions: ACCIDENT_LEVEL_RADIO_OPTIONS,
      eventTypeOptions: ACCIDENT_EVENT_TYPE_CHECKBOX_OPTIONS,
      linkableAccidentNames: LINKABLE_ACCIDENT_NAME_OPTIONS,
      safetyReportFileList: [],
      archiveFileList: [],
      archiveFileTable: [],
      formData: DEFAULT_FORM(),
      formRules: {
        accidentName: [
          { required: true, message: "请输入事故名称", trigger: "blur" }
        ],
        incidentUnit: [
          { required: true, message: "请选择事发单位", trigger: "change" }
        ],
        accidentLocation: [
          { required: true, message: "请选择事故位置", trigger: "blur" }
        ],
        occurTime: [
          { required: true, message: "请输入事发时间", trigger: "change" }
        ],
        accidentLevel: [
          { required: true, message: "请选择事故等级", trigger: "change" }
        ],
        eventTypes: [
          {
            type: "array",
            required: true,
            min: 1,
            message: "请至少选择一种事故事件类型",
            trigger: "change"
          }
        ],
        safetyReportFile: [
          {
            validator: (r, v, cb) => this.validateSafetyReport(cb),
            trigger: "change"
          }
        ],
        archiveFiles: [
          {
            validator: (r, v, cb) => this.validateArchiveFiles(cb),
            trigger: "change"
          }
        ]
      }
    };
  },
  computed: {
    cpPageTitle() {
      return this.editId ? "编辑事故档案" : "新增事故档案";
    },
    cpFilteredLocations() {
      const kw = (this.locationKeyword || "").trim().toLowerCase();
      if (!kw) {
        return this.locationOptions;
      }
      return this.locationOptions.filter(item =>
        item.label.toLowerCase().includes(kw)
      );
    }
  },
  mounted() {
    this.editId = this.$route.query.id || "";
    if (this.editId) {
      this.loadEditData();
    }
  },
  methods: {
    /**
     * 格式化文件大小
     * @param {number} size - 字节
     */
    formatFileSize(size) {
      if (!size && size !== 0) {
        return "--";
      }
      if (size < 1024) {
        return `${size}B`;
      }
      if (size < 1024 * 1024) {
        return `${(size / 1024).toFixed(1)}KB`;
      }
      return `${(size / 1024 / 1024).toFixed(2)}MB`;
    },
    /**
     * 加载编辑数据
     */
    loadEditData() {
      const list = loadArchiveListFromStorage() || MOCK_ACCIDENT_ARCHIVE_LIST;
      const row = list.find(item => item.id === this.editId);
      if (!row) {
        this.$message.warning("未找到该档案记录");
        return;
      }
      this.formData = {
        accidentName: row.accidentName || "",
        incidentUnit: row.incidentUnit || "",
        accidentLocation: row.accidentLocation || "",
        occurTime: row.occurTime || "",
        accidentLevel: row.accidentLevel || "一般事故",
        eventTypes: row.eventTypes ? [...row.eventTypes] : []
      };
      if (row.safetyReportFile) {
        this.safetyReportFileList = [
          { name: row.safetyReportFile.name, uid: "sr-1" }
        ];
      }
      if (row.archiveFiles && row.archiveFiles.length) {
        this.archiveFileTable = row.archiveFiles.map((f, i) => ({
          name: f.name,
          size: f.size || 0,
          sizeText: f.sizeText || this.formatFileSize(f.size),
          uid: f.uid || `af-${i}`
        }));
        this.archiveFileList = this.archiveFileTable.map(f => ({
          name: f.name,
          uid: f.uid
        }));
      }
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsEaAccidentArchive" });
    },
    /**
     * 关联已有事故名称
     */
    handleLinkAccident() {
      this.linkDialogVisible = true;
    },
    /**
     * 确认关联事故名称
     * @param {string} name - 事故名称
     */
    handleConfirmLinkName(name) {
      this.formData.accidentName = `${name}档案`;
      this.linkDialogVisible = false;
      this.$refs.archiveForm.validateField("accidentName");
    },
    /**
     * 选择事故位置
     */
    handleSelectLocation() {
      this.locationKeyword = "";
      this.locationDialogVisible = true;
    },
    /**
     * 确认事故位置
     * @param {Object} item - 地点项
     */
    handleConfirmLocation(item) {
      this.formData.accidentLocation = item.value;
      this.locationDialogVisible = false;
      this.$refs.archiveForm.validateField("accidentLocation");
    },
    /**
     * 校验安全生产事故报告
     */
    validateSafetyReport(callback) {
      if (!this.safetyReportFileList.length) {
        callback(new Error("请上传安全生产事故报告"));
        return;
      }
      callback();
    },
    /**
     * 校验归档文件
     */
    validateArchiveFiles(callback) {
      if (!this.archiveFileTable.length) {
        callback(new Error("请上传归档文件材料"));
        return;
      }
      callback();
    },
    /**
     * 安全生产事故报告上传
     */
    handleSafetyReportChange(file, list) {
      if (list.length > 1) {
        list.splice(0, list.length - 1);
      }
      const raw = file.raw;
      if (raw && raw.size / 1024 / 1024 > MAX_REPORT_SIZE_MB) {
        this.$message.warning(`文件大小不能超过 ${MAX_REPORT_SIZE_MB}MB`);
        this.safetyReportFileList = [];
        this.$refs.archiveForm.validateField("safetyReportFile");
        return;
      }
      this.safetyReportFileList = list;
      this.$refs.archiveForm.validateField("safetyReportFile");
    },
    handleSafetyReportRemove() {
      this.safetyReportFileList = [];
      this.$refs.archiveForm.validateField("safetyReportFile");
    },
    handleSafetyReportExceed() {
      this.$message.warning("安全生产事故报告只能上传一个文件");
    },
    /**
     * 归档材料上传
     */
    handleArchiveFileChange(file, list) {
      this.archiveFileList = list;
      this.archiveFileTable = list.map((f, index) => ({
        name: f.name,
        size: f.size || (f.raw && f.raw.size) || 0,
        sizeText: this.formatFileSize(f.size || (f.raw && f.raw.size) || 0),
        uid: f.uid || `af-${index}`
      }));
      this.$refs.archiveForm.validateField("archiveFiles");
    },
    handleArchiveFileRemove(file, list) {
      this.handleArchiveFileChange(file, list);
    },
    /**
     * 删除归档文件行
     * @param {number} index - 行索引
     */
    handleRemoveArchiveFile(index) {
      this.archiveFileTable.splice(index, 1);
      this.archiveFileList = this.archiveFileTable.map(f => ({
        name: f.name,
        uid: f.uid
      }));
      this.$refs.archiveForm.validateField("archiveFiles");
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
     * 提交表单
     */
    handleSubmit() {
      this.$refs.archiveForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        const list = (
          loadArchiveListFromStorage() || MOCK_ACCIDENT_ARCHIVE_LIST
        ).map(item => ({ ...item }));
        const record = {
          id: this.editId || `aa-${Date.now()}`,
          incidentUnit: this.formData.incidentUnit,
          accidentName: this.formData.accidentName,
          accidentLocation: this.formData.accidentLocation,
          occurTime: this.formData.occurTime,
          accidentLevel: this.formData.accidentLevel,
          eventTypes: [...this.formData.eventTypes],
          safetyReportFile: this.safetyReportFileList[0]
            ? { name: this.safetyReportFileList[0].name }
            : null,
          archiveFiles: this.archiveFileTable.map(f => ({
            name: f.name,
            size: f.size,
            sizeText: f.sizeText,
            uid: f.uid
          })),
          updateBy: "当前用户",
          updateTime: this.formatNowTime()
        };
        if (this.editId) {
          const idx = list.findIndex(item => item.id === this.editId);
          if (idx > -1) {
            list.splice(idx, 1, record);
          }
        } else {
          list.unshift(record);
        }
        saveArchiveListToStorage(list);
        this.$message.success(this.editId ? "保存成功" : "新增成功");
        this.submitLoading = false;
        this.handleGoBack();
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.accident-archive-add-page {
  .m-archive-form {
    max-width: 960px;
    margin: 0 auto;
    padding-top: 8px;
  }

  .m-event-type-group {
    display: flex;
    flex-wrap: wrap;
    width: 100%;

    ::v-deep .el-checkbox {
      width: 33.33%;
      margin-right: 0;
      margin-bottom: 8px;
    }
  }

  .m-upload-block {
    width: 100%;
  }

  .u-upload-tip {
    margin: 8px 0 0;
    font-size: 12px;
    color: #909399;
    line-height: 1.5;
  }

  .m-archive-file-table {
    margin-top: 12px;
    width: 100%;
  }

  .m-form-footer {
    max-width: 960px;
    margin: 24px auto 0;
    padding-top: 16px;
    text-align: center;
    border-top: 1px solid #ebeef5;
  }

  .m-location-search {
    margin-bottom: 12px;
  }

  .m-location-list,
  .m-link-list {
    margin: 0;
    padding: 0;
    list-style: none;
    max-height: 280px;
    overflow-y: auto;
  }

  .m-location-list__item,
  .m-link-list__item {
    padding: 10px 12px;
    font-size: 13px;
    color: #606266;
    cursor: pointer;
    border-radius: 4px;

    &:hover {
      background: #f5f7fa;
      color: #409eff;
    }
  }

  .m-location-list__empty {
    padding: 24px;
    text-align: center;
    color: #909399;
    font-size: 13px;
  }

  .u-danger-text {
    color: #f56c6c !important;
  }
}
</style>
