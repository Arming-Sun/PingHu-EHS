<template>
  <div class="mobile-handle-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">风险评估</h1>
      <div class="m-app-header__right" />
    </header>

    <div v-if="detailReady" class="m-handle-body">
      <div class="m-section">
        <h3 class="m-section__title">作业基本信息</h3>
        <ticket-base-info :data="ticketData" :fields="baseInfoFields" />
      </div>

      <div class="m-section">
        <h3 class="m-section__title">风险辨识与确认</h3>
        <div v-for="item in riskList" :key="item.id" class="m-check-item">
          <div class="m-check-item__main">
            <p class="m-check-item__title">{{ item.hazard }}</p>
            <p class="m-check-item__sub">
              风险等级：{{ item.level }} · {{ item.measure }}
            </p>
          </div>
          <div class="m-check-item__action">
            <el-checkbox v-model="item.confirmed">确认</el-checkbox>
          </div>
        </div>
        <div class="m-form-block">
          <el-form label-position="top" size="small">
            <el-form-item label="综合风险">
              <el-select v-model="formData.overallRisk" style="width: 100%">
                <el-option label="低风险" value="低风险" />
                <el-option label="一般风险" value="一般风险" />
                <el-option label="较大风险" value="较大风险" />
                <el-option label="重大风险" value="重大风险" />
              </el-select>
            </el-form-item>
            <el-form-item label="评估说明">
              <el-input
                v-model="formData.remark"
                type="textarea"
                :rows="3"
                placeholder="风险辨识说明"
              />
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>

    <footer v-if="detailReady" class="m-app-footer">
      <button
        type="button"
        class="m-app-footer__btn m-app-footer__btn--default"
        @click="handleGoBack"
      >
        取消
      </button>
      <button
        type="button"
        class="m-app-footer__btn m-app-footer__btn--primary"
        :disabled="submitLoading"
        @click="handleSubmit"
      >
        {{ submitLoading ? "提交中..." : "确认提交" }}
      </button>
    </footer>
  </div>
</template>

<script>
import TicketBaseInfo from "../components/ticket-base-info.vue";
import {
  getWorkTicketById,
  DEFAULT_RISK_ITEMS,
  MOBILE_BASE_INFO_FIELDS
} from "../mock/work-ticket-detail-mobile-mock";
import { removeMyTodoById } from "../mock/my-todo-mobile-mock";

export default {
  name: "PhEhsMobileWorkMyTodoRiskHandle",
  components: { TicketBaseInfo },
  data() {
    return {
      detailReady: false,
      ticketData: null,
      baseInfoFields: MOBILE_BASE_INFO_FIELDS,
      riskList: [],
      submitLoading: false,
      formData: { overallRisk: "一般风险", remark: "" }
    };
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化页面
     */
    initPage() {
      const ticket = getWorkTicketById(this.$route.params.id);
      if (!ticket) {
        this.$message.error("未找到作业票");
        this.handleGoBack();
        return;
      }
      this.ticketData = ticket;
      this.riskList = DEFAULT_RISK_ITEMS.map(item => ({ ...item }));
      this.formData.overallRisk =
        ticket.riskLevel === "待辨识" ? "一般风险" : ticket.riskLevel;
      this.detailReady = true;
    },
    /**
     * 提交风险评估
     */
    handleSubmit() {
      if (this.riskList.some(item => !item.confirmed)) {
        this.$message.warning("请确认全部风险项及管控措施");
        return;
      }
      this.submitLoading = true;
      setTimeout(() => {
        removeMyTodoById(this.ticketData.id);
        this.submitLoading = false;
        this.$message.success("风险评估已确认提交");
        this.handleGoBack();
      }, 400);
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsMobileWorkMyTodo" });
    }
  }
};
</script>

<style lang="scss" scoped>
@import "./handle-common.scss";
</style>
