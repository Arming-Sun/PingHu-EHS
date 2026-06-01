<template>
  <div class="mobile-handle-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">安全措施</h1>
      <div class="m-app-header__right" />
    </header>

    <div v-if="detailReady" class="m-handle-body">
      <div class="m-section">
        <h3 class="m-section__title">作业基本信息</h3>
        <ticket-base-info :data="ticketData" :fields="baseInfoFields" />
      </div>

      <div class="m-step-tabs">
        <button
          v-for="step in stepList"
          :key="step.key"
          type="button"
          class="m-step-tabs__item"
          :class="{
            'is-active': activeStep === step.key,
            'is-done': stepDone[step.key]
          }"
          @click="activeStep = step.key"
        >
          {{ step.label }}
        </button>
      </div>

      <div v-show="activeStep === 'confirm'" class="m-section">
        <h3 class="m-section__title">安全措施确认</h3>
        <div v-for="item in measureList" :key="item.id" class="m-check-item">
          <div class="m-check-item__main">
            <p class="m-check-item__title">{{ item.content }}</p>
          </div>
          <div class="m-check-item__action">
            <el-checkbox v-model="item.confirmed">已落实</el-checkbox>
          </div>
        </div>
      </div>

      <div v-show="activeStep === 'briefing'" class="m-section">
        <h3 class="m-section__title">安全措施交底</h3>
        <div class="m-form-block">
          <el-form label-position="top" size="small">
            <el-form-item label="交底人">
              <el-input
                v-model="briefingForm.briefingPerson"
                placeholder="请输入交底人"
              />
            </el-form-item>
            <el-form-item label="交底内容">
              <el-input
                v-model="briefingForm.briefingContent"
                type="textarea"
                :rows="3"
                placeholder="安全措施交底说明"
              />
            </el-form-item>
            <el-form-item label="交底签字">
              <el-button
                v-if="!briefingForm.briefingSigned"
                type="primary"
                plain
                size="small"
                @click="briefingForm.briefingSigned = true"
              >
                确认交底签字
              </el-button>
              <span v-else class="u-signed"
                ><i class="el-icon-check" /> 交底签字已完成</span
              >
            </el-form-item>
          </el-form>
        </div>
      </div>

      <div v-show="activeStep === 'receive'" class="m-section">
        <h3 class="m-section__title">接收交底</h3>
        <div class="m-form-block">
          <el-form label-position="top" size="small">
            <el-form-item label="接收人">
              <el-input
                v-model="briefingForm.recipient"
                placeholder="请输入接收人"
              />
            </el-form-item>
            <el-form-item label="接收签字">
              <el-button
                v-if="!briefingForm.receiveSigned"
                type="primary"
                plain
                size="small"
                @click="briefingForm.receiveSigned = true"
              >
                确认接收签字
              </el-button>
              <span v-else class="u-signed"
                ><i class="el-icon-check" /> 接收签字已完成</span
              >
            </el-form-item>
          </el-form>
        </div>
        <div
          v-for="item in measureList"
          :key="`sign-${item.id}`"
          class="m-check-item"
        >
          <div class="m-check-item__main">
            <p class="m-check-item__title">{{ item.content }}</p>
          </div>
          <div class="m-check-item__action">
            <el-button
              v-if="!item.signed"
              type="text"
              size="small"
              @click="handleSign(item)"
              >签名</el-button
            >
            <span v-else class="u-signed"
              ><i class="el-icon-check" /> 已签名</span
            >
          </div>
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
        {{ submitLoading ? "提交中..." : "提交确认" }}
      </button>
    </footer>
  </div>
</template>

<script>
import TicketBaseInfo from "../components/ticket-base-info.vue";
import {
  getWorkTicketById,
  DEFAULT_SAFETY_MEASURES,
  MOBILE_BASE_INFO_FIELDS
} from "../mock/work-ticket-detail-mobile-mock";
import { removeMyTodoById } from "../mock/my-todo-mobile-mock";

export default {
  name: "PhEhsMobileWorkMyTodoSafetyHandle",
  components: { TicketBaseInfo },
  data() {
    return {
      detailReady: false,
      ticketData: null,
      baseInfoFields: MOBILE_BASE_INFO_FIELDS,
      measureList: [],
      submitLoading: false,
      activeStep: "confirm",
      stepList: [
        { key: "confirm", label: "措施确认" },
        { key: "briefing", label: "安全交底" },
        { key: "receive", label: "接收交底" }
      ],
      briefingForm: {
        briefingPerson: "",
        briefingContent: "",
        briefingSigned: false,
        recipient: "",
        receiveSigned: false
      }
    };
  },
  computed: {
    /**
     * 各步骤完成状态
     */
    stepDone() {
      return {
        confirm: this.measureList.every(item => item.confirmed),
        briefing: !!(
          this.briefingForm.briefingPerson && this.briefingForm.briefingSigned
        ),
        receive: !!(
          this.briefingForm.recipient &&
          this.briefingForm.receiveSigned &&
          this.measureList.every(item => item.signed)
        )
      };
    }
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
      this.measureList = DEFAULT_SAFETY_MEASURES.map(item => ({ ...item }));
      this.detailReady = true;
    },
    /**
     * 电子签名
     * @param {Object} row - 措施行
     */
    handleSign(row) {
      row.signed = true;
      this.$message.success("签名成功");
    },
    /**
     * 提交安全措施
     */
    handleSubmit() {
      if (!this.stepDone.confirm) {
        this.$message.warning("请完成全部安全措施确认");
        this.activeStep = "confirm";
        return;
      }
      if (!this.stepDone.briefing) {
        this.$message.warning("请完成安全措施交底及签字");
        this.activeStep = "briefing";
        return;
      }
      if (!this.stepDone.receive) {
        this.$message.warning("请完成接收交底及电子签名");
        this.activeStep = "receive";
        return;
      }
      this.submitLoading = true;
      setTimeout(() => {
        removeMyTodoById(this.ticketData.id);
        this.submitLoading = false;
        this.$message.success("安全措施已确认提交");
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

.m-step-tabs {
  display: flex;
  margin-bottom: 12px;
  padding: 4px;
  background: #fff;
  border-radius: 8px;

  &__item {
    flex: 1;
    height: 36px;
    margin: 0;
    padding: 0 4px;
    border: none;
    border-radius: 6px;
    background: transparent;
    font-size: 13px;
    color: #606266;
    cursor: pointer;

    &.is-active {
      background: #ecf5ff;
      color: #409eff;
      font-weight: 600;
    }

    &.is-done:not(.is-active) {
      color: #67c23a;
    }
  }
}
</style>
