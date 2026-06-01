<template>
  <div class="mobile-my-todo-page">
    <div class="m-page-top">
      <header class="m-app-header">
        <button type="button" class="m-app-header__back" @click="handleGoBack">
          <i class="el-icon-arrow-left" />
        </button>
        <h1 class="m-app-header__title">我的待办</h1>
        <div class="m-app-header__right" />
      </header>

      <div ref="tabBar" class="m-tab-bar">
        <button
          v-for="tab in tabList"
          :key="tab.key"
          type="button"
          class="m-tab-bar__item"
          :class="{ 'is-active': activeTab === tab.key }"
          @click="handleTabChange(tab.key)"
        >
          <span class="m-tab-bar__text">{{ tab.label }}</span>
          <span class="m-tab-bar__count">({{ tabCounts[tab.key] || 0 }})</span>
        </button>
      </div>

      <div class="m-search-panel">
        <div class="m-filter-row">
          <span class="m-filter-row__label">作业类型</span>
          <el-select
            v-model="searchForm.workType"
            placeholder="全部类型"
            clearable
            size="small"
            class="m-filter-row__select"
            @change="handleSearch"
          >
            <el-option
              v-for="item in workTypeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
        <div class="m-search-row">
          <i class="el-icon-search m-search-row__icon" />
          <input
            v-model="searchForm.keyword"
            type="search"
            class="m-search-row__input"
            placeholder="请输入作业内容关键词"
            @keyup.enter="handleSearch"
          />
        </div>
      </div>
    </div>

    <div class="m-app-body">
      <template v-if="displayList.length">
        <div
          v-for="item in displayList"
          :key="item.id"
          class="m-todo-card"
          @click="handleProcess(item)"
        >
          <div class="m-todo-card__head">
            <span class="m-todo-card__no">{{ item.ticketNo }}</span>
            <span
              class="m-todo-card__tag"
              :style="getWorkProgressStyle(item.workProgress)"
            >
              {{ item.workProgress }}
            </span>
          </div>
          <h3 class="m-todo-card__content">{{ item.workContent }}</h3>
          <div class="m-todo-card__row">
            <span class="m-todo-card__label">作业类型/等级：</span>
            <span class="m-todo-card__value">{{
              item.workTypeLevel || "—"
            }}</span>
          </div>
          <div class="m-todo-card__row">
            <span class="m-todo-card__label">作业类型：</span>
            <span class="m-todo-card__value">{{ item.workType }}</span>
          </div>
          <div class="m-todo-card__footer">
            <span class="m-todo-card__time">{{ item.planTime }}</span>
            <button
              type="button"
              class="m-todo-card__btn"
              @click.stop="handleProcess(item)"
            >
              {{ cpActionLabel }}
            </button>
          </div>
        </div>
      </template>

      <div v-else class="m-empty">
        <div class="m-empty__illus">
          <i class="el-icon-document" />
        </div>
        <p class="m-empty__text">暂无待办事项</p>
      </div>
    </div>
  </div>
</template>

<script>
import {
  MOBILE_TODO_TAB_LIST,
  MOBILE_TODO_HANDLE_ROUTE_MAP,
  WORK_TYPE_OPTIONS,
  loadMyTodoList,
  getWorkProgressStyle,
  getTodoActionLabel,
  filterMobileTodoList,
  countTodoByTab
} from "./mock/my-todo-mobile-mock";

export default {
  name: "PhEhsMobileWorkMyTodo",
  data() {
    return {
      activeTab: "riskAssessment",
      tabList: MOBILE_TODO_TAB_LIST,
      workTypeOptions: WORK_TYPE_OPTIONS,
      allData: [],
      displayList: [],
      tabCounts: {},
      searchForm: {
        workType: "",
        keyword: ""
      }
    };
  },
  computed: {
    /**
     * 操作按钮文案
     */
    cpActionLabel() {
      return getTodoActionLabel(this.activeTab);
    }
  },
  mounted() {
    this.loadData();
  },
  activated() {
    this.loadData();
  },
  methods: {
    getWorkProgressStyle,
    /**
     * 加载待办数据
     */
    loadData() {
      this.allData = loadMyTodoList();
      this.tabCounts = countTodoByTab(this.allData);
      this.handleSearch();
    },
    /**
     * 检索待办列表
     */
    handleSearch() {
      this.displayList = filterMobileTodoList(this.allData, {
        tabType: this.activeTab,
        workType: this.searchForm.workType,
        keyword: this.searchForm.keyword
      });
    },
    /**
     * 切换 Tab
     * @param {string} key - Tab key
     */
    handleTabChange(key) {
      this.activeTab = key;
      this.handleSearch();
      this.$nextTick(() => {
        this.scrollActiveTabIntoView();
      });
    },
    /**
     * 将当前 Tab 滚动至可视区域
     */
    scrollActiveTabIntoView() {
      const tabBar = this.$refs.tabBar;
      if (!tabBar) {
        return;
      }
      const activeEl = tabBar.querySelector(".m-tab-bar__item.is-active");
      if (activeEl && typeof activeEl.scrollIntoView === "function") {
        activeEl.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest"
        });
      }
    },
    /**
     * 跳转处理页
     * @param {Object} row - 待办行
     */
    handleProcess(row) {
      const routeName =
        MOBILE_TODO_HANDLE_ROUTE_MAP[row.tabType || this.activeTab];
      if (!routeName) {
        this.$message.warning("暂不支持该待办类型");
        return;
      }
      this.$router.push({
        name: routeName,
        params: { id: String(row.id) }
      });
    },
    /**
     * 返回上一页
     */
    handleGoBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-my-todo-page {
  max-width: 414px;
  min-height: 100vh;
  margin: 0 auto;
  background: #f0f2f5;
  padding-bottom: 24px;
}

.m-page-top {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #fff;
}

.m-app-header {
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  background: #409eff;
  color: #fff;

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;

    i {
      font-size: 20px;
    }
  }

  &__title {
    flex: 1;
    margin: 0;
    padding: 0 40px;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-tab-bar {
  display: flex;
  align-items: stretch;
  height: 44px;
  padding: 0 4px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;

  &__item {
    flex: 1;
    min-width: 0;
    height: 44px;
    margin: 0;
    padding: 0 2px;
    border: none;
    background: transparent;
    font-size: 12px;
    color: #606266;
    cursor: pointer;
    position: relative;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &.is-active {
      color: #409eff;
      font-weight: 600;

      &::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: 0;
        width: 24px;
        height: 3px;
        margin-left: -12px;
        background: #409eff;
        border-radius: 2px;
      }
    }
  }

  &__text,
  &__count {
    display: inline;
  }
}

.m-search-panel {
  padding: 10px 12px 12px;
  background: #fff;
  border-bottom: 1px solid #f0f2f5;
}

.m-filter-row {
  display: flex;
  align-items: center;
  margin-bottom: 10px;

  &__label {
    flex-shrink: 0;
    margin-right: 10px;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  &__select {
    flex: 1;
    min-width: 0;
  }
}

.m-search-row {
  display: flex;
  align-items: center;
  padding: 0 14px;
  height: 36px;
  background: #f5f7fa;
  border-radius: 18px;

  &__icon {
    flex-shrink: 0;
    font-size: 16px;
    color: #c0c4cc;
    margin-right: 8px;
  }

  &__input {
    flex: 1;
    border: none;
    outline: none;
    font-size: 14px;
    color: #303133;
    background: transparent;

    &::placeholder {
      color: #c0c4cc;
    }
  }
}

.m-app-body {
  padding: 12px;
}

.m-todo-card {
  margin-bottom: 12px;
  padding: 14px 16px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  cursor: pointer;

  &:active {
    background: #fafafa;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  &__no {
    font-size: 12px;
    color: #909399;
    font-family: monospace;
  }

  &__tag {
    padding: 2px 8px;
    font-size: 11px;
    border-radius: 2px;
    border: 1px solid transparent;
  }

  &__content {
    margin: 0 0 8px;
    font-size: 15px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
  }

  &__row {
    margin-bottom: 4px;
    font-size: 13px;
    line-height: 1.5;
  }

  &__label {
    color: #909399;
  }

  &__value {
    color: #606266;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px dashed #ebeef5;
  }

  &__time {
    flex: 1;
    font-size: 12px;
    color: #c0c4cc;
    padding-right: 8px;
  }

  &__btn {
    flex-shrink: 0;
    padding: 6px 16px;
    border: none;
    border-radius: 16px;
    background: linear-gradient(135deg, #409eff, #66b1ff);
    color: #fff;
    font-size: 13px;
    cursor: pointer;
  }
}

.m-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 16px;

  &__illus {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 120px;
    height: 100px;
    margin-bottom: 16px;
    background: linear-gradient(145deg, #eef1f6 0%, #e4e7ed 100%);
    border-radius: 12px;

    i {
      font-size: 48px;
      color: #c0c4cc;
    }
  }

  &__text {
    margin: 0;
    font-size: 14px;
    color: #c0c4cc;
  }
}

@media (min-width: 769px) {
  .mobile-my-todo-page {
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }
}
</style>
