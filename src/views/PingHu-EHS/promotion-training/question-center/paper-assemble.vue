<template>
  <page-card
    title="手动组卷"
    border
    :go-back="handleGoBack"
    class="paper-assemble-page"
  >
    <el-form
      ref="assembleForm"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      size="small"
      class="m-base-form"
    >
      <el-form-item label="试卷名称" prop="paperName">
        <el-input
          v-model="formData.paperName"
          placeholder="请输入试卷名称"
          maxlength="100"
          show-word-limit
          clearable
          style="max-width: 480px"
        />
      </el-form-item>
      <el-form-item label="适用培训类型" prop="trainingType">
        <el-select
          v-model="formData.trainingType"
          placeholder="请选择"
          style="width: 240px"
        >
          <el-option
            v-for="item in trainingTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
    </el-form>

    <div class="m-assemble-layout">
      <!-- 选题区 -->
      <div class="m-pick-panel">
        <div class="m-pick-panel__head">从题库选题</div>
        <div class="m-bank-tabs">
          <button
            v-for="tab in bankTabs"
            :key="tab.key"
            type="button"
            class="m-bank-tabs__item"
            :class="{ 'is-active': activeBankTab === tab.key }"
            @click="activeBankTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>
        <el-input
          v-model="questionKeyword"
          placeholder="搜索题面关键词"
          clearable
          prefix-icon="el-icon-search"
          size="small"
          class="m-pick-search"
          @keyup.enter.native="filterPickList"
        />
        <div v-loading="pickLoading" class="m-pick-list">
          <div v-for="item in cpPickList" :key="item.id" class="m-pick-item">
            <div class="m-pick-item__head">
              <el-tag size="mini" effect="plain">{{
                item.questionType
              }}</el-tag>
              <el-button
                type="text"
                size="mini"
                :disabled="isQuestionAdded(item.id)"
                @click="handleAddQuestion(item)"
              >
                {{ isQuestionAdded(item.id) ? "已添加" : "添加" }}
              </el-button>
            </div>
            <p class="m-pick-item__text">{{ item.questionContent }}</p>
          </div>
          <el-empty
            v-if="!cpPickList.length"
            description="暂无试题"
            :image-size="60"
          />
        </div>
      </div>

      <!-- 已选试题 -->
      <div class="m-selected-panel">
        <div class="m-selected-panel__head">
          <span
            >已选试题（{{ selectedQuestions.length }} 题，总分
            {{ cpTotalScore }} 分）</span
          >
        </div>
        <el-table
          :data="selectedQuestions"
          border
          size="small"
          stripe
          class="m-selected-table"
        >
          <el-table-column
            prop="sortOrder"
            label="序号"
            width="55"
            align="center"
          />
          <el-table-column
            prop="questionType"
            label="题型"
            width="80"
            align="center"
          />
          <el-table-column
            prop="questionContent"
            label="题面"
            min-width="200"
            show-overflow-tooltip
          />
          <el-table-column label="分值" width="100" align="center">
            <template slot-scope="scope">
              <el-input-number
                v-model="scope.row.score"
                :min="1"
                :max="100"
                :step="5"
                size="mini"
                controls-position="right"
                @change="handleScoreChange"
              />
            </template>
          </el-table-column>
          <el-table-column label="排序" width="100" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                icon="el-icon-top"
                :disabled="scope.$index === 0"
                @click="handleMoveUp(scope.$index)"
              />
              <el-button
                type="text"
                icon="el-icon-bottom"
                :disabled="scope.$index === selectedQuestions.length - 1"
                @click="handleMoveDown(scope.$index)"
              />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="70" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                size="small"
                class="u-danger-text"
                @click="handleRemove(scope.$index)"
              >
                移除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-empty
          v-if="!selectedQuestions.length"
          description="请从左侧题库添加试题"
          :image-size="80"
        />
      </div>
    </div>

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >保存试卷</el-button
      >
    </div>
  </page-card>
</template>

<script>
import { loadQuestionList } from "./mock/question-center-mock";
import {
  TRAINING_TYPE_OPTIONS,
  ASSEMBLY_METHOD_MANUAL,
  loadPaperList,
  savePaperList,
  calcPaperTotalScore,
  formatNowTime
} from "./mock/my-paper-mock";

export default {
  name: "PhEhsPtPaperAssemble",
  data() {
    return {
      submitLoading: false,
      pickLoading: false,
      trainingTypeOptions: TRAINING_TYPE_OPTIONS,
      bankTabs: [
        { key: "group", label: "集团公共题库" },
        { key: "unit", label: "单位题库" }
      ],
      activeBankTab: "group",
      allQuestions: [],
      questionKeyword: "",
      selectedQuestions: [],
      formData: {
        paperName: "",
        trainingType: "法律法规"
      },
      formRules: {
        paperName: [
          { required: true, message: "请输入试卷名称", trigger: "blur" }
        ],
        trainingType: [
          { required: true, message: "请选择适用培训类型", trigger: "change" }
        ]
      }
    };
  },
  computed: {
    cpPickList() {
      const kw = (this.questionKeyword || "").trim().toLowerCase();
      return this.allQuestions.filter(q => {
        if (q.bankType !== this.activeBankTab) {
          return false;
        }
        return (
          !kw ||
          String(q.questionContent || "")
            .toLowerCase()
            .includes(kw)
        );
      });
    },
    cpTotalScore() {
      return calcPaperTotalScore(this.selectedQuestions);
    }
  },
  mounted() {
    this.allQuestions = loadQuestionList();
  },
  methods: {
    /**
     * 是否已添加
     */
    isQuestionAdded(questionId) {
      return this.selectedQuestions.some(q => q.questionId === questionId);
    },
    /**
     * 筛选选题列表
     */
    filterPickList() {
      // computed 自动更新
    },
    /**
     * 添加试题
     */
    handleAddQuestion(question) {
      if (this.isQuestionAdded(question.id)) {
        return;
      }
      this.selectedQuestions.push({
        questionId: question.id,
        questionType: question.questionType,
        questionContent: question.questionContent,
        score: 10,
        sortOrder: this.selectedQuestions.length + 1
      });
      this.syncSortOrder();
    },
    /**
     * 同步序号
     */
    syncSortOrder() {
      this.selectedQuestions.forEach((item, index) => {
        item.sortOrder = index + 1;
      });
    },
    /**
     * 上移
     */
    handleMoveUp(index) {
      if (index <= 0) {
        return;
      }
      const list = [...this.selectedQuestions];
      const temp = list[index];
      list[index] = list[index - 1];
      list[index - 1] = temp;
      this.selectedQuestions = list;
      this.syncSortOrder();
    },
    /**
     * 下移
     */
    handleMoveDown(index) {
      if (index >= this.selectedQuestions.length - 1) {
        return;
      }
      const list = [...this.selectedQuestions];
      const temp = list[index];
      list[index] = list[index + 1];
      list[index + 1] = temp;
      this.selectedQuestions = list;
      this.syncSortOrder();
    },
    /**
     * 移除试题
     */
    handleRemove(index) {
      this.selectedQuestions.splice(index, 1);
      this.syncSortOrder();
    },
    /**
     * 分值变更
     */
    handleScoreChange() {
      this.selectedQuestions = [...this.selectedQuestions];
    },
    /**
     * 保存试卷
     */
    handleSubmit() {
      this.$refs.assembleForm.validate(valid => {
        if (!valid) {
          return;
        }
        if (!this.selectedQuestions.length) {
          this.$message.warning("请至少添加一道试题");
          return;
        }
        this.submitLoading = true;
        const list = loadPaperList();
        const record = {
          id: `paper-${Date.now()}`,
          paperName: this.formData.paperName.trim(),
          trainingType: this.formData.trainingType,
          assemblyMethod: ASSEMBLY_METHOD_MANUAL,
          createTime: formatNowTime(),
          questionCount: this.selectedQuestions.length,
          totalScore: this.cpTotalScore,
          questions: this.selectedQuestions.map((q, index) => ({
            questionId: q.questionId,
            score: q.score,
            sortOrder: index + 1
          }))
        };
        list.unshift(record);
        savePaperList(list);
        setTimeout(() => {
          this.submitLoading = false;
          this.$message.success("试卷保存成功");
          this.handleGoBack();
        }, 400);
      });
    },
    /**
     * 返回我的试卷
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsPtQuestionCenter",
        query: { bankType: "paper" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.paper-assemble-page {
  .m-base-form {
    max-width: 900px;
    margin-bottom: 16px;
    padding: 16px 20px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;
  }

  .m-assemble-layout {
    display: flex;
    gap: 16px;
    min-height: 480px;
  }

  .m-pick-panel {
    flex-shrink: 0;
    width: 360px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background: #fff;
    display: flex;
    flex-direction: column;

    &__head {
      padding: 12px 14px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      background: #f5f7fa;
      border-bottom: 1px solid #ebeef5;
    }
  }

  .m-bank-tabs {
    display: flex;
    border-bottom: 1px solid #ebeef5;

    &__item {
      flex: 1;
      height: 36px;
      border: none;
      cursor: pointer;
      font-size: 13px;
      color: #606266;
      background: #fafbfc;

      &.is-active {
        color: #409eff;
        font-weight: 500;
        background: #fff;
        border-bottom: 2px solid #409eff;
      }
    }
  }

  .m-pick-search {
    margin: 10px 12px;
    width: calc(100% - 24px);
  }

  .m-pick-list {
    flex: 1;
    overflow-y: auto;
    padding: 0 12px 12px;
    max-height: 420px;
  }

  .m-pick-item {
    padding: 10px 12px;
    margin-bottom: 8px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background: #fafbfc;

    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }

    &__text {
      margin: 0;
      font-size: 13px;
      color: #606266;
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }

  .m-selected-panel {
    flex: 1;
    min-width: 0;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    padding: 12px;
    background: #fff;

    &__head {
      margin-bottom: 12px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
    }
  }

  .m-selected-table {
    width: 100%;
  }

  .m-form-footer {
    margin-top: 20px;
    padding-top: 16px;
    text-align: center;
    border-top: 1px solid #ebeef5;
  }

  .u-danger-text {
    color: #f56c6c !important;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
