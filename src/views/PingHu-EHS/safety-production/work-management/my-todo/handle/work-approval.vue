<template>
  <page-card
    v-if="detailReady"
    title="作业详情 - 作业审批"
    border
    :go-back="handleGoBack"
    class="work-handle-page"
  >
    <detail-table
      title="作业基本信息"
      label-width="120px"
      :data="ticketData"
      :props="baseInfoProps"
    />

    <div class="m-form-section">
      <div class="m-form-section__title">审批处理</div>
      <el-form
        ref="handleForm"
        :model="formData"
        :rules="formRules"
        label-width="100px"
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

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >提交审批</el-button
      >
    </div>
  </page-card>
</template>

<script>
import {
  getWorkTicketById,
  WORK_BASE_INFO_PROPS
} from "../mock/work-ticket-detail-mock";
import { removeMyTodoById } from "../mock/my-todo-mock";

export default {
  name: "PhEhsWorkMyTodoApprovalHandle",
  data() {
    return {
      detailReady: false,
      ticketData: null,
      baseInfoProps: WORK_BASE_INFO_PROPS,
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
    initPage() {
      const id = this.$route.params.id;
      const ticket = getWorkTicketById(id);
      if (!ticket) {
        this.$message.error("未找到作业票");
        this.handleGoBack();
        return;
      }
      this.ticketData = ticket;
      this.detailReady = true;
    },
    handleSubmit() {
      this.$refs.handleForm.validate(valid => {
        if (!valid) return;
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
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsWorkMyTodo" });
    }
  }
};
</script>

<style lang="scss" scoped>
@import "./handle-common.scss";
</style>
