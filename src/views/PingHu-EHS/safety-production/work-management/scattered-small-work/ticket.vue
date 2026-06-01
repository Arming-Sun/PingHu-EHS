<template>
  <page-card
    v-if="detailReady"
    title="电子作业票"
    border
    :go-back="handleGoBack"
    class="scattered-ticket-page"
  >
    <template #header>
      <el-button
        type="primary"
        size="small"
        icon="el-icon-printer"
        @click="handlePrint"
        >打印</el-button
      >
    </template>

    <div ref="printArea" class="m-ticket-doc">
      <h1 class="m-ticket-doc__title">零星小散作业票</h1>
      <p class="m-ticket-doc__no">编号：{{ detailData.ticketNo }}</p>

      <table class="m-ticket-table">
        <tr>
          <td class="u-label">申请单位</td>
          <td colspan="3">{{ detailData.applyUnit }}</td>
          <td class="u-label">申请时间</td>
          <td>{{ detailData.applyTime }}</td>
        </tr>
        <tr>
          <td class="u-label">作业类型</td>
          <td>{{ detailData.workType }}</td>
          <td class="u-label">作业等级</td>
          <td>{{ detailData.workLevel }}</td>
          <td class="u-label">作业方式</td>
          <td>{{ detailData.workMethod }}</td>
        </tr>
        <tr>
          <td class="u-label">作业内容</td>
          <td colspan="5">{{ detailData.workContent }}</td>
        </tr>
        <tr>
          <td class="u-label">作业单位</td>
          <td>{{ detailData.workUnit }}</td>
          <td class="u-label">负责人</td>
          <td>{{ detailData.chargePerson }}</td>
          <td class="u-label">监护人</td>
          <td>{{ detailData.supervisor }}</td>
        </tr>
        <tr>
          <td class="u-label">作业人员</td>
          <td colspan="5">{{ cpPersonnelNames }}</td>
        </tr>
        <tr>
          <td class="u-label">特种人员及证号</td>
          <td colspan="5">{{ cpSpecialCerts }}</td>
        </tr>
        <tr>
          <td class="u-label">关联票号</td>
          <td colspan="5">{{ cpLinkedTickets }}</td>
        </tr>
        <tr>
          <td class="u-label">风险辨识结果</td>
          <td colspan="5">{{ detailData.riskAssessment.result || "—" }}</td>
        </tr>
        <tr>
          <td class="u-label">计划/实施时间</td>
          <td colspan="5">
            {{ detailData.planStartTime }} ~
            {{ detailData.planEndTime }} （实施：{{
              detailData.acceptance.actualStartTime || "—"
            }}
            ~ {{ detailData.acceptance.actualEndTime || "—" }}）
          </td>
        </tr>
        <tr>
          <td class="u-label">安全交底</td>
          <td colspan="2">交底人：{{ detailData.briefing.briefingPerson }}</td>
          <td colspan="3">接受人：{{ cpRecipients }}</td>
        </tr>
        <tr>
          <td class="u-label">审批签字</td>
          <td colspan="2">{{ cpApprovalSign }}</td>
          <td class="u-label">签字时间</td>
          <td colspan="2">{{ cpApprovalTime }}</td>
        </tr>
        <tr>
          <td class="u-label">完工验收</td>
          <td colspan="2">{{ cpAcceptanceSign }}</td>
          <td class="u-label">验收时间</td>
          <td colspan="2">{{ cpAcceptanceTime }}</td>
        </tr>
      </table>

      <p class="m-ticket-doc__footer">
        零星小散作业电子作业票 · {{ detailData.workProgress }}
      </p>
    </div>
  </page-card>
</template>

<script>
import { getWorkById } from "./mock/scattered-small-work-mock";

export default {
  name: "PhEhsWorkScatteredSmallTicket",
  data() {
    return { detailReady: false, detailData: null };
  },
  computed: {
    cpPersonnelNames() {
      return (
        (this.detailData?.workPersonnel || []).map(p => p.name).join("、") ||
        "—"
      );
    },
    cpSpecialCerts() {
      return (
        (this.detailData?.specialPersonnel || [])
          .map(p => `${p.name}（${p.certNo || "—"}）`)
          .join("；") || "—"
      );
    },
    cpLinkedTickets() {
      return (this.detailData?.linkedTickets || []).join("、") || "—";
    },
    cpRecipients() {
      return (
        (this.detailData?.briefing?.recipients || [])
          .map(r => r.name)
          .join("、") || "—"
      );
    },
    cpAcceptanceSign() {
      return this.detailData?.acceptance?.approvalList?.[0]?.approver || "—";
    },
    cpAcceptanceTime() {
      return this.detailData?.acceptance?.approvalList?.[0]?.signTime || "—";
    },
    cpApprovalSign() {
      return this.detailData?.approvalList?.[0]?.approver || "—";
    },
    cpApprovalTime() {
      return this.detailData?.approvalList?.[0]?.signTime || "—";
    }
  },
  mounted() {
    const data = getWorkById(this.$route.params.id);
    if (!data) {
      this.$message.error("未找到作业票");
      this.handleGoBack();
      return;
    }
    this.detailData = data;
    this.detailReady = true;
  },
  methods: {
    handlePrint() {
      window.print();
    },
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsWorkScatteredSmallDetail",
        params: { id: this.detailData.id }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.scattered-ticket-page {
  .m-ticket-doc {
    max-width: 920px;
    margin: 0 auto;
    padding: 24px;
    border: 1px solid #ebeef5;
    &__title {
      text-align: center;
      font-size: 22px;
      margin: 0 0 8px;
      letter-spacing: 4px;
      color: #20b2aa;
    }
    &__no {
      text-align: center;
      color: #606266;
      margin-bottom: 20px;
    }
    &__footer {
      margin-top: 20px;
      text-align: center;
      font-size: 12px;
      color: #909399;
    }
  }
  .m-ticket-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    td {
      border: 1px solid #303133;
      padding: 8px 10px;
    }
    .u-label {
      width: 100px;
      background: #e8f8f6;
      font-weight: 600;
      text-align: center;
    }
  }
}
@media print {
  ::v-deep .page-card__header {
    display: none !important;
  }
}
</style>
