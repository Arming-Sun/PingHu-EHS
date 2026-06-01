<template>
  <page-card
    :title="$route.meta.title"
    border
    :go-back="handleCancel"
    class="exercise-create"
  >
    <div class="step-container">
      <el-steps :active="activeStep" finish-status="success">
        <el-step title="基础信息"></el-step>
        <el-step title="考题内容"></el-step>
      </el-steps>
    </div>

    <!-- 步骤1：基础信息 -->
    <div v-show="activeStep === 0" class="step-content">
      <form-box title="基础信息">
        <el-form
          ref="basicInfoForm"
          :model="basicInfoFormData"
          :rules="basicInfoRules"
          label-width="120px"
          size="small"
        >
          <el-form-item label="所属岗位" prop="positionId">
            <el-input
              v-model="basicInfoFormData.positionName"
              placeholder="请选择所属岗位"
              readonly
              @click.native="handleSelectPosition"
            >
              <el-button
                slot="append"
                icon="el-icon-search"
                @click.stop="handleSelectPosition"
              >
                选择
              </el-button>
            </el-input>
          </el-form-item>

          <el-form-item label="课程类型" prop="trainingType">
            <el-select
              v-model="basicInfoFormData.trainingType"
              placeholder="请选择课程类型"
              style="width: 100%"
            >
              <el-option label="法律法规" value="法律法规" />
              <el-option label="岗位技术" value="岗位技术" />
            </el-select>
          </el-form-item>

          <el-form-item label="目标问题类型" prop="targetQuestionType">
            <el-select
              v-model="basicInfoFormData.targetQuestionType"
              placeholder="请选择目标问题类型"
              style="width: 100%"
              :disabled="!basicInfoFormData.trainingType"
            >
              <el-option
                v-for="option in computedTargetQuestionTypeOptions"
                :key="option.value"
                :label="option.label"
                :value="option.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item label="习题标签" prop="exerciseTags">
            <div class="exercise-tags-wrapper">
              <el-button
                type="primary"
                icon="el-icon-plus"
                size="small"
                @click="handleAddTag"
              >
                + 添加标签
              </el-button>
              <div
                v-if="basicInfoFormData.exerciseTags.length > 0"
                class="tags-list"
              >
                <el-tag
                  v-for="(tag, index) in basicInfoFormData.exerciseTags"
                  :key="index"
                  closable
                  style="margin-right: 10px; margin-top: 10px;"
                  @close="handleRemoveTag(index)"
                >
                  {{ tag }}
                </el-tag>
              </div>
              <el-select
                v-if="showTagSelect"
                v-model="selectedTag"
                placeholder="选择标签"
                style="width: 200px; margin-top: 10px;"
                @change="handleTagSelectChange"
              >
                <el-option
                  v-for="tag in availableTags"
                  :key="tag.value"
                  :label="tag.label"
                  :value="tag.value"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-form>
      </form-box>
    </div>

    <!-- 步骤2：考题内容 -->
    <div v-show="activeStep === 1" class="step-content">
      <form-box title="考题内容">
        <el-form
          ref="questionContentForm"
          :model="questionContentFormData"
          :rules="questionContentRules"
          label-width="120px"
          size="small"
        >
          <el-form-item label="考题类型" prop="questionType">
            <el-select
              v-model="questionContentFormData.questionType"
              placeholder="请选择题型"
              style="width: 100%"
            >
              <el-option label="单选题" value="single" />
              <el-option label="多选题" value="multiple" />
              <el-option label="判断题" value="judge" />
              <el-option label="填空题" value="fill" />
              <el-option label="简答题" value="essay" />
            </el-select>
          </el-form-item>

          <el-form-item label="题目名称" prop="questionName">
            <el-input
              v-model="questionContentFormData.questionName"
              placeholder="请输入题目名称"
              maxlength="200"
              show-word-limit
            />
          </el-form-item>

          <el-form-item label="题目内容" prop="questionContent">
            <el-input
              v-model="questionContentFormData.questionContent"
              type="textarea"
              :rows="6"
              placeholder="请输入题目内容"
              maxlength="1000"
              show-word-limit
            />
          </el-form-item>

          <!-- 选项配置（单选题、多选题） -->
          <template
            v-if="
              questionContentFormData.questionType === 'single' ||
                questionContentFormData.questionType === 'multiple'
            "
          >
            <div class="option-config-section">
              <div class="option-config-title">选项配置</div>
              <el-form-item
                v-for="(option, index) in questionContentFormData.options"
                :key="index"
                :label="`选项${String.fromCharCode(65 + index)}`"
                :prop="`options.${index}.content`"
                :rules="optionRules"
                label-width="120px"
              >
                <div class="option-item">
                  <el-radio
                    v-if="questionContentFormData.questionType === 'single'"
                    v-model="selectedOptionIndex"
                    :label="index"
                    @change="handleSingleChoiceChange(index)"
                  />
                  <el-checkbox v-else v-model="option.isCorrect" />
                  <el-input
                    v-model="option.content"
                    :placeholder="
                      `请输入选项${String.fromCharCode(65 + index)}内容`
                    "
                    class="option-input"
                  />
                  <el-button
                    v-if="questionContentFormData.options.length > 2"
                    type="text"
                    icon="el-icon-delete"
                    class="delete-option-btn"
                    @click="handleRemoveOption(index)"
                  >
                    删除
                  </el-button>
                </div>
              </el-form-item>
              <el-form-item label-width="120px">
                <el-button
                  type="primary"
                  icon="el-icon-plus"
                  size="small"
                  @click="handleAddOption"
                >
                  + 添加选项
                </el-button>
              </el-form-item>
            </div>
          </template>

          <!-- 判断题配置 -->
          <template v-if="questionContentFormData.questionType === 'judge'">
            <el-form-item label="正确答案" prop="correctAnswer">
              <el-radio-group v-model="questionContentFormData.correctAnswer">
                <el-radio label="true">正确</el-radio>
                <el-radio label="false">错误</el-radio>
              </el-radio-group>
            </el-form-item>
          </template>

          <!-- 填空题配置 -->
          <template v-if="questionContentFormData.questionType === 'fill'">
            <el-form-item label="正确答案" prop="correctAnswer">
              <el-input
                v-model="questionContentFormData.correctAnswer"
                placeholder="请输入正确答案"
              />
            </el-form-item>
          </template>

          <!-- 简答题配置 -->
          <template v-if="questionContentFormData.questionType === 'essay'">
            <el-form-item label="参考答案" prop="referenceAnswer">
              <el-input
                v-model="questionContentFormData.referenceAnswer"
                type="textarea"
                :rows="6"
                placeholder="请输入参考答案"
                maxlength="1000"
                show-word-limit
              />
            </el-form-item>
          </template>

          <el-form-item label="分值" prop="score">
            <div class="score-input-wrapper">
              <el-input-number
                v-model="questionContentFormData.score"
                :min="0"
                :max="100"
                placeholder="请输入分值"
                style="width: 200px;"
              />
              <span class="score-unit">分</span>
            </div>
          </el-form-item>

          <el-form-item label="难度等级" prop="difficulty">
            <el-select
              v-model="questionContentFormData.difficulty"
              placeholder="请选择难度等级"
              style="width: 100%"
            >
              <el-option label="简单" value="easy" />
              <el-option label="中等" value="medium" />
              <el-option label="困难" value="hard" />
            </el-select>
          </el-form-item>
        </el-form>
      </form-box>
    </div>

    <!-- 底部按钮 -->
    <div class="footer-actions">
      <el-button @click="handleCancel">取消</el-button>
      <el-button v-if="activeStep > 0" @click="handlePrev">上一步</el-button>
      <el-button v-if="activeStep < 1" type="primary" @click="handleNext">
        下一步
      </el-button>
      <el-button
        v-if="activeStep === 1"
        type="primary"
        :loading="submitLoading"
        @click="handleSubmit"
      >
        确定
      </el-button>
    </div>

    <!-- 选择岗位弹窗 -->
    <space-dialog
      :visible.sync="selectPositionDialogVisible"
      title="选择岗位"
      width="600px"
      @cancel="selectPositionDialogVisible = false"
    >
      <div class="select-position-dialog">
        <el-input
          v-model="positionFilterText"
          placeholder="搜索岗位名称"
          prefix-icon="el-icon-search"
          clearable
          style="margin-bottom: 15px;"
        />
        <el-tree
          ref="positionSelectTree"
          :data="positionTreeData"
          :props="treeProps"
          :filter-node-method="filterPositionNode"
          node-key="id"
          highlight-current
          @node-click="handlePositionNodeClick"
        />
      </div>
      <template #footer>
        <el-button @click="selectPositionDialogVisible = false">取消</el-button>
        <el-button
          type="primary"
          :disabled="!selectedPositionId"
          @click="handleConfirmPosition"
        >
          确定
        </el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import FormBox from "@/components/FormBox/index.vue";

export default {
  name: "ExerciseCreate",
  components: {
    FormBox
  },
  data() {
    return {
      // 当前步骤
      activeStep: 0,
      // 提交加载状态
      submitLoading: false,
      // 步骤1：基础信息表单数据
      basicInfoFormData: {
        positionId: "",
        positionName: "",
        trainingType: "",
        targetQuestionType: "",
        exerciseTags: []
      },
      // 步骤1：基础信息表单验证规则
      basicInfoRules: {
        positionId: [
          { required: true, message: "请选择所属岗位", trigger: "change" }
        ],
        trainingType: [
          { required: true, message: "请选择课程类型", trigger: "change" }
        ],
        targetQuestionType: [
          { required: true, message: "请选择目标问题类型", trigger: "change" }
        ],
        exerciseTags: [
          {
            validator: (rule, value, callback) => {
              if (!value || value.length === 0) {
                callback(new Error("请至少添加一个习题标签"));
              } else {
                callback();
              }
            },
            trigger: "change"
          }
        ]
      },
      // 步骤2：考题内容表单数据
      questionContentFormData: {
        questionName: "",
        questionType: "",
        questionContent: "",
        options: [
          { content: "", isCorrect: false },
          { content: "", isCorrect: false }
        ],
        correctAnswer: "",
        referenceAnswer: "",
        score: 5,
        difficulty: "easy"
      },
      // 单选题选中的选项索引
      selectedOptionIndex: null,
      // 步骤2：考题内容表单验证规则
      questionContentRules: {
        questionName: [
          { required: true, message: "请输入题目名称", trigger: "blur" },
          { max: 200, message: "题目名称不能超过200个字符", trigger: "blur" }
        ],
        questionType: [
          { required: true, message: "请选择考题类型", trigger: "change" }
        ],
        questionContent: [
          { required: true, message: "请输入题目内容", trigger: "blur" },
          { max: 1000, message: "题目内容不能超过1000个字符", trigger: "blur" }
        ],
        correctAnswer: [
          {
            validator: (rule, value, callback) => {
              if (
                this.questionContentFormData.questionType === "judge" ||
                this.questionContentFormData.questionType === "fill"
              ) {
                if (!value) {
                  callback(new Error("请输入正确答案"));
                } else {
                  callback();
                }
              } else {
                callback();
              }
            },
            trigger: "blur"
          }
        ],
        score: [
          { required: true, message: "请输入分值", trigger: "blur" },
          {
            type: "number",
            min: 0,
            max: 100,
            message: "分值必须在0-100之间",
            trigger: "blur"
          }
        ],
        difficulty: [
          { required: true, message: "请选择难度等级", trigger: "change" }
        ]
      },
      // 选项验证规则
      optionRules: [
        { required: true, message: "请输入选项内容", trigger: "blur" }
      ],
      // 目标问题类型选项（通过computed动态计算）
      // 习题标签相关
      showTagSelect: false,
      selectedTag: "",
      availableTags: [
        { label: "安全", value: "安全" },
        { label: "基础", value: "基础" },
        { label: "操作", value: "操作" },
        { label: "技能", value: "技能" },
        { label: "技术", value: "技术" },
        { label: "拓展", value: "拓展" }
      ],
      // 岗位选择相关
      selectPositionDialogVisible: false,
      positionFilterText: "",
      positionTreeData: [],
      treeProps: {
        children: "children",
        label: "label"
      },
      selectedPositionId: null,
      selectedPositionName: ""
    };
  },
  computed: {
    /**
     * 目标问题类型选项（根据课程类型动态变化）
     */
    computedTargetQuestionTypeOptions() {
      if (!this.basicInfoFormData.trainingType) {
        return [];
      }
      if (this.basicInfoFormData.trainingType === "法律法规") {
        return [{ label: "应知类", value: "应知类" }];
      } else if (this.basicInfoFormData.trainingType === "岗位技术") {
        return [
          { label: "应知类", value: "应知类" },
          { label: "应会类", value: "应会类" },
          { label: "拓展类", value: "拓展类" }
        ];
      }
      return [];
    }
  },
  watch: {
    // 监听课程类型变化
    "basicInfoFormData.trainingType"(newVal) {
      // 如果课程类型是法律法规，自动设置为应知类
      if (newVal === "法律法规") {
        this.$nextTick(() => {
          this.basicInfoFormData.targetQuestionType = "应知类";
        });
      } else if (
        newVal === "岗位技术" &&
        this.basicInfoFormData.targetQuestionType === "应知类"
      ) {
        // 如果从法律法规切换到岗位技术，清空目标问题类型
        this.basicInfoFormData.targetQuestionType = "";
      }
    },
    // 监听岗位过滤文本
    positionFilterText(val) {
      if (this.$refs.positionSelectTree) {
        this.$refs.positionSelectTree.filter(val);
      }
    },
    // 监听题型变化，重置选项状态
    "questionContentFormData.questionType"(newVal) {
      // 重置单选题选中状态
      this.selectedOptionIndex = null;
      // 重置所有选项的正确答案状态
      this.questionContentFormData.options.forEach(option => {
        option.isCorrect = false;
      });
    }
  },
  created() {
    this.initData();
  },
  methods: {
    /**
     * 初始化数据
     */
    async initData() {
      // 加载岗位架构数据
      await this.loadPositionTree();
      // 从路由参数获取岗位信息
      const positionId = this.$route.params.positionId;
      const positionName = this.$route.params.positionName;
      if (positionId && positionName) {
        this.basicInfoFormData.positionId = positionId;
        this.basicInfoFormData.positionName = positionName;
      }
      // 初始化目标问题类型选项（通过computed自动计算）
    },
    /**
     * 加载岗位架构树数据
     */
    async loadPositionTree() {
      // TODO: 调用API获取岗位架构数据
      // 使用与列表页相同的Mock数据
      this.positionTreeData = [
        {
          id: "1",
          label: "产品研发中心",
          children: [
            {
              id: "1-1",
              label: "技术质量部",
              children: [
                {
                  id: "1-1-1",
                  label: "生产班组安全生产",
                  children: [
                    { id: "1-1-1-1", label: "生产班组班长" },
                    { id: "1-1-1-2", label: "生产班组副班长" },
                    { id: "1-1-1-3", label: "精制主操" },
                    { id: "1-1-1-4", label: "精制副操" },
                    { id: "1-1-1-5", label: "聚合主操" },
                    { id: "1-1-1-6", label: "聚合副操" },
                    { id: "1-1-1-7", label: "脱挥主操" },
                    { id: "1-1-1-8", label: "脱挥副操" },
                    { id: "1-1-1-9", label: "凝聚后处理主操" },
                    { id: "1-1-1-10", label: "凝聚后处理副操" }
                  ]
                },
                {
                  id: "1-1-2",
                  label: "化验班组安全生产",
                  children: []
                }
              ]
            }
          ]
        }
      ];
    },
    /**
     * 选择岗位
     */
    handleSelectPosition() {
      this.selectPositionDialogVisible = true;
      this.positionFilterText = "";
      this.selectedPositionId = null;
      this.selectedPositionName = "";
    },
    /**
     * 岗位节点过滤
     */
    filterPositionNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    /**
     * 岗位节点点击
     */
    handlePositionNodeClick(data) {
      this.selectedPositionId = data.id;
      this.selectedPositionName = data.label;
    },
    /**
     * 确认选择岗位
     */
    handleConfirmPosition() {
      if (!this.selectedPositionId) {
        this.$message.warning("请选择岗位");
        return;
      }
      this.basicInfoFormData.positionId = this.selectedPositionId;
      this.basicInfoFormData.positionName = this.selectedPositionName;
      this.selectPositionDialogVisible = false;
      this.$refs.basicInfoForm.validateField("positionId");
    },
    /**
     * 添加标签
     */
    handleAddTag() {
      this.showTagSelect = true;
    },
    /**
     * 标签选择变化
     */
    handleTagSelectChange(value) {
      if (value && !this.basicInfoFormData.exerciseTags.includes(value)) {
        this.basicInfoFormData.exerciseTags.push(value);
        this.$refs.basicInfoForm.validateField("exerciseTags");
      }
      this.selectedTag = "";
      this.showTagSelect = false;
    },
    /**
     * 删除标签
     */
    handleRemoveTag(index) {
      this.basicInfoFormData.exerciseTags.splice(index, 1);
      this.$refs.basicInfoForm.validateField("exerciseTags");
    },
    /**
     * 添加选项
     */
    handleAddOption() {
      if (this.questionContentFormData.options.length >= 6) {
        this.$message.warning("最多只能添加6个选项");
        return;
      }
      this.questionContentFormData.options.push({
        content: "",
        isCorrect: false
      });
    },
    /**
     * 删除选项
     */
    handleRemoveOption(index) {
      if (this.questionContentFormData.options.length <= 2) {
        this.$message.warning("至少需要保留2个选项");
        return;
      }
      this.questionContentFormData.options.splice(index, 1);
    },
    /**
     * 单选题答案变化（只能选择一个正确答案）
     */
    handleSingleChoiceChange(index) {
      this.selectedOptionIndex = index;
      this.questionContentFormData.options.forEach((option, i) => {
        option.isCorrect = i === index;
      });
    },
    /**
     * 上一步
     */
    handlePrev() {
      if (this.activeStep > 0) {
        this.activeStep--;
      }
    },
    /**
     * 下一步
     */
    handleNext() {
      this.$refs.basicInfoForm.validate(valid => {
        if (valid) {
          this.activeStep++;
        } else {
          // 滚动到第一个错误字段
          const firstErrorField = this.$refs.basicInfoForm.fields.find(
            field => field.validateState === "error"
          );
          if (firstErrorField) {
            firstErrorField.$el.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
          }
        }
      });
    },
    /**
     * 提交
     */
    handleSubmit() {
      // 验证步骤2的表单
      this.$refs.questionContentForm.validate(valid => {
        if (!valid) {
          // 滚动到第一个错误字段
          const firstErrorField = this.$refs.questionContentForm.fields.find(
            field => field.validateState === "error"
          );
          if (firstErrorField) {
            firstErrorField.$el.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
          }
          return false;
        }

        // 验证选项（单选题、多选题）
        if (
          this.questionContentFormData.questionType === "single" ||
          this.questionContentFormData.questionType === "multiple"
        ) {
          const hasCorrectAnswer = this.questionContentFormData.options.some(
            option => option.isCorrect
          );
          if (!hasCorrectAnswer) {
            this.$message.warning("请至少设置一个正确答案");
            return false;
          }
          const hasEmptyOption = this.questionContentFormData.options.some(
            option => !option.content
          );
          if (hasEmptyOption) {
            this.$message.warning("请填写所有选项内容");
            return false;
          }
        }

        // 初始化单选题选中状态
        if (this.questionContentFormData.questionType === "single") {
          const correctIndex = this.questionContentFormData.options.findIndex(
            option => option.isCorrect
          );
          if (correctIndex !== -1) {
            this.selectedOptionIndex = correctIndex;
          }
        }

        this.submitLoading = true;
        // TODO: 调用API保存数据
        const submitData = {
          ...this.basicInfoFormData,
          ...this.questionContentFormData
        };
        console.log("提交数据:", submitData);

        // 模拟API调用
        setTimeout(() => {
          this.submitLoading = false;
          this.$message.success("创建成功");
          // 返回列表页
          this.$router.push({
            path: "/education-training/exercise-bank"
          });
        }, 1000);
      });
    },
    /**
     * 取消
     */
    handleCancel() {
      this.$confirm("确认取消吗？未保存的数据将丢失", "提示", {
        type: "warning"
      })
        .then(() => {
          this.$router.push({
            path: "/education-training/exercise-bank"
          });
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.exercise-create {
  height: 100%;
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }
  }
}

.step-container {
  margin-bottom: 30px;
  padding: 20px 0;
}

.step-content {
  min-height: 400px;
}

.exercise-tags-wrapper {
  .tags-list {
    margin-top: 10px;
  }
}

.option-config-section {
  margin-bottom: 20px;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 4px;
  border: 1px solid var(--border2Color);

  .option-config-title {
    font-size: 14px;
    font-weight: 500;
    color: var(--contentTextColor);
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--border2Color);
  }

  .option-item {
    display: flex;
    align-items: center;
    width: 100%;
    gap: 10px;

    .option-input {
      flex: 1;
    }

    .delete-option-btn {
      color: #f56c6c;
      padding: 0;
      margin-left: 10px;

      &:hover {
        color: #f78989;
      }
    }

    ::v-deep {
      .el-radio {
        margin-right: 0;
      }

      .el-checkbox {
        margin-right: 0;
      }
    }
  }
}

.select-position-dialog {
  min-height: 300px;
  max-height: 500px;
  overflow-y: auto;
}

.score-input-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;

  .score-unit {
    color: var(--contentTextColor);
    font-size: 14px;
  }
}

.footer-actions {
  margin-top: 30px;
  text-align: right;
  padding-top: 20px;
  border-top: 1px solid var(--border2Color);

  .el-button {
    margin-left: 10px;
  }
}
</style>
