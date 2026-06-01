<template>
  <div class="snapshot-audit-dialog-wrap">
    <space-dialog
      title="隐患审核"
      :visible.sync="dialogVisible"
      width="920px"
      top="5vh"
      @cancel="handleClose"
    >
      <!-- 上报信息（只读） -->
      <div class="m-audit-info">
        <el-row :gutter="16" class="m-audit-info__row">
          <el-col :span="6">
            <div class="m-info-item">
              <span class="m-info-item__label">隐患分类</span>
              <span class="m-info-item__value">{{
                displayText(recordInfo.hazardCategory)
              }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="m-info-item">
              <span class="m-info-item__label">隐患描述</span>
              <span class="m-info-item__value" :title="recordInfo.hazardDesc">{{
                recordInfo.hazardDesc
              }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="m-info-item">
              <span class="m-info-item__label">上报时间</span>
              <span class="m-info-item__value">{{
                recordInfo.reportTime
              }}</span>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="16" class="m-audit-info__row">
          <el-col :span="6">
            <div class="m-info-item">
              <span class="m-info-item__label">楼栋</span>
              <span class="m-info-item__value">{{
                displayText(recordInfo.building)
              }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="m-info-item">
              <span class="m-info-item__label">楼层</span>
              <span class="m-info-item__value">{{
                displayText(recordInfo.floor)
              }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="m-info-item m-info-item--image">
              <span class="m-info-item__label">隐患图片</span>
              <div class="m-hazard-images">
                <template
                  v-if="
                    recordInfo.hazardImages && recordInfo.hazardImages.length
                  "
                >
                  <el-image
                    v-for="(img, idx) in recordInfo.hazardImages"
                    :key="idx"
                    :src="img"
                    :preview-src-list="recordInfo.hazardImages"
                    fit="cover"
                    class="m-hazard-images__thumb"
                  />
                </template>
                <div v-else class="m-hazard-images__placeholder">
                  <i class="el-icon-picture-outline" />
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="16" class="m-audit-info__row">
          <el-col :span="18">
            <div class="m-info-item">
              <span class="m-info-item__label">隐患位置</span>
              <span class="m-info-item__value">{{
                displayText(recordInfo.hazardLocation)
              }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <el-button
              type="text"
              class="m-view-location-btn"
              @click="handleViewLocation"
              >查看位置</el-button
            >
          </el-col>
        </el-row>
      </div>

      <!-- 随手拍审核表单 -->
      <div class="m-audit-form-wrap">
        <div class="m-audit-form-wrap__header">
          <div class="m-audit-form-wrap__header-left">
            <span class="m-audit-form-wrap__title">随手拍审核</span>
            <el-radio-group
              v-model="formData.auditType"
              size="small"
              @change="handleAuditTypeChange"
            >
              <el-radio label="hazard">隐患</el-radio>
              <el-radio label="notHazard">非隐患</el-radio>
            </el-radio-group>
          </div>
          <el-button type="text" size="small" @click="handleHazardDbQuery"
            >隐患库查询</el-button
          >
        </div>

        <el-form
          ref="auditForm"
          :model="formData"
          :rules="auditFormRules"
          label-width="120px"
          size="small"
          class="m-audit-form"
        >
          <el-form-item v-if="cpIsHazard" label="隐患描述" prop="hazardDesc">
            <el-input
              v-model="formData.hazardDesc"
              type="textarea"
              :rows="4"
              placeholder="此处填写隐患相关描述的内容"
              maxlength="500"
              show-word-limit
            />
          </el-form-item>

          <template v-if="cpIsHazard">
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

            <el-form-item label="所属施工现场" prop="constructionSite">
              <el-select
                v-model="formData.constructionSite"
                placeholder="请选择"
                style="width: 100%"
                clearable
                filterable
              >
                <el-option
                  v-for="item in constructionSiteOptions"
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
              >
                <i
                  slot="suffix"
                  class="el-icon-location-outline u-location-icon"
                />
              </el-input>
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
          </template>

          <el-form-item label="备注" prop="remarks">
            <el-input
              v-model="formData.remarks"
              type="textarea"
              :rows="3"
              placeholder="此处填写隐患相关备注的内容"
              maxlength="500"
              show-word-limit
            />
          </el-form-item>
        </el-form>
      </div>

      <template #footer>
        <el-button @click="handleClose">取消</el-button>
        <el-button
          type="primary"
          :loading="submitLoading"
          @click="handleConfirm"
          >确定</el-button
        >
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
  CONSTRUCTION_SITE_OPTIONS,
  DEADLINE_SHORTCUTS,
  formatDateAfterDays
} from "../mock/snapshot-audit-mock";

const DEFAULT_FORM = () => ({
  auditType: "hazard",
  hazardDesc: "",
  hazardCategory: "",
  hazardLevel: "",
  constructionSite: "",
  hazardLocation: "",
  rectifyPersonId: "",
  rectifyPersonName: "",
  rectifyDeadline: "",
  remarks: ""
});

export default {
  name: "SnapshotAuditDialog",
  data() {
    return {
      dialogVisible: false,
      submitLoading: false,
      currentRow: null,
      recordInfo: {
        hazardCategory: "",
        hazardDesc: "",
        reportTime: "",
        building: "",
        floor: "",
        hazardLocation: "",
        hazardImages: []
      },
      formData: DEFAULT_FORM(),
      auditFormRules: {},
      categoryOptions: SNAPSHOT_AUDIT_CATEGORY_OPTIONS,
      levelOptions: SNAPSHOT_AUDIT_LEVEL_OPTIONS,
      constructionSiteOptions: CONSTRUCTION_SITE_OPTIONS,
      deadlineShortcuts: DEADLINE_SHORTCUTS
    };
  },
  computed: {
    cpIsHazard() {
      return this.formData.auditType === "hazard";
    }
  },
  methods: {
    /**
     * 更新表单校验规则
     */
    updateFormRules() {
      const rules = {
        remarks: [{ required: true, message: "请填写备注", trigger: "blur" }]
      };
      if (this.formData.auditType === "hazard") {
        rules.hazardDesc = [
          { required: true, message: "请填写隐患描述", trigger: "blur" }
        ];
        rules.hazardCategory = [
          { required: true, message: "请选择隐患分类", trigger: "change" }
        ];
        rules.hazardLevel = [
          { required: true, message: "请选择隐患等级", trigger: "change" }
        ];
        rules.hazardLocation = [
          { required: true, message: "请输入隐患位置", trigger: "blur" }
        ];
        rules.rectifyPersonName = [
          { required: true, message: "请选择隐患整改人员", trigger: "change" }
        ];
        rules.rectifyDeadline = [
          { required: true, message: "请选择整改期限", trigger: "change" }
        ];
      }
      this.auditFormRules = rules;
    },
    /**
     * 空值展示
     */
    displayText(val) {
      return val === undefined || val === null || val === "" ? "--" : val;
    },
    /**
     * 打开审核弹窗
     * @param {Object} row - 列表行数据
     */
    open(row) {
      this.currentRow = row;
      this.recordInfo = {
        hazardCategory: row.hazardCategory,
        hazardDesc: row.hazardDesc,
        reportTime: row.reportTime,
        building: row.building || "场站",
        floor: row.floor || "平面图",
        hazardLocation: row.hazardLocation,
        hazardImages: row.hazardImages || []
      };
      this.formData = {
        ...DEFAULT_FORM(),
        auditType: "hazard",
        hazardDesc: row.hazardDesc || "",
        hazardCategory: row.hazardCategory || "",
        hazardLevel: row.hazardLevel || "",
        hazardLocation: row.hazardLocation || "",
        rectifyDeadline: formatDateAfterDays(14),
        remarks: ""
      };
      this.updateFormRules();
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.auditForm) {
          this.$refs.auditForm.clearValidate();
        }
      });
    },
    /**
     * 关闭弹窗并清空状态
     */
    handleClose() {
      this.dialogVisible = false;
      this.submitLoading = false;
      this.currentRow = null;
      this.formData = DEFAULT_FORM();
    },
    /**
     * 审核类型切换
     */
    handleAuditTypeChange() {
      this.updateFormRules();
      this.$nextTick(() => {
        if (this.$refs.auditForm) {
          this.$refs.auditForm.clearValidate();
        }
      });
    },
    /**
     * 查看位置
     */
    handleViewLocation() {
      this.$message.info(
        `查看隐患位置：${this.recordInfo.hazardLocation || "--"}`
      );
    },
    /**
     * 隐患库查询
     */
    handleHazardDbQuery() {
      this.$message.info("隐患库查询功能待对接");
    },
    /**
     * 打开选人
     */
    handleSelectPerson() {
      const users = this.formData.rectifyPersonId
        ? [
            {
              type: 0,
              code: this.formData.rectifyPersonId,
              name: this.formData.rectifyPersonName
            }
          ]
        : [];
      this.$refs.selectPerson.openDialog(users);
    },
    /**
     * 选人回调
     */
    handleGetPerson(users) {
      if (!users || !users.length) {
        this.formData.rectifyPersonId = "";
        this.formData.rectifyPersonName = "";
        return;
      }
      const user = users[0];
      this.formData.rectifyPersonId = user.code || user.id || "";
      this.formData.rectifyPersonName = user.name || "";
      if (this.$refs.auditForm) {
        this.$refs.auditForm.validateField("rectifyPersonName");
      }
    },
    /**
     * 清除整改人
     */
    handleClearPerson() {
      this.formData.rectifyPersonId = "";
      this.formData.rectifyPersonName = "";
    },
    /**
     * 整改期限快捷选择
     * @param {number} days - 天数
     */
    handleDeadlineShortcut(days) {
      this.formData.rectifyDeadline = formatDateAfterDays(days);
      if (this.$refs.auditForm) {
        this.$refs.auditForm.validateField("rectifyDeadline");
      }
    },
    /**
     * 确认审核
     */
    handleConfirm() {
      this.$refs.auditForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          this.submitLoading = false;
          this.$emit("confirm", {
            row: this.currentRow,
            auditType: this.formData.auditType,
            form: { ...this.formData }
          });
          this.handleClose();
        }, 400);
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.m-audit-info {
  padding: 4px 0 16px;
  border-bottom: 1px solid #ebeef5;
  margin-bottom: 16px;

  &__row {
    margin-bottom: 12px;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.m-info-item {
  display: flex;
  align-items: flex-start;
  font-size: 13px;
  line-height: 1.5;

  &__label {
    flex-shrink: 0;
    width: 72px;
    color: #909399;
  }

  &__value {
    flex: 1;
    color: #303133;
    word-break: break-all;
  }

  &--image {
    align-items: center;
  }
}

.m-hazard-images {
  display: flex;
  gap: 8px;

  &__thumb {
    width: 72px;
    height: 72px;
    border-radius: 4px;
    border: 1px solid #ebeef5;
  }

  &__placeholder {
    width: 72px;
    height: 72px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f5f7fa;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
    color: #c0c4cc;
    font-size: 28px;
  }
}

.m-view-location-btn {
  padding: 0;
  margin-top: 2px;
}

.m-audit-form-wrap {
  border: 1px solid #dce8f5;
  border-radius: 4px;
  overflow: hidden;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 16px;
    background: linear-gradient(90deg, #eef5ff 0%, #f5faff 100%);
    border-bottom: 1px solid #dce8f5;
  }

  &__header-left {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  &__title {
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }
}

.m-audit-form {
  padding: 16px 16px 4px;
}

.m-person-select {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
}

.m-deadline-shortcuts {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-left: 12px;
  vertical-align: middle;
}

.u-location-icon {
  font-size: 16px;
  color: #909399;
  line-height: 32px;
}
</style>
