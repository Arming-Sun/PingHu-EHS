<template>
  <page-card
    title="新增自定义点位排查"
    border
    :go-back="handleGoBack"
    class="custom-plan-add-page"
  >
    <el-form
      ref="planForm"
      :model="formData"
      :rules="formRules"
      label-width="140px"
      size="small"
      class="m-plan-form"
    >
      <!-- 计划基础信息 -->
      <div class="m-form-section">
        <div class="m-form-section__header">
          <i class="el-icon-d-arrow-right m-form-section__icon" />
          <span>计划基础信息</span>
        </div>
        <div class="m-form-section__body">
          <el-form-item label="计划名称" prop="planName">
            <el-input
              v-model="formData.planName"
              placeholder="请输入计划名称"
              maxlength="50"
              show-word-limit
              clearable
            />
          </el-form-item>
          <el-form-item label="计划起止时间" prop="dateRange">
            <el-date-picker
              v-model="formData.dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="yyyy-MM-dd"
              style="width: 100%"
            />
          </el-form-item>
          <el-form-item label="检查频次" prop="frequencyType">
            <el-radio-group v-model="formData.frequencyType">
              <el-radio label="none">不重复</el-radio>
              <el-radio label="repeat">重复</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="是否分组检查" prop="groupType">
            <el-radio-group v-model="formData.groupType">
              <el-radio label="none">不分组</el-radio>
              <el-radio label="group">分组</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="检查要求" prop="requirements">
            <el-input
              v-model="formData.requirements"
              type="textarea"
              :rows="4"
              placeholder="请填写检查要求"
              maxlength="200"
              show-word-limit
            />
          </el-form-item>
        </div>
      </div>

      <!-- 检查对象和巡查点位 -->
      <div class="m-form-section">
        <div class="m-form-section__header">
          <i class="el-icon-d-arrow-right m-form-section__icon" />
          <span>检查对象和巡查点位</span>
        </div>
        <div class="m-form-section__body">
          <el-form-item label="检查对象" prop="inspectionObject">
            <el-select
              v-model="formData.inspectionObject"
              placeholder="请选择检查对象"
              style="width: 100%"
              clearable
              filterable
            >
              <el-option
                v-for="item in inspectionObjectOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item
            label="巡查点位"
            prop="patrolPoints"
            class="is-required-item"
          >
            <div class="m-patrol-toolbar">
              <el-button
                type="primary"
                plain
                size="small"
                @click="handleAddPatrolPoint"
              >
                添加巡查点位
              </el-button>
            </div>
            <el-table
              :data="formData.patrolPoints"
              border
              size="small"
              class="m-patrol-table"
            >
              <el-table-column
                type="index"
                label="序号"
                width="60"
                align="center"
              />
              <el-table-column
                prop="pointName"
                label="巡查点位"
                min-width="160"
                show-overflow-tooltip
              />
              <el-table-column
                prop="checkSheetName"
                label="检查表"
                min-width="180"
                show-overflow-tooltip
              />
              <el-table-column label="操作" width="80" align="center">
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    size="small"
                    class="u-danger-text"
                    @click="handleRemovePatrolPoint(scope.$index)"
                  >
                    删除
                  </el-button>
                </template>
              </el-table-column>
              <template slot="empty">
                <div class="m-table-empty">暂无数据</div>
              </template>
            </el-table>
          </el-form-item>
        </div>
      </div>
    </el-form>

    <add-patrol-point-dialog
      ref="addPatrolPointDialog"
      :exist-point-ids="existPointIds"
      @confirm="handlePatrolPointConfirm"
    />

    <template #bottom>
      <el-button @click="handleGoBack">取消</el-button>
      <el-button :loading="draftLoading" @click="handleSaveDraft"
        >存为草稿</el-button
      >
      <el-button
        type="primary"
        :loading="publishLoading"
        @click="handlePublish"
      >
        发布
      </el-button>
    </template>
  </page-card>
</template>

<script>
import AddPatrolPointDialog from "./components/AddPatrolPointDialog.vue";
import { INSPECTION_OBJECT_OPTIONS } from "./mock/custom-plan-add-mock";

const DEFAULT_FORM = () => ({
  planName: "",
  dateRange: [],
  frequencyType: "none",
  groupType: "none",
  requirements: "",
  inspectionObject: "",
  patrolPoints: []
});

export default {
  name: "PhEhsCustomPlanAdd",
  components: {
    AddPatrolPointDialog
  },
  data() {
    /**
     * 校验巡查点位
     * @param {Object} rule - 规则
     * @param {Array} value - 值
     * @param {Function} callback - 回调
     */
    const validatePatrolPoints = (rule, value, callback) => {
      if (!value || !value.length) {
        callback(new Error("请至少添加一个巡查点位"));
        return;
      }
      callback();
    };

    return {
      draftLoading: false,
      publishLoading: false,
      formData: DEFAULT_FORM(),
      inspectionObjectOptions: INSPECTION_OBJECT_OPTIONS,
      formRules: {
        planName: [
          { required: true, message: "请输入计划名称", trigger: "blur" },
          { max: 50, message: "计划名称不超过50个字符", trigger: "blur" }
        ],
        dateRange: [
          { required: true, message: "请选择计划起止时间", trigger: "change" }
        ],
        frequencyType: [
          { required: true, message: "请选择检查频次", trigger: "change" }
        ],
        groupType: [
          { required: true, message: "请选择是否分组检查", trigger: "change" }
        ],
        inspectionObject: [
          { required: true, message: "请选择检查对象", trigger: "change" }
        ],
        patrolPoints: [{ validator: validatePatrolPoints, trigger: "change" }]
      }
    };
  },
  computed: {
    /**
     * 已选巡查点位 id
     */
    existPointIds() {
      return this.formData.patrolPoints.map(item => item.pointId);
    }
  },
  methods: {
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsHazardInspectionPlan",
        query: { tab: "custom" }
      });
    },
    /**
     * 打开添加巡查点位弹窗
     */
    handleAddPatrolPoint() {
      this.$refs.addPatrolPointDialog.open();
    },
    /**
     * 确认添加巡查点位
     * @param {Object} row - 点位数据
     */
    handlePatrolPointConfirm(row) {
      this.formData.patrolPoints.push({
        pointId: row.pointId,
        pointName: row.pointName,
        checkSheetId: row.checkSheetId,
        checkSheetName: row.checkSheetName
      });
      this.$refs.planForm.validateField("patrolPoints");
    },
    /**
     * 删除巡查点位
     * @param {number} index - 索引
     */
    handleRemovePatrolPoint(index) {
      this.formData.patrolPoints.splice(index, 1);
      this.$refs.planForm.validateField("patrolPoints");
    },
    /**
     * 校验表单
     * @param {boolean} needPatrol - 是否校验巡查点位
     */
    validateForm(needPatrol) {
      return new Promise(resolve => {
        this.$refs.planForm.validate(valid => {
          if (!valid) {
            resolve(false);
            return;
          }
          if (needPatrol && !this.formData.patrolPoints.length) {
            this.$message.warning("请至少添加一个巡查点位");
            resolve(false);
            return;
          }
          resolve(true);
        });
      });
    },
    /**
     * 构建提交数据
     */
    buildPayload() {
      const [startDate, endDate] = this.formData.dateRange || [];
      const objectItem = this.inspectionObjectOptions.find(
        item => item.value === this.formData.inspectionObject
      );
      return {
        ...this.formData,
        startDate,
        endDate,
        inspectionObjectName: objectItem ? objectItem.label : ""
      };
    },
    /**
     * 存为草稿
     */
    async handleSaveDraft() {
      const valid = await this.validateForm(false);
      if (!valid) {
        return;
      }
      this.draftLoading = true;
      setTimeout(() => {
        this.draftLoading = false;
        this.$message.success("已存为草稿");
        this.handleGoBack();
      }, 400);
    },
    /**
     * 发布
     */
    async handlePublish() {
      const valid = await this.validateForm(true);
      if (!valid) {
        return;
      }
      this.$confirm("确认发布该自定义点位排查计划？", "提示", {
        type: "warning"
      })
        .then(() => {
          this.publishLoading = true;
          setTimeout(() => {
            this.publishLoading = false;
            this.$message.success("发布成功");
            this.handleGoBack();
          }, 400);
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.custom-plan-add-page {
  .m-plan-form {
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

  .m-patrol-toolbar {
    margin-bottom: 10px;
    text-align: right;
  }

  .m-patrol-table {
    width: 100%;
  }

  .m-table-empty {
    padding: 32px 0;
    color: #909399;
    font-size: 13px;
    text-align: center;
  }

  .is-required-item {
    ::v-deep .el-form-item__label::before {
      content: "*";
      color: #f56c6c;
      margin-right: 4px;
    }
  }

  .u-danger-text {
    color: #f56c6c;
  }
}
</style>
