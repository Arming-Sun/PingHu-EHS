<template>
  <div class="mobile-handle-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">验收审批</h1>
      <div class="m-app-header__right" />
    </header>

    <div v-if="detailReady" class="m-handle-body">
      <div class="m-section">
        <h3 class="m-section__title">作业基本信息</h3>
        <ticket-base-info :data="ticketData" :fields="baseInfoFields" />
      </div>

      <div class="m-section">
        <h3 class="m-section__title">验收检查项</h3>
        <div v-for="item in acceptanceList" :key="item.id" class="m-check-item">
          <div class="m-check-item__main">
            <p class="m-check-item__title">{{ item.content }}</p>
          </div>
          <div class="m-check-item__action">
            <el-checkbox v-model="item.checked">确认</el-checkbox>
          </div>
        </div>
      </div>

      <div class="m-section">
        <h3 class="m-section__title">验收审批</h3>
        <div class="m-form-block">
          <el-form
            ref="handleForm"
            :model="formData"
            :rules="formRules"
            label-position="top"
            size="small"
          >
            <el-form-item label="审批结果" prop="result">
              <el-radio-group v-model="formData.result">
                <el-radio label="验收通过">验收通过</el-radio>
                <el-radio label="验收不通过">验收不通过</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="审批意见" prop="opinion">
              <el-input
                v-model="formData.opinion"
                type="textarea"
                :rows="4"
                placeholder="请输入验收审批意见"
                maxlength="500"
                show-word-limit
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
        {{ submitLoading ? "提交中..." : "提交审批" }}
      </button>
    </footer>
  </div>
</template>

<script>
import TicketBaseInfo from "../components/ticket-base-info.vue";
import {
  getWorkTicketById,
  DEFAULT_ACCEPTANCE_ITEMS,
  MOBILE_BASE_INFO_FIELDS
} from "../mock/work-ticket-detail-mobile-mock";
import { removeMyTodoById } from "../mock/my-todo-mobile-mock";

export default {
  name: "PhEhsMobileWorkMyTodoAcceptanceHandle",
  components: { TicketBaseInfo },
  data() {
    return {
      detailReady: false,
      ticketData: null,
      baseInfoFields: MOBILE_BASE_INFO_FIELDS,
      acceptanceList: [],
      submitLoading: false,
      formData: { result: "验收通过", opinion: "" },
      formRules: {
        result: [
          { required: true, message: "请选择审批结果", trigger: "change" }
        ],
        opinion: [
          { required: true, message: "请输入审批意见", trigger: "blur" }
        ]
      }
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
      this.acceptanceList = DEFAULT_ACCEPTANCE_ITEMS.map(item => ({ ...item }));
      this.detailReady = true;
    },
    /**
     * 提交验收审批
     */
    handleSubmit() {
      if (this.acceptanceList.some(item => !item.checked)) {
        this.$message.warning("请确认全部验收检查项");
        return;
      }
      this.$refs.handleForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.$confirm(`确定${this.formData.result}吗？`, "验收审批确认", {
          type: "warning"
        })
          .then(() => {
            this.submitLoading = true;
            setTimeout(() => {
              removeMyTodoById(this.ticketData.id);
              this.submitLoading = false;
              this.$message.success("验收审批已提交");
              this.handleGoBack();
            }, 400);
          })
          .catch(() => {});
      });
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
