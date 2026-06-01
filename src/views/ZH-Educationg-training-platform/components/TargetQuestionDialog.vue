<template>
  <space-dialog
    :visible.sync="visible"
    :title="dialogTitle"
    width="600px"
    confirm-button-text="确定"
    cancel-button-text="取消"
    @confirm="handleConfirm"
    @cancel="handleCancel"
  >
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      label-width="120px"
      size="small"
    >
      <el-form-item label="目标问题" prop="targetQuestion">
        <el-input
          v-model="formData.targetQuestion"
          placeholder="请输入目标问题"
          maxlength="50"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="课程类型" prop="trainingType">
        <el-select
          v-model="formData.trainingType"
          placeholder="请选择课程类型"
          style="width: 100%"
          @change="handleTrainingTypeChange"
        >
          <el-option label="法律法规" value="法律法规" />
          <el-option label="岗位技术" value="岗位技术" />
        </el-select>
      </el-form-item>
      <el-form-item label="目标问题类型" prop="questionType">
        <el-select
          v-model="formData.questionType"
          placeholder="请选择目标问题类型"
          style="width: 100%"
          :disabled="!formData.trainingType"
        >
          <el-option
            v-for="option in questionTypeOptions"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="标签" prop="tags">
        <div class="tag-select-wrapper">
          <el-select
            v-model="formData.tags"
            placeholder="请选择标签"
            style="width: 100%"
            multiple
            filterable
          >
            <el-option
              v-for="tag in tagOptions"
              :key="tag.value"
              :label="tag.label"
              :value="tag.value"
            />
          </el-select>
          <el-button type="text" class="add-tag-btn" @click="handleAddTag">
            添加标签
          </el-button>
        </div>
      </el-form-item>
    </el-form>

    <!-- 添加标签弹窗 -->
    <space-dialog
      :visible.sync="tagDialogVisible"
      title="添加标签"
      width="400px"
      @confirm="handleTagConfirm"
    >
      <el-form
        ref="tagForm"
        :model="tagFormData"
        :rules="tagRules"
        label-width="80px"
        size="small"
      >
        <el-form-item label="标签内容" prop="tagName">
          <el-input
            v-model="tagFormData.tagName"
            placeholder="请输入标签内容"
            maxlength="20"
            show-word-limit
          />
        </el-form-item>
      </el-form>
    </space-dialog>
  </space-dialog>
</template>

<script>
export default {
  name: "TargetQuestionDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    form: {
      type: Object,
      default: () => ({})
    },
    tagList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      formData: {
        targetQuestion: "",
        trainingType: "",
        questionType: "",
        tags: []
      },
      rules: {
        targetQuestion: [
          { required: true, message: "请输入目标问题", trigger: "blur" },
          { max: 50, message: "目标问题不能超过50个字符", trigger: "blur" }
        ],
        trainingType: [
          { required: true, message: "请选择课程类型", trigger: "change" }
        ],
        questionType: [
          { required: true, message: "请选择目标问题类型", trigger: "change" }
        ]
      },
      // 标签弹窗
      tagDialogVisible: false,
      tagFormData: {
        tagName: ""
      },
      tagRules: {
        tagName: [
          { required: true, message: "请输入标签内容", trigger: "blur" },
          { max: 20, message: "标签内容不能超过20个字符", trigger: "blur" }
        ]
      }
    };
  },
  computed: {
    /**
     * 弹窗标题
     */
    dialogTitle() {
      return this.form && this.form.id ? "编辑目标问题" : "添加目标问题";
    },
    /**
     * 目标问题类型选项（根据课程类型动态变化）
     */
    questionTypeOptions() {
      if (!this.formData.trainingType) {
        return [];
      }
      if (this.formData.trainingType === "法律法规") {
        // 法律法规只能选应知类
        return [{ label: "应知类", value: "应知类" }];
      } else if (this.formData.trainingType === "岗位技术") {
        // 岗位技术三个都可以选
        return [
          { label: "应知类", value: "应知类" },
          { label: "应会类", value: "应会类" },
          { label: "拓展类", value: "拓展类" }
        ];
      }
      return [];
    },
    /**
     * 标签选项
     */
    tagOptions() {
      return this.tagList.map(tag => ({
        label: tag,
        value: tag
      }));
    }
  },
  watch: {
    visible(val) {
      if (val) {
        this.initFormData();
      } else {
        this.resetForm();
      }
    },
    form: {
      handler(val) {
        if (val && Object.keys(val).length) {
          this.formData = {
            targetQuestion: val.targetQuestion || "",
            trainingType: val.trainingType || "",
            questionType: val.questionType || "",
            tags: val.tags || []
          };
        }
      },
      immediate: true
    }
  },
  methods: {
    /**
     * 初始化表单数据
     */
    initFormData() {
      if (this.form && this.form.id) {
        // 编辑模式
        this.formData = {
          targetQuestion: this.form.targetQuestion || "",
          trainingType: this.form.trainingType || "",
          questionType: this.form.questionType || "",
          tags: this.form.tags || []
        };
      } else {
        // 新增模式
        this.formData = {
          targetQuestion: "",
          trainingType: "",
          questionType: "",
          tags: []
        };
      }
    },
    /**
     * 重置表单
     */
    resetForm() {
      this.$refs.form?.resetFields();
      this.formData = {
        targetQuestion: "",
        trainingType: "",
        questionType: "",
        tags: []
      };
    },
    /**
     * 课程类型变化处理
     */
    handleTrainingTypeChange() {
      // 当课程类型变化时，检查当前选择的目标问题类型是否在新选项中
      const currentQuestionType = this.formData.questionType;
      const availableOptions = this.questionTypeOptions.map(opt => opt.value);

      // 如果当前选择不在新选项中，或者课程类型是法律法规，重置并自动设置为应知类
      if (
        !availableOptions.includes(currentQuestionType) ||
        this.formData.trainingType === "法律法规"
      ) {
        this.formData.questionType = "";
        if (this.formData.trainingType === "法律法规") {
          this.$nextTick(() => {
            this.formData.questionType = "应知类";
          });
        }
      }
    },
    /**
     * 添加标签
     *
     */
    handleAddTag() {
      this.tagDialogVisible = true;
      this.tagFormData.tagName = "";
      this.$nextTick(() => {
        this.$refs.tagForm?.resetFields();
      });
    },
    /**
     * 标签确认
     */
    handleTagConfirm() {
      this.$refs.tagForm.validate(valid => {
        if (valid) {
          const newTag = this.tagFormData.tagName.trim();
          if (newTag) {
            // 触发事件，通知父组件添加标签
            this.$emit("add-tag", newTag);
            // 将新标签添加到当前选中的标签中
            if (!this.formData.tags.includes(newTag)) {
              this.formData.tags.push(newTag);
            }
            this.tagDialogVisible = false;
            this.$refs.tagForm?.resetFields();
            this.tagFormData.tagName = "";
            this.$message.success("标签添加成功");
          }
        }
      });
    },
    /**
     * 确认提交
     */
    handleConfirm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          const submitData = {
            ...this.formData,
            id: this.form && this.form.id ? this.form.id : undefined
          };
          this.$emit("confirm", submitData);
        }
      });
    },
    /**
     * 取消
     */
    handleCancel() {
      // 重置表单
      this.resetForm();
      // 触发取消事件，由父组件关闭弹窗
      this.$emit("cancel");
    }
  }
};
</script>

<style lang="scss" scoped>
.tag-select-wrapper {
  display: flex;
  align-items: center;
  width: 100%;

  .el-select {
    flex: 1;
  }

  .add-tag-btn {
    margin-left: 10px;
    padding: 0;
    color: var(--bisicColor);
  }
}
</style>

<style lang="scss">
// 弹窗底部按钮样式
.space-dialog {
  .dialog-footer {
    .el-button {
      // 取消按钮：白底黑字黑色边框
      &:not(.el-button--primary) {
        background-color: #fff;
        color: #000;
        border-color: #000;

        &:hover {
          background-color: #f5f5f5;
          border-color: #000;
          color: #000;
        }
      }

      // 确定按钮：蓝色白字（primary类型默认样式）
      &.el-button--primary {
        background-color: #409eff;
        border-color: #409eff;
        color: #fff;

        &:hover {
          background-color: #66b1ff;
          border-color: #66b1ff;
        }
      }
    }
  }
}
</style>
