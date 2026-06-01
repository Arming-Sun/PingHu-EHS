<template>
  <page-card title="处理" border :go-back="handleGoBack" class="work-task-page">
    <template #header>
      <el-button @click="handleReject">驳回</el-button>
      <el-button type="primary" @click="handleApprove">通过</el-button>
    </template>

    <!-- 基础信息 -->
    <detail-table
      title="基础信息"
      :data="formData"
      :props="basicInfoProps"
      label-width="120px"
    >
      <!-- 作业人、监护人、作业负责人、申请人等蓝色文字 -->
      <template #worker="{ data }">
        <span class="person-link">{{ data.worker }}</span>
      </template>
      <template #supervisor="{ data }">
        <span class="person-link">{{ data.supervisor }}</span>
      </template>
      <template #workSupervisor="{ data }">
        <span class="person-link">{{ data.workSupervisor }}</span>
      </template>
      <template #applicant="{ data }">
        <span class="person-link">{{ data.applicant }}</span>
      </template>
      <template #userControlSingle="{ data }">
        <span class="person-link">{{ data.userControlSingle }}</span>
      </template>
      <template #userControlMulti="{ data }">
        <span class="person-link">{{ data.userControlMulti }}</span>
      </template>
    </detail-table>

    <!-- 取消信息 -->
    <detail-table
      title="取消信息"
      :data="formData"
      :props="cancelInfoProps"
      label-width="120px"
    />
  </page-card>
</template>

<script>
export default {
  name: "WorkTask",
  data() {
    return {
      // 表单数据
      formData: {
        workType: "一级、动火作业",
        applicationUnit: "深圳市思倍云科技有限公司/开发部/开发二部/EHS组",
        workArea: "B1层",
        plannedTime: "2026-02-10 18:16至2026-02-10 23:59",
        actualTime: "-",
        worker: "蓝文耀",
        supervisor: "孙既明",
        otherSpecialWork: "无",
        userControlSingle: "孙既明",
        userControlMulti: "孙既明",
        addressSelection: "1层",
        hotWorkMethod: "焊接",
        attachments: "",
        riskIdentificationResult: "窒息",
        workPermitNumber: "SBYXMDHZY1-20260210002",
        applicationTime: "2026-02-10 18:11:26",
        workLocation: "B栋电梯",
        workSupervisor: "孙既明",
        applicant: "孙既明",
        workUnit: "内部单位/深圳市思倍云科技有限公司/开发部/开发二部/EHS组",
        workContent: "业务测试",
        workTicketDocument: "",
        cancelReason: "作业内容变更",
        remarks: ""
      },
      // 基础信息配置
      basicInfoProps: [
        { label: "作业类型", prop: "workType", span: 8 },
        { label: "作业证编号", prop: "workPermitNumber", span: 8 },
        { label: "申请人", prop: "applicant", span: 8, slot: true },
        { label: "申请单位", prop: "applicationUnit", span: 8 },
        { label: "申请时间", prop: "applicationTime", span: 8 },
        { label: "作业单位", prop: "workUnit", span: 8 },
        { label: "作业区域", prop: "workArea", span: 8 },
        { label: "作业部位", prop: "workLocation", span: 8 },
        { label: "作业内容", prop: "workContent", span: 8 },
        { label: "计划实施时间", prop: "plannedTime", span: 8 },
        { label: "实际实施时间", prop: "actualTime", span: 8 },
        { label: "作业票文件", prop: "workTicketDocument", span: 8 },
        { label: "作业人", prop: "worker", span: 8, slot: true },
        { label: "监护人", prop: "supervisor", span: 8, slot: true },
        { label: "作业负责人", prop: "workSupervisor", span: 8, slot: true },
        { label: "涉及的其他特殊作业", prop: "otherSpecialWork", span: 8 },
        {
          label: "用户控件-单选",
          prop: "userControlSingle",
          span: 8,
          slot: true
        },
        {
          label: "用户控件-多选",
          prop: "userControlMulti",
          span: 8,
          slot: true
        },
        { label: "地址选择", prop: "addressSelection", span: 8 },
        { label: "动火方式", prop: "hotWorkMethod", span: 8 },
        { label: "附件", prop: "attachments", span: 8 },
        { label: "风险辨识结果", prop: "riskIdentificationResult", span: 8 }
      ],
      // 取消信息配置
      cancelInfoProps: [
        { label: "取消原因", prop: "cancelReason", span: 24 },
        { label: "备注", prop: "remarks", span: 24 }
      ]
    };
  },
  methods: {
    /**
     * 返回
     */
    handleGoBack() {
      this.$router.go(-1);
    },
    /**
     * 驳回
     */
    handleReject() {
      this.$prompt("请输入驳回原因", "驳回", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputType: "textarea",
        inputPlaceholder: "请输入驳回原因"
      })
        .then(({ value }) => {
          // TODO: 调用驳回API
          this.$message.success("驳回成功");
          this.handleGoBack();
        })
        .catch(() => {
          this.$message.info("已取消驳回");
        });
    },
    /**
     * 通过
     */
    handleApprove() {
      this.$confirm("确认通过该作业任务吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          // TODO: 调用通过API
          this.$message.success("通过成功");
          this.handleGoBack();
        })
        .catch(() => {
          this.$message.info("已取消操作");
        });
    }
  }
};
</script>

<style lang="scss" scoped>
.work-task-page {
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }

    .page-card__header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
}

.person-link {
  color: #409eff;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}
</style>
