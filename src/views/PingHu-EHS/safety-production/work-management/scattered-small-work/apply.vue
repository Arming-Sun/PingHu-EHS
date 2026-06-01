<template>
  <page-card
    title="申请作业票"
    border
    :go-back="handleGoBack"
    class="scattered-apply-page"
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
            <el-form-item label="作业类型" prop="workType">
              <el-select
                v-model="formData.workType"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in workTypeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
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
          <el-col :span="24">
            <el-form-item label="作业内容" prop="workContent">
              <el-input
                v-model="formData.workContent"
                type="textarea"
                :rows="3"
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
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作业单位" prop="workUnit">
              <el-input v-model="formData.workUnit" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="负责人" prop="chargePerson">
              <el-input v-model="formData.chargePerson" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作业所在单位" prop="workBelongUnit">
              <el-input v-model="formData.workBelongUnit" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作业地点及部位" prop="workLocationDetail">
              <el-input v-model="formData.workLocationDetail" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="安全交底人" prop="safetyBriefingPerson">
              <el-input v-model="formData.safetyBriefingPerson" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="监护人" prop="supervisor">
              <el-input v-model="formData.supervisor" />
            </el-form-item>
          </el-col>
        </el-row>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">
          作业人员
          <el-button type="text" icon="el-icon-plus" @click="handleAddPersonnel"
            >添加</el-button
          >
        </div>
        <el-table :data="formData.workPersonnel" border size="small">
          <el-table-column type="index" width="50" align="center" />
          <el-table-column label="姓名" min-width="90"
            ><template slot-scope="s"
              ><el-input v-model="s.row.name" size="mini"/></template
          ></el-table-column>
          <el-table-column label="岗位" min-width="90"
            ><template slot-scope="s"
              ><el-input v-model="s.row.post" size="mini"/></template
          ></el-table-column>
          <el-table-column label="部门" min-width="100"
            ><template slot-scope="s"
              ><el-input v-model="s.row.dept" size="mini"/></template
          ></el-table-column>
          <el-table-column label="单位" min-width="110"
            ><template slot-scope="s"
              ><el-input v-model="s.row.unit" size="mini"/></template
          ></el-table-column>
          <el-table-column width="60" align="center">
            <template slot-scope="s"
              ><el-button
                type="text"
                class="u-danger-text"
                @click="formData.workPersonnel.splice(s.$index, 1)"
                >移除</el-button
              ></template
            >
          </el-table-column>
        </el-table>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">
          特种作业人员
          <el-button type="text" icon="el-icon-plus" @click="handleAddSpecial"
            >添加</el-button
          >
        </div>
        <el-table :data="formData.specialPersonnel" border size="small">
          <el-table-column type="index" width="50" align="center" />
          <el-table-column label="姓名" width="80"
            ><template slot-scope="s"
              ><el-input v-model="s.row.name" size="mini"/></template
          ></el-table-column>
          <el-table-column label="岗位" width="80"
            ><template slot-scope="s"
              ><el-input v-model="s.row.post" size="mini"/></template
          ></el-table-column>
          <el-table-column label="部门" width="90"
            ><template slot-scope="s"
              ><el-input v-model="s.row.dept" size="mini"/></template
          ></el-table-column>
          <el-table-column label="单位" width="100"
            ><template slot-scope="s"
              ><el-input v-model="s.row.unit" size="mini"/></template
          ></el-table-column>
          <el-table-column label="证书名称" min-width="140"
            ><template slot-scope="s"
              ><el-input v-model="s.row.certName" size="mini"/></template
          ></el-table-column>
          <el-table-column label="证书编号" min-width="120"
            ><template slot-scope="s"
              ><el-input v-model="s.row.certNo" size="mini"/></template
          ></el-table-column>
          <el-table-column width="60" align="center">
            <template slot-scope="s"
              ><el-button
                type="text"
                class="u-danger-text"
                @click="formData.specialPersonnel.splice(s.$index, 1)"
                >移除</el-button
              ></template
            >
          </el-table-column>
        </el-table>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">审批与关联</div>
        <el-row :gutter="20">
          <el-col :span="12"
            ><el-form-item label="审批人" prop="approver"
              ><el-input v-model="formData.approver"/></el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="验收审批人" prop="acceptanceApprover"
              ><el-input v-model="formData.acceptanceApprover"/></el-form-item
          ></el-col>
          <el-col :span="24"
            ><el-form-item label="抄送通知成员"
              ><el-input v-model="formData.copyToMembers"/></el-form-item
          ></el-col>
          <el-col :span="24">
            <el-form-item label="关联作业票">
              <el-select
                v-model="formData.linkedTickets"
                multiple
                filterable
                allow-create
                style="width: 100%"
              >
                <el-option
                  v-for="t in linkedOptions"
                  :key="t"
                  :label="t"
                  :value="t"
                />
              </el-select>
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
import {
  WORK_TYPE_OPTIONS,
  WORK_LEVEL_OPTIONS,
  addWork
} from "./mock/scattered-small-work-mock";

export default {
  name: "PhEhsWorkScatteredSmallApply",
  data() {
    return {
      workTypeOptions: WORK_TYPE_OPTIONS,
      workLevelOptions: WORK_LEVEL_OPTIONS,
      linkedOptions: ["LX20260523001", "WX20260512001"],
      submitLoading: false,
      formData: {
        workType: "",
        workLevel: "一般",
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
        specialPersonnel: [],
        approver: "",
        acceptanceApprover: "",
        copyToMembers: "",
        linkedTickets: []
      },
      formRules: {
        workType: [
          { required: true, message: "请选择作业类型", trigger: "change" }
        ],
        workLevel: [
          { required: true, message: "请选择作业等级", trigger: "change" }
        ],
        workContent: [
          { required: true, message: "请输入作业内容", trigger: "blur" }
        ],
        planStartTime: [
          { required: true, message: "请选择", trigger: "change" }
        ],
        planEndTime: [{ required: true, message: "请选择", trigger: "change" }],
        workUnit: [{ required: true, message: "请输入", trigger: "blur" }],
        chargePerson: [{ required: true, message: "请输入", trigger: "blur" }],
        workBelongUnit: [
          { required: true, message: "请输入", trigger: "blur" }
        ],
        workLocationDetail: [
          { required: true, message: "请输入", trigger: "blur" }
        ],
        approver: [{ required: true, message: "请输入", trigger: "blur" }]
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
    handleAddSpecial() {
      this.formData.specialPersonnel.push({
        name: "",
        post: "",
        dept: "",
        unit: "",
        certName: "",
        certNo: "",
        certPhoto: ""
      });
    },
    buildRecord(workProgress) {
      return {
        ticketNo: `LX${Date.now()}`.slice(0, 14),
        workType: this.formData.workType,
        workLevel: this.formData.workLevel,
        workContent: this.formData.workContent,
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
        specialPersonnel: this.formData.specialPersonnel.filter(p => p.name),
        approver: this.formData.approver,
        acceptanceApprover: this.formData.acceptanceApprover,
        copyToMembers: this.formData.copyToMembers,
        linkedTickets: this.formData.linkedTickets,
        workProgress,
        applicant: this.formData.chargePerson,
        applyUnit: this.formData.workUnit,
        statusTab: "applying"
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
        if (!this.formData.workPersonnel.some(p => p.name)) {
          this.$message.warning("请至少添加一名作业人员");
          return;
        }
        this.submitLoading = true;
        addWork(this.buildRecord("待评估"));
        setTimeout(() => {
          this.submitLoading = false;
          this.$message.success("零星小散作业票申请已提交");
          this.handleGoBack();
        }, 400);
      });
    },
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsWorkScatteredSmallWork" });
    }
  }
};
</script>

<style lang="scss" scoped>
.scattered-apply-page {
  .m-apply-form {
    max-width: 1000px;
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
      border-left: 3px solid #20b2aa;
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
}
</style>
