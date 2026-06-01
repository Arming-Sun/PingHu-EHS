<template>
  <page-card
    v-if="detailReady"
    title="风险点详情"
    border
    :go-back="handleGoBack"
    class="risk-point-detail-page"
  >
    <div class="m-detail-header">
      <div class="m-detail-header__main">
        <h2 class="m-detail-header__name">{{ detailData.riskPointName }}</h2>
        <div class="m-detail-header__meta">
          <span class="u-meta-item">编号：{{ detailData.riskPointCode }}</span>
          <el-tag size="small" effect="plain">{{
            detailData.riskPointType
          }}</el-tag>
          <el-tag
            :style="getRiskLevelStyle(detailData.riskLevel)"
            size="small"
            effect="plain"
          >
            {{ detailData.riskLevel }}
          </el-tag>
          <el-tag
            :type="
              detailData.identificationStatus === '已辨识' ? 'success' : 'info'
            "
            size="small"
            effect="plain"
          >
            {{ detailData.identificationStatus }}
          </el-tag>
        </div>
      </div>
      <div class="m-detail-header__stats">
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.stepCount }}</span>
          <span class="m-stat-item__label">步骤/子单位</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.hazardCount }}</span>
          <span class="m-stat-item__label">危险源</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.measureCount }}</span>
          <span class="m-stat-item__label">管控措施</span>
        </div>
      </div>
    </div>

    <detail-table
      title="基本信息"
      :data="detailData"
      :props="baseInfoProps"
      label-width="140px"
    >
      <template #riskLevel="{ data }">
        <el-tag
          :style="getRiskLevelStyle(data.riskLevel)"
          size="small"
          effect="plain"
        >
          {{ data.riskLevel }}
        </el-tag>
      </template>
      <template #illustration="{ data }">
        <span v-if="!data.illustration || data.illustration === '--'">--</span>
        <el-image
          v-else
          class="u-illustration-img"
          :src="data.illustration"
          fit="cover"
        />
      </template>
    </detail-table>

    <detail-table
      title="位置与责任"
      :data="detailData"
      :props="dutyInfoProps"
      label-width="140px"
    />

    <div class="m-detail-tabs-wrap">
      <el-tabs v-model="activeTab" class="m-page-tabs">
        <el-tab-pane label="辨识概况" name="identify" />
        <el-tab-pane :label="`变更记录(${changeCount})`" name="change" />
      </el-tabs>

      <div v-show="activeTab === 'identify'" class="m-tab-panel">
        <template v-if="detailData.identificationStatus === '已辨识'">
          <detail-table
            title=""
            :data="identifySummaryData"
            :props="identifySummaryProps"
            label-width="140px"
          />
          <div class="m-tab-panel__actions">
            <el-button
              type="primary"
              size="small"
              @click="handleGoIdentifyDetail"
            >
              查看风险辨识详情
            </el-button>
          </div>
        </template>
        <el-empty v-else description="该风险点尚未进行风险辨识" />
      </div>

      <div v-show="activeTab === 'change'" class="m-tab-panel">
        <el-table :data="detailData.changeRecords || []" border size="small">
          <el-table-column
            type="index"
            label="序号"
            width="55"
            align="center"
          />
          <el-table-column prop="changeTime" label="变更时间" min-width="160" />
          <el-table-column prop="changeType" label="变更类型" width="100" />
          <el-table-column prop="operator" label="操作人" width="100" />
          <el-table-column
            prop="changeContent"
            label="变更内容"
            min-width="200"
          />
        </el-table>
      </div>
    </div>
  </page-card>
</template>

<script>
import {
  getRiskPointDetailById,
  RISK_LEVEL_OPTIONS
} from "./mock/risk-point-mock";

export default {
  name: "PhEhsRiskPointDivisionDetail",
  data() {
    return {
      detailReady: false,
      detailData: null,
      activeTab: "identify",
      riskLevelOptions: RISK_LEVEL_OPTIONS
    };
  },
  computed: {
    /**
     * 变更记录数量
     */
    changeCount() {
      return this.detailData && this.detailData.changeRecords
        ? this.detailData.changeRecords.length
        : 0;
    },
    /**
     * 基本信息展示配置
     */
    baseInfoProps() {
      return [
        { label: "风险点编号", prop: "riskPointCode", span: 8 },
        { label: "风险区域", prop: "riskAreaName", span: 8 },
        { label: "风险单元", prop: "riskUnitName", span: 8 },
        { label: "风险点名称", prop: "riskPointName", span: 8 },
        { label: "风险点类型", prop: "riskPointType", span: 8 },
        {
          label: "风险评价方法",
          prop: "evaluationMethodLabel",
          span: 8
        },
        { label: "风险等级", prop: "riskLevel", span: 8, slot: true },
        { label: "更新频率", prop: "updateFrequency", span: 8 },
        { label: "辨识状态", prop: "identificationStatus", span: 8 },
        { label: "图示", prop: "illustration", span: 8, slot: true },
        { label: "创建人", prop: "createBy", span: 8 },
        { label: "创建时间", prop: "createTime", span: 8 },
        { label: "最近更新", prop: "updateTime", span: 8 },
        { label: "风险描述", prop: "riskPointDesc", span: 24 }
      ];
    },
    /**
     * 位置与责任展示配置
     */
    dutyInfoProps() {
      return [
        { label: "单元空间位置", prop: "locationLabel", span: 12 },
        { label: "责任部门", prop: "dutyDeptLabel", span: 12 },
        { label: "责任人", prop: "dutyPersonName", span: 8 },
        { label: "联系电话", prop: "dutyPersonPhone", span: 8 }
      ];
    },
    /**
     * 辨识概况展示数据
     */
    identifySummaryData() {
      if (!this.detailData) {
        return {};
      }
      const d = this.detailData;
      return {
        evaluationMethodLabel: d.evaluationMethodLabel,
        updateFrequency: d.updateFrequency,
        updateTime: d.updateTime,
        stepCountText: `${d.stepCount} 项`,
        hazardCountText: `${d.hazardCount} 项`,
        measureCountText: `${d.measureCount} 项`
      };
    },
    /**
     * 辨识概况展示配置
     */
    identifySummaryProps() {
      return [
        { label: "评估方法", prop: "evaluationMethodLabel", span: 8 },
        { label: "更新频率", prop: "updateFrequency", span: 8 },
        { label: "最近更新", prop: "updateTime", span: 8 },
        { label: "步骤/子单位", prop: "stepCountText", span: 8 },
        { label: "危险源", prop: "hazardCountText", span: 8 },
        { label: "管控措施", prop: "measureCountText", span: 8 }
      ];
    }
  },
  watch: {
    "$route.params.id"() {
      this.initPage();
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化详情页
     */
    initPage() {
      const idStr =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!idStr) {
        this.$message.error("缺少风险点参数");
        this.handleGoBack();
        return;
      }
      this.detailReady = false;
      try {
        const detail = getRiskPointDetailById(idStr);
        if (!detail) {
          this.$message.error("未找到风险点数据");
          this.handleGoBack();
          return;
        }
        this.detailData = detail;
        this.activeTab = "identify";
        this.detailReady = true;
      } catch (err) {
        console.error("风险点详情加载失败:", err);
        this.$message.error("页面数据加载失败，请刷新重试");
      }
    },
    /**
     * 获取风险等级标签样式
     * @param {string} level - 风险等级
     */
    getRiskLevelStyle(level) {
      const item = this.riskLevelOptions.find(opt => opt.value === level);
      if (!item) {
        return {};
      }
      return {
        color: item.color,
        borderColor: item.color,
        backgroundColor: item.bg
      };
    },
    /**
     * 返回风险点划分列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsRiskPointDivision" });
    },
    /**
     * 跳转风险辨识详情（已辨识风险点）
     */
    handleGoIdentifyDetail() {
      this.$router.push({
        name: "PingHuEhsRiskIdentificationDetail",
        query: {
          id: String(this.detailData.id),
          tab: "identify"
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.risk-point-detail-page {
  .m-detail-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 20px;
    padding: 20px 24px;
    background: linear-gradient(135deg, #3a7bd5 0%, #2563b8 100%);
    border-radius: 4px;
    color: #fff;

    &__name {
      margin: 0 0 12px;
      font-size: 20px;
      font-weight: 600;
      line-height: 1.3;
    }

    &__meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 13px;

      .u-meta-item {
        margin-right: 8px;
        opacity: 0.92;
      }

      ::v-deep .el-tag {
        border-color: rgba(255, 255, 255, 0.5);
        background: rgba(255, 255, 255, 0.15);
        color: #fff;
      }
    }

    &__stats {
      display: flex;
      gap: 24px;
      flex-shrink: 0;
    }
  }

  .m-stat-item {
    text-align: center;
    min-width: 72px;

    &__value {
      display: block;
      font-size: 24px;
      font-weight: 600;
      line-height: 1.2;
    }

    &__label {
      display: block;
      margin-top: 4px;
      font-size: 12px;
      opacity: 0.85;
    }
  }

  .u-illustration-img {
    width: 80px;
    height: 80px;
    border-radius: 4px;
  }

  .m-detail-tabs-wrap {
    margin-top: 8px;
  }

  .m-page-tabs {
    ::v-deep .el-tabs__header {
      margin-bottom: 16px;
    }
  }

  .m-tab-panel {
    min-height: 120px;

    &__actions {
      margin-top: 16px;
    }
  }
}
</style>
