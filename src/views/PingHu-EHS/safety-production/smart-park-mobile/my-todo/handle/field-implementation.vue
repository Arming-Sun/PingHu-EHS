<template>
  <div class="mobile-handle-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">现场实施</h1>
      <div class="m-app-header__right" />
    </header>

    <div v-if="detailReady" class="m-handle-body">
      <div class="m-section">
        <h3 class="m-section__title">作业基本信息</h3>
        <ticket-base-info :data="ticketData" :fields="baseInfoFields" />
      </div>

      <div class="m-section">
        <h3 class="m-section__title">现场实施检查</h3>
        <div v-for="item in checkList" :key="item.id" class="m-check-item">
          <div class="m-check-item__main">
            <p class="m-check-item__title">{{ item.content }}</p>
          </div>
          <div class="m-check-item__action">
            <el-checkbox v-model="item.done">已完成</el-checkbox>
          </div>
        </div>
        <div class="m-form-block">
          <el-form label-position="top" size="small">
            <el-form-item label="现场备注">
              <el-input
                v-model="formData.remark"
                type="textarea"
                :rows="3"
                placeholder="现场实施情况说明"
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
        {{ submitLoading ? "提交中..." : "提交验收" }}
      </button>
    </footer>
  </div>
</template>

<script>
import TicketBaseInfo from "../components/ticket-base-info.vue";
import {
  getWorkTicketById,
  DEFAULT_FIELD_CHECKS,
  MOBILE_BASE_INFO_FIELDS
} from "../mock/work-ticket-detail-mobile-mock";
import { removeMyTodoById } from "../mock/my-todo-mobile-mock";

export default {
  name: "PhEhsMobileWorkMyTodoFieldHandle",
  components: { TicketBaseInfo },
  data() {
    return {
      detailReady: false,
      ticketData: null,
      baseInfoFields: MOBILE_BASE_INFO_FIELDS,
      checkList: [],
      submitLoading: false,
      formData: { remark: "" }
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
      this.checkList = DEFAULT_FIELD_CHECKS.map(item => ({ ...item }));
      this.detailReady = true;
    },
    /**
     * 提交验收
     */
    handleSubmit() {
      if (this.checkList.some(item => !item.done)) {
        this.$message.warning("请完成全部现场检查项");
        return;
      }
      this.$confirm("确定提交验收吗？", "提交确认", { type: "warning" })
        .then(() => {
          this.submitLoading = true;
          setTimeout(() => {
            removeMyTodoById(this.ticketData.id);
            this.submitLoading = false;
            this.$message.success("已提交验收");
            this.handleGoBack();
          }, 400);
        })
        .catch(() => {});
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
