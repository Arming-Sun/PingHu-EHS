<template>
  <page-card
    title="隐患登记"
    border
    :go-back="handleCancel"
    class="yin-huan-register-page"
  >
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      label-width="120px"
      class="register-form"
    >
      <el-form-item label="所属单元" prop="belongUnit">
        <el-select
          v-model="formData.belongUnit"
          placeholder="请选择"
          style="width: 100%"
        >
          <el-option label="消防设备单元" value="消防设备单元" />
          <el-option label="生产设备单元" value="生产设备单元" />
          <el-option label="电气设备单元" value="电气设备单元" />
          <el-option label="DY1206-1" value="DY1206-1" />
        </el-select>
      </el-form-item>

      <el-form-item label="隐患位置" prop="hazardLocation">
        <el-select
          v-model="formData.hazardLocation"
          placeholder="请选择"
          style="width: 100%"
        >
          <el-option label="思倍云项目A1栋G层" value="思倍云项目A1栋G层" />
          <el-option label="思倍云项目B1栋18层" value="思倍云项目B1栋18层" />
          <el-option label="思倍云项目B2栋1层" value="思倍云项目B2栋1层" />
        </el-select>
      </el-form-item>

      <el-form-item label="详细地址" prop="detailAddress">
        <el-input
          v-model="formData.detailAddress"
          placeholder="请输入详细地址"
        />
      </el-form-item>

      <el-form-item label="隐患来源" prop="hazardSource">
        <el-select
          v-model="formData.hazardSource"
          placeholder="请选择"
          style="width: 100%"
        >
          <el-option label="专业性排查" value="专业性排查" />
          <el-option label="日常检查" value="日常检查" />
        </el-select>
      </el-form-item>

      <el-form-item label="隐患类型" prop="hazardType">
        <el-select
          v-model="formData.hazardType"
          placeholder="请选择"
          style="width: 100%"
        >
          <el-option label="安全" value="安全" />
          <el-option label="环保" value="环保" />
          <el-option label="消防" value="消防" />
        </el-select>
      </el-form-item>

      <el-form-item label="隐患等级" prop="hazardLevel">
        <el-radio-group v-model="formData.hazardLevel">
          <el-radio label="一般隐患">一般隐患</el-radio>
          <el-radio label="重大隐患">重大隐患</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="形成原因" prop="formationReason">
        <el-input
          v-model="formData.formationReason"
          type="textarea"
          :rows="3"
          placeholder="请输入形成原因"
          maxlength="200"
          show-word-limit
        />
      </el-form-item>

      <el-form-item label="整改类型" prop="rectificationType">
        <el-radio-group v-model="formData.rectificationType">
          <el-radio label="立即整改">立即整改</el-radio>
          <el-radio label="限期整改">限期整改</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="隐患排查时间" prop="hazardCheckTime">
        <el-date-picker
          v-model="formData.hazardCheckTime"
          type="datetime"
          placeholder="选择日期时间"
          style="width: 100%"
          value-format="yyyy-MM-dd HH:mm:ss"
          :default-time="['00:00:00']"
        />
      </el-form-item>

      <el-form-item label="完成时间" prop="completionTime">
        <el-date-picker
          v-model="formData.completionTime"
          type="datetime"
          placeholder="选择日期时间"
          style="width: 100%"
          value-format="yyyy-MM-dd HH:mm:ss"
          :default-time="['00:00:00']"
        />
      </el-form-item>

      <el-form-item label="整改责任部门" prop="rectificationDepartment">
        <el-select
          v-model="formData.rectificationDepartment"
          placeholder="请选择"
          style="width: 100%"
        >
          <el-option label="EHS组" value="EHS组" />
          <el-option label="产品部" value="产品部" />
          <el-option label="测试部" value="测试部" />
        </el-select>
      </el-form-item>

      <el-form-item label="资金来源" prop="fundSource">
        <el-input v-model="formData.fundSource" placeholder="请输入" />
      </el-form-item>

      <el-form-item label="应急预案" prop="emergencyPlan">
        <el-input v-model="formData.emergencyPlan" placeholder="请输入" />
      </el-form-item>

      <el-form-item label="公布情况" prop="publicityStatus">
        <el-input v-model="formData.publicityStatus" placeholder="请输入" />
      </el-form-item>

      <el-form-item label="上报情况" prop="reportStatus">
        <el-input v-model="formData.reportStatus" placeholder="请输入" />
      </el-form-item>

      <el-form-item label="整改人" prop="rectificationPerson">
        <div class="person-select-wrapper">
          <div
            v-if="formData.rectificationPerson.length > 0"
            class="selected-persons"
          >
            <el-tag
              v-for="(person, index) in formData.rectificationPerson"
              :key="index"
              closable
              @close="removeRectificationPerson(index)"
            >
              {{ person.name }}
            </el-tag>
          </div>
          <el-button
            type="text"
            style="color: #409eff; padding-left: 0;"
            @click="openSelectRectificationPerson"
          >
            选择人员
          </el-button>
        </div>
      </el-form-item>

      <el-form-item label="整改验收人" prop="acceptancePerson">
        <div class="person-select-wrapper">
          <div
            v-if="formData.acceptancePerson.length > 0"
            class="selected-persons"
          >
            <el-tag
              v-for="(person, index) in formData.acceptancePerson"
              :key="index"
              closable
              @close="removeAcceptancePerson(index)"
            >
              {{ person.name }}
            </el-tag>
          </div>
          <el-button
            type="text"
            style="color: #409eff; padding-left: 0;"
            @click="openSelectAcceptancePerson"
          >
            选择人员
          </el-button>
        </div>
      </el-form-item>

      <el-form-item label="隐患描述" prop="hazardDescription">
        <el-input
          v-model="formData.hazardDescription"
          type="textarea"
          :rows="3"
          placeholder="请输入隐患描述"
          maxlength="200"
          show-word-limit
        />
      </el-form-item>

      <el-form-item label="整改措施" prop="rectificationMeasures">
        <el-input
          v-model="formData.rectificationMeasures"
          type="textarea"
          :rows="3"
          placeholder="请输入整改措施"
          maxlength="200"
          show-word-limit
        />
      </el-form-item>

      <el-form-item label="隐患图片" prop="hazardImages">
        <span class="upload-label">隐患图片 最多上传6张</span>
        <el-upload
          ref="hazardImageUpload"
          :file-list="formData.hazardImages"
          :limit="6"
          :on-exceed="handleImageExceed"
          :on-remove="handleHazardImageRemove"
          :on-success="handleHazardImageSuccess"
          :before-upload="beforeImageUpload"
          list-type="picture-card"
          accept="image/*"
          :http-request="handleHazardImageUpload"
        >
          <i class="el-icon-plus"></i>
        </el-upload>
      </el-form-item>

      <el-form-item label="整改图片" prop="rectificationImages">
        <span class="upload-label">整改图片 最多上传6张</span>
        <el-upload
          ref="rectificationImageUpload"
          :file-list="formData.rectificationImages"
          :limit="6"
          :on-exceed="handleImageExceed"
          :on-remove="handleRectificationImageRemove"
          :on-success="handleRectificationImageSuccess"
          :before-upload="beforeImageUpload"
          list-type="picture-card"
          accept="image/*"
          :http-request="handleRectificationImageUpload"
        >
          <i class="el-icon-plus"></i>
        </el-upload>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">
          提交
        </el-button>
        <el-button :loading="saving" @click="handleSave">暂存</el-button>
        <el-button @click="handleCancel">取消</el-button>
      </el-form-item>
    </el-form>

    <!-- 人员选择组件 -->
    <space-select-person
      ref="selectPerson"
      :category-hide="['position', 'role']"
      @get-data="handlePersonSelect"
    />
  </page-card>
</template>

<script>
export default {
  name: "YinHuanRegister",
  data() {
    return {
      // 表单数据
      formData: {
        belongUnit: "",
        hazardLocation: "",
        detailAddress: "",
        hazardSource: "专业性排查",
        hazardType: "安全",
        hazardLevel: "一般隐患",
        formationReason: "",
        rectificationType: "立即整改",
        hazardCheckTime: "",
        completionTime: "",
        rectificationDepartment: "",
        fundSource: "",
        emergencyPlan: "",
        publicityStatus: "",
        reportStatus: "",
        rectificationPerson: [],
        acceptancePerson: [],
        hazardDescription: "",
        rectificationMeasures: "",
        hazardImages: [],
        rectificationImages: []
      },
      // 表单验证规则
      rules: {
        belongUnit: [
          { required: true, message: "请选择所属单元", trigger: "change" }
        ],
        hazardLocation: [
          { required: true, message: "请选择隐患位置", trigger: "change" }
        ],
        hazardSource: [
          { required: true, message: "请选择隐患来源", trigger: "change" }
        ],
        hazardType: [
          { required: true, message: "请选择隐患类型", trigger: "change" }
        ],
        hazardLevel: [
          { required: true, message: "请选择隐患等级", trigger: "change" }
        ],
        formationReason: [
          { required: true, message: "请输入形成原因", trigger: "blur" }
        ],
        rectificationType: [
          { required: true, message: "请选择整改类型", trigger: "change" }
        ],
        hazardCheckTime: [
          { required: true, message: "请选择隐患排查时间", trigger: "change" }
        ],
        completionTime: [
          { required: true, message: "请选择完成时间", trigger: "change" }
        ],
        rectificationDepartment: [
          {
            required: true,
            message: "请选择整改责任部门",
            trigger: "change"
          }
        ],
        rectificationPerson: [
          {
            required: true,
            message: "请选择整改人",
            trigger: "change",
            validator: (rule, value, callback) => {
              if (value.length === 0) {
                callback(new Error("请选择整改人"));
              } else {
                callback();
              }
            }
          }
        ],
        acceptancePerson: [
          {
            required: true,
            message: "请选择整改验收人",
            trigger: "change",
            validator: (rule, value, callback) => {
              if (value.length === 0) {
                callback(new Error("请选择整改验收人"));
              } else {
                callback();
              }
            }
          }
        ],
        hazardDescription: [
          { required: true, message: "请输入隐患描述", trigger: "blur" }
        ],
        rectificationMeasures: [
          { required: true, message: "请输入整改措施", trigger: "blur" }
        ],
        hazardImages: [
          {
            required: true,
            message: "请上传隐患图片",
            trigger: "change",
            validator: (rule, value, callback) => {
              if (value.length === 0) {
                callback(new Error("请上传隐患图片"));
              } else {
                callback();
              }
            }
          }
        ]
      },
      // 当前选择的人员类型（整改人/整改验收人）
      currentPersonType: "",
      // 提交状态
      submitting: false,
      // 暂存状态
      saving: false
    };
  },
  mounted() {
    // 设置默认时间为当前时间
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hour = String(now.getHours()).padStart(2, "0");
    const minute = String(now.getMinutes()).padStart(2, "0");
    const second = String(now.getSeconds()).padStart(2, "0");
    const currentTime = `${year}-${month}-${day} ${hour}:${minute}:${second}`;
    this.formData.hazardCheckTime = currentTime;
    this.formData.completionTime = currentTime;
  },
  methods: {
    /**
     * 打开选择整改人弹窗
     */
    openSelectRectificationPerson() {
      this.currentPersonType = "rectification";
      const selectedUsers = this.formData.rectificationPerson.map(person => ({
        type: 0,
        code: person.code,
        name: person.name
      }));
      this.$refs.selectPerson.openDialog(selectedUsers);
    },
    /**
     * 打开选择整改验收人弹窗
     */
    openSelectAcceptancePerson() {
      this.currentPersonType = "acceptance";
      const selectedUsers = this.formData.acceptancePerson.map(person => ({
        type: 0,
        code: person.code,
        name: person.name
      }));
      this.$refs.selectPerson.openDialog(selectedUsers);
    },
    /**
     * 处理人员选择回调
     */
    handlePersonSelect(users) {
      const personList = users.map(user => ({
        code: user.code,
        name: user.name,
        type: user.type
      }));

      if (this.currentPersonType === "rectification") {
        this.formData.rectificationPerson = personList;
      } else if (this.currentPersonType === "acceptance") {
        this.formData.acceptancePerson = personList;
      }
    },
    /**
     * 移除整改人
     */
    removeRectificationPerson(index) {
      this.formData.rectificationPerson.splice(index, 1);
    },
    /**
     * 移除整改验收人
     */
    removeAcceptancePerson(index) {
      this.formData.acceptancePerson.splice(index, 1);
    },
    /**
     * 图片上传前验证
     */
    beforeImageUpload(file) {
      const isImage =
        file.type === "image/jpeg" ||
        file.type === "image/jpg" ||
        file.type === "image/png" ||
        file.type === "image/gif";
      const isLt10M = file.size / 1024 / 1024 < 10;

      if (!isImage) {
        this.$message.error("只能上传图片文件!");
        return false;
      }
      if (!isLt10M) {
        this.$message.error("上传图片大小不能超过10MB!");
        return false;
      }
      return true;
    },
    /**
     * 处理隐患图片上传
     */
    handleHazardImageUpload(options) {
      const { file, onSuccess, onError } = options;
      // 模拟上传成功
      setTimeout(() => {
        const fileUrl = URL.createObjectURL(file);
        const response = {
          code: 200,
          data: {
            fileUrl: fileUrl,
            fileName: file.name
          }
        };
        if (onSuccess) {
          onSuccess(response, file);
        }
      }, 500);
    },
    /**
     * 处理整改图片上传
     */
    handleRectificationImageUpload(options) {
      const { file, onSuccess, onError } = options;
      // 模拟上传成功
      setTimeout(() => {
        const fileUrl = URL.createObjectURL(file);
        const response = {
          code: 200,
          data: {
            fileUrl: fileUrl,
            fileName: file.name
          }
        };
        if (onSuccess) {
          onSuccess(response, file);
        }
      }, 500);
    },
    /**
     * 隐患图片上传成功
     */
    handleHazardImageSuccess(response, file, fileList) {
      this.formData.hazardImages = fileList.map(item => ({
        name: item.name,
        url:
          item.url ||
          (item.response && item.response.data && item.response.data.fileUrl) ||
          URL.createObjectURL(file)
      }));
    },
    /**
     * 整改图片上传成功
     */
    handleRectificationImageSuccess(response, file, fileList) {
      this.formData.rectificationImages = fileList.map(item => ({
        name: item.name,
        url:
          item.url ||
          (item.response && item.response.data && item.response.data.fileUrl) ||
          URL.createObjectURL(file)
      }));
    },
    /**
     * 移除隐患图片
     */
    handleHazardImageRemove(file, fileList) {
      this.formData.hazardImages = fileList;
    },
    /**
     * 移除整改图片
     */
    handleRectificationImageRemove(file, fileList) {
      this.formData.rectificationImages = fileList;
    },
    /**
     * 图片数量超出限制
     */
    handleImageExceed(files, fileList) {
      this.$message.warning(
        `当前限制选择 6 个文件，本次选择了 ${
          files.length
        } 个文件，共选择了 ${files.length + fileList.length} 个文件`
      );
    },
    /**
     * 提交表单
     */
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          this.submitting = true;
          // TODO: 调用提交API
          setTimeout(() => {
            this.submitting = false;
            this.$message.success("提交成功");
            this.handleCancel();
          }, 1000);
        } else {
          this.$message.error("请完善表单信息");
          return false;
        }
      });
    },
    /**
     * 暂存表单
     */
    handleSave() {
      this.saving = true;
      // TODO: 调用暂存API
      setTimeout(() => {
        this.saving = false;
        this.$message.success("暂存成功");
      }, 500);
    },
    /**
     * 取消
     */
    handleCancel() {
      this.$router.go(-1);
    }
  }
};
</script>

<style lang="scss" scoped>
.yin-huan-register-page {
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }
  }
}

.register-form {
  max-width: 800px;
  margin: 0 auto;

  .person-select-wrapper {
    width: 100%;

    .selected-persons {
      margin-bottom: 8px;

      .el-tag {
        margin-right: 8px;
        margin-bottom: 8px;
      }
    }
  }

  .upload-label {
    display: block;
    margin-bottom: 10px;
    font-size: 14px;
    color: #606266;
  }

  ::v-deep {
    .el-form-item {
      margin-bottom: 22px;
    }

    .el-upload--picture-card {
      width: 100px;
      height: 100px;
      line-height: 100px;
    }

    .el-upload-list--picture-card {
      .el-upload-list__item {
        width: 100px;
        height: 100px;
      }
    }
  }
}
</style>
