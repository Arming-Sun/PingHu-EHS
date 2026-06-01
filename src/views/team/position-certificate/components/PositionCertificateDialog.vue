<template>
  <space-dialog
    :visible.sync="visible"
    :title="title"
    width="700px"
    @confirm="handleConfirm"
  >
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="岗位名称" prop="positionName">
        <el-input
          v-model="formData.positionName"
          placeholder="请输入岗位名称"
        />
      </el-form-item>
      <el-form-item label="证书要求" prop="certificates">
        <div class="certificate-list">
          <div
            v-for="(cert, index) in formData.certificates"
            :key="index"
            class="certificate-item"
          >
            <el-row :gutter="10">
              <el-col :span="10">
                <el-form-item
                  :prop="`certificates.${index}.certificateType`"
                  :rules="[
                    {
                      required: true,
                      message: '请输入证书类型',
                      trigger: 'blur'
                    },
                    {
                      min: 2,
                      max: 50,
                      message: '长度在 2 到 50 个字符',
                      trigger: 'blur'
                    }
                  ]"
                  class="no-label"
                >
                  <el-input
                    v-model="cert.certificateType"
                    placeholder="请输入证书类型"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  :prop="`certificates.${index}.isRequired`"
                  class="no-label"
                >
                  <el-radio-group v-model="cert.isRequired">
                    <el-radio :label="true">必需</el-radio>
                    <el-radio :label="false">可选</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-button
                  type="text"
                  icon="el-icon-delete"
                  class="delete-btn"
                  @click="handleRemoveCertificate(index)"
                >
                  删除
                </el-button>
              </el-col>
            </el-row>
          </div>
        </div>
        <div class="add-certificate">
          <el-button
            type="text"
            icon="el-icon-plus"
            @click="handleAddCertificate"
          >
            添加证书要求
          </el-button>
        </div>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input
          v-model="formData.remark"
          type="textarea"
          :rows="3"
          placeholder="请输入备注说明"
          maxlength="200"
          show-word-limit
        />
      </el-form-item>
    </el-form>
  </space-dialog>
</template>

<script>
export default {
  name: "PositionCertificateDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ""
    },
    form: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      formData: {
        positionName: "",
        certificates: [],
        remark: ""
      },
      rules: {
        positionName: [
          { required: true, message: "请输入岗位名称", trigger: "blur" },
          { min: 2, max: 50, message: "长度在 2 到 50 个字符", trigger: "blur" }
        ],
        certificates: [
          {
            type: "array",
            required: true,
            message: "请至少添加一个证书要求",
            trigger: "change"
          }
        ],
        remark: [
          { max: 200, message: "长度不能超过 200 个字符", trigger: "blur" }
        ]
      }
    };
  },
  watch: {
    visible(val) {
      if (!val) {
        this.$refs.form?.resetFields();
        this.formData = {
          positionName: "",
          certificates: [],
          remark: ""
        };
      }
    },
    form: {
      handler(val) {
        if (val && Object.keys(val).length) {
          this.formData = {
            ...this.formData,
            ...val,
            certificates: val.certificates || []
          };
        }
      },
      immediate: true
    }
  },
  methods: {
    // 添加证书要求
    handleAddCertificate() {
      this.formData.certificates.push({
        certificateType: "",
        isRequired: true
      });
    },

    // 删除证书要求
    handleRemoveCertificate(index) {
      this.formData.certificates.splice(index, 1);
      // 触发表单验证
      this.$refs.form.validateField("certificates");
    },

    // 确认提交
    handleConfirm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          // 调用保存接口
          console.log("提交数据:", this.formData);
          this.$message.success("保存成功");
          this.$emit("success");
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.certificate-list {
  margin-bottom: 10px;
  .certificate-item {
    padding: 10px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    margin-bottom: 10px;
    background-color: #fafafa;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.add-certificate {
  margin-top: 10px;
}

.delete-btn {
  color: #f56c6c;
  margin-top: 5px;
}

::v-deep {
  .el-form-item {
    margin-bottom: 18px;
    &.no-label {
      margin-bottom: 0;
      .el-form-item__label {
        display: none;
      }
      .el-form-item__content {
        margin-left: 0 !important;
      }
    }
  }
  .el-form-item__content {
    line-height: 32px;
  }
  .el-textarea__inner {
    font-family: inherit;
  }
  .el-radio {
    margin-right: 15px;
    line-height: 32px;
  }
}
</style>
