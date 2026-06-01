<template>
  <page-card
    v-if="detailReady"
    title="电子作业票"
    border
    :go-back="handleGoBack"
    class="non-standard-ticket-page"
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
      <h1 class="m-ticket-doc__title">非标作业票</h1>
      <p class="m-ticket-doc__no">编号：{{ detailData.ticketNo }}</p>

      <table class="m-ticket-table">
        <tr>
          <td class="u-label">申请单位</td>
          <td colspan="3">{{ detailData.applyUnit }}</td>
          <td class="u-label">申请时间</td>
          <td>{{ detailData.applyTime }}</td>
        </tr>
        <tr>
          <td class="u-label">作业名称</td>
          <td colspan="5">{{ detailData.workName }}</td>
        </tr>
        <tr>
          <td class="u-label">作业内容</td>
          <td colspan="5">{{ detailData.workContent }}</td>
        </tr>
        <tr>
          <td class="u-label">作业等级</td>
          <td>{{ detailData.workLevel }}</td>
          <td class="u-label">作业单位</td>
          <td>{{ detailData.workUnit }}</td>
          <td class="u-label">负责人</td>
          <td>{{ detailData.chargePerson }}</td>
        </tr>
        <tr>
          <td class="u-label">其他作业人员</td>
          <td colspan="5">{{ cpPersonnelNames }}</td>
        </tr>
        <tr>
          <td class="u-label">关联票号</td>
          <td colspan="5">{{ cpLinkedTickets }}</td>
        </tr>
        <tr>
          <td class="u-label">计划时间</td>
          <td colspan="5">
            {{ detailData.planStartTime }} 至 {{ detailData.planEndTime }}
          </td>
        </tr>
        <tr>
          <td class="u-label">实施时间</td>
          <td colspan="5">
            {{ detailData.acceptance.actualStartTime || "—" }}
            至
            {{ detailData.acceptance.actualEndTime || "—" }}
          </td>
        </tr>
        <tr>
          <td class="u-label">作业地点</td>
          <td colspan="5">{{ detailData.workLocationDetail }}</td>
        </tr>
        <tr>
          <td class="u-label" rowspan="2">安全交底</td>
          <td colspan="5" class="u-content-cell">
            {{ detailData.briefing.content || "—" }}
          </td>
        </tr>
        <tr>
          <td class="u-label">交底人</td>
          <td>{{ detailData.briefing.briefingPerson }}</td>
          <td class="u-label">交底时间</td>
          <td colspan="2">{{ detailData.briefing.briefingSignTime || "—" }}</td>
        </tr>
        <tr>
          <td class="u-label">接受交底人</td>
          <td colspan="5">{{ cpRecipients }}</td>
        </tr>
        <tr>
          <td class="u-label">作业班组长签字</td>
          <td colspan="2">{{ detailData.chargePerson }}</td>
          <td class="u-label">签字时间</td>
          <td colspan="2">{{ detailData.briefing.briefingSignTime || "—" }}</td>
        </tr>
        <tr>
          <td class="u-label">部门负责人审核</td>
          <td colspan="2">{{ cpApprovalSign("部门") }}</td>
          <td class="u-label">签字时间</td>
          <td colspan="2">{{ cpApprovalTime("部门") }}</td>
        </tr>
        <tr>
          <td class="u-label">所在单位验收</td>
          <td colspan="2">{{ cpAcceptanceSign }}</td>
          <td class="u-label">验收时间</td>
          <td colspan="2">{{ cpAcceptanceTime }}</td>
        </tr>
      </table>

      <p class="m-ticket-doc__footer">
        本作业票由安全生产管理系统生成 · {{ detailData.workProgress }}
      </p>
    </div>
  </page-card>
</template>

<script>
import { getWorkById } from "./mock/non-standard-work-mock";

export default {
  name: "PhEhsWorkNonStandardTicket",
  data() {
    return {
      detailReady: false,
      detailData: null
    };
  },
  computed: {
    cpPersonnelNames() {
      return (
        (this.detailData?.workPersonnel || []).map(p => p.name).join("、") ||
        "—"
      );
    },
    cpLinkedTickets() {
      return (this.detailData?.linkedTickets || []).join("、") || "—";
    },
    cpRecipients() {
      return (
        (this.detailData?.briefing?.recipients || [])
          .map(r => `${r.name}(${r.signTime})`)
          .join("；") || "—"
      );
    },
    cpAcceptanceSign() {
      const list = this.detailData?.acceptance?.approvalList || [];
      return list[0]?.approver || "—";
    },
    cpAcceptanceTime() {
      const list = this.detailData?.acceptance?.approvalList || [];
      return (
        list[0]?.signTime || this.detailData?.acceptance?.submitDate || "—"
      );
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    initPage() {
      const data = getWorkById(this.$route.params.id);
      if (!data) {
        this.$message.error("未找到作业票");
        this.handleGoBack();
        return;
      }
      this.detailData = data;
      this.detailReady = true;
    },
    cpApprovalSign(keyword) {
      const node = (this.detailData?.approvalList || []).find(n =>
        String(n.nodeName || "").includes(keyword)
      );
      return node?.approver || "—";
    },
    cpApprovalTime(keyword) {
      const node = (this.detailData?.approvalList || []).find(n =>
        String(n.nodeName || "").includes(keyword)
      );
      return node?.signTime || "—";
    },
    handlePrint() {
      window.print();
    },
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsWorkNonStandardDetail",
        params: { id: this.detailData.id }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.non-standard-ticket-page {
  .m-ticket-doc {
    max-width: 900px;
    margin: 0 auto;
    padding: 24px;
    background: #fff;
    border: 1px solid #ebeef5;
    &__title {
      margin: 0 0 8px;
      text-align: center;
      font-size: 22px;
      letter-spacing: 4px;
    }
    &__no {
      text-align: center;
      color: #606266;
      margin-bottom: 20px;
    }
    &__footer {
      margin-top: 24px;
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
      vertical-align: middle;
    }
    .u-label {
      width: 110px;
      background: #f5f7fa;
      font-weight: 600;
      text-align: center;
    }
    .u-content-cell {
      min-height: 48px;
    }
  }
}

@media print {
  ::v-deep .page-card__header,
  ::v-deep .card-title .iconfont {
    display: none !important;
  }
}
</style>
