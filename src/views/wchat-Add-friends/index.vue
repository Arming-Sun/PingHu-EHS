<template>
  <page-card :title="$route.meta.title" border>
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      label-width="120px"
      class="form-container"
    >
      <!-- 申请信息 -->
      <form-box title="申请信息">
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="申请人" prop="applicant">
              <el-input
                v-model="formData.applicant"
                placeholder="请输入申请人"
                :disabled="true"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="申请人照片" prop="photo">
              <el-upload
                class="photo-uploader"
                action="#"
                :auto-upload="false"
                :show-file-list="false"
                :on-change="handlePhotoChange"
                :before-upload="beforePhotoUpload"
                accept="image/jpeg,image/jpg,image/png"
              >
                <img
                  v-if="formData.photoUrl"
                  :src="formData.photoUrl"
                  class="photo"
                />
                <i v-else class="el-icon-plus photo-uploader-icon"></i>
              </el-upload>
              <div class="upload-tip">
                支持jpg、jpeg、png格式，大小不超过5MB
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="申请加好友对象" prop="targetUser">
              <el-select
                v-model="formData.targetUser"
                placeholder="请选择群成员"
                style="width: 100%"
              >
                <el-option
                  v-for="member in groupMembers"
                  :key="member.value"
                  :label="member.label"
                  :value="member.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="加好友事由" prop="reason">
              <el-input
                v-model="formData.reason"
                type="textarea"
                :rows="4"
                placeholder="请输入加好友事由（选填）"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </form-box>

      <!-- 表单操作 -->
      <div class="form-actions">
        <el-button type="primary" :loading="submitLoading" @click="submitForm">
          提交申请
        </el-button>
      </div>
    </el-form>
  </page-card>
</template>

<script>
export default {
  name: "WchatAddFriends",
  data() {
    return {
      submitLoading: false,
      // 默认申请人（模拟从微信获取群昵称）
      defaultApplicant: "MingM",
      // 群成员列表
      groupMembers: [
        { label: "Kane", value: "Kane" },
        { label: "叮当", value: "叮当" },
        { label: "飞飞", value: "飞飞" },
        { label: "Mac", value: "Mac" },
        { label: "小明", value: "小明" },
        { label: "小红", value: "小红" },
        { label: "小李", value: "小李" },
        { label: "小王", value: "小王" }
      ],
      formData: {
        applicant: "",
        targetUser: "",
        reason: "",
        photo: null,
        photoUrl: ""
      },
      rules: {
        applicant: [
          {
            required: true,
            message: "请输入申请人",
            trigger: "blur"
          }
        ],
        targetUser: [
          {
            required: true,
            message: "请选择申请加好友对象",
            trigger: "change"
          }
        ]
      }
    };
  },
  created() {
    // 初始化申请人（默认显示当前申请人群昵称）
    this.formData.applicant = this.defaultApplicant;
  },
  methods: {
    /**
     * 处理照片上传变化
     */
    handlePhotoChange(file, fileList) {
      const isImage = file.raw.type.indexOf("image") !== -1;
      const isLt5M = file.raw.size / 1024 / 1024 < 5;

      if (!isImage) {
        this.$message.error("只能上传图片文件!");
        return;
      }
      if (!isLt5M) {
        this.$message.error("上传图片大小不能超过 5MB!");
        return;
      }

      // 预览图片
      const reader = new FileReader();
      reader.onload = e => {
        this.formData.photoUrl = e.target.result;
      };
      reader.readAsDataURL(file.raw);
      this.formData.photo = file.raw;
    },

    /**
     * 照片上传前验证
     */
    beforePhotoUpload(file) {
      const isImage = file.type.indexOf("image") !== -1;
      const isLt5M = file.size / 1024 / 1024 < 5;

      if (!isImage) {
        this.$message.error("只能上传图片文件!");
        return false;
      }
      if (!isLt5M) {
        this.$message.error("上传图片大小不能超过 5MB!");
        return false;
      }
      return false; // 阻止自动上传
    },

    /**
     * 提交表单
     */
    submitForm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          this.submitLoading = true;

          // 模拟API调用
          setTimeout(() => {
            this.submitLoading = false;

            // 生成申请ID（实际应该由后端返回）
            const applicationId = "APP" + Date.now();

            // 跳转到详情页
            this.$router.push({
              name: "WchatAddFriendsDetail",
              params: {
                id: applicationId
              },
              query: {
                applicant: this.formData.applicant,
                targetUser: this.formData.targetUser,
                reason: this.formData.reason,
                photoUrl: this.formData.photoUrl
              }
            });

            this.$message.success("提交成功");
          }, 1000);
        } else {
          this.$message.warning("请完善必填信息");
          return false;
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.form-container {
  padding: 20px;

  .photo-uploader {
    ::v-deep .el-upload {
      border: 1px dashed #d9d9d9;
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      width: 178px;
      height: 178px;

      &:hover {
        border-color: #409eff;
      }
    }

    .photo-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      line-height: 178px;
      text-align: center;
    }

    .photo {
      width: 178px;
      height: 178px;
      display: block;
      object-fit: cover;
    }
  }

  .upload-tip {
    font-size: 12px;
    color: #999;
    margin-top: 8px;
  }

  .form-actions {
    margin-top: 30px;
    text-align: center;

    .el-button {
      min-width: 120px;
    }
  }
}
</style>
