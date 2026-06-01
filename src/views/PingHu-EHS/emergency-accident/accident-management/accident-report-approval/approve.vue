<template>
  <page-card
    v-if="detailReady"
    title="事故报告审批"
    border
    :go-back="handleGoBack"
    class="accident-report-approve-page"
  >
    <div class="m-report-summary">
      <div class="m-report-summary__head">
        <h3 class="m-report-summary__title">{{ detailData.eventName }}</h3>
        <div class="m-report-summary__meta">
          <span>{{ detailData.reportCode }}</span>
          <el-tag size="mini" effect="plain">{{
            detailData.reportTypeLabel
          }}</el-tag>
          <span
            class="u-status-tag"
            :style="getApprovalStatusStyle(detailData.approvalStatus)"
          >
            {{ detailData.approvalStatus }}
          </span>
          <span class="u-node-text"
            >当前节点：{{ detailData.currentNode }}</span
          >
        </div>
      </div>
      <el-button type="text" size="small" @click="handleViewFullDetail"
        >查看完整详情</el-button
      >
    </div>

    <detail-table
      title="报告摘要"
      :data="detailData"
      :props="summaryProps"
      label-width="140px"
    >
      <template #overview="{ data }">
        <div class="u-text-block">{{ data.overview }}</div>
      </template>
    </detail-table>

    <div class="m-detail-section">
      <div class="m-detail-section__title">历史审批记录</div>
      <el-table
        :data="detailData.approvalRecords || []"
        border
        size="small"
        stripe
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="nodeName" label="审批节点" min-width="140" />
        <el-table-column
          prop="operator"
          label="操作人"
          width="100"
          align="center"
        />
        <el-table-column prop="operateTime" label="操作时间" min-width="160" />
        <el-table-column
          prop="result"
          label="审批结果"
          width="100"
          align="center"
        />
        <el-table-column
          prop="remark"
          label="审批意见"
          min-width="160"
          show-overflow-tooltip
        />
      </el-table>
    </div>

    <div class="m-approval-panel">
      <div class="m-approval-panel__title">审批操作</div>
      <el-form
        ref="approvalForm"
        :model="approvalForm"
        :rules="approvalRules"
        label-width="100px"
        size="small"
      >
        <el-form-item label="审批结果" prop="result">
          <el-radio-group v-model="approvalForm.result">
            <el-radio label="agree">同意</el-radio>
            <el-radio label="reject">驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="审批意见" prop="remark">
          <el-input
            v-model="approvalForm.remark"
            type="textarea"
            :rows="4"
            placeholder="请填写审批意见"
            maxlength="300"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      <div class="m-approval-panel__footer">
        <el-button @click="handleGoBack">取消</el-button>
        <el-button
          type="primary"
          :loading="submitLoading"
          @click="handleSubmit"
        >
          提交审批
        </el-button>
      </div>
    </div>
  </page-card>
</template>

<script>
import { getAccidentReportDetailById } from "../accident-report/mock/accident-report-detail-mock";
import { getApprovalStatusStyle } from "../accident-report/mock/accident-report-mock";
import {
  submitApprovalResult,
  isPendingApproval,
  getCurrentApprovalNode
} from "./mock/accident-report-approval-mock";

export default {
  name: "PhEhsEaAccidentReportApprovalAction",
  data() {
    return {
      detailReady: false,
      detailData: null,
      submitLoading: false,
      approvalForm: {
        result: "agree",
        remark: ""
      },
      approvalRules: {
        result: [
          { required: true, message: "请选择审批结果", trigger: "change" }
        ],
        remark: [{ required: true, message: "请填写审批意见", trigger: "blur" }]
      }
    };
  },
  computed: {
    summaryProps() {
      return [
        { label: "所属单位", prop: "orgName", span: 8 },
        { label: "发生时间", prop: "occurTime", span: 8 },
        { label: "发生地点", prop: "occurLocation", span: 8 },
        { label: "事件类型", prop: "eventType", span: 8 },
        { label: "发生方", prop: "occurParty", span: 8 },
        { label: "总损失", prop: "totalLoss", span: 8 },
        { label: "上报人", prop: "reporter", span: 8 },
        { label: "上报时间", prop: "reportTime", span: 8 },
        { label: "事故事件概况", prop: "overview", span: 24, slot: true }
      ];
    }
  },
  watch: {
    "$route.params.id"() {
      this.initPage();
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    getApprovalStatusStyle,
    /**
     * 初始化页面
     */
    initPage() {
      const id =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!id) {
        this.$message.error("缺少报告参数");
        this.handleGoBack();
        return;
      }
      const detail = getAccidentReportDetailById(id);
      if (!detail) {
        this.$message.error("未找到事故报告");
        this.handleGoBack();
        return;
      }
      if (!isPendingApproval(detail.approvalStatus)) {
        this.$message.warning("该报告当前不可审批");
        this.handleGoBack();
        return;
      }
      this.detailData = {
        ...detail,
        currentNode: getCurrentApprovalNode(detail.approvalStatus)
      };
      this.approvalForm = { result: "agree", remark: "" };
      this.detailReady = true;
      this.$nextTick(() => {
        if (this.$refs.approvalForm) {
          this.$refs.approvalForm.clearValidate();
        }
      });
    },
    /**
     * 查看完整详情
     */
    handleViewFullDetail() {
      const name =
        this.detailData.reportType === "nearMiss"
          ? "PingHuEhsEaNearMissDetail"
          : "PingHuEhsEaSafetyAccidentDetail";
      this.$router.push({
        name,
        params: { id: String(this.detailData.id) },
        query: { from: "approval" }
      });
    },
    /**
     * 提交审批
     */
    handleSubmit() {
      this.$refs.approvalForm.validate(valid => {
        if (!valid) {
          return;
        }
        const actionText =
          this.approvalForm.result === "agree" ? "同意" : "驳回";
        this.$confirm(`确认${actionText}该事故报告？`, "提示", {
          type: "warning"
        })
          .then(() => {
            this.submitLoading = true;
            setTimeout(() => {
              const ok = submitApprovalResult(this.detailData.id, {
                result: this.approvalForm.result,
                remark: this.approvalForm.remark
              });
              this.submitLoading = false;
              if (!ok) {
                this.$message.error("审批提交失败");
                return;
              }
              this.$message.success("审批提交成功");
              this.handleGoBack();
            }, 400);
          })
          .catch(() => {});
      });
    },
    /**
     * 返回审批列表
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsEaAccidentReportApproval",
        query: { tab: "pending" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.accident-report-approve-page {
  .m-report-summary {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 16px;
    padding: 16px 20px;
    background: linear-gradient(90deg, #ecf5ff 0%, #f5faff 100%);
    border: 1px solid #dce8f5;
    border-radius: 4px;

    &__title {
      margin: 0 0 8px;
      font-size: 16px;
      font-weight: 600;
      color: #303133;
    }

    &__meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      font-size: 13px;
      color: #606266;
    }
  }

  .u-node-text {
    color: #409eff;
    font-weight: 500;
  }

  .m-detail-section {
    margin: 20px 0;

    &__title {
      margin-bottom: 12px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      border-left: 3px solid #409eff;
    }
  }

  .m-approval-panel {
    margin-top: 24px;
    padding: 20px 24px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &__title {
      margin-bottom: 16px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      border-left: 3px solid #e6a23c;
    }

    &__footer {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin-top: 8px;
      padding-top: 16px;
      border-top: 1px solid #ebeef5;
    }
  }

  .u-text-block {
    line-height: 1.7;
    color: #606266;
    white-space: pre-wrap;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
