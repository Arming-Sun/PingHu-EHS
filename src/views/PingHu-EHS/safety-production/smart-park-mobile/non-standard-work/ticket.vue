<template>
  <div class="mobile-non-standard-ticket-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">电子作业票</h1>
      <div class="m-app-header__right" />
    </header>

    <div v-if="detailReady" class="m-ticket-body">
      <div class="m-ticket-doc">
        <h2 class="m-ticket-doc__title">非标作业票</h2>
        <p class="m-ticket-doc__no">编号：{{ detailData.ticketNo }}</p>

        <div class="m-ticket-section">
          <div
            v-for="item in ticketFields"
            :key="item.label"
            class="m-ticket-row"
          >
            <span class="m-ticket-row__label">{{ item.label }}</span>
            <span class="m-ticket-row__value">{{ item.value }}</span>
          </div>
        </div>

        <div class="m-ticket-section">
          <h3 class="m-ticket-section__title">安全交底</h3>
          <div class="m-ticket-row m-ticket-row--block">
            <span class="m-ticket-row__label">交底内容</span>
            <span class="m-ticket-row__value">{{
              detailData.briefing.content || "—"
            }}</span>
          </div>
          <div class="m-ticket-row">
            <span class="m-ticket-row__label">交底人</span>
            <span class="m-ticket-row__value">{{
              detailData.briefing.briefingPerson || "—"
            }}</span>
          </div>
          <div class="m-ticket-row">
            <span class="m-ticket-row__label">交底时间</span>
            <span class="m-ticket-row__value">{{
              detailData.briefing.briefingSignTime || "—"
            }}</span>
          </div>
          <div class="m-ticket-row m-ticket-row--block">
            <span class="m-ticket-row__label">接受交底人</span>
            <span class="m-ticket-row__value">{{ cpRecipients }}</span>
          </div>
        </div>

        <div class="m-ticket-section">
          <h3 class="m-ticket-section__title">审批与验收签字</h3>
          <div class="m-ticket-row">
            <span class="m-ticket-row__label">部门负责人审核</span>
            <span class="m-ticket-row__value">{{
              cpApprovalSign("部门")
            }}</span>
          </div>
          <div class="m-ticket-row">
            <span class="m-ticket-row__label">审核时间</span>
            <span class="m-ticket-row__value">{{
              cpApprovalTime("部门")
            }}</span>
          </div>
          <div class="m-ticket-row">
            <span class="m-ticket-row__label">所在单位验收</span>
            <span class="m-ticket-row__value">{{ cpAcceptanceSign }}</span>
          </div>
          <div class="m-ticket-row">
            <span class="m-ticket-row__label">验收时间</span>
            <span class="m-ticket-row__value">{{ cpAcceptanceTime }}</span>
          </div>
        </div>

        <p class="m-ticket-doc__footer">
          本作业票由安全生产管理系统生成 · {{ detailData.workProgress }}
        </p>
      </div>
    </div>

    <footer v-if="detailReady" class="m-app-footer">
      <button type="button" class="m-app-footer__btn" @click="handlePrint">
        打印作业票
      </button>
    </footer>
  </div>
</template>

<script>
import { getWorkById } from "./mock/non-standard-work-mobile-mock";

export default {
  name: "PhEhsMobileNonStandardTicket",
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
          .map(r => r.name)
          .join("、") || "—"
      );
    },
    cpAcceptanceSign() {
      const list = this.detailData?.acceptance?.approvalList || [];
      return list.length ? list[0].approver : "—";
    },
    cpAcceptanceTime() {
      const list = this.detailData?.acceptance?.approvalList || [];
      return list.length ? list[0].signTime : "—";
    },
    ticketFields() {
      const d = this.detailData || {};
      return [
        { label: "申请单位", value: d.applyUnit || "—" },
        { label: "申请时间", value: d.applyTime || "—" },
        { label: "作业名称", value: d.workName || "—" },
        { label: "作业内容", value: d.workContent || "—" },
        { label: "作业等级", value: d.workLevel || "—" },
        { label: "作业单位", value: d.workUnit || "—" },
        { label: "负责人", value: d.chargePerson || "—" },
        { label: "其他作业人员", value: this.cpPersonnelNames },
        { label: "关联票号", value: this.cpLinkedTickets },
        {
          label: "计划时间",
          value: `${d.planStartTime || "—"} 至 ${d.planEndTime || "—"}`
        },
        {
          label: "实施时间",
          value: `${d.acceptance?.actualStartTime || "—"} 至 ${d.acceptance
            ?.actualEndTime || "—"}`
        },
        { label: "作业地点", value: d.workLocationDetail || "—" }
      ];
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化电子作业票
     */
    initPage() {
      const id = this.$route.params.id;
      const data = getWorkById(id);
      if (!data) {
        this.$message.error("未找到作业票");
        this.handleGoBack();
        return;
      }
      this.detailData = data;
      this.detailReady = true;
    },
    /**
     * 获取审批签字人
     * @param {string} keyword - 节点关键字
     */
    cpApprovalSign(keyword) {
      const row = (this.detailData?.approvalList || []).find(item =>
        item.nodeName.includes(keyword)
      );
      return row ? row.approver : "—";
    },
    /**
     * 获取审批签字时间
     * @param {string} keyword - 节点关键字
     */
    cpApprovalTime(keyword) {
      const row = (this.detailData?.approvalList || []).find(item =>
        item.nodeName.includes(keyword)
      );
      return row ? row.signTime : "—";
    },
    /**
     * 打印作业票
     */
    handlePrint() {
      this.$message.success("打印任务已发送（mock）");
    },
    /**
     * 返回详情
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsMobileNonStandardDetail",
        params: { id: this.detailData?.id || this.$route.params.id }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-non-standard-ticket-page {
  max-width: 414px;
  min-height: 100vh;
  margin: 0 auto;
  background: #f0f2f5;
  padding-bottom: 76px;
}

.m-app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  background: #409eff;
  color: #fff;

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;

    i {
      font-size: 20px;
    }
  }

  &__title {
    flex: 1;
    margin: 0;
    padding: 0 40px;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-ticket-body {
  padding: 12px;
}

.m-ticket-doc {
  padding: 16px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

  &__title {
    margin: 0 0 8px;
    font-size: 20px;
    font-weight: 600;
    text-align: center;
    color: #303133;
  }

  &__no {
    margin: 0 0 16px;
    font-size: 13px;
    text-align: center;
    color: #909399;
  }

  &__footer {
    margin: 16px 0 0;
    padding-top: 12px;
    border-top: 1px dashed #ebeef5;
    font-size: 12px;
    text-align: center;
    color: #c0c4cc;
  }
}

.m-ticket-section {
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f2f5;

  &__title {
    margin: 0 0 10px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }
}

.m-ticket-row {
  display: flex;
  margin-bottom: 8px;
  font-size: 13px;
  line-height: 1.5;

  &--block {
    flex-direction: column;

    .m-ticket-row__value {
      margin-top: 4px;
    }
  }

  &__label {
    flex-shrink: 0;
    width: 96px;
    color: #909399;
  }

  &__value {
    flex: 1;
    color: #303133;
    word-break: break-all;
  }
}

.m-app-footer {
  position: fixed;
  bottom: 0;
  left: 50%;
  z-index: 1001;
  width: 100%;
  max-width: 414px;
  padding: 12px 16px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  transform: translateX(-50%);

  &__btn {
    width: 100%;
    height: 44px;
    border: none;
    border-radius: 22px;
    background: #409eff;
    color: #fff;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
  }
}

@media (min-width: 769px) {
  .mobile-non-standard-ticket-page {
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }
}
</style>
