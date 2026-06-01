<template>
  <page-card border class="duty-eval-model-page">
    <div class="m-page-head">
      <div class="m-breadcrumb">履职评估</div>
      <h2 class="m-page-title">履职能力评估模型</h2>
    </div>

    <!-- 角色选择 -->
    <div class="m-role-section">
      <div
        v-for="role in roleList"
        :key="role.id"
        class="m-role-card"
        :class="{ 'is-active': activeRoleId === role.id }"
        @click="handleSelectRole(role)"
      >
        <div class="m-role-card__bg" />
        <span class="m-role-card__name">{{ role.name }}</span>
      </div>
      <div class="m-role-card m-role-card--add" @click="handleAddRole">
        <i class="el-icon-plus m-role-card__add-icon" />
        <span>添加</span>
      </div>
    </div>

    <!-- 维度 + 评估对象 -->
    <el-row :gutter="16" class="m-middle-row">
      <el-col :xs="24" :sm="24" :md="10" :lg="9">
        <div class="m-panel">
          <div class="m-panel__header">履职评估维度</div>
          <div ref="radarChart" class="m-radar-chart" />
        </div>
      </el-col>
      <el-col :xs="24" :sm="24" :md="14" :lg="15">
        <div class="m-panel">
          <div class="m-panel__header">
            <span>履职评估对象 ({{ evalObjects.length }}人)</span>
            <el-button type="text" size="small" @click="handleEditObjects"
              >编辑</el-button
            >
          </div>
          <div class="m-object-list">
            <div
              v-for="item in evalObjects"
              :key="item.id"
              class="m-object-card"
            >
              <div class="m-object-card__icon">
                <i class="el-icon-user-solid" />
              </div>
              <div class="m-object-card__info">
                <div class="m-object-card__name">{{ item.name }}</div>
                <div class="m-object-card__dept">{{ item.dept }}</div>
                <div class="m-object-card__status">
                  已选: {{ item.selectedCount }}人
                </div>
              </div>
            </div>
            <div v-if="!evalObjects.length" class="m-object-empty">
              暂未配置评估对象
            </div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 评估指标 -->
    <div class="m-panel m-indicator-panel">
      <div class="m-panel__header">
        <span>履职评估指标</span>
        <el-button type="text" size="small" @click="handleEditIndicators"
          >编辑</el-button
        >
      </div>
      <el-table
        :data="indicatorTableData"
        border
        size="small"
        class="m-indicator-table"
        :span-method="indicatorSpanMethod"
      >
        <el-table-column
          prop="dimension"
          label="评估维度"
          min-width="100"
          align="center"
        />
        <el-table-column
          prop="totalScore"
          label="总分值"
          width="80"
          align="center"
        />
        <el-table-column
          prop="defaultValue"
          label="默认值"
          width="80"
          align="center"
        />
        <el-table-column
          prop="standard"
          label="评估标准"
          min-width="160"
          show-overflow-tooltip
        />
        <el-table-column
          prop="method"
          label="评估方式"
          width="100"
          align="center"
        />
        <el-table-column
          prop="indicator"
          label="评估指标"
          min-width="130"
          show-overflow-tooltip
        />
        <el-table-column
          prop="rule"
          label="评估规则"
          width="90"
          align="center"
        />
        <el-table-column
          prop="score"
          label="评估分值"
          width="90"
          align="center"
        >
          <template slot-scope="scope">
            <span :class="getScoreClass(scope.row.score)">{{
              formatScore(scope.row.score)
            }}</span>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </page-card>
</template>

<script>
import * as echarts from "echarts";
import {
  MOCK_EVAL_ROLES,
  EVAL_DIMENSION_NAMES,
  flattenIndicatorRows
} from "./mock/duty-evaluation-model-mock";

export default {
  name: "PhEhsDutyEvaluationModel",
  data() {
    return {
      roleList: MOCK_EVAL_ROLES.map(item => ({ id: item.id, name: item.name })),
      activeRoleId: MOCK_EVAL_ROLES[0].id,
      evalObjects: [],
      indicatorTableData: [],
      dimensionScores: [],
      radarChart: null
    };
  },
  mounted() {
    this.loadRoleData(this.activeRoleId);
    this.$nextTick(() => {
      this.initRadarChart();
    });
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    if (this.radarChart) {
      this.radarChart.dispose();
      this.radarChart = null;
    }
  },
  methods: {
    /**
     * 加载角色对应数据
     * @param {number} roleId - 角色 id
     */
    loadRoleData(roleId) {
      const role = MOCK_EVAL_ROLES.find(item => item.id === roleId);
      if (!role) {
        return;
      }
      this.evalObjects = role.objects.map(item => ({ ...item }));
      this.dimensionScores = [...role.dimensionScores];
      this.indicatorTableData = flattenIndicatorRows(role.indicators);
      this.$nextTick(() => {
        this.updateRadarChart();
      });
    },
    /**
     * 切换评估角色
     * @param {Object} role - 角色项
     */
    handleSelectRole(role) {
      if (this.activeRoleId === role.id) {
        return;
      }
      this.activeRoleId = role.id;
      this.loadRoleData(role.id);
    },
    /**
     * 添加角色
     */
    handleAddRole() {
      this.$message.info("添加评估角色功能待开发");
    },
    /**
     * 编辑评估对象
     */
    handleEditObjects() {
      this.$message.info("编辑评估对象功能待开发");
    },
    /**
     * 编辑评估指标
     */
    handleEditIndicators() {
      this.$message.info("编辑评估指标功能待开发");
    },
    /**
     * 初始化雷达图
     */
    initRadarChart() {
      const dom = this.$refs.radarChart;
      if (!dom) {
        return;
      }
      this.radarChart = echarts.init(dom);
      this.updateRadarChart();
    },
    /**
     * 更新雷达图数据
     */
    updateRadarChart() {
      if (!this.radarChart) {
        return;
      }
      this.radarChart.setOption({
        color: ["#5b8ff9"],
        tooltip: { trigger: "item" },
        radar: {
          center: ["50%", "52%"],
          radius: "62%",
          indicator: EVAL_DIMENSION_NAMES.map(name => ({
            name,
            max: 100
          })),
          splitArea: {
            areaStyle: {
              color: ["rgba(91, 143, 249, 0.02)", "rgba(91, 143, 249, 0.06)"]
            }
          },
          axisLine: { lineStyle: { color: "#d9e6ff" } },
          splitLine: { lineStyle: { color: "#d9e6ff" } },
          name: {
            textStyle: { color: "#606266", fontSize: 12 }
          }
        },
        series: [
          {
            type: "radar",
            data: [
              {
                value: this.dimensionScores,
                name: "维度得分",
                areaStyle: { color: "rgba(91, 143, 249, 0.35)" },
                lineStyle: { color: "#5b8ff9", width: 2 },
                itemStyle: { color: "#5b8ff9" }
              }
            ]
          }
        ]
      });
    },
    handleResize() {
      if (this.radarChart) {
        this.radarChart.resize();
      }
    },
    /**
     * 表格合并单元格
     */
    indicatorSpanMethod({ row, columnIndex }) {
      if (columnIndex > 2) {
        return { rowspan: 1, colspan: 1 };
      }
      if (row._dimRowspan > 0) {
        return { rowspan: row._dimRowspan, colspan: 1 };
      }
      return { rowspan: 0, colspan: 0 };
    },
    /**
     * 格式化分值展示
     * @param {number} score - 分值
     */
    formatScore(score) {
      if (score > 0) {
        return `+${score}`;
      }
      return String(score);
    },
    /**
     * 分值样式
     * @param {number} score - 分值
     */
    getScoreClass(score) {
      if (score > 0) {
        return "u-score-positive";
      }
      if (score < 0) {
        return "u-score-negative";
      }
      return "";
    }
  }
};
</script>

<style lang="scss" scoped>
.duty-eval-model-page {
  ::v-deep .page-card__content {
    background: linear-gradient(180deg, #f3f6fc 0%, #f8faff 100%);
    padding: 20px 24px 28px;
  }

  .m-page-head {
    margin-bottom: 20px;
  }

  .m-breadcrumb {
    font-size: 13px;
    color: #909399;
    margin-bottom: 6px;
  }

  .m-page-title {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
  }

  .m-role-section {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
  }

  .m-role-card {
    position: relative;
    min-width: 140px;
    height: 72px;
    padding: 0 20px;
    border-radius: 8px;
    border: 1px solid #e4eaf5;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    overflow: hidden;
    transition: all 0.2s ease;
    box-shadow: 0 2px 8px rgba(91, 143, 249, 0.06);

    &__bg {
      position: absolute;
      right: -20px;
      bottom: -20px;
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background: rgba(91, 143, 249, 0.08);
      pointer-events: none;
    }

    &__name {
      position: relative;
      z-index: 1;
      font-size: 14px;
      font-weight: 500;
      color: #303133;
    }

    &.is-active {
      border-color: #5b8ff9;
      background: linear-gradient(135deg, #5b8ff9 0%, #6ea3ff 100%);
      box-shadow: 0 4px 12px rgba(91, 143, 249, 0.35);

      .m-role-card__bg {
        background: rgba(255, 255, 255, 0.15);
      }

      .m-role-card__name {
        color: #fff;
        font-weight: 600;
      }
    }

    &--add {
      flex-direction: column;
      gap: 4px;
      color: #5b8ff9;
      border-style: dashed;
      min-width: 100px;

      .m-role-card__add-icon {
        font-size: 22px;
        font-weight: bold;
      }

      span {
        font-size: 13px;
      }

      &:hover {
        border-color: #5b8ff9;
        background: #f0f6ff;
      }
    }
  }

  .m-middle-row {
    margin-bottom: 16px;
  }

  .m-panel {
    background: #fff;
    border-radius: 8px;
    border: 1px solid #e8eef5;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
    overflow: hidden;
    height: 100%;
    min-height: 320px;
    display: flex;
    flex-direction: column;

    &__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      background: linear-gradient(90deg, #eef4ff 0%, #f7faff 100%);
      border-bottom: 1px solid #e8eef5;
      flex-shrink: 0;
    }
  }

  .m-radar-chart {
    flex: 1;
    min-height: 260px;
    width: 100%;
  }

  .m-object-list {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    padding: 16px;
    flex: 1;
    align-content: flex-start;
  }

  .m-object-card {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 200px;
    flex: 1;
    max-width: calc(33.33% - 8px);
    padding: 14px 16px;
    border-radius: 8px;
    border: 1px solid #e8eef5;
    background: #fafbfd;
    transition: box-shadow 0.2s;

    &:hover {
      box-shadow: 0 2px 8px rgba(91, 143, 249, 0.12);
    }

    &__icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: linear-gradient(135deg, #5b8ff9 0%, #85aeff 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      i {
        font-size: 22px;
        color: #fff;
      }
    }

    &__name {
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 2px;
    }

    &__dept {
      font-size: 12px;
      color: #909399;
      margin-bottom: 4px;
    }

    &__status {
      font-size: 12px;
      color: #5b8ff9;
    }
  }

  .m-object-empty {
    width: 100%;
    padding: 40px 0;
    text-align: center;
    color: #c0c4cc;
    font-size: 13px;
  }

  .m-indicator-panel {
    min-height: auto;

    .m-indicator-table {
      margin: 0;

      ::v-deep th {
        background: #eef3f9 !important;
        font-weight: 600;
        color: #303133;
      }

      ::v-deep .el-table__body td {
        font-size: 13px;
      }
    }
  }

  .u-score-positive {
    color: #67c23a;
    font-weight: 600;
  }

  .u-score-negative {
    color: #f56c6c;
    font-weight: 600;
  }
}

@media (max-width: 992px) {
  .duty-eval-model-page {
    .m-object-card {
      max-width: 100%;
    }
  }
}
</style>
