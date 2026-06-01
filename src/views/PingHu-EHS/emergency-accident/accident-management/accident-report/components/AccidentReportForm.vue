<template>
  <el-form
    ref="reportForm"
    :model="formData"
    :rules="formRules"
    label-width="160px"
    size="small"
    class="m-report-form"
  >
    <div class="m-form-section">
      <div class="m-form-section__header">
        <i class="el-icon-d-arrow-right m-form-section__icon" />
        <span>基本信息</span>
      </div>
      <div class="m-form-section__body">
        <el-form-item label="所属单位" prop="orgName">
          <el-select
            v-model="formData.orgName"
            placeholder="请选择所属单位"
            style="width: 100%"
            clearable
            filterable
          >
            <el-option
              v-for="item in orgOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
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
            placeholder="请选择发生时间"
            value-format="yyyy-MM-dd HH:mm:ss"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="事故事件发生地点" prop="occurLocation">
          <el-input
            v-model="formData.occurLocation"
            placeholder="请输入或选择发生地点"
            maxlength="200"
            clearable
          >
            <el-button slot="append" @click="handleSelectLocation"
              >选择</el-button
            >
          </el-input>
        </el-form-item>
        <el-form-item label="事故事件类型" prop="eventType">
          <el-select
            v-model="formData.eventType"
            placeholder="请选择"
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
        <el-form-item label="事故事件发生方" prop="occurParty">
          <el-select
            v-model="formData.occurParty"
            placeholder="请选择"
            style="width: 100%"
            clearable
            filterable
          >
            <el-option
              v-for="item in occurPartyOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item :label="cpLevelLabel" prop="accidentLevel">
          <el-select
            v-model="formData.accidentLevel"
            placeholder="请选择"
            style="width: 100%"
            clearable
          >
            <el-option
              v-for="item in cpLevelOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </div>
    </div>

    <div class="m-form-section">
      <div class="m-form-section__header">
        <i class="el-icon-d-arrow-right m-form-section__icon" />
        <span>事件描述</span>
      </div>
      <div class="m-form-section__body">
        <el-form-item label="事故事件概况" prop="overview">
          <el-input
            v-model="formData.overview"
            type="textarea"
            :rows="4"
            placeholder="请描述事故事件经过"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="伤亡情况" prop="casualtyInfo">
          <el-input
            v-model="formData.casualtyInfo"
            type="textarea"
            :rows="2"
            placeholder="请填写人员伤亡情况"
            maxlength="200"
          />
        </el-form-item>
      </div>
    </div>

    <div v-if="isSafety" class="m-form-section">
      <div class="m-form-section__header">
        <i class="el-icon-d-arrow-right m-form-section__icon" />
        <span>损失信息</span>
      </div>
      <div class="m-form-section__body">
        <el-form-item label="总损失" prop="totalLoss">
          <el-input
            v-model="formData.totalLoss"
            placeholder="如：12.5万元"
            maxlength="50"
            clearable
          />
        </el-form-item>
        <el-form-item label="直接经济损失" prop="directLoss">
          <el-input
            v-model="formData.directLoss"
            placeholder="如：8.5万元"
            maxlength="50"
            clearable
          />
        </el-form-item>
        <el-form-item label="间接经济损失" prop="indirectLoss">
          <el-input
            v-model="formData.indirectLoss"
            placeholder="如：4.0万元"
            maxlength="50"
            clearable
          />
        </el-form-item>
      </div>
    </div>

    <div v-else class="m-form-section">
      <div class="m-form-section__header">
        <i class="el-icon-d-arrow-right m-form-section__icon" />
        <span>未遂事件分析</span>
      </div>
      <div class="m-form-section__body">
        <el-form-item label="总损失" prop="totalLoss">
          <el-input
            v-model="formData.totalLoss"
            placeholder="如：0元"
            maxlength="50"
            clearable
          />
        </el-form-item>
        <el-form-item label="潜在危害后果" prop="potentialHarm">
          <el-input
            v-model="formData.potentialHarm"
            type="textarea"
            :rows="2"
            placeholder="请描述可能造成的危害后果"
            maxlength="300"
          />
        </el-form-item>
        <el-form-item label="原因分析" prop="causeAnalysis">
          <el-input
            v-model="formData.causeAnalysis"
            type="textarea"
            :rows="2"
            placeholder="请分析未遂事件原因"
            maxlength="300"
          />
        </el-form-item>
        <el-form-item label="防范措施" prop="preventiveMeasures">
          <el-input
            v-model="formData.preventiveMeasures"
            type="textarea"
            :rows="2"
            placeholder="请填写拟采取的防范措施"
            maxlength="300"
          />
        </el-form-item>
      </div>
    </div>

    <div class="m-form-section">
      <div class="m-form-section__header">
        <i class="el-icon-d-arrow-right m-form-section__icon" />
        <span>相关附件</span>
      </div>
      <div class="m-form-section__body">
        <el-form-item label="附件上传" prop="attachments">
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
  </el-form>
</template>

<script>
import {
  ORG_NAME_OPTIONS,
  OCCUR_LOCATION_OPTIONS,
  EVENT_TYPE_OPTIONS,
  OCCUR_PARTY_OPTIONS,
  SAFETY_ACCIDENT_LEVEL_OPTIONS,
  NEAR_MISS_LEVEL_OPTIONS
} from "../mock/accident-report-form-mock";

const DEFAULT_FORM = () => ({
  orgName: "",
  eventName: "",
  occurTime: "",
  occurLocation: "",
  eventType: "",
  occurParty: "",
  accidentLevel: "",
  overview: "",
  casualtyInfo: "",
  totalLoss: "",
  directLoss: "",
  indirectLoss: "",
  potentialHarm: "",
  causeAnalysis: "",
  preventiveMeasures: "",
  attachments: []
});

export default {
  name: "AccidentReportForm",
  props: {
    /** 报告类型 safety | nearMiss */
    reportType: {
      type: String,
      default: "safety"
    },
    /** 初始表单数据（编辑） */
    initialData: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      locationDialogVisible: false,
      locationKeyword: "",
      fileList: [],
      orgOptions: ORG_NAME_OPTIONS,
      eventTypeOptions: EVENT_TYPE_OPTIONS,
      occurPartyOptions: OCCUR_PARTY_OPTIONS,
      locationOptions: OCCUR_LOCATION_OPTIONS,
      formData: DEFAULT_FORM(),
      formRules: {
        orgName: [
          { required: true, message: "请选择所属单位", trigger: "change" }
        ],
        eventName: [
          { required: true, message: "请输入事故事件名称", trigger: "blur" }
        ],
        occurTime: [
          { required: true, message: "请选择发生时间", trigger: "change" }
        ],
        occurLocation: [
          { required: true, message: "请输入发生地点", trigger: "blur" }
        ],
        eventType: [
          { required: true, message: "请选择事故事件类型", trigger: "change" }
        ],
        occurParty: [
          { required: true, message: "请选择发生方", trigger: "change" }
        ],
        accidentLevel: [
          { required: true, message: "请选择等级", trigger: "change" }
        ],
        overview: [
          { required: true, message: "请填写事故事件概况", trigger: "blur" }
        ]
      }
    };
  },
  computed: {
    isSafety() {
      return this.reportType === "safety";
    },
    cpLevelLabel() {
      return this.isSafety ? "事故等级" : "未遂事件等级";
    },
    cpLevelOptions() {
      return this.isSafety
        ? SAFETY_ACCIDENT_LEVEL_OPTIONS
        : NEAR_MISS_LEVEL_OPTIONS;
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
  watch: {
    initialData: {
      immediate: true,
      handler(val) {
        if (val) {
          this.setFormData(val);
        }
      }
    }
  },
  mounted() {
    if (!this.initialData) {
      this.formData.occurTime = this.formatNowTime();
      if (!this.isSafety) {
        this.formData.totalLoss = "0元";
        this.formData.casualtyInfo = "无人员伤亡";
      }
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
     * 设置表单数据
     * @param {Object} data - 数据
     */
    setFormData(data) {
      this.formData = {
        ...DEFAULT_FORM(),
        orgName: data.orgName || "",
        eventName: data.eventName || "",
        occurTime: data.occurTime || "",
        occurLocation: data.occurLocation || "",
        eventType: data.eventType || "",
        occurParty: data.occurParty || "",
        accidentLevel: data.accidentLevel || "",
        overview: data.overview || "",
        casualtyInfo: data.casualtyInfo || "",
        totalLoss: data.totalLoss || "",
        directLoss: data.directLoss || "",
        indirectLoss: data.indirectLoss || "",
        potentialHarm: data.potentialHarm || "",
        causeAnalysis: data.causeAnalysis || "",
        preventiveMeasures: data.preventiveMeasures || "",
        attachments: (data.attachments || []).map(f => ({ ...f }))
      };
      this.fileList = (data.attachments || []).map((file, index) => ({
        name: file.name,
        uid: file.uid || `file-${index}`,
        status: "success"
      }));
    },
    /**
     * 选择地点
     */
    handleSelectLocation() {
      this.locationKeyword = "";
      this.locationDialogVisible = true;
    },
    /**
     * 确认地点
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
    handleFileChange(file, fileList) {
      this.fileList = fileList;
      this.formData.attachments = fileList.map(f => ({
        name: f.name,
        uid: f.uid
      }));
    },
    /**
     * 移除附件
     */
    handleFileRemove(file, fileList) {
      this.fileList = fileList;
      this.formData.attachments = fileList.map(f => ({
        name: f.name,
        uid: f.uid
      }));
    },
    /**
     * 校验并返回表单数据
     */
    validate() {
      return new Promise(resolve => {
        this.$refs.reportForm.validate(valid => {
          resolve(
            valid ? { ...this.formData, reportType: this.reportType } : null
          );
        });
      });
    },
    /**
     * 重置表单
     */
    resetForm() {
      this.formData = DEFAULT_FORM();
      this.fileList = [];
      this.$refs.reportForm && this.$refs.reportForm.resetFields();
    }
  }
};
</script>

<style lang="scss" scoped>
.m-report-form {
  max-width: 900px;
  margin: 0 auto;
}

.m-form-section {
  margin-bottom: 20px;
  border: 1px solid #e8eef5;
  border-radius: 4px;
  overflow: hidden;
  background: #fff;

  &__header {
    display: flex;
    align-items: center;
    padding: 10px 16px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    background: linear-gradient(90deg, #e8f4ff 0%, #f5faff 100%);
    border-bottom: 1px solid #dce8f5;
  }

  &__icon {
    margin-right: 6px;
    color: #409eff;
    transform: rotate(90deg);
  }

  &__body {
    padding: 20px 24px 8px;
  }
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
    cursor: pointer;
    border-radius: 4px;

    &:hover {
      background: #ecf5ff;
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
</style>
