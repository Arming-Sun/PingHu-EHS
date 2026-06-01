<template>
  <div class="mobile-hazard-inspection-page">
    <div class="m-page-top">
      <header class="m-app-header">
        <button type="button" class="m-app-header__back" @click="handleGoBack">
          <i class="el-icon-arrow-left" />
        </button>
        <h1 class="m-app-header__title">隐患排查任务</h1>
        <div class="m-app-header__right" />
      </header>

      <div class="m-status-scroll">
        <button
          v-for="tab in quickStatusTabs"
          :key="tab.key"
          type="button"
          class="m-status-scroll__item"
          :class="{ 'is-active': quickStatus === tab.key }"
          @click="handleQuickStatusChange(tab.key)"
        >
          {{ tab.label }}({{ quickStatusCounts[tab.key] || 0 }})
        </button>
      </div>

      <div class="m-search-panel">
        <div class="m-search-row">
          <i class="el-icon-search m-search-row__icon" />
          <input
            v-model="searchForm.keyword"
            type="search"
            class="m-search-row__input"
            placeholder="请输入任务名称"
            @keyup.enter="handleSearch"
          />
        </div>
        <div class="m-filter-row">
          <span class="m-filter-row__label">任务状态</span>
          <el-select
            v-model="searchForm.taskStatus"
            placeholder="全部状态"
            clearable
            size="small"
            class="m-filter-row__select"
            @change="handleStatusSelectChange"
          >
            <el-option
              v-for="item in taskStatusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
        <div class="m-filter-row m-filter-row--second">
          <span class="m-filter-row__label">检查对象</span>
          <el-select
            v-model="searchForm.inspectObject"
            placeholder="全部对象"
            clearable
            size="small"
            class="m-filter-row__select"
            @change="handleSearch"
          >
            <el-option
              v-for="item in inspectObjectOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
      </div>
    </div>

    <div class="m-app-body">
      <template v-if="displayList.length">
        <div
          v-for="item in displayList"
          :key="item.id"
          class="m-task-card"
          @click="handleDetail(item)"
        >
          <div class="m-task-card__head">
            <span class="m-task-card__type">{{ item.taskType }}</span>
            <span
              class="m-task-card__tag"
              :style="getTaskStatusStyle(item.taskStatus)"
            >
              {{ item.taskStatus }}
            </span>
          </div>
          <h3 class="m-task-card__title">{{ item.taskName }}</h3>
          <div class="m-task-card__row">
            <span class="m-task-card__label">检查对象：</span>
            <span class="m-task-card__value">{{
              item.inspectObject || "—"
            }}</span>
          </div>
          <div class="m-task-card__row">
            <span class="m-task-card__label">任务起止：</span>
            <span class="m-task-card__value">{{ formatPlanTime(item) }}</span>
          </div>
          <div class="m-task-card__row">
            <span class="m-task-card__label">检查负责人：</span>
            <span class="m-task-card__value">{{
              item.chargePerson || "—"
            }}</span>
          </div>
          <div class="m-task-card__footer">
            <span class="m-task-card__code">{{ item.taskCode }}</span>
            <button
              type="button"
              class="m-task-card__btn"
              @click.stop="handleDetail(item)"
            >
              查看详情
            </button>
          </div>
        </div>
      </template>

      <div v-else class="m-empty">
        <div class="m-empty__illus">
          <i class="el-icon-document" />
        </div>
        <p class="m-empty__text">暂无隐患排查任务</p>
      </div>
    </div>
  </div>
</template>

<script>
import {
  TASK_STATUS_OPTIONS,
  INSPECT_OBJECT_OPTIONS,
  QUICK_STATUS_TABS,
  loadTaskList,
  getTaskStatusStyle,
  filterMobileTaskList,
  countByQuickStatus
} from "./mock/hazard-inspection-task-mobile-mock";

export default {
  name: "PhEhsMobileHazardInspectionTask",
  data() {
    return {
      quickStatus: "all",
      quickStatusTabs: QUICK_STATUS_TABS,
      taskStatusOptions: TASK_STATUS_OPTIONS,
      inspectObjectOptions: INSPECT_OBJECT_OPTIONS,
      allData: [],
      displayList: [],
      quickStatusCounts: {},
      searchForm: {
        keyword: "",
        taskStatus: "",
        inspectObject: ""
      }
    };
  },
  mounted() {
    this.loadList();
  },
  activated() {
    this.loadList();
  },
  methods: {
    getTaskStatusStyle,
    /**
     * 加载任务列表
     */
    loadList() {
      this.allData = loadTaskList();
      this.quickStatusCounts = countByQuickStatus(this.allData);
      this.handleSearch();
    },
    /**
     * 检索列表
     */
    handleSearch() {
      this.displayList = filterMobileTaskList(this.allData, {
        quickStatus: this.quickStatus,
        keyword: this.searchForm.keyword,
        taskStatus: this.searchForm.taskStatus,
        inspectObject: this.searchForm.inspectObject
      });
    },
    /**
     * 切换快捷状态 Tab
     * @param {string} key - Tab key
     */
    handleQuickStatusChange(key) {
      if (this.quickStatus === key) {
        return;
      }
      this.quickStatus = key;
      if (key === "all") {
        this.searchForm.taskStatus = "";
      } else {
        this.searchForm.taskStatus = key;
      }
      this.handleSearch();
    },
    /**
     * 下拉选择任务状态
     */
    handleStatusSelectChange() {
      const val = this.searchForm.taskStatus;
      if (!val) {
        this.quickStatus = "all";
      } else if (QUICK_STATUS_TABS.some(t => t.key === val)) {
        this.quickStatus = val;
      } else {
        this.quickStatus = "all";
      }
      this.handleSearch();
    },
    /**
     * 格式化任务起止时间
     * @param {Object} row - 任务行
     */
    formatPlanTime(row) {
      if (!row.planStartTime && !row.planEndTime) {
        return "—";
      }
      return `${row.planStartTime || "—"} ~ ${row.planEndTime || "—"}`;
    },
    /**
     * 跳转详情页
     * @param {Object} row - 任务行
     */
    handleDetail(row) {
      this.$router.push({
        name: "PingHuEhsMobileHazardInspectionTaskDetail",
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
.mobile-hazard-inspection-page {
  max-width: 414px;
  min-height: 100vh;
  margin: 0 auto;
  background: #f0f2f5;
  box-sizing: border-box;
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

.m-status-scroll {
  display: flex;
  gap: 8px;
  padding: 10px 12px;
  overflow-x: auto;
  background: #fff;
  border-bottom: 1px solid #f0f2f5;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }

  &__item {
    flex-shrink: 0;
    height: 28px;
    padding: 0 12px;
    border: 1px solid #dcdfe6;
    border-radius: 14px;
    background: #fff;
    font-size: 12px;
    color: #606266;
    cursor: pointer;

    &.is-active {
      color: #409eff;
      border-color: #409eff;
      background: #ecf5ff;
    }
  }
}

.m-search-panel {
  padding: 10px 12px 12px;
  background: #fff;
  border-bottom: 1px solid #f0f2f5;
}

.m-search-row {
  display: flex;
  align-items: center;
  padding: 0 14px;
  height: 36px;
  margin-bottom: 10px;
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

.m-filter-row {
  display: flex;
  align-items: center;

  &--second {
    margin-top: 8px;
  }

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

.m-app-body {
  padding: 12px;
}

.m-task-card {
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

  &__type {
    padding: 2px 8px;
    font-size: 11px;
    color: #409eff;
    background: #ecf5ff;
    border: 1px solid #b3d8ff;
    border-radius: 2px;
  }

  &__tag {
    padding: 2px 8px;
    font-size: 11px;
    border-radius: 2px;
    border: 1px solid transparent;
  }

  &__title {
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

  &__code {
    font-size: 11px;
    color: #c0c4cc;
    font-family: monospace;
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
    background: linear-gradient(145deg, #ecf5ff 0%, #d9ecff 100%);
    border-radius: 12px;

    i {
      font-size: 48px;
      color: #409eff;
    }
  }

  &__text {
    margin: 0;
    font-size: 14px;
    color: #c0c4cc;
  }
}

@media (min-width: 769px) {
  .mobile-hazard-inspection-page {
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }
}
</style>
