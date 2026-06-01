<template>
  <page-card
    :title="cpPageTitle"
    border
    :go-back="handleGoBack"
    class="near-miss-add-page"
  >
    <accident-report-form
      ref="reportForm"
      report-type="nearMiss"
      :initial-data="editData"
    />

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button :loading="draftLoading" @click="handleSaveDraft"
        >存为草稿</el-button
      >
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >提交审批</el-button
      >
    </div>
  </page-card>
</template>

<script>
import AccidentReportForm from "./components/AccidentReportForm.vue";
import {
  loadReportList,
  saveReportList,
  getReportById
} from "./mock/accident-report-mock";

export default {
  name: "PhEhsEaNearMissAdd",
  components: { AccidentReportForm },
  data() {
    return {
      draftLoading: false,
      submitLoading: false,
      editData: null,
      editId: ""
    };
  },
  computed: {
    cpIsEdit() {
      return Boolean(this.editId);
    },
    cpPageTitle() {
      return this.cpIsEdit ? "编辑未遂事件" : "添加未遂事件";
    }
  },
  mounted() {
    this.editId = this.$route.params.id ? String(this.$route.params.id) : "";
    if (this.cpIsEdit) {
      const row = getReportById(this.editId);
      if (!row || row.reportType !== "nearMiss") {
        this.$message.error("未找到未遂事件数据");
        this.handleGoBack();
        return;
      }
      this.editData = row;
    }
  },
  methods: {
    /**
     * 构建保存记录
     * @param {Object} form - 表单数据
     * @param {string} approvalStatus - 审批状态
     */
    buildRecord(form, approvalStatus) {
      return {
        id: this.cpIsEdit ? this.editId : `ar-${Date.now()}`,
        reportType: "nearMiss",
        orgName: form.orgName,
        eventName: form.eventName,
        occurTime: form.occurTime,
        occurLocation: form.occurLocation,
        eventType: form.eventType,
        occurParty: form.occurParty,
        accidentLevel: form.accidentLevel,
        overview: form.overview,
        casualtyInfo: form.casualtyInfo,
        totalLoss: form.totalLoss || "0元",
        potentialHarm: form.potentialHarm,
        causeAnalysis: form.causeAnalysis,
        preventiveMeasures: form.preventiveMeasures,
        attachments: form.attachments || [],
        approvalStatus,
        reportTime: new Date()
          .toISOString()
          .slice(0, 19)
          .replace("T", " ")
      };
    },
    /**
     * 保存列表
     * @param {Object} record - 记录
     */
    persistRecord(record) {
      let list = loadReportList();
      if (this.cpIsEdit) {
        const idx = list.findIndex(item => item.id === record.id);
        if (idx > -1) {
          list.splice(idx, 1, record);
        }
      } else {
        list = [record, ...list];
      }
      saveReportList(list);
    },
    /**
     * 存为草稿
     */
    async handleSaveDraft() {
      const form = await this.$refs.reportForm.validate();
      if (!form) {
        return;
      }
      this.draftLoading = true;
      setTimeout(() => {
        this.persistRecord(this.buildRecord(form, "草稿"));
        this.draftLoading = false;
        this.$message.success("已存为草稿");
        this.handleGoBack();
      }, 400);
    },
    /**
     * 提交审批
     */
    async handleSubmit() {
      const form = await this.$refs.reportForm.validate();
      if (!form) {
        return;
      }
      this.$confirm("确认提交该未遂事件报告审批？", "提示", { type: "warning" })
        .then(() => {
          this.submitLoading = true;
          setTimeout(() => {
            this.persistRecord(this.buildRecord(form, "待审批"));
            this.submitLoading = false;
            this.$message.success("提交成功");
            this.handleGoBack();
          }, 400);
        })
        .catch(() => {});
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsEaAccidentReport",
        query: { tab: "nearMiss" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.near-miss-add-page {
  .m-form-footer {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 24px;
    padding-top: 16px;
    border-top: 1px solid #ebeef5;
  }
}
</style>
