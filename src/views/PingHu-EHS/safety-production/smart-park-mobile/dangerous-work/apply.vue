<template>
  <div class="mobile-dangerous-apply-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">申请作业票</h1>
      <div class="m-app-header__right" />
    </header>

    <div class="m-form-body">
      <el-form
        ref="applyForm"
        :model="formData"
        :rules="formRules"
        label-position="top"
        size="small"
      >
        <div class="m-form-block">
          <h3 class="m-form-block__title">作业信息</h3>
          <el-form-item label="作业类型" prop="workType">
            <el-select
              v-model="formData.workType"
              placeholder="请选择作业类型"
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
          <el-form-item label="作业等级" prop="workLevel">
            <el-select
              v-model="formData.workLevel"
              placeholder="请选择作业等级"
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
          <el-form-item label="作业方式" prop="workMethod">
            <el-input
              v-model="formData.workMethod"
              placeholder="请输入作业方式"
              maxlength="200"
            />
          </el-form-item>
          <el-form-item label="计划开始时间" prop="planStartTime">
            <el-date-picker
              v-model="formData.planStartTime"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm"
              placeholder="选择开始时间"
              style="width: 100%"
            />
          </el-form-item>
          <el-form-item label="计划结束时间" prop="planEndTime">
            <el-date-picker
              v-model="formData.planEndTime"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm"
              placeholder="选择结束时间"
              style="width: 100%"
            />
          </el-form-item>
          <el-form-item label="作业单位" prop="workUnit">
            <el-input
              v-model="formData.workUnit"
              placeholder="请输入作业单位"
            />
          </el-form-item>
          <el-form-item label="负责人" prop="chargePerson">
            <el-input
              v-model="formData.chargePerson"
              placeholder="请输入负责人"
            />
          </el-form-item>
          <el-form-item label="作业所在单位" prop="workBelongUnit">
            <el-input
              v-model="formData.workBelongUnit"
              placeholder="请输入作业所在单位"
            />
          </el-form-item>
          <el-form-item label="作业地点及部位" prop="workLocationDetail">
            <el-input
              v-model="formData.workLocationDetail"
              placeholder="请输入作业地点及部位"
            />
          </el-form-item>
          <el-form-item label="安全交底人" prop="safetyBriefingPerson">
            <el-input
              v-model="formData.safetyBriefingPerson"
              placeholder="请输入安全交底人"
            />
          </el-form-item>
          <el-form-item label="监护人" prop="supervisor">
            <el-input
              v-model="formData.supervisor"
              placeholder="请输入监护人"
            />
          </el-form-item>
        </div>

        <div class="m-form-block">
          <div class="m-form-block__head">
            <h3 class="m-form-block__title">作业人员</h3>
            <button
              type="button"
              class="m-form-block__link"
              @click="handleAddPersonnel"
            >
              添加人员
            </button>
          </div>
          <div
            v-for="(person, index) in formData.workPersonnel"
            :key="'p-' + index"
            class="m-person-card"
          >
            <div class="m-person-card__head">
              <span>人员 {{ index + 1 }}</span>
              <button
                v-if="formData.workPersonnel.length > 1"
                type="button"
                class="m-person-card__remove"
                @click="handleRemovePersonnel(index)"
              >
                移除
              </button>
            </div>
            <el-form-item label="姓名"
              ><el-input v-model="person.name" placeholder="姓名"
            /></el-form-item>
            <el-form-item label="岗位"
              ><el-input v-model="person.post" placeholder="岗位"
            /></el-form-item>
            <el-form-item label="部门"
              ><el-input v-model="person.dept" placeholder="部门"
            /></el-form-item>
            <el-form-item label="单位"
              ><el-input v-model="person.unit" placeholder="单位"
            /></el-form-item>
          </div>
        </div>

        <div class="m-form-block">
          <div class="m-form-block__head">
            <h3 class="m-form-block__title">特种作业人员</h3>
            <button
              type="button"
              class="m-form-block__link"
              @click="handleAddSpecial"
            >
              添加特种人员
            </button>
          </div>
          <div v-if="!formData.specialPersonnel.length" class="m-form-tip">
            暂无特种作业人员，可点击添加
          </div>
          <div
            v-for="(person, index) in formData.specialPersonnel"
            :key="'s-' + index"
            class="m-person-card m-person-card--special"
          >
            <div class="m-person-card__head">
              <span>特种人员 {{ index + 1 }}</span>
              <button
                type="button"
                class="m-person-card__remove"
                @click="handleRemoveSpecial(index)"
              >
                移除
              </button>
            </div>
            <el-form-item label="姓名"
              ><el-input v-model="person.name" placeholder="姓名"
            /></el-form-item>
            <el-form-item label="岗位"
              ><el-input v-model="person.post" placeholder="岗位"
            /></el-form-item>
            <el-form-item label="部门"
              ><el-input v-model="person.dept" placeholder="部门"
            /></el-form-item>
            <el-form-item label="单位"
              ><el-input v-model="person.unit" placeholder="单位"
            /></el-form-item>
            <el-form-item label="证书名称"
              ><el-input v-model="person.certName" placeholder="证书名称"
            /></el-form-item>
            <el-form-item label="证书编号"
              ><el-input v-model="person.certNo" placeholder="证书编号"
            /></el-form-item>
          </div>
        </div>

        <div class="m-form-block">
          <h3 class="m-form-block__title">审批与关联</h3>
          <el-form-item label="审批人" prop="approver">
            <el-input v-model="formData.approver" placeholder="请输入审批人" />
          </el-form-item>
          <el-form-item label="验收审批人" prop="acceptanceApprover">
            <el-input
              v-model="formData.acceptanceApprover"
              placeholder="请输入验收审批人"
            />
          </el-form-item>
          <el-form-item label="抄送通知成员">
            <el-input
              v-model="formData.copyToMembers"
              placeholder="多个成员用顿号分隔"
            />
          </el-form-item>
          <el-form-item label="关联作业票">
            <el-select
              v-model="formData.linkedTickets"
              multiple
              filterable
              placeholder="选择关联作业票"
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
        </div>
      </el-form>
    </div>

    <footer class="m-app-footer m-app-footer--double">
      <button
        type="button"
        class="m-app-footer__btn m-app-footer__btn--outline"
        :disabled="submitLoading"
        @click="handleSaveDraft"
      >
        保存草稿
      </button>
      <button
        type="button"
        class="m-app-footer__btn"
        :disabled="submitLoading"
        @click="handleSubmit"
      >
        {{ submitLoading ? "提交中..." : "提交申请" }}
      </button>
    </footer>
  </div>
</template>

<script>
import {
  WORK_TYPE_OPTIONS,
  WORK_LEVEL_OPTIONS,
  LINKED_TICKET_OPTIONS,
  addWork
} from "./mock/dangerous-work-mobile-mock";

export default {
  name: "PhEhsMobileDangerousApply",
  data() {
    return {
      workTypeOptions: WORK_TYPE_OPTIONS,
      workLevelOptions: WORK_LEVEL_OPTIONS,
      linkedTicketOptions: LINKED_TICKET_OPTIONS,
      submitLoading: false,
      formData: {
        workType: "",
        workLevel: "二级",
        workContent: "",
        workMethod: "",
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
    /**
     * 添加作业人员
     */
    handleAddPersonnel() {
      this.formData.workPersonnel.push({
        name: "",
        post: "",
        dept: "",
        unit: ""
      });
    },
    /**
     * 移除作业人员
     * @param {number} index - 索引
     */
    handleRemovePersonnel(index) {
      this.formData.workPersonnel.splice(index, 1);
    },
    /**
     * 添加特种作业人员
     */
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
    /**
     * 移除特种作业人员
     * @param {number} index - 索引
     */
    handleRemoveSpecial(index) {
      this.formData.specialPersonnel.splice(index, 1);
    },
    /**
     * 构建提交记录
     * @param {string} workProgress - 作业进度
     */
    buildRecord(workProgress) {
      return {
        ticketNo: `WX${Date.now()}`.slice(0, 14),
        workType: this.formData.workType,
        workLevel: this.formData.workLevel,
        workContent: this.formData.workContent,
        workMethod: this.formData.workMethod,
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
    /**
     * 保存草稿
     */
    handleSaveDraft() {
      this.submitLoading = true;
      addWork(this.buildRecord("申请中"));
      setTimeout(() => {
        this.submitLoading = false;
        this.$message.success("草稿已保存");
        this.handleGoBack();
      }, 400);
    },
    /**
     * 提交申请
     */
    handleSubmit() {
      this.$refs.applyForm.validate(valid => {
        if (!valid) {
          return;
        }
        if (!this.formData.workPersonnel.some(p => p.name)) {
          this.$message.warning("请至少添加一名作业人员");
          return;
        }
        this.$confirm("确定提交危险作业票申请吗？", "提交确认", {
          type: "warning"
        })
          .then(() => {
            this.submitLoading = true;
            addWork(this.buildRecord("待评估"));
            setTimeout(() => {
              this.submitLoading = false;
              this.$message.success("危险作业票申请已提交");
              this.handleGoBack();
            }, 400);
          })
          .catch(() => {});
      });
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsMobileDangerousWork" });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-dangerous-apply-page {
  max-width: 414px;
  min-height: 100vh;
  margin: 0 auto;
  background: #f0f2f5;
  padding-bottom: 80px;
}

.m-app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  background: #409eff;
  color: #fff;

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;

    i {
      font-size: 20px;
    }
  }

  &__title {
    flex: 1;
    margin: 0;
    padding: 0 40px;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-form-body {
  padding: 12px;
}

.m-form-block {
  margin-bottom: 12px;
  padding: 14px 16px 4px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  &__title {
    margin: 0 0 12px;
    padding-left: 10px;
    font-size: 15px;
    font-weight: 600;
    color: #303133;
    border-left: 3px solid #e6a23c;
  }

  &__link {
    border: none;
    background: transparent;
    font-size: 13px;
    color: #409eff;
    cursor: pointer;
  }
}

.m-form-tip {
  margin-bottom: 12px;
  font-size: 13px;
  color: #909399;
  text-align: center;
}

.m-person-card {
  margin-bottom: 12px;
  padding: 12px;
  background: #f9fafb;
  border: 1px solid #ebeef5;
  border-radius: 8px;

  &--special {
    border-color: #f5dab1;
    background: #fdf6ec;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 13px;
    font-weight: 600;
    color: #606266;
  }

  &__remove {
    border: none;
    background: transparent;
    font-size: 12px;
    color: #f56c6c;
    cursor: pointer;
  }
}

.m-app-footer {
  position: fixed;
  bottom: 0;
  left: 50%;
  z-index: 1001;
  width: 100%;
  max-width: 414px;
  padding: 12px 16px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  transform: translateX(-50%);

  &--double {
    display: flex;
    gap: 12px;
  }

  &__btn {
    flex: 1;
    height: 44px;
    border: none;
    border-radius: 22px;
    background: #409eff;
    color: #fff;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;

    &--outline {
      background: #fff;
      color: #409eff;
      border: 1px solid #409eff;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
}

@media (min-width: 769px) {
  .mobile-dangerous-apply-page {
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }
}
</style>
