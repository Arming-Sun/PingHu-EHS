<template>
  <page-card
    v-if="detailReady"
    title="事故快报详情"
    border
    :go-back="handleGoBack"
    class="accident-quick-report-detail-page"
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
            detailData.scopeLabel
          }}</el-tag>
          <span
            class="u-status-tag"
            :style="getPublishStatusStyle(detailData.publishStatus)"
          >
            {{ detailData.publishStatus }}
          </span>
        </div>
      </div>
      <div class="m-detail-header__stats">
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.occurTime }}</span>
          <span class="m-stat-item__label">发生时间</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.attachmentCount
          }}</span>
          <span class="m-stat-item__label">附件数</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.recipientCount
          }}</span>
          <span class="m-stat-item__label">接收对象</span>
        </div>
        <div class="m-stat-item m-stat-item--location">
          <span
            class="m-stat-item__value u-location-text"
            :title="detailData.occurLocation"
          >
            {{ detailData.occurLocation }}
          </span>
          <span class="m-stat-item__label">发生地点</span>
        </div>
      </div>
    </div>

    <detail-table
      title="事故快报基本信息"
      :data="detailData"
      :props="baseInfoProps"
      label-width="150px"
    >
      <template #publishStatus="{ data }">
        <span
          class="u-status-tag u-status-tag--inline"
          :style="getPublishStatusStyle(data.publishStatus)"
        >
          {{ data.publishStatus }}
        </span>
      </template>
      <template #overview="{ data }">
        <div class="u-overview-text">{{ data.overview || "--" }}</div>
      </template>
    </detail-table>

    <detail-table
      title="补充信息"
      :data="detailData"
      :props="moreInfoProps"
      label-width="150px"
    >
      <template #casualtyInfo="{ data }">
        <div class="u-overview-text">{{ data.casualtyInfo || "--" }}</div>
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
          @click="handlePreviewAttachment(file)"
        >
          <i class="el-icon-document" />
          <span>{{ file.name }}</span>
        </div>
      </div>
      <el-empty v-else description="暂无附件" :image-size="80" />
    </div>

    <div class="m-detail-section">
      <div class="m-detail-section__title">
        接收对象（{{ recipientCount }}）
      </div>
      <el-table :data="detailData.recipients || []" border size="small" stripe>
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column
          prop="name"
          label="接收人"
          min-width="160"
          show-overflow-tooltip
        />
        <el-table-column
          prop="dept"
          label="所属部门"
          min-width="140"
          show-overflow-tooltip
        />
        <el-table-column label="阅读状态" width="100" align="center">
          <template slot-scope="scope">
            <span
              class="u-status-tag u-status-tag--inline"
              :style="getReadStatusStyle(scope.row.readStatus)"
            >
              {{ scope.row.readStatus }}
            </span>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="m-detail-section">
      <div class="m-detail-section__title">报送记录</div>
      <el-timeline class="m-timeline">
        <el-timeline-item
          v-for="item in detailData.timeline"
          :key="item.id"
          :timestamp="item.time"
          placement="top"
        >
          <div class="m-timeline__action">{{ item.action }}</div>
          <div class="m-timeline__meta">
            <span>操作人：{{ item.operator }}</span>
            <span v-if="item.remark">｜{{ item.remark }}</span>
          </div>
        </el-timeline-item>
      </el-timeline>
    </div>
  </page-card>
</template>

<script>
import { getAccidentQuickReportDetailById } from "./mock/accident-quick-report-detail-mock";

const PUBLISH_STATUS_STYLE = {
  已发布: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  草稿: { color: "#909399", bg: "#f4f4f5", border: "#d3d4d6" }
};

const READ_STATUS_STYLE = {
  已读: { color: "#67c23a", bg: "#f0f9eb", border: "#c2e7b0" },
  未读: { color: "#e6a23c", bg: "#fdf6ec", border: "#f5dab1" }
};

export default {
  name: "PhEhsEaAccidentQuickReportDetail",
  data() {
    return {
      detailReady: false,
      detailData: null
    };
  },
  computed: {
    /**
     * 接收对象数量
     */
    recipientCount() {
      return this.detailData && this.detailData.recipients
        ? this.detailData.recipients.length
        : 0;
    },
    /**
     * 基本信息展示配置
     */
    baseInfoProps() {
      return [
        { label: "快报编号", prop: "reportCode", span: 8 },
        { label: "事故事件名称", prop: "eventName", span: 16 },
        { label: "发生时间", prop: "occurTime", span: 8 },
        { label: "发生地点", prop: "occurLocation", span: 16 },
        { label: "快报类型", prop: "scopeLabel", span: 8 },
        { label: "发布状态", prop: "publishStatus", span: 8, slot: true },
        { label: "上报人", prop: "reporter", span: 8 },
        { label: "上报部门", prop: "reporterDept", span: 8 },
        { label: "上报时间", prop: "reportTime", span: 8 },
        { label: "事故事件概况", prop: "overview", span: 24, slot: true }
      ];
    },
    /**
     * 补充信息展示配置
     */
    moreInfoProps() {
      return [
        { label: "事故事件类型", prop: "eventType", span: 8 },
        { label: "发生方", prop: "occurParty", span: 16 },
        { label: "伤亡情况", prop: "casualtyInfo", span: 24, slot: true }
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
        this.$message.error("缺少事故快报参数");
        this.handleGoBack();
        return;
      }
      try {
        const detail = getAccidentQuickReportDetailById(idStr);
        if (!detail) {
          this.$message.error("未找到事故快报数据");
          this.handleGoBack();
          return;
        }
        this.detailData = detail;
        this.detailReady = true;
      } catch (err) {
        console.error("事故快报详情加载失败:", err);
        this.$message.error("页面数据加载失败，请刷新重试");
      }
    },
    /**
     * 获取发布状态样式
     * @param {string} status - 状态
     */
    getPublishStatusStyle(status) {
      const style = PUBLISH_STATUS_STYLE[status];
      if (!style) {
        return {};
      }
      return {
        color: style.color,
        backgroundColor: style.bg,
        borderColor: style.border
      };
    },
    /**
     * 获取阅读状态样式
     * @param {string} status - 状态
     */
    getReadStatusStyle(status) {
      const style = READ_STATUS_STYLE[status];
      if (!style) {
        return {};
      }
      return {
        color: style.color,
        backgroundColor: style.bg,
        borderColor: style.border
      };
    },
    /**
     * 预览附件
     * @param {Object} file - 附件
     */
    handlePreviewAttachment(file) {
      this.$message.info(`预览附件「${file.name}」，功能待开发`);
    },
    /**
     * 返回事故快报列表
     */
    handleGoBack() {
      const tab = this.$route.query.tab || "all";
      this.$router.push({
        name: "PingHuEhsEaAccidentQuickReport",
        query: tab !== "all" ? { tab } : {}
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.accident-quick-report-detail-page {
  .m-detail-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 20px;
    padding: 20px 24px;
    background: linear-gradient(135deg, #e6a23c 0%, #cf9236 100%);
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
      justify-content: flex-end;
    }
  }

  .m-stat-item {
    text-align: center;
    min-width: 80px;
    max-width: 160px;

    &--location {
      max-width: 200px;
    }

    &__value {
      display: block;
      font-size: 14px;
      font-weight: 600;
      line-height: 1.3;
      word-break: break-all;
    }

    &__label {
      display: block;
      margin-top: 4px;
      font-size: 12px;
      opacity: 0.85;
    }
  }

  .u-location-text {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .m-detail-section {
    margin-top: 20px;

    &__title {
      margin-bottom: 12px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      border-left: 3px solid #e6a23c;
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
    transition: all 0.2s;

    &:hover {
      background: #ecf5ff;
      border-color: #b3d8ff;
    }

    .el-icon-document {
      font-size: 16px;
    }
  }

  .m-timeline {
    padding-left: 4px;

    &__action {
      font-size: 14px;
      font-weight: 500;
      color: #303133;
    }

    &__meta {
      margin-top: 4px;
      font-size: 12px;
      color: #909399;
    }
  }

  .u-overview-text {
    line-height: 1.7;
    color: #606266;
    white-space: pre-wrap;
    word-break: break-all;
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
