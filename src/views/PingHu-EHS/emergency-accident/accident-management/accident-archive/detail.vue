<template>
  <page-card
    v-if="detailReady"
    title="事故档案详情"
    border
    :go-back="handleGoBack"
    class="accident-archive-detail-page"
  >
    <div class="m-detail-header">
      <div class="m-detail-header__main">
        <h2 class="m-detail-header__name">{{ detailData.accidentName }}</h2>
        <div class="m-detail-header__meta">
          <span class="u-meta-item"
            >档案编号：{{ detailData.archiveCode }}</span
          >
          <span
            class="u-level-tag"
            :style="getAccidentLevelStyle(detailData.accidentLevel)"
          >
            {{ detailData.accidentLevel }}
          </span>
        </div>
      </div>
      <div class="m-detail-header__stats">
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.occurTime }}</span>
          <span class="m-stat-item__label">事故发生时间</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.incidentUnit }}</span>
          <span class="m-stat-item__label">事发单位</span>
        </div>
        <div class="m-stat-item m-stat-item--loc">
          <span class="m-stat-item__value" :title="detailData.accidentLocation">
            {{ detailData.accidentLocation }}
          </span>
          <span class="m-stat-item__label">事故位置</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.updateTime }}</span>
          <span class="m-stat-item__label">更新时间</span>
        </div>
      </div>
    </div>

    <detail-table
      title="基本信息"
      :data="detailData"
      :props="baseInfoProps"
      label-width="160px"
    >
      <template #accidentLevel="{ data }">
        <span
          class="u-level-tag u-level-tag--inline"
          :style="getAccidentLevelStyle(data.accidentLevel)"
        >
          {{ data.accidentLevel }}
        </span>
      </template>
      <template #eventTypesText="{ data }">
        <div class="m-event-types">
          <el-tag
            v-for="(type, index) in data.eventTypes || []"
            :key="index"
            size="mini"
            effect="plain"
            class="m-event-types__tag"
          >
            {{ type }}
          </el-tag>
          <span v-if="!data.eventTypes || !data.eventTypes.length">--</span>
        </div>
      </template>
      <template #overview="{ data }">
        <div class="u-text-block">{{ data.overview }}</div>
      </template>
      <template #casualtyInfo="{ data }">
        <div class="u-text-block">{{ data.casualtyInfo }}</div>
      </template>
    </detail-table>

    <detail-table
      title="损失信息"
      :data="detailData"
      :props="lossInfoProps"
      label-width="160px"
    />

    <div class="m-detail-section">
      <div class="m-detail-section__title">安全生产事故报告</div>
      <div
        v-if="detailData.safetyReportFile"
        class="m-file-card"
        @click="handlePreviewFile(detailData.safetyReportFile)"
      >
        <i class="el-icon-document" />
        <div class="m-file-card__info">
          <span class="m-file-card__name">{{
            detailData.safetyReportFile.name
          }}</span>
          <span
            v-if="detailData.safetyReportFile.sizeText"
            class="m-file-card__size"
          >
            {{ detailData.safetyReportFile.sizeText }}
          </span>
        </div>
        <el-button type="text" size="small">预览</el-button>
      </div>
      <el-empty v-else description="暂无安全生产事故报告" :image-size="80" />
    </div>

    <div class="m-detail-section">
      <div class="m-detail-section__title">事故调查及处理归档文件</div>
      <el-table
        v-if="detailData.archiveFiles && detailData.archiveFiles.length"
        :data="detailData.archiveFiles"
        border
        size="small"
        stripe
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column
          prop="name"
          label="文件名"
          min-width="260"
          show-overflow-tooltip
        />
        <el-table-column
          prop="sizeText"
          label="大小"
          width="120"
          align="center"
        />
        <el-table-column label="操作" width="80" align="center">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click="handlePreviewFile(scope.row)"
              >预览</el-button
            >
          </template>
        </el-table-column>
      </el-table>
      <el-empty v-else description="暂无归档文件" :image-size="80" />
    </div>

    <div class="m-detail-section">
      <div class="m-detail-section__title">关联业务记录</div>
      <el-table
        v-if="detailData.relatedRecords && detailData.relatedRecords.length"
        :data="detailData.relatedRecords"
        border
        size="small"
        stripe
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column
          prop="type"
          label="业务类型"
          width="110"
          align="center"
        />
        <el-table-column prop="code" label="编号" min-width="130" />
        <el-table-column
          prop="title"
          label="名称"
          min-width="200"
          show-overflow-tooltip
        />
        <el-table-column prop="time" label="时间" min-width="160" />
      </el-table>
      <el-empty v-else description="暂无关联业务记录" :image-size="80" />
    </div>

    <detail-table
      title="档案维护信息"
      :data="detailData"
      :props="maintainProps"
      label-width="160px"
    />
  </page-card>
</template>

<script>
import { getAccidentLevelStyle } from "./mock/accident-archive-mock";
import { getAccidentArchiveDetailById } from "./mock/accident-archive-detail-mock";

export default {
  name: "PhEhsEaAccidentArchiveDetail",
  data() {
    return {
      detailReady: false,
      detailData: null
    };
  },
  computed: {
    baseInfoProps() {
      return [
        { label: "档案编号", prop: "archiveCode", span: 8 },
        { label: "事故名称", prop: "accidentName", span: 16 },
        { label: "事发单位", prop: "incidentUnit", span: 8 },
        { label: "事故位置", prop: "accidentLocation", span: 8 },
        { label: "事故发生时间", prop: "occurTime", span: 8 },
        { label: "事故等级", prop: "accidentLevel", span: 8, slot: true },
        { label: "事故事件类型", prop: "eventTypesText", span: 16, slot: true },
        { label: "事故概况", prop: "overview", span: 24, slot: true },
        { label: "伤亡情况", prop: "casualtyInfo", span: 24, slot: true }
      ];
    },
    lossInfoProps() {
      return [
        { label: "直接经济损失", prop: "directLoss", span: 8 },
        { label: "间接经济损失", prop: "indirectLoss", span: 8 }
      ];
    },
    maintainProps() {
      return [
        { label: "更新人员", prop: "updateBy", span: 8 },
        { label: "更新时间", prop: "updateTime", span: 8 }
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
    getAccidentLevelStyle,
    /**
     * 初始化页面
     */
    initPage() {
      const id =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!id) {
        this.$message.error("缺少档案参数");
        this.handleGoBack();
        return;
      }
      const detail = getAccidentArchiveDetailById(id);
      if (!detail) {
        this.$message.error("未找到事故档案");
        this.handleGoBack();
        return;
      }
      this.detailData = detail;
      this.detailReady = true;
    },
    /**
     * 预览附件
     * @param {Object} file - 文件
     */
    handlePreviewFile(file) {
      this.$message.info(`预览附件「${file.name}」，功能待开发`);
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsEaAccidentArchive" });
    }
  }
};
</script>

<style lang="scss" scoped>
.accident-archive-detail-page {
  .m-detail-header {
    margin-bottom: 16px;
    padding: 16px 20px;
    background: linear-gradient(90deg, #ecf5ff 0%, #f5faff 100%);
    border: 1px solid #dce8f5;
    border-radius: 4px;

    &__name {
      margin: 0 0 8px;
      font-size: 16px;
      font-weight: 600;
      color: #303133;
    }

    &__meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      font-size: 13px;
      color: #606266;
    }

    &__stats {
      display: flex;
      flex-wrap: wrap;
      gap: 24px;
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px dashed #dce8f5;
    }
  }

  .m-stat-item {
    min-width: 140px;

    &__value {
      display: block;
      font-size: 14px;
      font-weight: 500;
      color: #303133;
      margin-bottom: 4px;
    }

    &__label {
      font-size: 12px;
      color: #909399;
    }

    &--loc .m-stat-item__value {
      max-width: 220px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .m-detail-section {
    margin: 20px 0;

    &__title {
      margin-bottom: 12px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      border-left: 3px solid #409eff;
    }
  }

  .m-event-types {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;

    &__tag {
      margin: 0;
    }
  }

  .m-file-card {
    display: flex;
    align-items: center;
    gap: 12px;
    max-width: 480px;
    padding: 12px 16px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #f0f7ff;
      border-color: #c6e2ff;
    }

    .el-icon-document {
      font-size: 28px;
      color: #409eff;
    }

    &__info {
      flex: 1;
      min-width: 0;
    }

    &__name {
      display: block;
      font-size: 13px;
      color: #303133;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    &__size {
      font-size: 12px;
      color: #909399;
    }
  }

  .u-text-block {
    line-height: 1.7;
    color: #606266;
    white-space: pre-wrap;
  }

  .u-level-tag {
    display: inline-block;
    padding: 2px 8px;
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
