<template>
  <div class="mobile-handle-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">作业审批</h1>
      <div class="m-app-header__right" />
    </header>

    <div v-if="detailReady" class="m-handle-body">
      <div class="m-section">
        <h3 class="m-section__title">作业基本信息</h3>
        <ticket-base-info :data="ticketData" :fields="baseInfoFields" />
      </div>

      <div class="m-section">
        <h3 class="m-section__title">审批处理</h3>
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
                <el-radio label="通过">通过</el-radio>
                <el-radio label="驳回">驳回</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="审批意见" prop="opinion">
              <el-input
                v-model="formData.opinion"
                type="textarea"
                :rows="4"
                placeholder="请输入审批意见"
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
  MOBILE_BASE_INFO_FIELDS
} from "../mock/work-ticket-detail-mobile-mock";
import { removeMyTodoById } from "../mock/my-todo-mobile-mock";

export default {
  name: "PhEhsMobileWorkMyTodoApprovalHandle",
  components: { TicketBaseInfo },
  data() {
    return {
      detailReady: false,
      ticketData: null,
      baseInfoFields: MOBILE_BASE_INFO_FIELDS,
      submitLoading: false,
      formData: { result: "通过", opinion: "" },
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
      this.detailReady = true;
    },
    /**
     * 提交审批
     */
    handleSubmit() {
      this.$refs.handleForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.$confirm(`确定${this.formData.result}该作业申请吗？`, "审批确认", {
          type: "warning"
        })
          .then(() => {
            this.submitLoading = true;
            setTimeout(() => {
              removeMyTodoById(this.ticketData.id);
              this.submitLoading = false;
              this.$message.success(`审批${this.formData.result}，已提交`);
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
