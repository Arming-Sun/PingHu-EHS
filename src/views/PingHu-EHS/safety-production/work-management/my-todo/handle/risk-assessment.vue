<template>
  <page-card
    v-if="detailReady"
    title="作业详情 - 风险评估"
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
      <div class="m-form-section__title">风险辨识与确认</div>
      <el-table :data="riskList" border size="small" stripe>
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="hazard" label="危险因素" min-width="140" />
        <el-table-column
          prop="level"
          label="风险等级"
          width="100"
          align="center"
        >
          <template slot-scope="scope">
            <el-tag
              size="mini"
              :type="cpRiskTagType(scope.row.level)"
              effect="plain"
              >{{ scope.row.level }}</el-tag
            >
          </template>
        </el-table-column>
        <el-table-column
          prop="measure"
          label="管控措施"
          min-width="220"
          show-overflow-tooltip
        />
        <el-table-column label="确认" width="80" align="center">
          <template slot-scope="scope">
            <el-checkbox v-model="scope.row.confirmed" />
          </template>
        </el-table-column>
      </el-table>
      <el-form class="m-extra-form" label-width="100px" size="small">
        <el-form-item label="综合风险">
          <el-select v-model="formData.overallRisk" style="width: 200px">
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

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >确认提交</el-button
      >
    </div>
  </page-card>
</template>

<script>
import {
  getWorkTicketById,
  WORK_BASE_INFO_PROPS,
  DEFAULT_RISK_ITEMS
} from "../mock/work-ticket-detail-mock";
import { removeMyTodoById } from "../mock/my-todo-mock";

export default {
  name: "PhEhsWorkMyTodoRiskHandle",
  data() {
    return {
      detailReady: false,
      ticketData: null,
      baseInfoProps: WORK_BASE_INFO_PROPS,
      riskList: [],
      submitLoading: false,
      formData: { overallRisk: "一般风险", remark: "" }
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
      this.riskList = DEFAULT_RISK_ITEMS.map(item => ({ ...item }));
      this.formData.overallRisk =
        ticket.riskLevel === "待辨识" ? "一般风险" : ticket.riskLevel;
      this.detailReady = true;
    },
    cpRiskTagType(level) {
      const map = {
        低风险: "success",
        一般: "info",
        一般风险: "info",
        较大: "warning",
        较大风险: "warning",
        重大: "danger",
        重大风险: "danger"
      };
      return map[level] || "info";
    },
    handleSubmit() {
      const unconfirmed = this.riskList.filter(r => !r.confirmed);
      if (unconfirmed.length) {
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
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsWorkMyTodo" });
    }
  }
};
</script>

<style lang="scss" scoped>
@import "./handle-common.scss";
.m-extra-form {
  margin-top: 16px;
}
</style>
