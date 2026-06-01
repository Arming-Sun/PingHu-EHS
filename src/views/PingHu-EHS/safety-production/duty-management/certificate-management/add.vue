<template>
  <page-card
    title="新增证件"
    border
    :go-back="handleGoBack"
    class="certificate-add-page"
  >
    <el-form
      ref="certForm"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      size="small"
      class="m-cert-form"
    >
      <el-form-item label="证书分类" prop="certCategory">
        <el-select
          v-model="formData.certCategory"
          placeholder="请选择"
          clearable
          style="width: 100%"
          @change="handleCategoryChange"
        >
          <el-option
            v-for="item in certCategoryOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="证书类型" prop="certType">
        <el-select
          v-model="formData.certType"
          placeholder="请选择证书类型"
          clearable
          style="width: 100%"
          :disabled="!formData.certCategory"
        >
          <el-option
            v-for="item in certTypeFormOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="证书名称" prop="certName">
        <el-input
          v-model="formData.certName"
          placeholder="请输入证书名称"
          maxlength="20"
          show-word-limit
          clearable
        />
      </el-form-item>

      <el-form-item label="证书编号" prop="certNumber">
        <el-input
          v-model="formData.certNumber"
          placeholder="请输入证书编号"
          maxlength="20"
          show-word-limit
          clearable
        />
      </el-form-item>

      <el-form-item label="员工" prop="employeeName">
        <el-input
          v-model="formData.employeeName"
          placeholder="请从组织架构选择员工"
          readonly
          class="m-employee-input"
        >
          <el-button slot="append" @click="handleSelectEmployee"
            >选择</el-button
          >
        </el-input>
      </el-form-item>

      <el-form-item label="部门" prop="department">
        <el-input
          v-model="formData.department"
          placeholder="从组织架构里自动获取"
          disabled
        />
      </el-form-item>

      <el-form-item label="岗位" prop="position">
        <el-input
          v-model="formData.position"
          placeholder="从组织架构里自动获取"
          disabled
        />
      </el-form-item>

      <el-form-item label="发证机构" prop="issuingAuthority">
        <el-input
          v-model="formData.issuingAuthority"
          placeholder="请输入发证机构"
          maxlength="20"
          show-word-limit
          clearable
        />
      </el-form-item>

      <el-form-item label="发证日期" prop="issueDate">
        <el-date-picker
          v-model="formData.issueDate"
          type="date"
          placeholder="请选择发证日期"
          value-format="yyyy-MM-dd"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="需要复审" prop="needReview">
        <el-radio-group v-model="formData.needReview">
          <el-radio :label="true">是</el-radio>
          <el-radio :label="false">否</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="有效期" prop="validityPeriod">
        <el-date-picker
          v-model="formData.validityPeriod"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="证书附件">
        <div class="m-upload-wrap">
          <el-upload
            action="#"
            :auto-upload="false"
            :limit="1"
            :file-list="fileList"
            accept="image/jpeg,image/jpg,image/png"
            list-type="picture"
            :on-change="handleFileChange"
            :on-remove="handleFileRemove"
            :on-exceed="handleFileExceed"
          >
            <el-button type="primary" plain size="small">添加图片</el-button>
          </el-upload>
          <span class="u-upload-tip">注：只能添加一张图片</span>
        </div>
      </el-form-item>
    </el-form>

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >确认</el-button
      >
    </div>

    <space-select-person
      ref="selectPerson"
      :category-hide="['position', 'role', 'device']"
      @get-data="handleGetPerson"
    />
  </page-card>
</template>

<script>
import {
  CERT_CATEGORY_OPTIONS,
  CERT_TYPE_BY_CATEGORY,
  MOCK_EMPLOYEE_ORG_MAP
} from "./mock/certificate-management-mock";

const DEFAULT_FORM = () => ({
  certCategory: "",
  certType: "",
  certName: "",
  certNumber: "",
  employeeId: "",
  employeeName: "",
  employeePhone: "",
  department: "",
  position: "",
  issuingAuthority: "",
  issueDate: "",
  needReview: false,
  validityPeriod: [],
  attachment: ""
});

export default {
  name: "PhEhsDutyCertificateAdd",
  data() {
    const validateValidity = (rule, value, callback) => {
      if (!value || value.length !== 2 || !value[0] || !value[1]) {
        callback(new Error("请选择有效期"));
        return;
      }
      if (value[0] > value[1]) {
        callback(new Error("开始日期不能晚于结束日期"));
        return;
      }
      callback();
    };
    return {
      submitLoading: false,
      certCategoryOptions: CERT_CATEGORY_OPTIONS,
      certTypeFormOptions: [],
      fileList: [],
      formData: DEFAULT_FORM(),
      formRules: {
        certCategory: [
          { required: true, message: "请选择证书分类", trigger: "change" }
        ],
        certType: [
          { required: true, message: "请选择证书类型", trigger: "change" }
        ],
        certName: [
          { required: true, message: "请输入证书名称", trigger: "blur" }
        ],
        certNumber: [
          { required: true, message: "请输入证书编号", trigger: "blur" }
        ],
        employeeName: [
          { required: true, message: "请选择员工", trigger: "change" }
        ],
        issueDate: [
          { required: true, message: "请选择发证日期", trigger: "change" }
        ],
        needReview: [
          { required: true, message: "请选择是否需要复审", trigger: "change" }
        ],
        validityPeriod: [{ validator: validateValidity, trigger: "change" }]
      }
    };
  },
  methods: {
    /**
     * 返回证件列表
     */
    handleGoBack() {
      this.$router.push({ name: "PhEhsDutyCertificateManagement" });
    },
    /**
     * 证书分类变更，联动证书类型
     * @param {string} category - 证书分类
     */
    handleCategoryChange(category) {
      this.formData.certType = "";
      const types = CERT_TYPE_BY_CATEGORY[category] || [];
      this.certTypeFormOptions = types.map(value => ({ label: value, value }));
    },
    /**
     * 打开选人弹窗
     */
    handleSelectEmployee() {
      const users = this.formData.employeeId
        ? [
            {
              type: 0,
              code: this.formData.employeeId,
              name: this.formData.employeeName
            }
          ]
        : [];
      this.$refs.selectPerson.openDialog(users);
    },
    /**
     * 选人回调，自动填充部门岗位
     * @param {Array} users - 已选人员
     */
    handleGetPerson(users) {
      if (!users || !users.length) {
        this.formData.employeeId = "";
        this.formData.employeeName = "";
        this.formData.employeePhone = "";
        this.formData.department = "";
        this.formData.position = "";
        this.$refs.certForm.validateField("employeeName");
        return;
      }
      const user = users[0];
      this.formData.employeeId = user.code || "";
      this.formData.employeeName = user.name || "";
      this.formData.employeePhone = user.number || "";
      const orgInfo = MOCK_EMPLOYEE_ORG_MAP[user.code] || {
        department: "平湖园区",
        position: "作业人员"
      };
      this.formData.department = orgInfo.department;
      this.formData.position = orgInfo.position;
      this.$refs.certForm.validateField("employeeName");
    },
    /**
     * 附件变更
     * @param {Object} file - 当前文件
     * @param {Array} fileList - 文件列表
     */
    handleFileChange(file, fileList) {
      if (fileList.length > 1) {
        fileList.splice(0, fileList.length - 1);
      }
      this.fileList = fileList;
      const raw = file.raw;
      if (!raw) {
        return;
      }
      const isImage = /^image\/(jpeg|jpg|png)$/.test(raw.type);
      if (!isImage) {
        this.$message.warning("仅支持 JPG、PNG 格式图片");
        this.fileList = [];
        this.formData.attachment = "";
        return;
      }
      if (raw.size / 1024 / 1024 > 5) {
        this.$message.warning("图片大小不能超过 5MB");
        this.fileList = [];
        this.formData.attachment = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = e => {
        this.formData.attachment = e.target.result;
      };
      reader.readAsDataURL(raw);
    },
    /**
     * 移除附件
     */
    handleFileRemove() {
      this.fileList = [];
      this.formData.attachment = "";
    },
    /**
     * 超出上传数量
     */
    handleFileExceed() {
      this.$message.warning("只能添加一张图片");
    },
    /**
     * 重置表单
     */
    resetForm() {
      this.formData = DEFAULT_FORM();
      this.certTypeFormOptions = [];
      this.fileList = [];
      this.$nextTick(() => {
        this.$refs.certForm && this.$refs.certForm.clearValidate();
      });
    },
    /**
     * 提交表单
     */
    handleSubmit() {
      this.$refs.certForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.$confirm("确认新增该证件？", "提示", { type: "warning" })
          .then(() => {
            this.submitLoading = true;
            setTimeout(() => {
              this.submitLoading = false;
              this.$message.success("新增证件成功");
              this.resetForm();
              this.handleGoBack();
            }, 400);
          })
          .catch(() => {});
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.certificate-add-page {
  .m-cert-form {
    max-width: 640px;
    margin: 0 auto;
    padding: 8px 0 0;
  }

  .m-employee-input {
    ::v-deep .el-input-group__append {
      padding: 0 16px;
      background: #fff;
      color: #409eff;
      cursor: pointer;
    }
  }

  .m-upload-wrap {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .u-upload-tip {
    font-size: 12px;
    color: #909399;
    line-height: 1.5;
  }

  ::v-deep .el-upload-list--picture .el-upload-list__item {
    margin-top: 8px;
  }

  .m-form-footer {
    max-width: 640px;
    margin: 32px auto 0;
    padding-top: 20px;
    text-align: center;
    border-top: 1px solid #ebeef5;
  }
}
</style>
