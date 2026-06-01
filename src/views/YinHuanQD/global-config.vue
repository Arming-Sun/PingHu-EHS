<template>
  <page-card title="全局配置" border class="global-config-page">
    <template #header>
      <el-button @click="handleEdit">{{
        isEditMode ? "取消" : "编辑"
      }}</el-button>
      <el-button type="primary" @click="handleViewEffect">查看效果</el-button>
    </template>

    <!-- 隐患登记可配置字段 -->
    <el-card class="config-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">隐患登记可配置字段</span>
        <i
          class="el-icon-question"
          style="margin-left: 4px; color: #8c8c8c; cursor: pointer;"
        ></i>
      </div>
      <el-table
        :data="registrationFields"
        border
        style="width: 100%"
        :header-cell-style="{
          background: '#fafafa',
          color: '#595959',
          fontWeight: '500'
        }"
      >
        <el-table-column prop="index" label="序号" width="60" align="center" />
        <el-table-column prop="fieldName" label="字段" min-width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.fieldName }}</span>
            <i
              v-if="scope.row.hasTip"
              class="el-icon-question"
              style="margin-left: 4px; color: #8c8c8c;"
            ></i>
          </template>
        </el-table-column>
        <el-table-column label="字段显示" min-width="110" align="center">
          <template slot-scope="scope">
            <el-switch
              v-model="scope.row.fieldDisplay"
              :disabled="!isEditMode"
              active-color="#409eff"
              inactive-color="#dcdfe6"
              @change="handleFieldDisplayChange(scope.row)"
            />
            <span
              :class="
                scope.row.fieldDisplay
                  ? 'switch-text-active'
                  : 'switch-text-inactive'
              "
            >
              {{ scope.row.fieldDisplay ? "显示" : "不显示" }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="是否必填" min-width="110" align="center">
          <template slot-scope="scope">
            <el-switch
              v-model="scope.row.isRequired"
              :disabled="!isEditMode"
              active-color="#409eff"
              inactive-color="#dcdfe6"
              @change="handleRequiredChange(scope.row)"
            />
            <span
              :class="
                scope.row.isRequired
                  ? 'switch-text-active'
                  : 'switch-text-inactive'
              "
            >
              {{ scope.row.isRequired ? "必填" : "非必填" }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="审批是否显示" min-width="130" align="center">
          <template slot-scope="scope">
            <el-switch
              v-model="scope.row.approvalDisplay"
              :disabled="!isEditMode"
              active-color="#409eff"
              inactive-color="#dcdfe6"
              @change="handleApprovalDisplayChange(scope.row)"
            />
            <span
              :class="
                scope.row.approvalDisplay
                  ? 'switch-text-active'
                  : 'switch-text-inactive'
              "
            >
              {{ scope.row.approvalDisplay ? "显示" : "不显示" }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="审批是否必填" min-width="130" align="center">
          <template slot-scope="scope">
            <el-switch
              v-model="scope.row.approvalRequired"
              :disabled="!isEditMode"
              active-color="#409eff"
              inactive-color="#dcdfe6"
              @change="handleApprovalRequiredChange(scope.row)"
            />
            <span
              :class="
                scope.row.approvalRequired
                  ? 'switch-text-active'
                  : 'switch-text-inactive'
              "
            >
              {{ scope.row.approvalRequired ? "必填" : "非必填" }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="审批是否可修改" min-width="140" align="center">
          <template slot-scope="scope">
            <el-switch
              v-model="scope.row.approvalEditable"
              :disabled="!isEditMode"
              active-color="#409eff"
              inactive-color="#dcdfe6"
              @change="handleApprovalEditableChange(scope.row)"
            />
            <span
              :class="
                scope.row.approvalEditable
                  ? 'switch-text-active'
                  : 'switch-text-inactive'
              "
            >
              {{ scope.row.approvalEditable ? "可修改" : "不可修改" }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="settingResult" label="设置结果" min-width="200">
          <template slot-scope="scope">
            <span v-if="scope.row.settingResult">{{
              scope.row.settingResult
            }}</span>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="200" align="center">
          <template slot-scope="scope">
            <el-link
              v-if="scope.row.hasOperation"
              type="primary"
              :underline="false"
              style="margin-right: 10px;"
              @click="handleRegistrationSettings(scope.row)"
            >
              隐患登记整改相关设置
            </el-link>
            <el-link
              v-if="scope.row.hasOperation"
              type="primary"
              :underline="false"
              @click="handleApprovalSettings(scope.row)"
            >
              隐患审批整改相关设置
            </el-link>
            <span v-else>-</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 隐患整改配置字段 -->
    <el-card class="config-card" shadow="never" style="margin-top: 20px;">
      <div slot="header" class="card-header">
        <span class="card-title">隐患整改配置字段</span>
      </div>
      <div class="rectification-config">
        <div class="rectification-item">
          <span class="rectification-label">整改措施</span>
          <div class="rectification-switch">
            <el-switch
              v-model="rectificationConfig.rectificationMeasuresEditable"
              :disabled="!isEditMode"
              active-color="#409eff"
              inactive-color="#dcdfe6"
            />
            <span
              :class="
                rectificationConfig.rectificationMeasuresEditable
                  ? 'switch-text-active'
                  : 'switch-text-inactive'
              "
            >
              {{
                rectificationConfig.rectificationMeasuresEditable
                  ? "可修改"
                  : "不可修改"
              }}
            </span>
          </div>
        </div>
        <div class="rectification-item">
          <span class="rectification-label">整改图片</span>
          <div class="rectification-switch">
            <el-switch
              v-model="rectificationConfig.rectificationImagesRequired"
              :disabled="!isEditMode"
              active-color="#409eff"
              inactive-color="#dcdfe6"
            />
            <span
              :class="
                rectificationConfig.rectificationImagesRequired
                  ? 'switch-text-active'
                  : 'switch-text-inactive'
              "
            >
              {{
                rectificationConfig.rectificationImagesRequired
                  ? "必填"
                  : "非必填"
              }}
            </span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 隐患整改延期提醒 -->
    <el-card class="config-card" shadow="never" style="margin-top: 20px;">
      <div slot="header" class="card-header">
        <span class="card-title">隐患整改延期提醒</span>
      </div>
      <div class="reminder-config">
        <div class="reminder-item">
          <span class="reminder-label">提前提醒时间</span>
          <div class="reminder-input-group">
            <el-input-number
              v-model="reminderConfig.advanceTime"
              :min="1"
              :max="9999"
              :disabled="false"
              :precision="0"
              controls-position="right"
              style="width: 120px;"
              @change="handleReminderTimeChange"
            />
            <el-select
              v-model="reminderConfig.timeUnit"
              :disabled="false"
              style="width: 100px; margin-left: 10px;"
              @change="handleReminderUnitChange"
            >
              <el-option label="小时" value="hour" />
              <el-option label="天" value="day" />
            </el-select>
            <span class="reminder-tip">通知</span>
          </div>
        </div>
      </div>
    </el-card>
  </page-card>
</template>

<script>
export default {
  name: "GlobalConfig",
  data() {
    return {
      // 编辑模式
      isEditMode: false,
      // 隐患登记可配置字段数据
      registrationFields: [
        {
          index: 7,
          fieldName: "失效措施",
          fieldDisplay: true,
          isRequired: true,
          approvalDisplay: true,
          approvalRequired: true,
          approvalEditable: true,
          settingResult: "",
          hasOperation: false,
          hasTip: false
        },
        {
          index: 8,
          fieldName: "隐患等级",
          fieldDisplay: true,
          isRequired: true,
          approvalDisplay: true,
          approvalRequired: true,
          approvalEditable: true,
          settingResult: "",
          hasOperation: false,
          hasTip: false
        },
        {
          index: 9,
          fieldName: "形成原因",
          fieldDisplay: true,
          isRequired: true,
          approvalDisplay: true,
          approvalRequired: true,
          approvalEditable: true,
          settingResult: "",
          hasOperation: false,
          hasTip: false
        },
        {
          index: 10,
          fieldName: "整改类型",
          fieldDisplay: true,
          isRequired: true,
          approvalDisplay: true,
          approvalRequired: true,
          approvalEditable: true,
          settingResult:
            "立即整改: 完成时间、整改人、隐患描述、整改措施、隐患图片、整改图片;",
          hasOperation: true,
          hasTip: true
        },
        {
          index: 11,
          fieldName: "整改责任部门",
          fieldDisplay: true,
          isRequired: true,
          approvalDisplay: false,
          approvalRequired: false,
          approvalEditable: false,
          settingResult: "",
          hasOperation: false,
          hasTip: false
        },
        {
          index: 12,
          fieldName: "资金来源",
          fieldDisplay: true,
          isRequired: false,
          approvalDisplay: true,
          approvalRequired: true,
          approvalEditable: true,
          settingResult: "",
          hasOperation: false,
          hasTip: false
        },
        {
          index: 13,
          fieldName: "应急预案",
          fieldDisplay: true,
          isRequired: false,
          approvalDisplay: true,
          approvalRequired: true,
          approvalEditable: true,
          settingResult: "",
          hasOperation: false,
          hasTip: false
        },
        {
          index: 14,
          fieldName: "公布情况",
          fieldDisplay: true,
          isRequired: false,
          approvalDisplay: true,
          approvalRequired: true,
          approvalEditable: true,
          settingResult: "",
          hasOperation: false,
          hasTip: false
        },
        {
          index: 15,
          fieldName: "上报情况",
          fieldDisplay: true,
          isRequired: false,
          approvalDisplay: true,
          approvalRequired: true,
          approvalEditable: true,
          settingResult: "",
          hasOperation: false,
          hasTip: false
        },
        {
          index: 16,
          fieldName: "响应等级",
          fieldDisplay: false,
          isRequired: false,
          approvalDisplay: false,
          approvalRequired: true,
          approvalEditable: true,
          settingResult: "",
          hasOperation: false,
          hasTip: false
        }
      ],
      // 隐患整改配置字段数据
      rectificationConfig: {
        rectificationMeasuresEditable: false,
        rectificationImagesRequired: false
      },
      // 隐患整改延期提醒配置数据
      reminderConfig: {
        advanceTime: 1,
        timeUnit: "day"
      }
    };
  },
  methods: {
    /**
     * 编辑/取消编辑
     */
    handleEdit() {
      this.isEditMode = !this.isEditMode;
      if (!this.isEditMode) {
        // 取消编辑时，可以恢复数据或提示保存
        this.$message.info("已取消编辑");
      }
    },
    /**
     * 查看效果
     */
    handleViewEffect() {
      this.$message.info("查看效果功能待实现");
      // TODO: 实现查看效果功能
    },
    /**
     * 字段显示变化
     */
    handleFieldDisplayChange(row) {
      console.log("字段显示变化:", row);
      // TODO: 保存配置
    },
    /**
     * 必填变化
     */
    handleRequiredChange(row) {
      console.log("必填变化:", row);
      // TODO: 保存配置
    },
    /**
     * 审批显示变化
     */
    handleApprovalDisplayChange(row) {
      console.log("审批显示变化:", row);
      // TODO: 保存配置
    },
    /**
     * 审批必填变化
     */
    handleApprovalRequiredChange(row) {
      console.log("审批必填变化:", row);
      // TODO: 保存配置
    },
    /**
     * 审批可修改变化
     */
    handleApprovalEditableChange(row) {
      console.log("审批可修改变化:", row);
      // TODO: 保存配置
    },
    /**
     * 隐患登记整改相关设置
     */
    handleRegistrationSettings(row) {
      this.$message.info(`打开"${row.fieldName}"的隐患登记整改相关设置`);
      // TODO: 打开设置弹窗
    },
    /**
     * 隐患审批整改相关设置
     */
    handleApprovalSettings(row) {
      this.$message.info(`打开"${row.fieldName}"的隐患审批整改相关设置`);
      // TODO: 打开设置弹窗
    },
    /**
     * 提醒时间变化
     */
    handleReminderTimeChange(value) {
      console.log("提醒时间变化:", value);
      // TODO: 保存配置
    },
    /**
     * 提醒单位变化
     */
    handleReminderUnitChange(value) {
      console.log("提醒单位变化:", value);
      // TODO: 保存配置
    }
  }
};
</script>

<style lang="scss" scoped>
.global-config-page {
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }

    .page-card__header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
}

.config-card {
  ::v-deep {
    .el-card__header {
      padding: 12px 20px;
      background: #fafafa;
      border-bottom: 1px solid #e9e9e9;
    }

    .el-card__body {
      padding: 20px;
    }
  }

  .card-header {
    display: flex;
    align-items: center;

    .card-title {
      font-size: 12px;
      color: #595959;
      font-weight: 500;
    }
  }
}

.switch-text-active {
  margin-left: 8px;
  font-size: 12px;
  color: #409eff;
}

.switch-text-inactive {
  margin-left: 8px;
  font-size: 12px;
  color: #909399;
}

.rectification-config {
  .rectification-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    .rectification-label {
      font-size: 14px;
      color: #303133;
    }

    .rectification-switch {
      display: flex;
      align-items: center;
    }
  }
}

.reminder-config {
  .reminder-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;

    .reminder-label {
      font-size: 14px;
      color: #303133;
    }

    .reminder-input-group {
      display: flex;
      align-items: center;

      .reminder-tip {
        margin-left: 10px;
        font-size: 14px;
        color: #606266;
      }
    }
  }
}
</style>
