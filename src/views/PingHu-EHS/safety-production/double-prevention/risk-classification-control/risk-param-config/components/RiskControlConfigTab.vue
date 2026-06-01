<template>
  <div class="risk-control-config-tab">
    <!-- 一、风险辨识及评估方法设定 -->
    <div class="m-config-section">
      <div class="m-config-section__head">
        <i class="el-icon-caret-right" />
        <span>一、风险辨识及评估方法设定</span>
      </div>
      <el-table
        :data="evalMethodList"
        border
        size="small"
        class="m-config-table"
      >
        <el-table-column
          prop="riskPointType"
          label="风险点类型"
          width="140"
          align="center"
        />
        <el-table-column
          label="默认风险评估方法"
          min-width="320"
          align="center"
        >
          <template slot-scope="scope">
            <el-radio-group v-model="scope.row.evalMethod" size="small">
              <el-radio label="LEC">作业条件危险性分析法（LEC）</el-radio>
              <el-radio label="LS">风险矩阵分析法（LS）</el-radio>
            </el-radio-group>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="280" />
      </el-table>
    </div>

    <!-- 二、风险辨识信息设定 -->
    <div class="m-config-section">
      <div class="m-config-section__head">
        <i class="el-icon-caret-right" />
        <span>二、风险辨识信息设定</span>
      </div>
      <el-table
        :data="identifyInfoList"
        border
        size="small"
        class="m-config-table"
      >
        <el-table-column
          prop="attrLabel"
          label="危险源属性"
          width="120"
          align="center"
        />
        <el-table-column label="自定义系统显示名称" width="160" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.displayName" size="small" />
          </template>
        </el-table-column>
        <el-table-column label="录入方式" width="280" align="center">
          <template slot-scope="scope">
            <el-radio-group v-model="scope.row.inputMode" size="small">
              <el-radio label="custom">自定义内容</el-radio>
              <el-radio label="preset">预设内容，多项可选</el-radio>
            </el-radio-group>
          </template>
        </el-table-column>
        <el-table-column label="自定义预设内容" min-width="200" align="center">
          <template slot-scope="scope">
            <el-input
              v-model="scope.row.presetContent"
              size="small"
              placeholder="文本输入，限制50字符"
              maxlength="50"
              :disabled="scope.row.inputMode === 'custom'"
            />
          </template>
        </el-table-column>
        <el-table-column label="是否启用" width="100" align="center">
          <template slot-scope="scope">
            <el-switch
              v-model="scope.row.enabled"
              active-text="是"
              inactive-text="否"
            />
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 三、风险管控措施信息设定 -->
    <div class="m-config-section">
      <div class="m-config-section__head">
        <i class="el-icon-caret-right" />
        <span>三、风险管控措施信息设定</span>
      </div>
      <el-table :data="measureList" border size="small" class="m-config-table">
        <el-table-column label="措施信息类型" width="160" align="left">
          <template slot-scope="scope">
            <span :class="{ 'u-child-type': scope.row.isChild }">
              <i v-if="scope.row.isChild" class="u-child-dot" />
              {{ scope.row.measureType }}
            </span>
          </template>
        </el-table-column>
        <el-table-column
          label="自定义系统显示名称"
          min-width="200"
          align="center"
        >
          <template slot-scope="scope">
            <el-input v-model="scope.row.displayName" size="small" />
          </template>
        </el-table-column>
        <el-table-column label="是否分层级管控" width="140" align="center">
          <template slot-scope="scope">
            <el-switch
              v-model="scope.row.tierControl"
              active-text="是"
              inactive-text="否"
              :disabled="!scope.row.isChild"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template slot-scope="scope">
            <template v-if="scope.row.canAdd || scope.row.canDelete">
              <el-button
                v-if="scope.row.canAdd"
                type="text"
                size="small"
                @click="handleAddMeasure"
              >
                新增
              </el-button>
              <el-button
                v-if="scope.row.canDelete"
                type="text"
                size="small"
                class="u-danger-text"
                @click="handleDeleteMeasure(scope.row)"
              >
                删除
              </el-button>
            </template>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 四、风险管控层级信息设定 -->
    <div class="m-config-section">
      <div class="m-config-section__head">
        <i class="el-icon-caret-right" />
        <span>四、风险管控层级信息设定</span>
      </div>
      <el-table
        :data="controlLevelList"
        border
        size="small"
        class="m-config-table"
      >
        <el-table-column
          prop="levelType"
          label="管控层级类型"
          width="160"
          align="center"
        />
        <el-table-column
          label="自定义系统显示名称"
          min-width="240"
          align="center"
        >
          <template slot-scope="scope">
            <el-input v-model="scope.row.displayName" size="small" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" align="center" />
      </el-table>
    </div>

    <!-- 五、风险排查设定 -->
    <div class="m-config-section">
      <div class="m-config-section__head">
        <i class="el-icon-caret-right" />
        <span>五、风险排查设定</span>
      </div>
      <el-table
        :data="inspectionList"
        border
        size="small"
        class="m-config-table"
      >
        <el-table-column
          prop="levelType"
          label="管控层级类型"
          width="130"
          align="center"
        />
        <el-table-column label="检查频率" width="200" align="center">
          <template slot-scope="scope">
            <span class="u-frequency-wrap">
              每
              <el-input-number
                v-model="scope.row.frequencyNum"
                :min="1"
                :max="99"
                size="small"
                controls-position="right"
                class="u-frequency-num"
              />
              <el-select
                v-model="scope.row.frequencyUnit"
                size="small"
                class="u-frequency-unit"
              >
                <el-option
                  v-for="opt in frequencyUnitOptions"
                  :key="opt.value"
                  :label="opt.label"
                  :value="opt.value"
                />
              </el-select>
            </span>
          </template>
        </el-table-column>
        <el-table-column label="风险排查计划类型" width="180" align="center">
          <template slot-scope="scope">
            <el-select
              v-model="scope.row.planType"
              size="small"
              style="width: 100%"
            >
              <el-option
                v-for="opt in planTypeOptions"
                :key="opt.value"
                :label="opt.label"
                :value="opt.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column
          label="是否启动检查事项分级管控"
          width="200"
          align="center"
        >
          <template slot-scope="scope">
            <el-switch
              v-model="scope.row.itemTierControl"
              active-text="是"
              inactive-text="否"
            />
          </template>
        </el-table-column>
        <el-table-column
          label="是否启动风险排查计划"
          width="180"
          align="center"
        >
          <template slot-scope="scope">
            <el-switch
              v-model="scope.row.planEnabled"
              active-text="是"
              inactive-text="否"
            />
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="m-footer-actions">
      <el-button type="primary" :loading="saveLoading" @click="handleSave">
        保存配置
      </el-button>
    </div>
  </div>
</template>

<script>
import {
  MOCK_EVAL_METHOD_CONFIG,
  MOCK_IDENTIFY_INFO_CONFIG,
  MOCK_MEASURE_CONFIG,
  MOCK_CONTROL_LEVEL_CONFIG,
  MOCK_INSPECTION_CONFIG,
  FREQUENCY_UNIT_OPTIONS,
  PLAN_TYPE_OPTIONS
} from "../mock/risk-param-config-mock";

export default {
  name: "RiskControlConfigTab",
  data() {
    return {
      saveLoading: false,
      evalMethodList: [],
      identifyInfoList: [],
      measureList: [],
      controlLevelList: [],
      inspectionList: [],
      frequencyUnitOptions: FREQUENCY_UNIT_OPTIONS,
      planTypeOptions: PLAN_TYPE_OPTIONS
    };
  },
  mounted() {
    this.initData();
  },
  methods: {
    /**
     * 初始化配置数据
     */
    initData() {
      this.evalMethodList = MOCK_EVAL_METHOD_CONFIG.map(item => ({ ...item }));
      this.identifyInfoList = MOCK_IDENTIFY_INFO_CONFIG.map(item => ({
        ...item
      }));
      this.measureList = MOCK_MEASURE_CONFIG.map(item => ({ ...item }));
      this.controlLevelList = MOCK_CONTROL_LEVEL_CONFIG.map(item => ({
        ...item
      }));
      this.inspectionList = MOCK_INSPECTION_CONFIG.map(item => ({ ...item }));
    },
    /**
     * 新增管控措施
     */
    handleAddMeasure() {
      this.$message.info("新增措施类型功能待开发");
    },
    /**
     * 删除管控措施
     * @param {Object} row - 行数据
     */
    handleDeleteMeasure(row) {
      this.$confirm(`确认删除「${row.displayName}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          this.measureList = this.measureList.filter(
            item => item.id !== row.id
          );
          this.$message.success("删除成功");
        })
        .catch(() => {});
    },
    /**
     * 保存配置
     */
    handleSave() {
      this.saveLoading = true;
      setTimeout(() => {
        this.saveLoading = false;
        this.$message.success("配置保存成功");
      }, 500);
    }
  }
};
</script>

<style lang="scss" scoped>
.risk-control-config-tab {
  .m-config-section {
    margin-bottom: 20px;

    &__head {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 10px;
      padding: 8px 12px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      background: #e8f4ff;
      border-radius: 2px;

      .el-icon-caret-right {
        color: #409eff;
        font-size: 16px;
      }
    }
  }

  .m-config-table {
    width: 100%;

    ::v-deep .el-table th {
      background: #eef3f9 !important;
      color: #303133;
      font-weight: 600;
    }

    ::v-deep .el-table__body tr:nth-child(even) td {
      background: #f8fbff;
    }
  }

  .u-child-type {
    display: inline-flex;
    align-items: center;
    padding-left: 16px;
  }

  .u-child-dot {
    display: inline-block;
    width: 6px;
    height: 6px;
    margin-right: 6px;
    border-radius: 50%;
    background: #409eff;
  }

  .u-danger-text {
    color: #f56c6c;
  }

  .u-frequency-wrap {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 13px;
    color: #606266;
  }

  .u-frequency-num {
    width: 88px;
  }

  .u-frequency-unit {
    width: 72px;
  }

  .m-footer-actions {
    margin-top: 8px;
    text-align: center;
  }
}
</style>
