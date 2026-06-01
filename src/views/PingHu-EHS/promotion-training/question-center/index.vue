<template>
  <page-card border class="question-center-page">
    <div class="m-top-bar">
      <div class="m-breadcrumb">
        <span class="m-breadcrumb__parent">资源管理</span>
        <span class="m-breadcrumb__sep">/</span>
        <span class="m-breadcrumb__current">试题库</span>
      </div>
      <div class="m-top-actions">
        <template v-if="activeBankTab === 'paper'">
          <el-button
            type="primary"
            size="small"
            icon="el-icon-plus"
            @click="handleManualAssemble"
          >
            手动组卷
          </el-button>
        </template>
        <template v-else>
          <el-button
            size="small"
            :disabled="!selectedIds.length"
            @click="handleBatchDelete"
          >
            批量删除
          </el-button>
          <el-button type="primary" plain size="small" @click="handleImport"
            >导入试题</el-button
          >
          <el-button
            type="primary"
            size="small"
            icon="el-icon-plus"
            @click="handleCreate"
          >
            创建试题
          </el-button>
        </template>
      </div>
    </div>

    <div class="m-bank-tab-bar">
      <button
        v-for="tab in bankTabList"
        :key="tab.key"
        type="button"
        class="m-bank-tab-bar__item"
        :class="{ 'is-active': activeBankTab === tab.key }"
        @click="handleBankTabChange(tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <my-paper-list v-if="activeBankTab === 'paper'" ref="myPaperList" />

    <div v-else class="m-main-layout">
      <!-- 左侧试题目录 -->
      <div class="m-catalog-panel">
        <div class="m-catalog-panel__header">
          <i class="el-icon-folder-opened" />
          <span>试题目录</span>
        </div>
        <space-tree
          :data="catalogTree"
          :filter="true"
          search-text="请输入目录名称"
          :default-expand-all="true"
          :set-default-key="activeCategoryId"
          node-key="id"
          :props="treeProps"
          class="m-catalog-tree"
          @node-click="handleCategoryClick"
        />
      </div>

      <!-- 右侧试题列表 -->
      <div v-loading="listLoading" class="m-question-panel">
        <div class="m-dir-header">
          当前目录：{{ cpCurrentDirLabel }}（{{ filteredList.length }}题）
        </div>

        <div class="m-filter-bar">
          <el-checkbox
            v-model="selectAllPage"
            :indeterminate="cpSelectIndeterminate"
            @change="handleSelectAllPage"
          >
            本页全选
          </el-checkbox>
          <span class="u-filter-label">题型</span>
          <el-select
            v-model="searchForm.questionType"
            placeholder="请选择"
            clearable
            class="f-type-select"
            @change="handleSearch"
          >
            <el-option
              v-for="item in questionTypeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <span class="u-filter-label">题面</span>
          <el-input
            v-model="searchForm.keyword"
            placeholder="请输入试题名称关键词"
            clearable
            prefix-icon="el-icon-search"
            class="f-keyword-input"
            @keyup.enter.native="handleSearch"
          />
          <el-button type="primary" size="small" @click="handleSearch"
            >搜索</el-button
          >
        </div>

        <div v-if="displayList.length" class="m-question-list">
          <question-card
            v-for="item in displayList"
            :key="item.id"
            :question="item"
            :checked="selectedIds.includes(item.id)"
            @check-change="handleQuestionCheck"
            @command="handleQuestionCommand"
          />
        </div>
        <div v-else class="m-empty">暂无试题数据</div>

        <div v-if="filteredList.length" class="m-pagination">
          <el-pagination
            background
            layout="total, sizes, prev, pager, next, jumper"
            :total="filteredList.length"
            :current-page.sync="pageProps.currentPage"
            :page-size.sync="pageProps.pageSize"
            :page-sizes="[10, 20, 50]"
            @current-change="handlePageChange"
            @size-change="handleSizeChange"
          />
        </div>
      </div>
    </div>

    <import-question-dialog
      ref="importQuestionDialog"
      @success="handleImportSuccess"
    />
  </page-card>
</template>

<script>
import QuestionCard from "./components/QuestionCard.vue";
import ImportQuestionDialog from "./components/ImportQuestionDialog.vue";
import MyPaperList from "./components/MyPaperList.vue";
import {
  QUESTION_BANK_TAB_LIST,
  QUESTION_TYPE_OPTIONS,
  QUESTION_CATALOG_TREE,
  loadQuestionList,
  saveQuestionList,
  findCategoryLabel,
  collectCategoryIds
} from "./mock/question-center-mock";
import { buildImportedQuestions } from "./mock/question-import-mock";

export default {
  name: "PhEhsPtQuestionCenter",
  components: { QuestionCard, ImportQuestionDialog, MyPaperList },
  data() {
    return {
      activeBankTab: "group",
      activeCategoryId: "dir-safety-env",
      bankTabList: QUESTION_BANK_TAB_LIST,
      questionTypeOptions: QUESTION_TYPE_OPTIONS,
      catalogTree: QUESTION_CATALOG_TREE,
      treeProps: { label: "label", children: "children" },
      allData: [],
      displayList: [],
      listLoading: false,
      selectedIds: [],
      selectAllPage: false,
      searchForm: {
        questionType: "",
        keyword: ""
      },
      pageProps: {
        currentPage: 1,
        pageSize: 20
      }
    };
  },
  computed: {
    cpCurrentDirLabel() {
      return findCategoryLabel(this.activeCategoryId) || "全部";
    },
    filteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const qType = this.searchForm.questionType;
      const categoryIds = collectCategoryIds(this.activeCategoryId);
      return this.allData.filter(row => {
        if (row.bankType !== this.activeBankTab) {
          return false;
        }
        if (!categoryIds.includes(row.categoryId)) {
          return false;
        }
        const matchKw =
          !kw ||
          String(row.questionContent || "")
            .toLowerCase()
            .includes(kw);
        const matchType = !qType || row.questionType === qType;
        return matchKw && matchType;
      });
    },
    cpSelectIndeterminate() {
      const pageIds = this.displayList.map(q => q.id);
      const selectedOnPage = pageIds.filter(id =>
        this.selectedIds.includes(id)
      );
      return (
        selectedOnPage.length > 0 && selectedOnPage.length < pageIds.length
      );
    }
  },
  mounted() {
    this.restoreRouteContext();
    if (this.activeBankTab === "paper") {
      this.$nextTick(() => {
        this.refreshPaperList();
      });
    } else {
      this.initList();
    }
  },
  activated() {
    this.restoreRouteContext();
    if (this.activeBankTab === "paper") {
      this.refreshPaperList();
    } else {
      this.initList();
    }
  },
  methods: {
    /**
     * 初始化列表
     */
    initList() {
      this.allData = loadQuestionList();
      this.refreshDisplayList();
    },
    /**
     * 恢复路由上下文
     */
    restoreRouteContext() {
      const { bankType, categoryId } = this.$route.query;
      if (bankType && this.bankTabList.some(t => t.key === bankType)) {
        this.activeBankTab = bankType;
      }
      if (categoryId) {
        this.activeCategoryId = categoryId;
      }
    },
    /**
     * 刷新分页列表
     */
    refreshDisplayList() {
      this.listLoading = true;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.displayList = this.filteredList.slice(
        start,
        start + this.pageProps.pageSize
      );
      this.syncSelectAllPage();
      this.$nextTick(() => {
        this.listLoading = false;
      });
    },
    /**
     * 同步本页全选状态
     */
    syncSelectAllPage() {
      const pageIds = this.displayList.map(q => q.id);
      if (!pageIds.length) {
        this.selectAllPage = false;
        return;
      }
      this.selectAllPage = pageIds.every(id => this.selectedIds.includes(id));
    },
    /**
     * 查询
     */
    handleSearch() {
      this.pageProps.currentPage = 1;
      this.refreshDisplayList();
    },
    handlePageChange() {
      this.refreshDisplayList();
    },
    handleSizeChange() {
      this.pageProps.currentPage = 1;
      this.refreshDisplayList();
    },
    /**
     * 切换题库类型
     */
    handleBankTabChange(key) {
      if (this.activeBankTab === key) {
        return;
      }
      this.activeBankTab = key;
      this.selectedIds = [];
      this.pageProps.currentPage = 1;
      if (key === "paper") {
        this.$nextTick(() => {
          this.refreshPaperList();
        });
      } else {
        this.refreshDisplayList();
      }
    },
    /**
     * 刷新我的试卷列表
     */
    refreshPaperList() {
      if (this.$refs.myPaperList) {
        this.$refs.myPaperList.refreshList();
      }
    },
    /**
     * 手动组卷
     */
    handleManualAssemble() {
      this.$router.push({ name: "PingHuEhsPtPaperAssemble" });
    },
    /**
     * 目录点击
     */
    handleCategoryClick(data) {
      if (!data || !data.id) {
        return;
      }
      this.activeCategoryId = data.id;
      this.pageProps.currentPage = 1;
      this.refreshDisplayList();
    },
    /**
     * 本页全选
     */
    handleSelectAllPage(val) {
      const pageIds = this.displayList.map(q => q.id);
      if (val) {
        pageIds.forEach(id => {
          if (!this.selectedIds.includes(id)) {
            this.selectedIds.push(id);
          }
        });
      } else {
        this.selectedIds = this.selectedIds.filter(id => !pageIds.includes(id));
      }
    },
    /**
     * 单题勾选
     */
    handleQuestionCheck(question, checked) {
      if (checked) {
        if (!this.selectedIds.includes(question.id)) {
          this.selectedIds.push(question.id);
        }
      } else {
        this.selectedIds = this.selectedIds.filter(id => id !== question.id);
      }
      this.syncSelectAllPage();
    },
    /**
     * 试题卡片操作
     */
    handleQuestionCommand({ command, question }) {
      if (command === "edit") {
        this.$router.push({
          name: "PingHuEhsPtQuestionCreate",
          query: {
            id: question.id,
            bankType: question.bankType,
            categoryId: question.categoryId
          }
        });
      } else if (command === "copy") {
        this.$message.info(`复制试题，功能待开发`);
      } else if (command === "delete") {
        this.handleDeleteOne(question);
      }
    },
    /**
     * 打开导入试题弹窗
     */
    handleImport() {
      if (this.activeBankTab === "paper") {
        this.$message.warning("请切换至集团公共题库或单位题库后导入试题");
        return;
      }
      const bankTab = this.bankTabList.find(t => t.key === this.activeBankTab);
      this.$refs.importQuestionDialog.open({
        bankType: this.activeBankTab,
        categoryId: this.activeCategoryId,
        bankTypeLabel: bankTab ? bankTab.label : "",
        categoryLabel: this.cpCurrentDirLabel
      });
    },
    /**
     * 导入成功回调
     * @param {Object} payload - 导入结果
     */
    handleImportSuccess(payload) {
      const { rows = [], importMode, context } = payload || {};
      if (!rows.length) {
        return;
      }
      const imported = buildImportedQuestions(rows, context);
      if (importMode === "cover") {
        imported.forEach(item => {
          const idx = this.allData.findIndex(
            row =>
              row.bankType === item.bankType &&
              row.categoryId === item.categoryId &&
              row.questionContent === item.questionContent
          );
          if (idx > -1) {
            this.allData.splice(idx, 1, {
              ...this.allData[idx],
              ...item,
              id: this.allData[idx].id
            });
          } else {
            this.allData.unshift(item);
          }
        });
      } else {
        const existContents = new Set(
          this.allData
            .filter(
              row =>
                row.bankType === context.bankType &&
                row.categoryId === context.categoryId
            )
            .map(row => row.questionContent)
        );
        imported.forEach(item => {
          if (!existContents.has(item.questionContent)) {
            this.allData.unshift(item);
            existContents.add(item.questionContent);
          }
        });
      }
      saveQuestionList(this.allData);
      this.pageProps.currentPage = 1;
      this.refreshDisplayList();
    },
    /**
     * 创建试题
     */
    handleCreate() {
      if (this.activeBankTab === "paper") {
        this.$message.warning("请切换至集团公共题库或单位题库后创建试题");
        return;
      }
      this.$router.push({
        name: "PingHuEhsPtQuestionCreate",
        query: {
          bankType: this.activeBankTab,
          categoryId: this.activeCategoryId
        }
      });
    },
    /**
     * 批量删除
     */
    handleBatchDelete() {
      if (!this.selectedIds.length) {
        return;
      }
      this.$confirm(
        `确认删除所选 ${this.selectedIds.length} 道试题？`,
        "提示",
        { type: "warning" }
      )
        .then(() => {
          this.allData = this.allData.filter(
            item => !this.selectedIds.includes(item.id)
          );
          saveQuestionList(this.allData);
          this.selectedIds = [];
          this.refreshDisplayList();
          this.$message.success("删除成功");
        })
        .catch(() => {});
    },
    /**
     * 删除单题
     */
    handleDeleteOne(question) {
      this.$confirm("确认删除该试题？", "提示", { type: "warning" })
        .then(() => {
          this.allData = this.allData.filter(item => item.id !== question.id);
          saveQuestionList(this.allData);
          this.selectedIds = this.selectedIds.filter(id => id !== question.id);
          this.refreshDisplayList();
          this.$message.success("删除成功");
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.question-center-page {
  ::v-deep .page-card__content {
    padding-top: 12px;
  }

  .m-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  .m-breadcrumb {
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

  .m-top-actions {
    display: flex;
    gap: 8px;
  }

  .m-bank-tab-bar {
    display: flex;
    margin-bottom: 16px;
    border-radius: 4px;
    overflow: hidden;

    &__item {
      flex: 1;
      max-width: 160px;
      height: 40px;
      border: none;
      cursor: pointer;
      font-size: 14px;
      color: #606266;
      background: #e8eef5;
      transition: all 0.2s;

      &:not(:last-child) {
        border-right: 1px solid #dce4ed;
      }

      &.is-active {
        color: #fff;
        font-weight: 500;
        background: #409eff;
      }
    }
  }

  .m-main-layout {
    display: flex;
    gap: 16px;
    min-height: 520px;
  }

  .m-catalog-panel {
    flex-shrink: 0;
    width: 240px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background: #fafbfc;
    overflow: hidden;

    &__header {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 12px 14px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      background: #f5f7fa;
      border-bottom: 1px solid #ebeef5;

      i {
        color: #e6a23c;
        font-size: 16px;
      }
    }
  }

  .m-catalog-tree {
    padding: 8px;
    max-height: 600px;
    overflow-y: auto;
  }

  .m-question-panel {
    flex: 1;
    min-width: 0;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    padding: 12px 16px;
    background: #fff;
  }

  .m-dir-header {
    margin-bottom: 12px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }

  .m-filter-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
    padding: 12px 14px;
    background: #fafbfc;
    border-radius: 4px;
    border: 1px solid #ebeef5;
  }

  .u-filter-label {
    font-size: 13px;
    color: #606266;
  }

  .f-type-select {
    width: 120px;
  }

  .f-keyword-input {
    width: 220px;
  }

  .m-question-list {
    min-height: 200px;
  }

  .m-empty {
    padding: 60px 0;
    text-align: center;
    color: #909399;
    font-size: 14px;
  }

  .m-pagination {
    margin-top: 16px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
