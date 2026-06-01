<template>
  <page-card
    title="创建检查表"
    border
    :go-back="handleCancel"
    class="check-sheet-create-page"
  >
    <!-- 步骤条 -->
    <el-steps :active="currentStep" align-center class="m-steps">
      <el-step title="创建检查表" />
      <el-step title="添加检查项" />
    </el-steps>

    <!-- 第一步：创建检查表 -->
    <div v-show="currentStep === 0" class="m-step-panel">
      <el-form
        ref="baseForm"
        :model="formData"
        :rules="baseFormRules"
        label-width="140px"
        size="small"
        class="m-base-form"
      >
        <el-form-item label="检查表名称" prop="sheetName">
          <el-input
            v-model="formData.sheetName"
            placeholder="请输入检查表名称"
            maxlength="100"
            clearable
          />
        </el-form-item>
        <el-form-item label="检查表类型" prop="sheetType">
          <el-select
            v-model="formData.sheetType"
            placeholder="请选择检查表类型"
            style="width: 100%"
            clearable
          >
            <el-option
              v-for="item in sheetTypeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="适用风险点类型" prop="applyRiskType">
          <el-select
            v-model="formData.applyRiskType"
            placeholder="请选择适用风险点类型"
            style="width: 100%"
            clearable
          >
            <el-option
              v-for="item in applyRiskTypeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <div class="m-step-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleNextStep">下一步</el-button>
      </div>
    </div>

    <!-- 第二步：添加检查项 -->
    <div v-show="currentStep === 1" class="m-step-panel">
      <div class="m-item-toolbar">
        <span class="m-item-toolbar__label">添加检查项：</span>
        <div class="m-item-toolbar__actions">
          <el-button size="small" @click="handleImport">导入</el-button>
          <el-button type="primary" size="small" @click="handleAddItem">
            新增检查项
          </el-button>
        </div>
      </div>

      <el-table
        :data="formData.checkItems"
        border
        size="small"
        class="m-item-table"
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column label="检查项" min-width="200">
          <template slot-scope="scope">
            <el-input
              v-model="scope.row.itemName"
              placeholder="请输入检查项名称"
              maxlength="50"
              show-word-limit
              size="small"
            />
          </template>
        </el-table-column>
        <el-table-column :label="hazardColumnLabel" min-width="260">
          <template slot-scope="scope">
            <div v-if="scope.row.hazards.length" class="m-hazard-list">
              <div
                v-for="(text, idx) in scope.row.hazards"
                :key="idx"
                class="m-hazard-list__item"
              >
                {{ idx + 1 }}. {{ text }}
              </div>
            </div>
            <span v-else class="m-hazard-empty">总计：0 条</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="240" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click="handleAddContent(scope.row)"
            >
              新增检查内容
            </el-button>
            <el-button
              type="text"
              size="small"
              @click="handleImportRow(scope.row)"
            >
              导入
            </el-button>
            <el-button
              type="text"
              size="small"
              class="u-danger-text"
              @click="handleDeleteItem(scope.$index)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
        <template slot="empty">
          <div class="m-table-empty">暂无检查项，请点击「新增检查项」</div>
        </template>
      </el-table>

      <div class="m-step-footer">
        <el-button @click="handlePrevStep">上一步</el-button>
        <el-button :loading="draftLoading" @click="handleSaveDraft"
          >暂存为草稿</el-button
        >
        <el-button
          type="primary"
          :loading="submitLoading"
          @click="handleSubmit"
        >
          确认
        </el-button>
      </div>
    </div>

    <add-check-content-dialog
      ref="addContentDialog"
      @confirm="handleContentConfirm"
    />
  </page-card>
</template>

<script>
import AddCheckContentDialog from "./components/AddCheckContentDialog.vue";
import {
  SHEET_TYPE_CREATE_OPTIONS,
  APPLY_RISK_TYPE_OPTIONS
} from "./mock/check-sheet-create-mock";

let itemSeq = 0;

export default {
  name: "PhEhsCheckSheetCreate",
  components: {
    AddCheckContentDialog
  },
  data() {
    return {
      currentStep: 0,
      draftLoading: false,
      submitLoading: false,
      currentEditRow: null,
      sheetTypeOptions: SHEET_TYPE_CREATE_OPTIONS,
      applyRiskTypeOptions: APPLY_RISK_TYPE_OPTIONS,
      formData: {
        sheetName: "",
        sheetType: "",
        applyRiskType: "",
        checkItems: []
      },
      baseFormRules: {
        sheetName: [
          { required: true, message: "请输入检查表名称", trigger: "blur" }
        ],
        sheetType: [
          { required: true, message: "请选择检查表类型", trigger: "change" }
        ],
        applyRiskType: [
          { required: true, message: "请选择适用风险点类型", trigger: "change" }
        ]
      }
    };
  },
  computed: {
    /**
     * 常见隐患列标题（含总数）
     */
    hazardColumnLabel() {
      const count = this.formData.checkItems.reduce(
        (sum, row) => sum + (row.hazards ? row.hazards.length : 0),
        0
      );
      return count > 0 ? `常见隐患（${count}）` : "常见隐患";
    }
  },
  methods: {
    /**
     * 返回列表
     */
    handleCancel() {
      this.$router.push({ name: "PingHuEhsCheckSheet" });
    },
    /**
     * 下一步
     */
    handleNextStep() {
      this.$refs.baseForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.currentStep = 1;
      });
    },
    /**
     * 上一步
     */
    handlePrevStep() {
      this.currentStep = 0;
    },
    /**
     * 新增检查项行
     */
    handleAddItem() {
      itemSeq += 1;
      this.formData.checkItems.push({
        id: `item-${itemSeq}`,
        itemName: "",
        hazards: []
      });
    },
    /**
     * 删除检查项
     * @param {number} index - 行索引
     */
    handleDeleteItem(index) {
      this.$confirm("确认删除该检查项？", "提示", { type: "warning" })
        .then(() => {
          this.formData.checkItems.splice(index, 1);
        })
        .catch(() => {});
    },
    /**
     * 打开添加检查内容弹窗
     * @param {Object} row - 检查项行
     */
    handleAddContent(row) {
      this.currentEditRow = row;
      this.$refs.addContentDialog.open();
    },
    /**
     * 确认添加检查内容
     * @param {string} content - 检查内容
     */
    handleContentConfirm(content) {
      if (this.currentEditRow) {
        this.currentEditRow.hazards.push(content);
        this.currentEditRow = null;
      }
    },
    /**
     * 导入（占位）
     */
    handleImport() {
      this.$message.info("导入功能待开发");
    },
    /**
     * 行内导入（占位）
     * @param {Object} row - 检查项行
     */
    handleImportRow(row) {
      this.$message.info(
        `导入检查项「${row.itemName || "未命名"}」内容，功能待开发`
      );
    },
    /**
     * 暂存草稿
     */
    handleSaveDraft() {
      this.draftLoading = true;
      setTimeout(() => {
        this.draftLoading = false;
        this.$message.success("已暂存为草稿");
        this.handleCancel();
      }, 400);
    },
    /**
     * 提交确认
     */
    handleSubmit() {
      if (!this.formData.checkItems.length) {
        this.$message.warning("请至少添加一条检查项");
        return;
      }
      const emptyItem = this.formData.checkItems.find(
        row => !row.itemName.trim()
      );
      if (emptyItem) {
        this.$message.warning("请填写检查项名称");
        return;
      }
      this.submitLoading = true;
      setTimeout(() => {
        this.submitLoading = false;
        this.$message.success("检查表创建成功");
        this.handleCancel();
      }, 400);
    }
  }
};
</script>

<style lang="scss" scoped>
.check-sheet-create-page {
  .m-steps {
    max-width: 560px;
    margin: 0 auto 32px;
  }

  .m-step-panel {
    max-width: 960px;
    margin: 0 auto;
  }

  .m-base-form {
    max-width: 640px;
    margin: 0 auto 24px;
    padding: 24px 16px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;
  }

  .m-item-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    &__label {
      font-size: 14px;
      color: #303133;
      font-weight: 500;
    }

    &__actions {
      display: flex;
      gap: 8px;
    }
  }

  .m-item-table {
    width: 100%;
    margin-bottom: 24px;
  }

  .m-hazard-list {
    font-size: 13px;
    line-height: 1.8;
    color: #606266;

    &__item {
      word-break: break-all;
    }
  }

  .m-hazard-empty {
    font-size: 13px;
    color: #909399;
  }

  .m-table-empty {
    padding: 24px;
    color: #909399;
    font-size: 13px;
  }

  .m-step-footer {
    display: flex;
    justify-content: center;
    gap: 12px;
    padding-top: 16px;
  }

  .u-danger-text {
    color: #f56c6c;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
