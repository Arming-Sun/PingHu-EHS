<template>
  <page-card
    v-if="detailReady"
    title="整改措施详情"
    border
    :go-back="handleGoBack"
    class="rectification-detail-page"
  >
    <div class="m-detail-header">
      <div class="m-detail-header__main">
        <h2 class="m-detail-header__name">{{ detailData.eventName }}</h2>
        <div class="m-detail-header__meta">
          <span class="u-meta-item">编号：{{ detailData.measureCode }}</span>
          <el-tag size="small" effect="plain">{{
            detailData.rectifyType
          }}</el-tag>
          <span
            class="u-status-tag"
            :style="getRectifyStatusStyle(detailData.rectifyStatus)"
          >
            {{ detailData.rectifyStatus }}
          </span>
        </div>
      </div>
      <div class="m-detail-header__actions">
        <el-button
          v-if="canUpdateProgress"
          type="primary"
          size="small"
          @click="progressDialogVisible = true"
        >
          更新整改进度
        </el-button>
        <el-button
          v-if="canAccept"
          type="warning"
          size="small"
          @click="acceptanceDialogVisible = true"
        >
          整改验收
        </el-button>
      </div>
    </div>

    <el-alert
      v-if="detailData.isOverdue && detailData.rectifyStatus !== '已完成'"
      title="该整改任务已超期，系统已自动升级预警等级并向相关责任人发送督办通知"
      type="error"
      :closable="false"
      show-icon
      class="m-overdue-alert"
    />

    <detail-table
      title="基本信息"
      :data="detailData"
      :props="baseInfoProps"
      label-width="140px"
    >
      <template #rectifyStatus="{ data }">
        <span
          class="u-status-tag u-status-tag--inline"
          :style="getRectifyStatusStyle(data.rectifyStatus)"
        >
          {{ data.rectifyStatus }}
        </span>
      </template>
      <template #measureContent="{ data }">
        <div class="u-text-block">{{ data.measureContent }}</div>
      </template>
      <template #currentProgress="{ data }">
        <div class="u-text-block">{{ data.currentProgress || "--" }}</div>
      </template>
    </detail-table>

    <div class="m-detail-section">
      <div class="m-detail-section__title">整改进度跟踪</div>
      <el-timeline
        v-if="detailData.progressRecords && detailData.progressRecords.length"
      >
        <el-timeline-item
          v-for="record in detailData.progressRecords"
          :key="record.id"
          :timestamp="record.updateTime"
          placement="top"
        >
          <div class="m-progress-card">
            <div class="m-progress-card__head">
              <span class="m-progress-card__operator">{{
                record.operator
              }}</span>
              <span class="m-progress-card__label">更新进展</span>
            </div>
            <p class="m-progress-card__desc">{{ record.progressDesc }}</p>
            <div
              v-if="record.attachments && record.attachments.length"
              class="m-progress-card__files"
            >
              <span
                v-for="(file, idx) in record.attachments"
                :key="idx"
                class="m-attach-item"
                @click="handlePreviewFile(file)"
              >
                <i class="el-icon-picture-outline" />
                {{ file.name }}
              </span>
            </div>
          </div>
        </el-timeline-item>
      </el-timeline>
      <el-empty v-else description="暂无进度记录" :image-size="80" />
    </div>

    <detail-table
      v-if="detailData.acceptanceInfo"
      title="验收闭环信息"
      :data="detailData.acceptanceInfo"
      :props="acceptanceProps"
      label-width="140px"
    >
      <template #acceptResult="{ data }">
        <el-tag
          size="small"
          :type="data.acceptResult === '通过' ? 'success' : 'danger'"
          effect="plain"
        >
          {{ data.acceptResult }}
        </el-tag>
      </template>
      <template #acceptOpinion="{ data }">
        <div class="u-text-block">{{ data.acceptOpinion || "--" }}</div>
      </template>
    </detail-table>

    <detail-table
      title="关联事故报告"
      :data="detailData.relatedReport"
      :props="relatedReportProps"
      label-width="140px"
    >
      <template #reportCode="{ data }">
        <el-button type="text" size="small" @click="handleViewReport(data)">
          {{ data.reportCode }}
        </el-button>
      </template>
    </detail-table>

    <div
      v-if="
        detailData.supervisionRecords && detailData.supervisionRecords.length
      "
      class="m-detail-section"
    >
      <div class="m-detail-section__title">超期督办记录</div>
      <el-table
        :data="detailData.supervisionRecords"
        border
        size="small"
        stripe
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column
          prop="warnLevel"
          label="预警等级"
          width="110"
          align="center"
        >
          <template slot-scope="scope">
            <el-tag
              size="mini"
              :type="getWarnLevelType(scope.row.warnLevel)"
              effect="dark"
            >
              {{ scope.row.warnLevel }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="notifyTime" label="通知时间" min-width="160" />
        <el-table-column
          prop="notifyTarget"
          label="通知对象"
          min-width="180"
          show-overflow-tooltip
        />
        <el-table-column
          prop="content"
          label="督办内容"
          min-width="220"
          show-overflow-tooltip
        />
      </el-table>
    </div>

    <progress-update-dialog
      :visible.sync="progressDialogVisible"
      @submit="handleProgressSubmit"
    />
    <acceptance-dialog
      :visible.sync="acceptanceDialogVisible"
      @submit="handleAcceptanceSubmit"
    />
  </page-card>
</template>

<script>
import { getRectifyStatusStyle } from "./mock/rectification-measures-mock";
import {
  getRectificationDetailById,
  updateRectificationProgress,
  submitRectificationAcceptance
} from "./mock/rectification-measures-detail-mock";
import ProgressUpdateDialog from "./components/ProgressUpdateDialog.vue";
import AcceptanceDialog from "./components/AcceptanceDialog.vue";

export default {
  name: "PhEhsEaRectificationMeasuresDetail",
  components: {
    ProgressUpdateDialog,
    AcceptanceDialog
  },
  data() {
    return {
      detailReady: false,
      detailData: null,
      progressDialogVisible: false,
      acceptanceDialogVisible: false
    };
  },
  computed: {
    baseInfoProps() {
      return [
        { label: "措施内容", prop: "measureContent", span: 24, slot: true },
        { label: "整改类型", prop: "rectifyType", span: 8 },
        { label: "责任单位", prop: "dutyDept", span: 8 },
        { label: "责任人", prop: "dutyPerson", span: 8 },
        { label: "整改期限", prop: "rectifyDeadline", span: 8 },
        { label: "整改状态", prop: "rectifyStatus", span: 8, slot: true },
        { label: "完成情况", prop: "completeStatus", span: 8 },
        { label: "验收部门", prop: "acceptDept", span: 8 },
        { label: "验收人", prop: "acceptPerson", span: 8 },
        { label: "完成时间", prop: "completeTime", span: 8 },
        { label: "当前进展", prop: "currentProgress", span: 24, slot: true }
      ];
    },
    acceptanceProps() {
      return [
        { label: "验收人", prop: "acceptor", span: 8 },
        { label: "验收结果", prop: "acceptResult", span: 8, slot: true },
        { label: "验收时间", prop: "acceptTime", span: 8 },
        { label: "验收意见", prop: "acceptOpinion", span: 24, slot: true }
      ];
    },
    relatedReportProps() {
      return [
        { label: "报告编号", prop: "reportCode", span: 8, slot: true },
        { label: "事故事件名称", prop: "eventName", span: 16 },
        { label: "所属单位", prop: "orgName", span: 8 },
        { label: "事件类型", prop: "eventType", span: 8 },
        { label: "发生时间", prop: "occurTime", span: 8 }
      ];
    },
    canUpdateProgress() {
      if (!this.detailData) {
        return false;
      }
      return ["待整改", "整改中", "已超期"].includes(
        this.detailData.rectifyStatus
      );
    },
    canAccept() {
      return this.detailData && this.detailData.rectifyStatus === "待验收";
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
    getRectifyStatusStyle,
    /**
     * 初始化页面
     */
    initPage() {
      const id =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!id) {
        this.$message.error("缺少整改措施参数");
        this.handleGoBack();
        return;
      }
      const detail = getRectificationDetailById(id);
      if (!detail) {
        this.$message.error("未找到整改措施");
        this.handleGoBack();
        return;
      }
      this.detailData = detail;
      this.detailReady = true;
    },
    /**
     * 预警等级标签类型
     * @param {string} level - 预警等级
     */
    getWarnLevelType(level) {
      if (String(level).includes("红")) {
        return "danger";
      }
      if (String(level).includes("橙")) {
        return "warning";
      }
      return "";
    },
    /**
     * 预览附件
     */
    handlePreviewFile(file) {
      this.$message.info(`预览附件「${file.name}」，功能待开发`);
    },
    /**
     * 查看关联事故报告
     */
    handleViewReport(report) {
      if (!report || !report.reportId) {
        this.$message.warning("暂无关联事故报告");
        return;
      }
      const isNearMiss = String(report.reportCode || "").startsWith("WS");
      this.$router.push({
        name: isNearMiss
          ? "PingHuEhsEaNearMissDetail"
          : "PingHuEhsEaSafetyAccidentDetail",
        params: { id: String(report.reportId) }
      });
    },
    /**
     * 提交进度更新
     */
    handleProgressSubmit(payload) {
      const ok = updateRectificationProgress(this.detailData.id, payload);
      if (!ok) {
        this.$message.error("进度更新失败");
        return;
      }
      this.$message.success(
        payload.submitAccept ? "已提交验收申请" : "整改进度更新成功"
      );
      this.initPage();
    },
    /**
     * 提交验收
     */
    handleAcceptanceSubmit(payload) {
      const ok = submitRectificationAcceptance(this.detailData.id, payload);
      if (!ok) {
        this.$message.error("验收提交失败");
        return;
      }
      const msg =
        payload.result === "pass"
          ? "验收通过，整改任务已闭环"
          : "验收不通过，已退回责任人继续整改";
      this.$message.success(msg);
      this.initPage();
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsEaRectificationMeasures" });
    }
  }
};
</script>

<style lang="scss" scoped>
.rectification-detail-page {
  .m-detail-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 16px;
    padding: 16px 20px;
    background: linear-gradient(90deg, #f0f9eb 0%, #fafbfc 100%);
    border: 1px solid #e1f3d8;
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

    &__actions {
      flex-shrink: 0;
      display: flex;
      gap: 8px;
    }
  }

  .m-overdue-alert {
    margin-bottom: 16px;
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

  .m-progress-card {
    padding: 12px 16px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &__head {
      margin-bottom: 6px;
      font-size: 13px;
    }

    &__operator {
      font-weight: 600;
      color: #303133;
      margin-right: 8px;
    }

    &__label {
      color: #909399;
    }

    &__desc {
      margin: 0 0 8px;
      font-size: 13px;
      line-height: 1.7;
      color: #606266;
    }

    &__files {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
  }

  .m-attach-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    font-size: 12px;
    color: #409eff;
    background: #ecf5ff;
    border-radius: 2px;
    cursor: pointer;

    &:hover {
      background: #d9ecff;
    }
  }

  .u-text-block {
    line-height: 1.7;
    color: #606266;
    white-space: pre-wrap;
  }

  .u-status-tag {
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
