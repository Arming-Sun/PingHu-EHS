<template>
  <page-card
    v-if="detailReady"
    title="风险点位详情"
    border
    :go-back="handleGoBack"
    class="risk-point-detail-page"
  >
    <div class="m-detail-header">
      <div class="m-detail-header__main">
        <h2 class="m-detail-header__name">{{ detailData.pointName }}</h2>
        <div class="m-detail-header__meta">
          <span class="u-meta-item">巡检点：{{ detailData.pointCode }}</span>
          <span class="u-meta-item">来源：{{ detailData.sourceRiskCode }}</span>
          <el-tag size="small" effect="plain">{{
            detailData.pointType
          }}</el-tag>
          <span class="u-risk-tag" :style="getRiskStyle(detailData.riskLevel)">
            {{ detailData.riskLevel }}
          </span>
          <span class="u-status-tag" :style="getStatusStyle(detailData.status)">
            {{ detailData.status }}
          </span>
        </div>
      </div>
      <div class="m-detail-header__stats">
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.hazardCount }}</span>
          <span class="m-stat-item__label">危险源</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.actualMeasureCount
          }}</span>
          <span class="m-stat-item__label">管控措施</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.checkSheetCount
          }}</span>
          <span class="m-stat-item__label">关联检查表</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.inspectFrequency
          }}</span>
          <span class="m-stat-item__label">排查频次</span>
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
        <span
          class="u-risk-tag u-risk-tag--inline"
          :style="getRiskStyle(data.riskLevel)"
        >
          {{ data.riskLevel }}
        </span>
      </template>
      <template #keySite="{ data }">
        <el-tag :type="data.keySite ? 'danger' : 'info'" size="mini">
          {{ data.keySiteLabel }}
        </el-tag>
      </template>
      <template #syncStatus="{ data }">
        <span
          class="u-status-tag u-status-tag--inline"
          :style="getStatusStyle(data.syncStatus)"
        >
          {{ data.syncStatus }}
        </span>
      </template>
      <template #status="{ data }">
        <span
          class="u-status-tag u-status-tag--inline"
          :style="getStatusStyle(data.status)"
        >
          {{ data.status }}
        </span>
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
        <el-tab-pane
          :label="`危险源及管控措施(${hazardCount})`"
          name="hazard"
        />
        <el-tab-pane :label="`关联检查表(${sheetCount})`" name="sheet" />
      </el-tabs>

      <div v-show="activeTab === 'hazard'" class="m-tab-panel">
        <el-collapse v-model="activeCollapse" class="m-hazard-collapse">
          <el-collapse-item
            v-for="hs in detailData.hazardSources"
            :key="hs.id"
            :name="hs.id"
          >
            <template slot="title">
              <span class="m-collapse-title">
                <span class="u-index">{{ hs.index }}</span>
                危险源：{{ hs.hazardSourceName }}
                <el-tag size="mini" type="info" effect="plain">{{
                  hs.accidentType
                }}</el-tag>
                <span
                  class="u-risk-tag u-risk-tag--small"
                  :style="getRiskStyle(hs.riskLevel)"
                >
                  {{ hs.riskLevel }}
                </span>
                <span class="u-measure-count"
                  >（{{ hs.measureCount }} 项措施）</span
                >
              </span>
            </template>
            <el-table :data="hs.measures" border size="small" stripe>
              <el-table-column
                type="index"
                label="序号"
                width="55"
                align="center"
              />
              <el-table-column
                prop="measureType"
                label="措施类型"
                width="130"
              />
              <el-table-column
                prop="measureContent"
                label="管控措施内容"
                min-width="280"
                show-overflow-tooltip
              />
            </el-table>
          </el-collapse-item>
        </el-collapse>
      </div>

      <div v-show="activeTab === 'sheet'" class="m-tab-panel">
        <el-table
          :data="detailData.checkSheets || []"
          border
          size="small"
          stripe
        >
          <el-table-column
            type="index"
            label="序号"
            width="55"
            align="center"
          />
          <el-table-column prop="sheetCode" label="检查表编号" width="130" />
          <el-table-column
            prop="sheetName"
            label="检查表名称"
            min-width="200"
            show-overflow-tooltip
          />
          <el-table-column prop="sheetType" label="检查表类型" width="100" />
          <el-table-column
            prop="itemCount"
            label="检查项数"
            width="90"
            align="center"
          />
        </el-table>
      </div>
    </div>
  </page-card>
</template>

<script>
import { getRiskPointDetailById } from "./mock/risk-point-detail-mock";
import {
  getStatusTagStyle,
  RISK_LEVEL_STYLE
} from "../mock/hazard-governance-constants";

export default {
  name: "PhEhsRiskInspectionPointDetail",
  data() {
    return {
      detailReady: false,
      detailData: null,
      activeTab: "hazard",
      activeCollapse: []
    };
  },
  computed: {
    /**
     * 危险源数量
     */
    hazardCount() {
      return this.detailData && this.detailData.hazardSources
        ? this.detailData.hazardSources.length
        : 0;
    },
    /**
     * 关联检查表数量
     */
    sheetCount() {
      return this.detailData && this.detailData.checkSheets
        ? this.detailData.checkSheets.length
        : 0;
    },
    /**
     * 基本信息展示配置
     */
    baseInfoProps() {
      return [
        { label: "巡检点编号", prop: "pointCode", span: 8 },
        { label: "来源风险点编号", prop: "sourceRiskCode", span: 8 },
        { label: "巡检点名称", prop: "pointName", span: 8 },
        { label: "巡检点来源", prop: "pointSource", span: 8 },
        { label: "巡检点类型", prop: "pointType", span: 8 },
        { label: "风险等级", prop: "riskLevel", span: 8, slot: true },
        { label: "重点部位", prop: "keySite", span: 8, slot: true },
        { label: "同步状态", prop: "syncStatus", span: 8, slot: true },
        { label: "状态", prop: "status", span: 8, slot: true },
        { label: "排查频次", prop: "inspectFrequency", span: 8 },
        { label: "同步时间", prop: "syncTime", span: 8 },
        { label: "更新时间", prop: "updateTime", span: 8 },
        { label: "说明", prop: "pointDesc", span: 24 }
      ];
    },
    /**
     * 位置与责任展示配置
     */
    dutyInfoProps() {
      return [
        { label: "所属单位", prop: "orgName", span: 8 },
        { label: "所属区域", prop: "areaName", span: 16 },
        { label: "详细位置", prop: "location", span: 24 },
        { label: "点位负责人", prop: "pointLeader", span: 8 },
        { label: "隐患整改人", prop: "rectifyPerson", span: 8 },
        { label: "复查人", prop: "reviewPerson", span: 8 }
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
    getStatusStyle: getStatusTagStyle,
    /**
     * 获取风险等级样式
     * @param {string} level - 风险等级
     */
    getRiskStyle(level) {
      const s = RISK_LEVEL_STYLE[level];
      if (!s) {
        return {};
      }
      return {
        color: s.color,
        backgroundColor: s.bg,
        borderColor: s.border
      };
    },
    /**
     * 初始化详情页
     */
    initPage() {
      const idStr =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!idStr) {
        this.$message.error("缺少巡检点参数");
        this.handleGoBack();
        return;
      }
      try {
        const detail = getRiskPointDetailById(idStr);
        if (!detail) {
          this.$message.error("未找到风险点位数据");
          this.handleGoBack();
          return;
        }
        this.detailData = detail;
        this.activeTab = "hazard";
        this.activeCollapse = detail.hazardSources.map(hs => hs.id);
        this.detailReady = true;
      } catch (err) {
        console.error("风险点位详情加载失败:", err);
        this.$message.error("页面数据加载失败，请刷新重试");
      }
    },
    /**
     * 返回巡检点管理列表（风险点位标签）
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsInspectionPoint",
        query: { tab: "risk" }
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
    background: linear-gradient(135deg, #d48806 0%, #ad6800 100%);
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
        opacity: 0.92;
      }

      ::v-deep .el-tag {
        border-color: rgba(255, 255, 255, 0.5);
        background: rgba(255, 255, 255, 0.15);
        color: #fff;
      }

      .u-risk-tag,
      .u-status-tag {
        border: 1px solid rgba(255, 255, 255, 0.5);
        background: rgba(255, 255, 255, 0.2);
        color: #fff;
      }
    }

    &__stats {
      display: flex;
      gap: 20px;
      flex-shrink: 0;
    }
  }

  .m-stat-item {
    text-align: center;
    min-width: 72px;

    &__value {
      display: block;
      font-size: 22px;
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
  }

  .m-hazard-collapse {
    border: none;

    ::v-deep .el-collapse-item__header {
      font-size: 14px;
      background: #f8fbff;
      padding-left: 12px;
    }
  }

  .m-collapse-title {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;

    .u-index {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      font-size: 12px;
      color: #fff;
      background: #409eff;
      border-radius: 50%;
    }

    .u-measure-count {
      font-size: 12px;
      color: #909399;
      font-weight: normal;
    }
  }

  .u-risk-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;

    &--inline {
      vertical-align: middle;
    }

    &--small {
      padding: 0 6px;
      font-size: 11px;
    }
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 10px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;

    &--inline {
      vertical-align: middle;
    }
  }

  ::v-deep .el-table th {
    background-color: #eef3f9 !important;
    color: #303133;
    font-weight: 600;
  }
}
</style>
