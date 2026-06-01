<template>
  <page-card
    :title="cpPageTitle"
    border
    :go-back="handleGoBack"
    class="question-create-page"
  >
    <div class="m-breadcrumb">
      <span class="m-breadcrumb__parent">资源管理</span>
      <span class="m-breadcrumb__sep">/</span>
      <span class="m-breadcrumb__parent">试题库</span>
      <span class="m-breadcrumb__sep">/</span>
      <span class="m-breadcrumb__current">{{ cpPageTitle }}</span>
    </div>

    <el-form
      ref="questionForm"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      size="small"
      class="m-question-form"
    >
      <div class="m-form-section">
        <div class="m-form-section__title">基础信息</div>
        <el-form-item label="题库类型" prop="bankType">
          <el-radio-group v-model="formData.bankType" :disabled="!!editId">
            <el-radio
              v-for="item in cpBankTypeOptions"
              :key="item.key"
              :label="item.key"
            >
              {{ item.label }}
            </el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="所属目录" prop="categoryId">
          <el-select
            v-model="formData.categoryId"
            placeholder="请选择试题目录"
            filterable
            style="width: 100%"
          >
            <el-option
              v-for="item in categoryOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="题型" prop="questionType">
          <el-radio-group
            v-model="formData.questionType"
            @change="handleTypeChange"
          >
            <el-radio
              v-for="item in questionTypeOptions"
              :key="item.value"
              :label="item.value"
            >
              {{ item.label }}
            </el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="难度" prop="difficulty">
          <el-radio-group v-model="formData.difficulty">
            <el-radio
              v-for="item in difficultyOptions"
              :key="item.value"
              :label="item.value"
            >
              {{ item.label }}
            </el-radio>
          </el-radio-group>
        </el-form-item>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">题目内容</div>
        <el-form-item label="题面" prop="questionContent">
          <el-input
            v-model="formData.questionContent"
            type="textarea"
            :rows="4"
            placeholder="请输入题目内容"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>

        <template v-if="cpShowOptions">
          <el-form-item label="选项配置" required>
            <div class="m-options-list">
              <div
                v-for="(opt, index) in formData.options"
                :key="opt.key"
                class="m-options-list__row"
              >
                <span class="u-option-key">{{ opt.key }}.</span>
                <el-input
                  v-model="opt.text"
                  :placeholder="`请输入选项${opt.key}内容`"
                  maxlength="200"
                  class="m-options-list__input"
                />
                <el-button
                  v-if="cpCanRemoveOption"
                  type="text"
                  icon="el-icon-delete"
                  class="u-danger-text"
                  @click="handleRemoveOption(index)"
                />
              </div>
              <el-button
                v-if="cpCanAddOption"
                type="text"
                icon="el-icon-plus"
                @click="handleAddOption"
              >
                添加选项
              </el-button>
            </div>
          </el-form-item>
        </template>

        <el-form-item :label="cpAnswerLabel" prop="correctAnswer">
          <el-radio-group
            v-if="
              formData.questionType === '单选题' ||
                formData.questionType === '判断题'
            "
            v-model="formData.correctAnswer"
          >
            <el-radio
              v-for="opt in formData.options"
              :key="opt.key"
              :label="opt.key"
            >
              {{ opt.key }}. {{ opt.text || "（未填写）" }}
            </el-radio>
          </el-radio-group>
          <el-checkbox-group
            v-else-if="formData.questionType === '多选题'"
            v-model="correctAnswerList"
          >
            <el-checkbox
              v-for="opt in formData.options"
              :key="opt.key"
              :label="opt.key"
            >
              {{ opt.key }}. {{ opt.text || "（未填写）" }}
            </el-checkbox>
          </el-checkbox-group>
          <el-input
            v-else
            v-model="formData.correctAnswer"
            placeholder="请输入正确答案，多个空用 | 分隔"
            maxlength="200"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item label="答案解析" prop="analysis">
          <el-input
            v-model="formData.analysis"
            type="textarea"
            :rows="3"
            placeholder="选填，可填写答案解析说明"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
      </div>
    </el-form>

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
        {{ editId ? "保存" : "确认创建" }}
      </el-button>
    </div>
  </page-card>
</template>

<script>
import {
  QUESTION_BANK_TAB_LIST,
  QUESTION_CATALOG_TREE,
  QUESTION_TYPE_FORM_OPTIONS,
  QUESTION_DIFFICULTY_OPTIONS,
  JUDGE_OPTIONS,
  loadQuestionList,
  saveQuestionList,
  flattenCatalogOptions,
  createDefaultOptions
} from "./mock/question-center-mock";

const DEFAULT_FORM = () => ({
  bankType: "group",
  categoryId: "",
  questionType: "单选题",
  difficulty: "中等",
  questionContent: "",
  options: createDefaultOptions(4),
  correctAnswer: "",
  analysis: ""
});

export default {
  name: "PhEhsPtQuestionCreate",
  data() {
    return {
      editId: "",
      submitLoading: false,
      bankTabList: QUESTION_BANK_TAB_LIST,
      questionTypeOptions: QUESTION_TYPE_FORM_OPTIONS,
      difficultyOptions: QUESTION_DIFFICULTY_OPTIONS,
      categoryOptions: flattenCatalogOptions(QUESTION_CATALOG_TREE),
      formData: DEFAULT_FORM(),
      correctAnswerList: [],
      formRules: {
        bankType: [
          { required: true, message: "请选择题库类型", trigger: "change" }
        ],
        categoryId: [
          { required: true, message: "请选择所属目录", trigger: "change" }
        ],
        questionType: [
          { required: true, message: "请选择题型", trigger: "change" }
        ],
        difficulty: [
          { required: true, message: "请选择难度", trigger: "change" }
        ],
        questionContent: [
          { required: true, message: "请输入题面", trigger: "blur" }
        ],
        correctAnswer: [
          {
            validator: (r, v, cb) => this.validateCorrectAnswer(cb),
            trigger: "change"
          }
        ]
      }
    };
  },
  computed: {
    cpPageTitle() {
      return this.editId ? "编辑试题" : "创建试题";
    },
    cpBankTypeOptions() {
      return this.bankTabList.filter(item => item.key !== "paper");
    },
    cpShowOptions() {
      return this.formData.questionType !== "填空题";
    },
    cpCanAddOption() {
      return (
        ["单选题", "多选题"].includes(this.formData.questionType) &&
        this.formData.options.length < 6
      );
    },
    cpCanRemoveOption() {
      return (
        ["单选题", "多选题"].includes(this.formData.questionType) &&
        this.formData.options.length > 2
      );
    },
    cpAnswerLabel() {
      return this.formData.questionType === "填空题" ? "参考答案" : "正确答案";
    }
  },
  watch: {
    correctAnswerList(val) {
      this.formData.correctAnswer = [...val].sort().join("");
    }
  },
  mounted() {
    this.initFromRoute();
    this.editId = this.$route.query.id || "";
    if (this.editId) {
      this.loadEditData();
    }
  },
  methods: {
    /**
     * 从路由初始化
     */
    initFromRoute() {
      const { bankType, categoryId } = this.$route.query;
      if (bankType && bankType !== "paper") {
        this.formData.bankType = bankType;
      }
      if (categoryId) {
        this.formData.categoryId = categoryId;
      }
    },
    /**
     * 加载编辑数据
     */
    loadEditData() {
      const list = loadQuestionList();
      const row = list.find(item => item.id === this.editId);
      if (!row) {
        this.$message.warning("未找到该试题");
        return;
      }
      this.formData = {
        bankType: row.bankType || "group",
        categoryId: row.categoryId || "",
        questionType: row.questionType || "单选题",
        difficulty: row.difficulty || "中等",
        questionContent: row.questionContent || "",
        options: row.options
          ? row.options.map(o => ({ ...o }))
          : createDefaultOptions(4),
        correctAnswer: row.correctAnswer || "",
        analysis: row.analysis || ""
      };
      if (row.questionType === "多选题") {
        this.correctAnswerList = (row.correctAnswer || "")
          .split("")
          .filter(Boolean);
      }
    },
    /**
     * 题型切换
     */
    handleTypeChange(type) {
      if (type === "判断题") {
        this.formData.options = JUDGE_OPTIONS.map(o => ({ ...o }));
        this.formData.correctAnswer = "";
        this.correctAnswerList = [];
        return;
      }
      if (type === "填空题") {
        this.formData.options = [];
        this.formData.correctAnswer = "";
        this.correctAnswerList = [];
        return;
      }
      if (!this.formData.options.length) {
        this.formData.options = createDefaultOptions(type === "单选题" ? 4 : 4);
      }
      this.formData.correctAnswer = "";
      this.correctAnswerList = [];
    },
    /**
     * 添加选项
     */
    handleAddOption() {
      const keys = ["A", "B", "C", "D", "E", "F"];
      const used = this.formData.options.map(o => o.key);
      const next = keys.find(k => !used.includes(k));
      if (next) {
        this.formData.options.push({ key: next, text: "" });
      }
    },
    /**
     * 删除选项
     * @param {number} index - 索引
     */
    handleRemoveOption(index) {
      const removed = this.formData.options[index];
      this.formData.options.splice(index, 1);
      if (this.formData.correctAnswer === removed.key) {
        this.formData.correctAnswer = "";
      }
      this.correctAnswerList = this.correctAnswerList.filter(
        k => k !== removed.key
      );
    },
    /**
     * 校验正确答案
     */
    validateCorrectAnswer(callback) {
      if (this.formData.questionType === "多选题") {
        if (!this.correctAnswerList.length) {
          callback(new Error("请选择正确答案"));
          return;
        }
      } else if (!(this.formData.correctAnswer || "").trim()) {
        callback(new Error("请设置正确答案"));
        return;
      }
      if (this.cpShowOptions) {
        const emptyOpt = this.formData.options.find(
          o => !(o.text || "").trim()
        );
        if (emptyOpt) {
          callback(new Error("请完善所有选项内容"));
          return;
        }
      }
      callback();
    },
    /**
     * 格式化当前时间
     */
    formatNowTime() {
      const d = new Date();
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const h = String(d.getHours()).padStart(2, "0");
      const min = String(d.getMinutes()).padStart(2, "0");
      const s = String(d.getSeconds()).padStart(2, "0");
      return `${y}-${m}-${day} ${h}:${min}:${s}`;
    },
    /**
     * 提交表单
     */
    handleSubmit() {
      if (this.formData.questionType === "多选题") {
        this.formData.correctAnswer = [...this.correctAnswerList]
          .sort()
          .join("");
      }
      this.$refs.questionForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.submitLoading = true;
        const list = loadQuestionList().map(item => ({ ...item }));
        const record = {
          id: this.editId || `q-${Date.now()}`,
          bankType: this.formData.bankType,
          categoryId: this.formData.categoryId,
          questionType: this.formData.questionType,
          difficulty: this.formData.difficulty,
          questionContent: this.formData.questionContent,
          options: this.cpShowOptions
            ? this.formData.options.map(o => ({
                key: o.key,
                text: o.text.trim()
              }))
            : [],
          correctAnswer: this.formData.correctAnswer,
          analysis: this.formData.analysis,
          createTime: this.editId
            ? (list.find(i => i.id === this.editId) || {}).createTime
            : this.formatNowTime()
        };
        if (this.editId) {
          const idx = list.findIndex(item => item.id === this.editId);
          if (idx > -1) {
            list.splice(idx, 1, record);
          }
        } else {
          list.unshift(record);
        }
        saveQuestionList(list);
        setTimeout(() => {
          this.submitLoading = false;
          this.$message.success(this.editId ? "保存成功" : "试题创建成功");
          this.handleGoBack();
        }, 400);
      });
    },
    /**
     * 返回试题中心
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsPtQuestionCenter",
        query: {
          bankType: this.formData.bankType,
          categoryId: this.formData.categoryId
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.question-create-page {
  .m-breadcrumb {
    margin-bottom: 16px;
    font-size: 13px;
    line-height: 20px;

    &__parent {
      color: #606266;
    }

    &__sep {
      margin: 0 6px;
      color: #c0c4cc;
    }

    &__current {
      color: #303133;
      font-weight: 500;
    }
  }

  .m-question-form {
    max-width: 900px;
    margin: 0 auto;
  }

  .m-form-section {
    margin-bottom: 24px;
    padding: 16px 20px 4px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &__title {
      margin-bottom: 16px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      border-left: 3px solid #409eff;
    }
  }

  .m-options-list {
    width: 100%;

    &__row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }

    &__input {
      flex: 1;
    }
  }

  .u-option-key {
    flex-shrink: 0;
    width: 24px;
    font-weight: 600;
    color: #409eff;
  }

  .u-danger-text {
    color: #f56c6c !important;
  }

  .m-form-footer {
    max-width: 900px;
    margin: 24px auto 0;
    padding-top: 16px;
    text-align: center;
    border-top: 1px solid #ebeef5;
  }
}
</style>
