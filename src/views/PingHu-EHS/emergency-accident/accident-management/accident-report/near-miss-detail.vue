<template>
  <page-card
    v-if="detailReady"
    title="未遂事件详情"
    border
    :go-back="handleGoBack"
    class="near-miss-detail-page"
  >
    <div class="m-detail-header">
      <div class="m-detail-header__main">
        <h2 class="m-detail-header__name">{{ detailData.eventName }}</h2>
        <div class="m-detail-header__meta">
          <span class="u-meta-item">编号：{{ detailData.reportCode }}</span>
          <el-tag size="small" effect="plain">{{
            detailData.eventType
          }}</el-tag>
          <el-tag size="small" type="info" effect="plain">{{
            detailData.accidentLevel
          }}</el-tag>
          <span
            class="u-status-tag"
            :style="getApprovalStatusStyle(detailData.approvalStatus)"
          >
            {{ detailData.approvalStatus }}
          </span>
        </div>
      </div>
      <div class="m-detail-header__stats">
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.occurTime }}</span>
          <span class="m-stat-item__label">发生时间</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.totalLoss }}</span>
          <span class="m-stat-item__label">总损失</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.orgName }}</span>
          <span class="m-stat-item__label">所属单位</span>
        </div>
        <div class="m-stat-item m-stat-item--loc">
          <span class="m-stat-item__value" :title="detailData.occurLocation">{{
            detailData.occurLocation
          }}</span>
          <span class="m-stat-item__label">发生地点</span>
        </div>
      </div>
    </div>

    <detail-table
      title="基本信息"
      :data="detailData"
      :props="baseInfoProps"
      label-width="160px"
    >
      <template #approvalStatus="{ data }">
        <span
          class="u-status-tag u-status-tag--inline"
          :style="getApprovalStatusStyle(data.approvalStatus)"
        >
          {{ data.approvalStatus }}
        </span>
      </template>
      <template #overview="{ data }">
        <div class="u-text-block">{{ data.overview }}</div>
      </template>
      <template #casualtyInfo="{ data }">
        <div class="u-text-block">{{ data.casualtyInfo }}</div>
      </template>
    </detail-table>

    <detail-table
      title="未遂事件分析"
      :data="detailData"
      :props="analysisInfoProps"
      label-width="160px"
    >
      <template #potentialHarm="{ data }">
        <div class="u-text-block">{{ data.potentialHarm }}</div>
      </template>
      <template #causeAnalysis="{ data }">
        <div class="u-text-block">{{ data.causeAnalysis }}</div>
      </template>
      <template #preventiveMeasures="{ data }">
        <div class="u-text-block">{{ data.preventiveMeasures }}</div>
      </template>
    </detail-table>

    <div class="m-detail-section">
      <div class="m-detail-section__title">相关附件</div>
      <div
        v-if="detailData.attachments && detailData.attachments.length"
        class="m-attach-list"
      >
        <div
          v-for="(file, index) in detailData.attachments"
          :key="index"
          class="m-attach-item"
          @click="handlePreviewFile(file)"
        >
          <i class="el-icon-document" />
          <span>{{ file.name }}</span>
        </div>
      </div>
      <el-empty v-else description="暂无附件" :image-size="80" />
    </div>

    <div class="m-detail-section">
      <div class="m-detail-section__title">审批记录</div>
      <el-table
        v-if="detailData.approvalRecords && detailData.approvalRecords.length"
        :data="detailData.approvalRecords"
        border
        size="small"
        stripe
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="nodeName" label="审批节点" min-width="140" />
        <el-table-column
          prop="operator"
          label="操作人"
          width="100"
          align="center"
        />
        <el-table-column prop="operateTime" label="操作时间" min-width="160" />
        <el-table-column
          prop="result"
          label="审批结果"
          width="100"
          align="center"
        />
        <el-table-column
          prop="remark"
          label="备注"
          min-width="160"
          show-overflow-tooltip
        />
      </el-table>
      <el-empty v-else description="暂无审批记录" :image-size="80" />
    </div>
  </page-card>
</template>

<script>
import { getAccidentReportDetailById } from "./mock/accident-report-detail-mock";
import { getApprovalStatusStyle } from "./mock/accident-report-mock";

export default {
  name: "PhEhsEaNearMissDetail",
  data() {
    return { detailReady: false, detailData: null };
  },
  computed: {
    baseInfoProps() {
      return [
        { label: "报告编号", prop: "reportCode", span: 8 },
        { label: "事故事件名称", prop: "eventName", span: 16 },
        { label: "所属单位", prop: "orgName", span: 8 },
        { label: "发生时间", prop: "occurTime", span: 8 },
        { label: "发生地点", prop: "occurLocation", span: 8 },
        { label: "事故事件类型", prop: "eventType", span: 8 },
        { label: "发生方", prop: "occurParty", span: 8 },
        { label: "未遂事件等级", prop: "accidentLevel", span: 8 },
        { label: "审批状态", prop: "approvalStatus", span: 8, slot: true },
        { label: "上报人", prop: "reporter", span: 8 },
        { label: "上报时间", prop: "reportTime", span: 8 },
        { label: "事故事件概况", prop: "overview", span: 24, slot: true },
        { label: "伤亡情况", prop: "casualtyInfo", span: 24, slot: true }
      ];
    },
    analysisInfoProps() {
      return [
        { label: "总损失", prop: "totalLoss", span: 8 },
        { label: "潜在危害后果", prop: "potentialHarm", span: 24, slot: true },
        { label: "原因分析", prop: "causeAnalysis", span: 24, slot: true },
        { label: "防范措施", prop: "preventiveMeasures", span: 24, slot: true }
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
    getApprovalStatusStyle,
    initPage() {
      const id =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!id) {
        this.$message.error("缺少报告参数");
        this.handleGoBack();
        return;
      }
      const detail = getAccidentReportDetailById(id);
      if (!detail || detail.reportType !== "nearMiss") {
        this.$message.error("未找到未遂事件报告");
        this.handleGoBack();
        return;
      }
      this.detailData = detail;
      this.detailReady = true;
    },
    handlePreviewFile(file) {
      this.$message.info(`预览附件「${file.name}」，功能待开发`);
    },
    handleGoBack() {
      if (this.$route.query.from === "approval") {
        this.$router.push({ name: "PingHuEhsEaAccidentReportApproval" });
        return;
      }
      this.$router.push({
        name: "PingHuEhsEaAccidentReport",
        query: { tab: "nearMiss" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.near-miss-detail-page {
  .m-detail-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 20px;
    padding: 20px 24px;
    background: linear-gradient(135deg, #67c23a 0%, #529b2e 100%);
    border-radius: 4px;
    color: #fff;

    &__name {
      margin: 0 0 12px;
      font-size: 20px;
      font-weight: 600;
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
      .u-status-tag {
        border: 1px solid rgba(255, 255, 255, 0.5);
        background: rgba(255, 255, 255, 0.2);
        color: #fff;
      }
    }
    &__stats {
      display: flex;
      gap: 16px;
      flex-shrink: 0;
      flex-wrap: wrap;
    }
  }
  .m-stat-item {
    text-align: center;
    min-width: 80px;
    max-width: 140px;
    &--loc {
      max-width: 180px;
    }
    &__value {
      display: block;
      font-size: 14px;
      font-weight: 600;
      word-break: break-all;
    }
    &__label {
      display: block;
      margin-top: 4px;
      font-size: 12px;
      opacity: 0.85;
    }
  }
  .m-detail-section {
    margin-top: 20px;
    &__title {
      margin-bottom: 12px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      border-left: 3px solid #67c23a;
    }
  }
  .m-attach-list {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .m-attach-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    font-size: 13px;
    color: #409eff;
    background: #f5f7fa;
    border: 1px solid #e4e7ed;
    border-radius: 4px;
    cursor: pointer;
    &:hover {
      background: #ecf5ff;
    }
  }
  .u-text-block {
    line-height: 1.7;
    color: #606266;
    white-space: pre-wrap;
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
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
