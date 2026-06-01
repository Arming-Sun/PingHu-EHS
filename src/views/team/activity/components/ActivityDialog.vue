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
      <el-form-item label="活动主题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入活动主题" />
      </el-form-item>
      <el-form-item label="活动时间" prop="activityTime">
        <el-date-picker
          v-model="formData.activityTime"
          type="date"
          placeholder="请选择活动时间"
          value-format="yyyy-MM-dd"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="活动地点" prop="location">
        <el-input v-model="formData.location" placeholder="请输入活动地点" />
      </el-form-item>
      <el-form-item label="参加人员" required>
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item prop="participantsList" class="no-label">
              <space-select-person
                v-model="formData.participantsList"
                placeholder="请选择参加人员"
                multiple
                clearable
                @change="handleParticipantsChange"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="participantsInput" class="no-label">
              <el-input
                v-model="formData.participantsInput"
                placeholder="可手动输入参加人员，多个人员用顿号、分隔"
                @change="handleParticipantsInputChange"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form-item>
      <el-form-item label="活动详情" prop="record">
        <el-input
          v-model="formData.record"
          type="textarea"
          :rows="4"
          placeholder="请输入活动详情"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="活动照片" prop="photos">
        <space-comm-uploadfile
          v-model="formData.photos"
          :limit="5"
          accept="image/*"
          list-type="picture-card"
          :file-list="fileList"
          @change="handlePhotoChange"
        >
          <i class="el-icon-plus"></i>
          <div slot="tip" class="el-upload__tip">
            只能上传jpg/png文件，且不超过5MB
          </div>
        </space-comm-uploadfile>
      </el-form-item>
      <el-form-item label="签到表附件" prop="signInFiles">
        <space-comm-uploadfile
          v-model="formData.signInFiles"
          :limit="3"
          accept=".pdf,.doc,.docx,.xls,.xlsx"
          :file-list="signInFileList"
          @change="handleSignInFileChange"
        >
          <el-button size="small" type="primary">点击上传</el-button>
          <div slot="tip" class="el-upload__tip">
            支持上传PDF、Word、Excel文件，单个文件不超过10MB
          </div>
        </space-comm-uploadfile>
      </el-form-item>
    </el-form>
  </space-dialog>
</template>

<script>
export default {
  name: "ActivityDialog",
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
    const validateParticipants = (rule, value, callback) => {
      if (
        !this.formData.participantsList.length &&
        !this.formData.participantsInput
      ) {
        callback(new Error("请选择或输入参加人员"));
      } else {
        callback();
      }
    };
    return {
      formData: {
        title: "",
        activityTime: "",
        location: "",
        participants: "",
        participantsList: [],
        participantsInput: "",
        record: "",
        photos: [],
        signInFiles: []
      },
      fileList: [],
      signInFileList: [],
      rules: {
        title: [
          { required: true, message: "请输入活动主题", trigger: "blur" },
          { min: 2, max: 50, message: "长度在 2 到 50 个字符", trigger: "blur" }
        ],
        activityTime: [
          { required: true, message: "请选择活动时间", trigger: "change" }
        ],
        location: [
          { required: true, message: "请输入活动地点", trigger: "blur" },
          {
            min: 2,
            max: 100,
            message: "长度在 2 到 100 个字符",
            trigger: "blur"
          }
        ],
        participantsList: [
          { validator: validateParticipants, trigger: "change" }
        ],
        participantsInput: [
          { validator: validateParticipants, trigger: "blur" }
        ],
        record: [
          { required: true, message: "请输入活动详情", trigger: "blur" },
          {
            min: 10,
            max: 500,
            message: "长度在 10 到 500 个字符",
            trigger: "blur"
          }
        ],
        signInFiles: [
          { required: true, message: "请上传签到表附件", trigger: "change" }
        ]
      }
    };
  },
  watch: {
    visible(val) {
      if (!val) {
        this.$refs.form?.resetFields();
        this.formData = {
          title: "",
          activityTime: "",
          location: "",
          participants: "",
          participantsList: [],
          participantsInput: "",
          record: "",
          photos: [],
          signInFiles: []
        };
        this.fileList = [];
        this.signInFileList = [];
      }
    },
    form: {
      handler(val) {
        if (val && Object.keys(val).length) {
          // 处理参加人员数据
          const participants = val.participants || "";
          const participantsList = participants
            ? participants.split("、").map(name => ({
                name,
                value: name
              }))
            : [];

          this.formData = {
            ...this.formData,
            ...val,
            participantsList,
            participantsInput: ""
          };
          this.fileList = Array.isArray(val.photos)
            ? val.photos.map((url, index) => ({
                name: `照片${index + 1}`,
                url
              }))
            : [];
          this.signInFileList = Array.isArray(val.signInFiles)
            ? val.signInFiles.map((file, index) => ({
                name: file.name || `签到表${index + 1}`,
                url: file.url
              }))
            : [];
        }
      },
      immediate: true
    }
  },
  methods: {
    // 确认提交
    handleConfirm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          // 合并选择和输入的人员
          const selectedParticipants = this.formData.participantsList.map(
            item => item.name
          );
          const inputParticipants = this.formData.participantsInput
            ? this.formData.participantsInput.split("、").filter(Boolean)
            : [];
          const allParticipants = [
            ...new Set([...selectedParticipants, ...inputParticipants])
          ].join("、");

          const submitData = {
            ...this.formData,
            participants: allParticipants
          };
          // 调用保存接口
          console.log("提交数据:", submitData);
          this.$message.success("保存成功");
          this.$emit("success");
        }
      });
    },
    // 照片上传变化
    handlePhotoChange(file, fileList) {
      this.fileList = fileList;
      this.formData.photos = fileList.map(
        item => item.url || URL.createObjectURL(item.raw)
      );
    },
    // 签到表文件上传变化
    handleSignInFileChange(file, fileList) {
      this.signInFileList = fileList;
      this.formData.signInFiles = fileList.map(item => ({
        name: item.name,
        url: item.url || URL.createObjectURL(item.raw)
      }));
    },
    // 参加人员选择变化
    handleParticipantsChange(val) {
      this.$refs.form.validateField("participantsList");
    },
    // 参加人员输入变化
    handleParticipantsInputChange(val) {
      this.$refs.form.validateField("participantsInput");
    }
  }
};
</script>

<style lang="scss" scoped>
::v-deep {
  .el-upload__tip {
    line-height: 1.2;
    margin-top: 5px;
  }
  .el-form-item__content {
    line-height: 32px;
  }
  .el-textarea__inner {
    font-family: inherit;
  }
  .no-label {
    .el-form-item__label {
      display: none;
    }
    .el-form-item__content {
      margin-left: 0 !important;
    }
  }
}
</style>
