<template>
  <page-card
    title="申请作业票"
    border
    :go-back="handleGoBack"
    class="non-standard-apply-page"
  >
    <el-form
      ref="applyForm"
      :model="formData"
      :rules="formRules"
      label-width="130px"
      size="small"
      class="m-apply-form"
    >
      <div class="m-form-section">
        <div class="m-form-section__title">作业信息</div>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="作业等级" prop="workLevel">
              <el-select
                v-model="formData.workLevel"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in workLevelOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作业名称" prop="workName">
              <el-input
                v-model="formData.workName"
                placeholder="请输入作业名称"
                maxlength="100"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="作业内容" prop="workContent">
              <el-input
                v-model="formData.workContent"
                type="textarea"
                :rows="3"
                placeholder="请输入作业内容"
                maxlength="500"
                show-word-limit
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划开始时间" prop="planStartTime">
              <el-date-picker
                v-model="formData.planStartTime"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm"
                placeholder="选择时间"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划结束时间" prop="planEndTime">
              <el-date-picker
                v-model="formData.planEndTime"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm"
                placeholder="选择时间"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作业单位" prop="workUnit">
              <el-input
                v-model="formData.workUnit"
                placeholder="请输入作业单位"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="负责人" prop="chargePerson">
              <el-input
                v-model="formData.chargePerson"
                placeholder="请输入负责人"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作业所在单位" prop="workBelongUnit">
              <el-input
                v-model="formData.workBelongUnit"
                placeholder="请输入作业所在单位"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作业地点及部位" prop="workLocationDetail">
              <el-input
                v-model="formData.workLocationDetail"
                placeholder="请输入作业地点及部位"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="安全交底人" prop="safetyBriefingPerson">
              <el-input
                v-model="formData.safetyBriefingPerson"
                placeholder="请输入安全交底人"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="监护人" prop="supervisor">
              <el-input
                v-model="formData.supervisor"
                placeholder="请输入监护人"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">
          作业人员信息
          <el-button type="text" icon="el-icon-plus" @click="handleAddPersonnel"
            >添加人员</el-button
          >
        </div>
        <el-table :data="formData.workPersonnel" border size="small" stripe>
          <el-table-column
            type="index"
            label="序号"
            width="55"
            align="center"
          />
          <el-table-column label="姓名" min-width="100">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.name"
                size="mini"
                placeholder="姓名"
              />
            </template>
          </el-table-column>
          <el-table-column label="岗位" min-width="100">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.post"
                size="mini"
                placeholder="岗位"
              />
            </template>
          </el-table-column>
          <el-table-column label="部门" min-width="120">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.dept"
                size="mini"
                placeholder="部门"
              />
            </template>
          </el-table-column>
          <el-table-column label="单位" min-width="120">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.unit"
                size="mini"
                placeholder="单位"
              />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="70" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                class="u-danger-text"
                @click="formData.workPersonnel.splice(scope.$index, 1)"
                >移除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">审批与关联</div>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="审批人" prop="approver">
              <el-input
                v-model="formData.approver"
                placeholder="请输入审批人"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="验收审批人" prop="acceptanceApprover">
              <el-input
                v-model="formData.acceptanceApprover"
                placeholder="请输入验收审批人"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="抄送通知成员">
              <el-input
                v-model="formData.copyToMembers"
                placeholder="多个成员用顿号分隔"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="关联作业票">
              <el-select
                v-model="formData.linkedTickets"
                multiple
                filterable
                allow-create
                default-first-option
                placeholder="选择或输入关联票号"
                style="width: 100%"
              >
                <el-option
                  v-for="t in linkedTicketOptions"
                  :key="t"
                  :label="t"
                  :value="t"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="作业方案附件">
              <el-upload
                action="#"
                :auto-upload="false"
                :file-list="fileList"
                :on-change="handleFileChange"
              >
                <el-button
                  size="small"
                  type="primary"
                  plain
                  icon="el-icon-upload2"
                  >上传附件</el-button
                >
                <span slot="tip" class="u-upload-tip"
                  >支持 pdf、doc、图片等（mock 演示）</span
                >
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
      </div>
    </el-form>

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button :loading="submitLoading" @click="handleSaveDraft"
        >保存草稿</el-button
      >
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >提交申请</el-button
      >
    </div>
  </page-card>
</template>

<script>
import { WORK_LEVEL_OPTIONS, addWork } from "./mock/non-standard-work-mock";

export default {
  name: "PhEhsWorkNonStandardApply",
  data() {
    return {
      workLevelOptions: WORK_LEVEL_OPTIONS,
      linkedTicketOptions: ["WX-2026-0508-002", "FBZY20260512001"],
      fileList: [],
      submitLoading: false,
      formData: {
        workLevel: "二级",
        workName: "",
        workContent: "",
        planStartTime: "",
        planEndTime: "",
        workUnit: "",
        chargePerson: "",
        workBelongUnit: "",
        workLocationDetail: "",
        safetyBriefingPerson: "",
        supervisor: "",
        workPersonnel: [{ name: "", post: "", dept: "", unit: "" }],
        approver: "",
        acceptanceApprover: "",
        copyToMembers: "",
        linkedTickets: []
      },
      formRules: {
        workLevel: [
          { required: true, message: "请选择作业等级", trigger: "change" }
        ],
        workName: [
          { required: true, message: "请输入作业名称", trigger: "blur" }
        ],
        workContent: [
          { required: true, message: "请输入作业内容", trigger: "blur" }
        ],
        planStartTime: [
          { required: true, message: "请选择计划开始时间", trigger: "change" }
        ],
        planEndTime: [
          { required: true, message: "请选择计划结束时间", trigger: "change" }
        ],
        workUnit: [
          { required: true, message: "请输入作业单位", trigger: "blur" }
        ],
        chargePerson: [
          { required: true, message: "请输入负责人", trigger: "blur" }
        ],
        workBelongUnit: [
          { required: true, message: "请输入作业所在单位", trigger: "blur" }
        ],
        workLocationDetail: [
          { required: true, message: "请输入作业地点及部位", trigger: "blur" }
        ],
        approver: [{ required: true, message: "请输入审批人", trigger: "blur" }]
      }
    };
  },
  methods: {
    handleAddPersonnel() {
      this.formData.workPersonnel.push({
        name: "",
        post: "",
        dept: "",
        unit: ""
      });
    },
    handleFileChange(file, list) {
      this.fileList = list.slice(-5);
    },
    buildRecord(workProgress) {
      const ticketNo = `FBZY${Date.now()}`.slice(0, 16);
      return {
        ticketNo,
        workName: this.formData.workName,
        workContent: this.formData.workContent,
        workLevel: this.formData.workLevel,
        planStartTime: this.formData.planStartTime,
        planEndTime: this.formData.planEndTime,
        workUnit: this.formData.workUnit,
        chargePerson: this.formData.chargePerson,
        workLocation: this.formData.workBelongUnit,
        workBelongUnit: this.formData.workBelongUnit,
        workLocationDetail: this.formData.workLocationDetail,
        safetyBriefingPerson: this.formData.safetyBriefingPerson,
        supervisor: this.formData.supervisor,
        workPersonnel: this.formData.workPersonnel.filter(p => p.name),
        approver: this.formData.approver,
        acceptanceApprover: this.formData.acceptanceApprover,
        copyToMembers: this.formData.copyToMembers,
        linkedTickets: this.formData.linkedTickets,
        attachments: this.fileList.map(f => ({ name: f.name, size: "—" })),
        workProgress,
        applicant: this.formData.chargePerson,
        applyUnit: this.formData.workUnit,
        statusTab: workProgress === "申请中" ? "applying" : "applying"
      };
    },
    handleSaveDraft() {
      this.submitLoading = true;
      addWork(this.buildRecord("申请中"));
      setTimeout(() => {
        this.submitLoading = false;
        this.$message.success("草稿已保存");
        this.handleGoBack();
      }, 400);
    },
    handleSubmit() {
      this.$refs.applyForm.validate(valid => {
        if (!valid) return;
        const personnel = this.formData.workPersonnel.filter(p => p.name);
        if (!personnel.length) {
          this.$message.warning("请至少添加一名作业人员");
          return;
        }
        this.submitLoading = true;
        addWork(this.buildRecord("审批中"));
        setTimeout(() => {
          this.submitLoading = false;
          this.$message.success("作业票申请已提交");
          this.handleGoBack();
        }, 400);
      });
    },
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsWorkNonStandardWork" });
    }
  }
};
</script>

<style lang="scss" scoped>
.non-standard-apply-page {
  .m-apply-form {
    max-width: 960px;
    margin: 0 auto;
  }
  .m-form-section {
    margin-bottom: 20px;
    padding: 16px 20px 4px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    &__title {
      margin-bottom: 16px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      border-left: 3px solid #409eff;
    }
  }
  .m-form-footer {
    margin-top: 24px;
    text-align: center;
    padding-top: 16px;
    border-top: 1px solid #ebeef5;
  }
  .u-danger-text {
    color: #f56c6c !important;
  }
  .u-upload-tip {
    margin-left: 8px;
    font-size: 12px;
    color: #909399;
  }
}
</style>
