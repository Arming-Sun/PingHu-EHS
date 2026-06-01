<template>
  <page-card
    v-if="detailReady"
    title="作业详情 - 作业验收"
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
      <div class="m-form-section__title">验收检查项</div>
      <el-table :data="acceptanceList" border size="small" stripe>
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="content" label="验收内容" min-width="280" />
        <el-table-column label="确认" width="80" align="center">
          <template slot-scope="scope">
            <el-checkbox v-model="scope.row.checked" />
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="m-form-section">
      <div class="m-form-section__title">验收审批</div>
      <el-form
        ref="handleForm"
        :model="formData"
        :rules="formRules"
        label-width="100px"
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
  WORK_BASE_INFO_PROPS,
  DEFAULT_ACCEPTANCE_ITEMS
} from "../mock/work-ticket-detail-mock";
import { removeMyTodoById } from "../mock/my-todo-mock";

export default {
  name: "PhEhsWorkMyTodoAcceptanceHandle",
  data() {
    return {
      detailReady: false,
      ticketData: null,
      baseInfoProps: WORK_BASE_INFO_PROPS,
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
    handleSubmit() {
      if (this.acceptanceList.some(a => !a.checked)) {
        this.$message.warning("请确认全部验收检查项");
        return;
      }
      this.$refs.handleForm.validate(valid => {
        if (!valid) return;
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
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsWorkMyTodo" });
    }
  }
};
</script>

<style lang="scss" scoped>
@import "./handle-common.scss";
</style>
