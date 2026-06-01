<template>
  <page-card border :go-back="handleGoBack" class="eval-score-detail-page">
    <template #header>
      <div class="m-detail-header">
        <el-tabs v-model="activeTab" class="m-detail-tabs">
          <el-tab-pane label="履职能力分析" name="capability" />
          <el-tab-pane label="持证情况" name="cert" />
          <el-tab-pane label="培训记录" name="training" />
        </el-tabs>
        <el-button
          type="text"
          icon="el-icon-close"
          class="m-close-btn"
          @click="handleGoBack"
        />
      </div>
    </template>

    <div v-if="detailData" v-loading="pageLoading">
      <!-- 履职能力分析 -->
      <template v-if="activeTab === 'capability'">
        <div class="m-section">
          <div class="m-section__title">
            <i class="el-icon-d-arrow-right m-section__icon" />
            <span>基本信息</span>
          </div>
          <div class="m-basic-card">
            <div class="m-basic-card__avatar">
              <img :src="avatarUrl" alt="人员照片" class="m-avatar-img" />
            </div>
            <div class="m-basic-card__info">
              <el-row :gutter="24">
                <el-col :span="8">
                  <div class="m-info-line">
                    <span class="m-info-line__label">姓名</span>
                    <span class="m-info-line__value">{{
                      detailData.name
                    }}</span>
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="m-info-line">
                    <span class="m-info-line__label">手机号</span>
                    <span class="m-info-line__value">{{
                      detailData.phone
                    }}</span>
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="m-info-line">
                    <span class="m-info-line__label">单位</span>
                    <span class="m-info-line__value">{{
                      detailData.unit
                    }}</span>
                  </div>
                </el-col>
              </el-row>
              <el-row :gutter="24">
                <el-col :span="8">
                  <div class="m-info-line">
                    <span class="m-info-line__label">部门</span>
                    <span class="m-info-line__value">{{
                      detailData.dept
                    }}</span>
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="m-info-line">
                    <span class="m-info-line__label">角色</span>
                    <span class="m-info-line__value">{{
                      detailData.role
                    }}</span>
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="m-info-line">
                    <span class="m-info-line__label">岗位</span>
                    <span class="m-info-line__value">{{
                      detailData.position
                    }}</span>
                  </div>
                </el-col>
              </el-row>
              <el-row :gutter="24">
                <el-col :span="8">
                  <div class="m-info-line">
                    <span class="m-info-line__label">评估周期</span>
                    <span class="m-info-line__value">{{
                      detailData.periodLabel
                    }}</span>
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="m-info-line">
                    <span class="m-info-line__label">综合评分</span>
                    <span class="m-info-line__value u-highlight"
                      >{{ detailData.totalScore }} 分</span
                    >
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="m-info-line">
                    <span class="m-info-line__label">评估等级</span>
                    <span
                      class="u-grade-tag"
                      :style="getGradeTagStyle(detailData.grade)"
                    >
                      {{ detailData.grade }}
                    </span>
                  </div>
                </el-col>
              </el-row>
            </div>
            <div class="m-basic-card__action">
              <el-button type="primary" size="small" @click="handleUpdateResume"
                >更新履历</el-button
              >
            </div>
            <div class="m-basic-card__decor" />
          </div>
        </div>

        <div class="m-section">
          <div class="m-section__title">
            <i class="el-icon-d-arrow-right m-section__icon" />
            <span>安全履职能力分析</span>
          </div>
          <div class="m-capability-card">
            <el-row :gutter="20">
              <el-col :span="11">
                <div ref="radarChart" class="m-radar-chart" />
              </el-col>
              <el-col :span="13">
                <div class="m-dimension-list">
                  <div
                    v-for="item in detailData.dimensionDetails"
                    :key="item.dimension"
                    class="m-dimension-item"
                    :class="{ 'is-weak': item.weak }"
                  >
                    <div class="m-dimension-item__title">
                      <span class="u-dot" />
                      {{ item.dimension }}
                      <span class="m-dimension-item__score"
                        >{{ item.score }} 分</span
                      >
                    </div>
                    <div class="m-dimension-item__desc">{{ item.desc }}</div>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
        </div>

        <div class="m-section">
          <div class="m-section__title m-section__title--bar">
            <span class="u-title-bar" />
            <span>能力总结分析</span>
          </div>
          <div class="m-summary-box">
            {{ detailData.summaryText }}
          </div>
        </div>
      </template>

      <!-- 持证情况 -->
      <template v-else-if="activeTab === 'cert'">
        <div class="m-section">
          <div class="m-section__title">
            <i class="el-icon-d-arrow-right m-section__icon" />
            <span>持证情况</span>
          </div>
          <el-table
            :data="detailData.certList"
            border
            stripe
            size="small"
            class="m-sub-table"
          >
            <el-table-column
              type="index"
              label="序号"
              width="60"
              align="center"
            />
            <el-table-column prop="name" label="证书名称" min-width="180" />
            <el-table-column
              prop="status"
              label="状态"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span
                  :class="[
                    'u-cert-status',
                    getCertStatusClass(scope.row.status)
                  ]"
                >
                  {{ scope.row.status }}
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="expireDate"
              label="有效期至"
              width="120"
              align="center"
            />
          </el-table>
        </div>
      </template>

      <!-- 培训记录 -->
      <template v-else>
        <div class="m-section">
          <div class="m-section__title">
            <i class="el-icon-d-arrow-right m-section__icon" />
            <span>培训记录</span>
          </div>
          <el-table
            :data="detailData.trainingList"
            border
            stripe
            size="small"
            class="m-sub-table"
          >
            <el-table-column
              type="index"
              label="序号"
              width="60"
              align="center"
            />
            <el-table-column
              prop="course"
              label="培训课程"
              min-width="200"
              show-overflow-tooltip
            />
            <el-table-column
              prop="date"
              label="培训日期"
              width="120"
              align="center"
            />
            <el-table-column
              prop="hours"
              label="学时"
              width="80"
              align="center"
            />
            <el-table-column
              prop="result"
              label="考核结果"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span
                  :class="
                    scope.row.result === '合格'
                      ? 'u-result-pass'
                      : 'u-result-warn'
                  "
                >
                  {{ scope.row.result }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </div>

    <div v-else class="m-empty">未找到该人员的评估数据</div>
  </page-card>
</template>

<script>
import * as echarts from "echarts";
import defaultAvatar from "./assets/default-avatar.png";
import {
  getEvalResultById,
  getGradeTagStyle,
  RADAR_DIMENSION_ORDER
} from "./mock/duty-evaluation-result-mock";

export default {
  name: "PhEhsDutyEvaluationScoreDetail",
  data() {
    return {
      activeTab: "capability",
      pageLoading: false,
      detailData: null,
      avatarUrl: defaultAvatar,
      radarChart: null
    };
  },
  watch: {
    activeTab(val) {
      if (val === "capability") {
        this.$nextTick(() => {
          this.initRadarChart();
        });
      }
    },
    "$route.params.id"() {
      this.loadDetail();
    }
  },
  mounted() {
    this.loadDetail();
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
    getGradeTagStyle,
    /**
     * 加载人员评分明细
     */
    loadDetail() {
      const id = this.$route.params.id;
      this.pageLoading = true;
      this.detailData = getEvalResultById(id);
      this.pageLoading = false;
      if (this.detailData && this.activeTab === "capability") {
        this.$nextTick(() => {
          this.initRadarChart();
        });
      }
    },
    handleGoBack() {
      this.$router.push({ name: "PhEhsDutyEvaluationResult" });
    },
    handleUpdateResume() {
      this.$message.info("更新履历功能待开发");
    },
    initRadarChart() {
      const dom = this.$refs.radarChart;
      if (!dom || !this.detailData) {
        return;
      }
      if (this.radarChart) {
        this.radarChart.dispose();
      }
      this.radarChart = echarts.init(dom);
      const values = this.detailData.radarValues || [];
      this.radarChart.setOption({
        color: ["#5b8ff9"],
        tooltip: { trigger: "item" },
        radar: {
          center: ["50%", "52%"],
          radius: "65%",
          indicator: RADAR_DIMENSION_ORDER.map(name => ({ name, max: 100 })),
          splitArea: {
            areaStyle: {
              color: ["rgba(91, 143, 249, 0.03)", "rgba(91, 143, 249, 0.08)"]
            }
          },
          axisLine: { lineStyle: { color: "#d9e6ff" } },
          splitLine: { lineStyle: { color: "#d9e6ff" } },
          name: { textStyle: { color: "#606266", fontSize: 12 } }
        },
        series: [
          {
            type: "radar",
            data: [
              {
                value: values,
                name: "能力得分",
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
    getCertStatusClass(status) {
      if (status === "有效") {
        return "is-valid";
      }
      if (status === "已过期") {
        return "is-expired";
      }
      return "is-warn";
    }
  }
};
</script>

<style lang="scss" scoped>
.eval-score-detail-page {
  ::v-deep .page-card__content {
    background: linear-gradient(180deg, #f0f5fc 0%, #f8faff 100%);
    padding: 16px 24px 28px;
  }

  ::v-deep .page-card__header {
    padding: 0 20px;
    border-bottom: 1px solid #e8eef5;
  }

  .m-detail-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  .m-detail-tabs {
    flex: 1;

    ::v-deep .el-tabs__header {
      margin: 0;
    }

    ::v-deep .el-tabs__nav-wrap::after {
      height: 0;
    }

    ::v-deep .el-tabs__item {
      height: 48px;
      line-height: 48px;
      font-size: 14px;

      &.is-active {
        color: #409eff;
        font-weight: 600;
      }
    }

    ::v-deep .el-tabs__active-bar {
      background-color: #409eff;
      height: 3px;
    }
  }

  .m-close-btn {
    font-size: 18px;
    color: #909399;
    padding: 8px;

    &:hover {
      color: #409eff;
    }
  }

  .m-section {
    margin-bottom: 20px;

    &__title {
      display: flex;
      align-items: center;
      margin-bottom: 12px;
      font-size: 15px;
      font-weight: 600;
      color: #303133;

      &--bar {
        .u-title-bar {
          display: inline-block;
          width: 4px;
          height: 16px;
          background: #409eff;
          border-radius: 2px;
          margin-right: 8px;
        }
      }
    }

    &__icon {
      margin-right: 6px;
      color: #409eff;
      transform: rotate(90deg);
    }
  }

  .m-basic-card {
    position: relative;
    display: flex;
    align-items: stretch;
    padding: 20px 24px;
    background: #fff;
    border-radius: 8px;
    border: 1px solid #e8eef5;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(64, 158, 255, 0.08);

    &__avatar {
      flex-shrink: 0;
      width: 120px;
      height: 150px;
      margin-right: 24px;
      border-radius: 6px;
      overflow: hidden;
      border: 2px solid #e8f4ff;
      background: #f5f9ff;
    }

    &__info {
      flex: 1;
      min-width: 0;
      z-index: 1;
    }

    &__action {
      flex-shrink: 0;
      display: flex;
      align-items: flex-start;
      padding-left: 16px;
      z-index: 1;
    }

    &__decor {
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: 280px;
      background: linear-gradient(
        135deg,
        transparent 0%,
        rgba(64, 158, 255, 0.06) 100%
      );
      pointer-events: none;

      &::after {
        content: "AI";
        position: absolute;
        right: 40px;
        bottom: 30px;
        font-size: 48px;
        font-weight: 700;
        color: rgba(64, 158, 255, 0.08);
        letter-spacing: 4px;
      }
    }
  }

  .m-avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .m-info-line {
    display: flex;
    align-items: center;
    margin-bottom: 14px;
    font-size: 13px;

    &__label {
      width: 72px;
      color: #909399;
      flex-shrink: 0;
    }

    &__value {
      color: #303133;
      word-break: break-all;
    }
  }

  .u-highlight {
    font-size: 16px;
    font-weight: 600;
    color: #409eff;
  }

  .u-grade-tag {
    display: inline-block;
    padding: 2px 10px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  .m-capability-card {
    padding: 20px;
    background: #fff;
    border-radius: 8px;
    border: 1px solid #e8eef5;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  }

  .m-radar-chart {
    height: 320px;
    width: 100%;
  }

  .m-dimension-list {
    padding: 8px 0;
  }

  .m-dimension-item {
    margin-bottom: 18px;
    padding-left: 4px;

    &.is-weak .m-dimension-item__title {
      color: #f56c6c;
    }

    &__title {
      display: flex;
      align-items: center;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 6px;
    }

    &__score {
      margin-left: auto;
      font-size: 13px;
      color: #409eff;
      font-weight: 500;
    }

    &__desc {
      font-size: 12px;
      color: #909399;
      line-height: 1.6;
      padding-left: 14px;
    }
  }

  .u-dot {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #409eff;
    margin-right: 8px;
    flex-shrink: 0;
  }

  .m-summary-box {
    padding: 18px 20px;
    background: linear-gradient(90deg, #eef5ff 0%, #f7faff 100%);
    border-radius: 8px;
    border: 1px solid #dce8f5;
    font-size: 13px;
    color: #606266;
    line-height: 1.9;
    text-align: justify;
  }

  .m-sub-table {
    background: #fff;
    border-radius: 8px;

    ::v-deep th {
      background: #eef3f9 !important;
      font-weight: 600;
    }
  }

  .u-cert-status {
    font-size: 12px;
    font-weight: 500;

    &.is-valid {
      color: #67c23a;
    }
    &.is-expired {
      color: #f56c6c;
    }
    &.is-warn {
      color: #e6a23c;
    }
  }

  .u-result-pass {
    color: #67c23a;
  }

  .u-result-warn {
    color: #e6a23c;
  }

  .m-empty {
    padding: 80px 0;
    text-align: center;
    color: #909399;
    font-size: 14px;
  }
}
</style>
