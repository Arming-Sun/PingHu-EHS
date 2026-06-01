<template>
  <div class="hazard-report-dialog-wrap">
    <space-dialog
      title="隐患上报"
      :visible.sync="dialogVisible"
      width="720px"
      top="8vh"
      @cancel="handleClose"
    >
      <div v-if="checkContext" class="m-check-context">
        <div class="m-check-context__title">关联检查项</div>
        <div class="m-check-context__row">
          <span class="u-label">巡检点：</span>
          <span>{{ checkContext.pointName }}</span>
        </div>
        <div class="m-check-context__row">
          <span class="u-label">危险源：</span>
          <span>{{ checkContext.hazardSourceName }}</span>
        </div>
        <div class="m-check-context__row">
          <span class="u-label">检查内容：</span>
          <span>{{ checkContext.checkContent }}</span>
        </div>
        <div class="m-check-context__row">
          <span class="u-label">检查标准：</span>
          <span>{{ checkContext.checkStandard }}</span>
        </div>
      </div>

      <el-form
        ref="reportForm"
        :model="formData"
        :rules="formRules"
        label-width="120px"
        size="small"
        class="m-report-form"
      >
        <el-form-item label="隐患描述" prop="hazardDesc">
          <el-input
            v-model="formData.hazardDesc"
            type="textarea"
            :rows="3"
            placeholder="请描述隐患情况"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="隐患分类" prop="hazardCategory">
          <el-select
            v-model="formData.hazardCategory"
            placeholder="请选择"
            style="width: 100%"
            clearable
            filterable
          >
            <el-option
              v-for="item in categoryOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="隐患等级" prop="hazardLevel">
          <el-select
            v-model="formData.hazardLevel"
            placeholder="请选择"
            style="width: 100%"
            clearable
          >
            <el-option
              v-for="item in levelOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="隐患位置" prop="hazardLocation">
          <el-input
            v-model="formData.hazardLocation"
            placeholder="请输入隐患位置"
            clearable
          />
        </el-form-item>
        <el-form-item label="隐患整改人员" prop="rectifyPersonName">
          <div class="m-person-select">
            <el-tag
              v-if="formData.rectifyPersonName"
              closable
              size="small"
              @close="handleClearPerson"
            >
              {{ formData.rectifyPersonName }}
            </el-tag>
            <el-button
              type="primary"
              plain
              icon="el-icon-plus"
              circle
              size="mini"
              @click="handleSelectPerson"
            />
          </div>
        </el-form-item>
        <el-form-item label="整改期限" prop="rectifyDeadline">
          <el-date-picker
            v-model="formData.rectifyDeadline"
            type="date"
            placeholder="请选择整改期限"
            value-format="yyyy-MM-dd"
            style="width: 220px"
          />
          <div class="m-deadline-shortcuts">
            <el-button
              v-for="item in deadlineShortcuts"
              :key="item.label"
              size="mini"
              @click="handleDeadlineShortcut(item.days)"
            >
              {{ item.label }}
            </el-button>
          </div>
        </el-form-item>
        <el-form-item label="备注" prop="remarks">
          <el-input
            v-model="formData.remarks"
            type="textarea"
            :rows="2"
            placeholder="选填"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="handleClose">取消</el-button>
        <el-button
          type="primary"
          :loading="submitLoading"
          @click="handleSubmit"
        >
          提交上报
        </el-button>
      </template>
    </space-dialog>

    <space-select-person
      ref="selectPerson"
      :category-hide="['position', 'role', 'device']"
      @get-data="handleGetPerson"
    />
  </div>
</template>

<script>
import {
  SNAPSHOT_AUDIT_CATEGORY_OPTIONS,
  SNAPSHOT_AUDIT_LEVEL_OPTIONS,
  DEADLINE_SHORTCUTS,
  formatDateAfterDays
} from "../mock/snapshot-audit-mock";

const DEFAULT_FORM = () => ({
  hazardDesc: "",
  hazardCategory: "",
  hazardLevel: "",
  hazardLocation: "",
  rectifyPersonName: "",
  rectifyPersonId: "",
  rectifyDeadline: "",
  remarks: ""
});

export default {
  name: "HazardReportDialog",
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      checkContext: null,
      formData: DEFAULT_FORM(),
      categoryOptions: SNAPSHOT_AUDIT_CATEGORY_OPTIONS,
      levelOptions: SNAPSHOT_AUDIT_LEVEL_OPTIONS,
      deadlineShortcuts: DEADLINE_SHORTCUTS,
      formRules: {
        hazardDesc: [
          { required: true, message: "请输入隐患描述", trigger: "blur" }
        ],
        hazardCategory: [
          { required: true, message: "请选择隐患分类", trigger: "change" }
        ],
        hazardLevel: [
          { required: true, message: "请选择隐患等级", trigger: "change" }
        ],
        hazardLocation: [
          { required: true, message: "请输入隐患位置", trigger: "blur" }
        ],
        rectifyPersonName: [
          { required: true, message: "请选择整改人员", trigger: "change" }
        ],
        rectifyDeadline: [
          { required: true, message: "请选择整改期限", trigger: "change" }
        ]
      }
    };
  },
  methods: {
    /**
     * 打开隐患上报弹窗
     * @param {Object} payload - 上下文与检查项
     */
    open(payload) {
      const { checkItem, point, task } = payload;
      this.checkContext = {
        pointName: point.pointName,
        riskPointName: point.riskPointName,
        hazardSourceName: payload.hazardSourceName,
        measureType: payload.measureType,
        checkContent: checkItem.checkContent,
        checkStandard: checkItem.checkStandard,
        taskCode: task.taskCode
      };
      this.formData = {
        ...DEFAULT_FORM(),
        hazardDesc: `【排查不合格】${point.pointName} - ${checkItem.checkContent}：不符合检查标准（${checkItem.checkStandard}）`,
        hazardLocation: `${point.riskPointName} / ${point.pointName}`,
        hazardCategory: "电气安全",
        hazardLevel: "一般隐患（C级）"
      };
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.reportForm) {
          this.$refs.reportForm.clearValidate();
        }
      });
    },
    /**
     * 关闭弹窗
     */
    handleClose() {
      this.dialogVisible = false;
      this.checkContext = null;
      this.formData = DEFAULT_FORM();
    },
    /**
     * 选择整改人员
     */
    handleSelectPerson() {
      this.$refs.selectPerson.open();
    },
    /**
     * 清除整改人员
     */
    handleClearPerson() {
      this.formData.rectifyPersonName = "";
      this.formData.rectifyPersonId = "";
    },
    /**
     * 人员选择回调
     * @param {Array} list - 人员列表
     */
    handleGetPerson(list) {
      if (list && list.length) {
        const person = list[0];
        this.formData.rectifyPersonName = person.name || person.userName || "";
        this.formData.rectifyPersonId = person.id || person.userId || "";
        this.$refs.reportForm.validateField("rectifyPersonName");
      }
    },
    /**
     * 整改期限快捷选择
     * @param {number} days - 天数
     */
    handleDeadlineShortcut(days) {
      this.formData.rectifyDeadline = formatDateAfterDays(days);
      this.$refs.reportForm.validateField("rectifyDeadline");
    },
    /**
     * 提交隐患上报
     */
    handleSubmit() {
      this.$refs.reportForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          this.submitLoading = false;
          const hazardCode = `YH-${Date.now()
            .toString()
            .slice(-8)}`;
          this.$emit("confirm", {
            hazardCode,
            form: { ...this.formData },
            context: { ...this.checkContext }
          });
          this.$message.success("隐患上报成功");
          this.handleClose();
        }, 400);
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.hazard-report-dialog-wrap {
  .m-check-context {
    margin-bottom: 16px;
    padding: 12px 14px;
    background: #f5f7fa;
    border-radius: 4px;
    font-size: 13px;
    color: #606266;

    &__title {
      margin-bottom: 8px;
      font-weight: 600;
      color: #303133;
    }

    &__row {
      margin-bottom: 4px;
      line-height: 1.6;

      .u-label {
        color: #909399;
      }
    }
  }

  .m-person-select {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .m-deadline-shortcuts {
    display: inline-flex;
    gap: 6px;
    margin-left: 12px;
  }
}
</style>
