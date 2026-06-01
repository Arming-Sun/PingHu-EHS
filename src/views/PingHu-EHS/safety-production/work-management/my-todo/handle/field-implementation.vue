<template>
  <page-card
    v-if="detailReady"
    title="作业详情 - 现场实施"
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
      <div class="m-form-section__title">安全交底签字</div>
      <div class="m-sign-block">
        <p>作业负责人、监护人、作业人员已完成安全交底</p>
        <el-button
          v-if="!briefingSigned"
          type="primary"
          plain
          size="small"
          @click="briefingSigned = true"
        >
          确认交底签字
        </el-button>
        <span v-else class="u-signed"
          ><i class="el-icon-success" /> 交底签字已完成</span
        >
      </div>
    </div>

    <div class="m-form-section">
      <div class="m-form-section__title">现场实施检查</div>
      <el-table :data="checkList" border size="small" stripe>
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="content" label="检查项" min-width="280" />
        <el-table-column label="完成情况" width="100" align="center">
          <template slot-scope="scope">
            <el-checkbox v-model="scope.row.done">已完成</el-checkbox>
          </template>
        </el-table-column>
      </el-table>
      <el-form class="m-extra-form" label-width="100px" size="small">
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

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >提交现场记录</el-button
      >
    </div>
  </page-card>
</template>

<script>
import {
  getWorkTicketById,
  WORK_BASE_INFO_PROPS,
  DEFAULT_FIELD_CHECKS
} from "../mock/work-ticket-detail-mock";
import { removeMyTodoById } from "../mock/my-todo-mock";

export default {
  name: "PhEhsWorkMyTodoFieldHandle",
  data() {
    return {
      detailReady: false,
      ticketData: null,
      baseInfoProps: WORK_BASE_INFO_PROPS,
      checkList: [],
      briefingSigned: false,
      submitLoading: false,
      formData: { remark: "" }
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
      this.checkList = DEFAULT_FIELD_CHECKS.map(item => ({ ...item }));
      this.detailReady = true;
    },
    handleSubmit() {
      if (!this.briefingSigned) {
        this.$message.warning("请完成安全交底签字");
        return;
      }
      if (this.checkList.some(c => !c.done)) {
        this.$message.warning("请完成全部现场检查项");
        return;
      }
      this.submitLoading = true;
      setTimeout(() => {
        removeMyTodoById(this.ticketData.id);
        this.submitLoading = false;
        this.$message.success("现场实施记录已提交");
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
.m-sign-block {
  padding: 16px;
  background: #f5f7fa;
  border-radius: 4px;
  p {
    margin: 0 0 12px;
    color: #606266;
  }
}
.u-signed {
  color: #67c23a;
  font-size: 14px;
}
.m-extra-form {
  margin-top: 16px;
}
</style>
