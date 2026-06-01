<template>
  <div class="accident-quick-report-dialog-wrap">
    <space-dialog
      :visible.sync="dialogVisible"
      width="720px"
      top="8vh"
      :close-on-click-modal="false"
      @cancel="handleClose"
    >
      <template #title>
        <span class="m-dialog-title">
          <i class="el-icon-d-arrow-right m-dialog-title__icon" />
          {{ dialogTitle }}
        </span>
      </template>

      <el-form
        ref="reportForm"
        :model="formData"
        :rules="formRules"
        label-width="140px"
        size="small"
        class="m-report-form"
      >
        <!-- 事故快报基本信息 -->
        <div class="m-form-section">
          <div class="m-form-section__header">
            <i class="el-icon-d-arrow-right m-form-section__icon" />
            <span>事故快报基本信息</span>
          </div>
          <div class="m-form-section__body">
            <el-form-item label="事故事件名称" prop="eventName">
              <el-input
                v-model="formData.eventName"
                placeholder="请输入事故事件名称"
                maxlength="100"
                clearable
              />
            </el-form-item>
            <el-form-item label="事故事件发生时间" prop="occurTime">
              <el-date-picker
                v-model="formData.occurTime"
                type="datetime"
                placeholder="请选择事故事件发生时间"
                value-format="yyyy-MM-dd HH:mm:ss"
                style="width: 100%"
              />
            </el-form-item>
            <el-form-item label="事故事件发生地点" prop="occurLocation">
              <el-input
                v-model="formData.occurLocation"
                placeholder="请输入事故事件发生地点"
                maxlength="200"
                clearable
              >
                <el-button slot="append" @click="handleSelectLocation"
                  >选择</el-button
                >
              </el-input>
            </el-form-item>
            <el-form-item label="事故事件概况" prop="overview">
              <el-input
                v-model="formData.overview"
                type="textarea"
                :rows="4"
                placeholder="请输入事故事件概况"
                maxlength="500"
                show-word-limit
              />
            </el-form-item>
            <el-form-item
              label="相关附件"
              prop="attachments"
              class="m-attach-item"
            >
              <el-upload
                action="#"
                :auto-upload="false"
                :file-list="fileList"
                :on-change="handleFileChange"
                :on-remove="handleFileRemove"
                multiple
              >
                <el-button type="primary" size="small">点击上传</el-button>
              </el-upload>
            </el-form-item>
          </div>
        </div>

        <div class="m-expand-toggle" @click="expandedMore = !expandedMore">
          <span>{{ expandedMore ? "收起更多信息" : "展开完善更多信息" }}</span>
          <i
            :class="expandedMore ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"
          />
        </div>

        <div v-show="expandedMore" class="m-form-section m-form-section--more">
          <div class="m-form-section__body">
            <el-form-item label="事故事件类型" prop="eventType">
              <el-select
                v-model="formData.eventType"
                placeholder="请选择事故事件类型"
                style="width: 100%"
                clearable
              >
                <el-option
                  v-for="item in eventTypeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="发生方" prop="occurParty">
              <el-select
                v-model="formData.occurParty"
                placeholder="请选择发生方"
                style="width: 100%"
                clearable
                filterable
                allow-create
                default-first-option
              >
                <el-option
                  v-for="item in occurPartyOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="伤亡情况" prop="casualtyInfo">
              <el-input
                v-model="formData.casualtyInfo"
                type="textarea"
                :rows="2"
                placeholder="可填写人员伤亡情况"
                maxlength="200"
              />
            </el-form-item>
          </div>
        </div>

        <!-- 接收对象 -->
        <div class="m-form-section">
          <div class="m-form-section__header m-form-section__header--required">
            <i class="el-icon-d-arrow-right m-form-section__icon" />
            <span>接收对象</span>
          </div>
          <div class="m-form-section__body">
            <el-form-item label=" " prop="recipients" class="m-recipient-item">
              <div class="m-recipient-box">
                <div v-if="formData.recipients.length" class="m-recipient-tags">
                  <el-tag
                    v-for="item in formData.recipients"
                    :key="item.code"
                    size="small"
                    closable
                    @close="handleRemoveRecipient(item)"
                  >
                    {{ item.name }}
                  </el-tag>
                </div>
                <span v-else class="u-recipient-placeholder"
                  >请选择接收对象</span
                >
                <el-button
                  type="primary"
                  plain
                  size="small"
                  icon="el-icon-user"
                  @click="handleSelectRecipients"
                >
                  选择
                </el-button>
              </div>
            </el-form-item>
          </div>
        </div>
      </el-form>

      <template #footer>
        <el-button @click="handleClose">关闭</el-button>
        <el-button
          type="primary"
          :loading="submitLoading"
          @click="handlePublish"
          >发布</el-button
        >
      </template>
    </space-dialog>

    <!-- 地点选择 -->
    <el-dialog
      title="选择发生地点"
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

    <space-select-person
      ref="selectPerson"
      :category-hide="['position', 'role', 'device']"
      @get-data="handleGetRecipients"
    />
  </div>
</template>

<script>
import {
  ACCIDENT_EVENT_TYPE_OPTIONS,
  ACCIDENT_LOCATION_OPTIONS,
  OCCUR_PARTY_OPTIONS
} from "../mock/accident-quick-report-mock";

const DEFAULT_FORM = () => ({
  eventName: "",
  occurTime: "",
  occurLocation: "",
  overview: "",
  eventType: "",
  occurParty: "",
  casualtyInfo: "",
  recipients: []
});

export default {
  name: "AccidentQuickReportDialog",
  data() {
    return {
      dialogVisible: false,
      locationDialogVisible: false,
      locationKeyword: "",
      submitLoading: false,
      mode: "add",
      currentRow: null,
      expandedMore: false,
      fileList: [],
      eventTypeOptions: ACCIDENT_EVENT_TYPE_OPTIONS,
      occurPartyOptions: OCCUR_PARTY_OPTIONS,
      locationOptions: ACCIDENT_LOCATION_OPTIONS,
      formData: DEFAULT_FORM(),
      formRules: {
        eventName: [
          { required: true, message: "请输入事故事件名称", trigger: "blur" }
        ],
        occurTime: [
          {
            required: true,
            message: "请选择事故事件发生时间",
            trigger: "change"
          }
        ],
        occurLocation: [
          { required: true, message: "请输入事故事件发生地点", trigger: "blur" }
        ],
        attachments: [
          {
            validator: (rule, value, callback) =>
              this.validateAttachments(callback),
            trigger: "change"
          }
        ],
        recipients: [
          {
            validator: (rule, value, callback) =>
              this.validateRecipients(callback),
            trigger: "change"
          }
        ]
      }
    };
  },
  computed: {
    dialogTitle() {
      return this.mode === "edit" ? "编辑事故快报" : "新增事故快报";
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
  methods: {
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
     * 打开弹窗
     * @param {string} mode - add | edit
     * @param {Object} row - 编辑行数据
     */
    open(mode = "add", row) {
      this.mode = mode;
      this.currentRow = row || null;
      this.expandedMore = false;
      this.fileList = [];
      this.locationKeyword = "";
      if (mode === "edit" && row) {
        this.formData = {
          eventName: row.eventName || "",
          occurTime: row.occurTime || "",
          occurLocation: row.occurLocation || "",
          overview: row.overview || "",
          eventType: row.eventType || "",
          occurParty: row.occurParty || "",
          casualtyInfo: row.casualtyInfo || "",
          recipients: (row.recipients || []).map(item => ({ ...item }))
        };
        this.fileList = (row.attachments || []).map((file, index) => ({
          name: file.name,
          uid: file.uid || `file-${index}`,
          status: "success"
        }));
        if (row.eventType || row.occurParty || row.casualtyInfo) {
          this.expandedMore = true;
        }
      } else {
        this.formData = {
          ...DEFAULT_FORM(),
          occurTime: this.formatNowTime()
        };
      }
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.reportForm) {
          this.$refs.reportForm.clearValidate();
        }
      });
    },
    /**
     * 校验附件
     */
    validateAttachments(callback) {
      if (!this.fileList.length) {
        callback(new Error("请上传相关附件"));
        return;
      }
      callback();
    },
    /**
     * 校验接收对象
     */
    validateRecipients(callback) {
      if (!this.formData.recipients.length) {
        callback(new Error("请选择接收对象"));
        return;
      }
      callback();
    },
    /**
     * 关闭弹窗并重置状态
     */
    handleClose() {
      this.dialogVisible = false;
      this.submitLoading = false;
      this.formData = DEFAULT_FORM();
      this.fileList = [];
      this.expandedMore = false;
    },
    /**
     * 选择发生地点
     */
    handleSelectLocation() {
      this.locationKeyword = "";
      this.locationDialogVisible = true;
    },
    /**
     * 确认选择地点
     * @param {Object} item - 地点项
     */
    handleConfirmLocation(item) {
      this.formData.occurLocation = item.value;
      this.locationDialogVisible = false;
      this.$refs.reportForm.validateField("occurLocation");
    },
    /**
     * 附件变更
     */
    handleFileChange(file, list) {
      this.fileList = list;
      this.$refs.reportForm.validateField("attachments");
    },
    /**
     * 移除附件
     */
    handleFileRemove(file, list) {
      this.fileList = list;
      this.$refs.reportForm.validateField("attachments");
    },
    /**
     * 打开选人
     */
    handleSelectRecipients() {
      const users = this.formData.recipients.map(item => ({
        type: item.type != null ? item.type : 0,
        code: item.code,
        name: item.name
      }));
      this.$refs.selectPerson.openDialog(users);
    },
    /**
     * 接收选人结果
     * @param {Array} users - 人员列表
     */
    handleGetRecipients(users) {
      this.formData.recipients = (users || []).map(item => ({
        type: item.type,
        code: item.code,
        name: item.name
      }));
      this.$refs.reportForm.validateField("recipients");
    },
    /**
     * 移除接收人
     * @param {Object} item - 接收人
     */
    handleRemoveRecipient(item) {
      this.formData.recipients = this.formData.recipients.filter(
        r => r.code !== item.code
      );
      this.$refs.reportForm.validateField("recipients");
    },
    /**
     * 发布事故快报
     */
    handlePublish() {
      this.$refs.reportForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.$confirm("确认发布该事故快报？", "提示", { type: "warning" })
          .then(() => {
            this.submitLoading = true;
            const attachments = this.fileList.map(file => ({
              name: file.name,
              uid: file.uid
            }));
            this.$emit("confirm", {
              mode: this.mode,
              row: this.currentRow,
              form: {
                ...this.formData,
                attachments
              }
            });
            this.submitLoading = false;
            this.handleClose();
            this.$message.success("发布成功");
          })
          .catch(() => {});
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.accident-quick-report-dialog-wrap {
  .m-dialog-title {
    display: inline-flex;
    align-items: center;
    font-size: 16px;
    font-weight: 600;
    color: #303133;

    &__icon {
      margin-right: 6px;
      color: #409eff;
      transform: rotate(90deg);
    }
  }

  .m-report-form {
    padding-top: 4px;
  }

  .m-form-section {
    margin-bottom: 12px;
    border: 1px solid #e8eef5;
    border-radius: 4px;
    overflow: hidden;
    background: #fff;

    &--more {
      border-style: dashed;
      margin-bottom: 12px;
    }

    &__header {
      display: flex;
      align-items: center;
      padding: 10px 16px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      background: linear-gradient(90deg, #e8f4ff 0%, #f5faff 100%);
      border-bottom: 1px solid #dce8f5;

      &--required::before {
        content: "*";
        color: #f56c6c;
        margin-right: 4px;
        font-weight: 400;
      }
    }

    &__icon {
      margin-right: 6px;
      color: #409eff;
      transform: rotate(90deg);
    }

    &__body {
      padding: 16px 20px 4px;
    }
  }

  .m-expand-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    margin: 4px 0 12px;
    font-size: 13px;
    color: #409eff;
    cursor: pointer;
    user-select: none;

    &:hover {
      opacity: 0.85;
    }
  }

  .m-attach-item {
    ::v-deep .el-upload-list {
      margin-top: 8px;
    }
  }

  .m-recipient-item {
    ::v-deep .el-form-item__label {
      padding-right: 0;
    }
  }

  .m-recipient-box {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    min-height: 32px;
  }

  .m-recipient-tags {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .u-recipient-placeholder {
    flex: 1;
    font-size: 13px;
    color: #c0c4cc;
    line-height: 32px;
  }

  .m-location-search {
    margin-bottom: 12px;
  }

  .m-location-list {
    margin: 0;
    padding: 0;
    list-style: none;
    max-height: 280px;
    overflow-y: auto;

    &__item {
      padding: 10px 12px;
      font-size: 13px;
      color: #606266;
      cursor: pointer;
      border-radius: 4px;
      transition: background 0.2s;

      &:hover {
        background: #f5f7fa;
        color: #409eff;
      }
    }

    &__empty {
      padding: 24px;
      text-align: center;
      color: #909399;
      font-size: 13px;
    }
  }

  ::v-deep .el-dialog__body {
    max-height: 62vh;
    overflow-y: auto;
    padding-top: 8px;
  }
}
</style>
