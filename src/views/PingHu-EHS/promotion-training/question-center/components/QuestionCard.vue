<template>
  <div class="m-question-card">
    <div class="m-question-card__header">
      <el-checkbox v-model="isChecked" @click.native.stop />
      <span class="u-type-tag">{{ question.questionType }}</span>
      <span class="u-create-time">{{ question.createTime }}</span>
      <el-dropdown
        trigger="click"
        class="m-question-card__more"
        @command="handleCommand"
        @click.native.stop
      >
        <span class="m-question-card__more-btn"><i class="el-icon-more"/></span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="edit">编辑</el-dropdown-item>
          <el-dropdown-item command="copy">复制</el-dropdown-item>
          <el-dropdown-item command="delete" divided>删除</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
    <div class="m-question-card__content">
      <div class="m-question-card__label">题面</div>
      <div class="m-question-card__text">{{ question.questionContent }}</div>
      <div
        v-for="opt in question.options"
        :key="opt.key"
        class="m-question-card__option"
      >
        <span class="u-option-key">{{ opt.key }}.</span>
        <span>{{ opt.text }}</span>
      </div>
      <div class="m-question-card__answer">
        正确答案：{{ question.correctAnswer }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "QuestionCard",
  props: {
    /** 试题数据 */
    question: {
      type: Object,
      required: true
    },
    /** 是否选中 */
    checked: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    isChecked: {
      get() {
        return this.checked;
      },
      set(val) {
        this.$emit("check-change", this.question, val);
      }
    }
  },
  methods: {
    /**
     * 下拉操作
     * @param {string} command - 命令
     */
    handleCommand(command) {
      this.$emit("command", { command, question: this.question });
    }
  }
};
</script>

<style lang="scss" scoped>
.m-question-card {
  margin-bottom: 12px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
  overflow: hidden;

  &__header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 16px;
    background: #fafbfc;
    border-bottom: 1px solid #f0f2f5;
  }

  &__more {
    margin-left: auto;
  }

  &__more-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    cursor: pointer;
    color: #909399;
    border-radius: 4px;

    &:hover {
      background: #f0f2f5;
      color: #409eff;
    }
  }

  &__content {
    padding: 14px 16px 16px;
  }

  &__label {
    margin-bottom: 6px;
    font-size: 12px;
    color: #909399;
  }

  &__text {
    margin-bottom: 12px;
    font-size: 14px;
    color: #303133;
    line-height: 1.6;
  }

  &__option {
    margin-bottom: 6px;
    padding-left: 4px;
    font-size: 13px;
    color: #606266;
    line-height: 1.5;

    .u-option-key {
      margin-right: 6px;
      font-weight: 500;
      color: #409eff;
    }
  }

  &__answer {
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px dashed #ebeef5;
    font-size: 13px;
    color: #67c23a;
    font-weight: 500;
  }

  .u-type-tag {
    padding: 2px 8px;
    font-size: 12px;
    color: #409eff;
    background: #ecf5ff;
    border-radius: 2px;
  }

  .u-create-time {
    font-size: 12px;
    color: #909399;
  }
}
</style>
