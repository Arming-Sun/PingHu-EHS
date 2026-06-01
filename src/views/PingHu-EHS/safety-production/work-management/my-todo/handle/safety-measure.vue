<template>
  <page-card
    v-if="detailReady"
    title="作业详情 - 安全措施"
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
      <div class="m-form-section__title">安全措施确认与签字</div>
      <el-table :data="measureList" border size="small" stripe>
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="content" label="安全措施内容" min-width="280" />
        <el-table-column label="措施确认" width="100" align="center">
          <template slot-scope="scope">
            <el-checkbox v-model="scope.row.confirmed">已落实</el-checkbox>
          </template>
        </el-table-column>
        <el-table-column label="电子签名" width="120" align="center">
          <template slot-scope="scope">
            <el-button
              v-if="!scope.row.signed"
              type="text"
              size="small"
              @click="handleSign(scope.row)"
              >签名</el-button
            >
            <span v-else class="u-signed"
              ><i class="el-icon-check" /> 已签名</span
            >
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >提交确认</el-button
      >
    </div>
  </page-card>
</template>

<script>
import {
  getWorkTicketById,
  WORK_BASE_INFO_PROPS,
  DEFAULT_SAFETY_MEASURES
} from "../mock/work-ticket-detail-mock";
import { removeMyTodoById } from "../mock/my-todo-mock";

export default {
  name: "PhEhsWorkMyTodoSafetyHandle",
  data() {
    return {
      detailReady: false,
      ticketData: null,
      baseInfoProps: WORK_BASE_INFO_PROPS,
      measureList: [],
      submitLoading: false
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
      this.measureList = DEFAULT_SAFETY_MEASURES.map(item => ({ ...item }));
      this.detailReady = true;
    },
    handleSign(row) {
      this.$prompt("请输入签名确认（演示）", "电子签名", {
        confirmButtonText: "确认签名",
        inputPlaceholder: "请输入姓名",
        inputValue: "当前用户"
      })
        .then(({ value }) => {
          if (!String(value || "").trim()) {
            this.$message.warning("签名不能为空");
            return;
          }
          row.signed = true;
          this.$message.success("签名成功");
        })
        .catch(() => {});
    },
    handleSubmit() {
      const invalid = this.measureList.find(m => !m.confirmed || !m.signed);
      if (invalid) {
        this.$message.warning("请完成全部安全措施确认及电子签名");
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
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsWorkMyTodo" });
    }
  }
};
</script>

<style lang="scss" scoped>
@import "./handle-common.scss";
.u-signed {
  color: #67c23a;
  font-size: 13px;
}
</style>
