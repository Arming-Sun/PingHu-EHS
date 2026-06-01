<template>
  <div class="mobile-dangerous-page">
    <div class="m-page-top">
      <header class="m-app-header">
        <button type="button" class="m-app-header__back" @click="handleGoBack">
          <i class="el-icon-arrow-left" />
        </button>
        <h1 class="m-app-header__title">危险作业</h1>
        <div class="m-app-header__right" />
      </header>

      <div class="m-page-tabs">
        <button
          v-for="tab in primaryTabList"
          :key="tab.key"
          type="button"
          class="m-page-tabs__item"
          :class="{ 'is-active': primaryTab === tab.key }"
          @click="handlePrimaryTabChange(tab.key)"
        >
          {{ tab.label }}({{ primaryTabCounts[tab.key] || 0 }})
        </button>
      </div>

      <div class="m-status-scroll">
        <button
          v-for="tab in statusTabList"
          :key="tab.key"
          type="button"
          class="m-status-scroll__item"
          :class="{ 'is-active': statusTab === tab.key }"
          @click="handleStatusTabChange(tab.key)"
        >
          {{ tab.label }}({{ statusTabCounts[tab.key] || 0 }})
        </button>
      </div>

      <div class="m-search-panel">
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
        <div class="m-filter-row">
          <span class="m-filter-row__label">作业状态</span>
          <el-select
            v-model="searchForm.workProgress"
            placeholder="全部状态"
            clearable
            size="small"
            class="m-filter-row__select"
            @change="handleSearch"
          >
            <el-option
              v-for="item in workProgressOptions"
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
          class="m-work-card"
          @click="handleDetail(item)"
        >
          <div class="m-work-card__head">
            <span class="m-work-card__type">{{ item.workType }}</span>
            <span
              class="m-work-card__tag"
              :style="getWorkProgressStyle(item.workProgress)"
            >
              {{ item.workProgress }}
            </span>
          </div>
          <h3 class="m-work-card__content">{{ item.workContent }}</h3>
          <div class="m-work-card__row">
            <span class="m-work-card__label">时间范围：</span>
            <span class="m-work-card__value">{{ formatPlanTime(item) }}</span>
          </div>
          <div class="m-work-card__row">
            <span class="m-work-card__label">作业票编号：</span>
            <span class="m-work-card__value m-work-card__value--mono">{{
              item.ticketNo
            }}</span>
          </div>
          <div class="m-work-card__row">
            <span class="m-work-card__label">作业单位：</span>
            <span class="m-work-card__value">{{ item.workUnit || "—" }}</span>
          </div>
          <div class="m-work-card__row">
            <span class="m-work-card__label">作业负责人：</span>
            <span class="m-work-card__value">{{
              item.chargePerson || "—"
            }}</span>
          </div>
          <div class="m-work-card__row">
            <span class="m-work-card__label">监护人：</span>
            <span class="m-work-card__value">{{ item.supervisor || "—" }}</span>
          </div>
          <div class="m-work-card__footer">
            <span class="m-work-card__level">{{ item.workLevel }}</span>
            <button
              type="button"
              class="m-work-card__btn"
              @click.stop="handleDetail(item)"
            >
              详情
            </button>
          </div>
        </div>
      </template>

      <div v-else class="m-empty">
        <div class="m-empty__illus">
          <i class="el-icon-warning-outline" />
        </div>
        <p class="m-empty__text">暂无危险作业记录</p>
      </div>
    </div>

    <footer class="m-app-footer">
      <button type="button" class="m-app-footer__btn" @click="handleApply">
        申请作业票
      </button>
    </footer>
  </div>
</template>

<script>
import {
  PRIMARY_TAB_LIST,
  STATUS_TAB_LIST,
  WORK_PROGRESS_OPTIONS,
  loadWorkList,
  getWorkProgressStyle,
  filterMobileWorkList,
  countByPrimaryTab,
  countByStatusTab
} from "./mock/dangerous-work-mobile-mock";

export default {
  name: "PhEhsMobileDangerousWork",
  data() {
    return {
      primaryTab: "involved",
      statusTab: "inProgress",
      primaryTabList: PRIMARY_TAB_LIST,
      statusTabList: STATUS_TAB_LIST,
      workProgressOptions: WORK_PROGRESS_OPTIONS,
      allData: [],
      displayList: [],
      primaryTabCounts: {},
      statusTabCounts: {},
      searchForm: {
        keyword: "",
        workProgress: ""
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
    getWorkProgressStyle,
    /**
     * 加载作业列表
     */
    loadList() {
      this.allData = loadWorkList();
      this.primaryTabCounts = countByPrimaryTab(this.allData);
      this.statusTabCounts = countByStatusTab(this.allData, this.primaryTab);
      this.handleSearch();
    },
    /**
     * 检索列表
     */
    handleSearch() {
      this.displayList = filterMobileWorkList(this.allData, {
        primaryTab: this.primaryTab,
        statusTab: this.statusTab,
        keyword: this.searchForm.keyword,
        workProgress: this.searchForm.workProgress
      });
    },
    /**
     * 切换一级 Tab
     * @param {string} key - Tab key
     */
    handlePrimaryTabChange(key) {
      if (this.primaryTab === key) {
        return;
      }
      this.primaryTab = key;
      this.statusTab = "applying";
      this.statusTabCounts = countByStatusTab(this.allData, this.primaryTab);
      this.handleSearch();
    },
    /**
     * 切换状态 Tab
     * @param {string} key - Tab key
     */
    handleStatusTabChange(key) {
      if (this.statusTab === key) {
        return;
      }
      this.statusTab = key;
      this.handleSearch();
    },
    /**
     * 格式化计划时间
     * @param {Object} row - 作业行
     */
    formatPlanTime(row) {
      if (!row.planStartTime && !row.planEndTime) {
        return "—";
      }
      return `${row.planStartTime || "—"} ~ ${row.planEndTime || "—"}`;
    },
    /**
     * 跳转申请页
     */
    handleApply() {
      this.$router.push({ name: "PingHuEhsMobileDangerousApply" });
    },
    /**
     * 跳转详情页
     * @param {Object} row - 作业行
     */
    handleDetail(row) {
      this.$router.push({
        name: "PingHuEhsMobileDangerousDetail",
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
.mobile-dangerous-page {
  max-width: 414px;
  min-height: 100vh;
  margin: 0 auto;
  background: #f0f2f5;
  padding-bottom: calc(68px + env(safe-area-inset-bottom, 0px));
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

.m-page-tabs {
  display: flex;
  height: 44px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;

  &__item {
    flex: 1;
    min-width: 0;
    margin: 0;
    padding: 0 4px;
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
        width: 28px;
        height: 3px;
        margin-left: -14px;
        background: #409eff;
        border-radius: 2px;
      }
    }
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

.m-work-card {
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
    color: #e6a23c;
    background: #fdf6ec;
    border: 1px solid #f5dab1;
    border-radius: 2px;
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

    &--mono {
      font-family: monospace;
      font-size: 12px;
    }
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px dashed #ebeef5;
  }

  &__level {
    padding: 2px 10px;
    font-size: 12px;
    color: #909399;
    background: #f4f4f5;
    border-radius: 10px;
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
    background: linear-gradient(145deg, #fef0f0 0%, #fde2e2 100%);
    border-radius: 12px;

    i {
      font-size: 48px;
      color: #f56c6c;
    }
  }

  &__text {
    margin: 0;
    font-size: 14px;
    color: #c0c4cc;
  }
}

.m-app-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1001;
  max-width: 414px;
  margin: 0 auto;
  padding: 12px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  box-sizing: border-box;

  &__btn {
    width: 100%;
    height: 44px;
    margin: 0;
    border: none;
    border-radius: 22px;
    background: #409eff;
    color: #fff;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;

    &:active {
      opacity: 0.9;
    }
  }
}

@media (min-width: 769px) {
  .mobile-dangerous-page {
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-footer {
    left: 50%;
    right: auto;
    width: 100%;
    transform: translateX(-50%);
  }
}
</style>
