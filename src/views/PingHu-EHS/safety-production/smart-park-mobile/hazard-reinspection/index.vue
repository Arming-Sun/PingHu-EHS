<template>
  <div class="mobile-hazard-reinspection-page">
    <!-- 顶栏（白底风格，参考图2） -->
    <header class="m-page-header">
      <button type="button" class="m-page-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-page-header__title">隐患复查</h1>
      <div class="m-page-header__right" />
    </header>

    <!-- 快捷入口横幅 -->
    <div class="m-action-banner">
      <div class="m-action-banner__icon">
        <i class="el-icon-warning-outline" />
      </div>
      <div class="m-action-banner__text">
        <span class="m-action-banner__title">隐患复查登记</span>
        <span class="m-action-banner__desc">及时完成隐患复查与审核</span>
      </div>
      <button
        type="button"
        class="m-action-banner__btn"
        @click="handleGoRegister"
      >
        去复查 &gt;
      </button>
    </div>

    <!-- 主 Tab -->
    <div class="m-main-tabs">
      <button
        type="button"
        class="m-main-tabs__item"
        :class="{ 'is-active': mainTab === 'mine' }"
        @click="mainTab = 'mine'"
      >
        我的隐患
      </button>
      <button
        type="button"
        class="m-main-tabs__item"
        :class="{ 'is-active': mainTab === 'knowledge' }"
        @click="handleKnowledgeTab"
      >
        知识库
      </button>
    </div>

    <template v-if="mainTab === 'mine'">
      <!-- 状态筛选 -->
      <div class="m-status-tabs">
        <button
          v-for="tab in statusTabList"
          :key="tab.key"
          type="button"
          class="m-status-tabs__item"
          :class="{ 'is-active': activeStatus === tab.key }"
          @click="handleStatusChange(tab.key)"
        >
          {{ tab.label }}({{ tab.count }})
        </button>
      </div>

      <!-- 搜索筛选 -->
      <div class="m-filter-row">
        <div class="m-search-box">
          <i class="el-icon-search" />
          <input
            v-model="searchKeyword"
            type="search"
            placeholder="请输入复查人/事件描述"
            @keyup.enter.native="handleSearch"
          />
        </div>
        <button type="button" class="m-filter-btn" @click="handleFilter">
          <i class="el-icon-s-operation" />
          筛选
        </button>
      </div>

      <!-- 隐患卡片列表 -->
      <div class="m-list-wrap">
        <div
          v-for="item in displayList"
          :key="item.id"
          class="m-hazard-card"
          @click="handleCardClick(item)"
        >
          <div class="m-hazard-card__head">
            <span class="m-hazard-card__title">{{ item.title }}</span>
            <span
              class="m-hazard-card__tag"
              :class="getStatusTagClass(item.statusKey)"
            >
              {{ item.status }}
            </span>
          </div>
          <div class="m-hazard-card__row">
            <span class="m-hazard-card__label">登记时间：</span>
            <span class="m-hazard-card__value">{{ item.registerTime }}</span>
          </div>
          <div class="m-hazard-card__row">
            <span class="m-hazard-card__label">登记人：</span>
            <span class="m-hazard-card__value">{{ item.registrar }}</span>
          </div>
          <div class="m-hazard-card__row">
            <span class="m-hazard-card__label">隐患等级：</span>
            <span class="m-hazard-card__value">{{ item.hazardLevel }}</span>
          </div>
          <div class="m-hazard-card__row">
            <span class="m-hazard-card__label">整改人：</span>
            <span class="m-hazard-card__value">{{ item.rectifier }}</span>
          </div>
          <div class="m-hazard-card__row">
            <span class="m-hazard-card__label">复查人：</span>
            <span class="m-hazard-card__value">{{ item.reinspector }}</span>
          </div>
          <div class="m-hazard-card__row">
            <span class="m-hazard-card__label">验收人：</span>
            <span class="m-hazard-card__value m-hazard-card__value--ellipsis">{{
              item.acceptor
            }}</span>
          </div>
        </div>

        <div v-if="!displayList.length" class="m-empty">
          <i class="el-icon-document" />
          <p>暂无隐患复查数据</p>
        </div>
      </div>
    </template>

    <div v-else class="m-knowledge-placeholder">
      <i class="el-icon-reading" />
      <p>知识库功能待开发</p>
    </div>
  </div>
</template>

<script>
import {
  REINSPECTION_STATUS_TABS,
  getReinspectionList,
  getStatusTabCounts
} from "./mock/hazard-reinspection-mock";

export default {
  name: "PhEhsMobileHazardReinspection",
  data() {
    const counts = getStatusTabCounts();
    return {
      mainTab: "mine",
      activeStatus: "all",
      searchKeyword: "",
      displayList: [],
      statusTabList: REINSPECTION_STATUS_TABS.map(tab => ({
        ...tab,
        label: tab.label,
        count: counts[tab.key] || 0
      }))
    };
  },
  mounted() {
    this.handleSearch();
  },
  activated() {
    this.handleSearch();
  },
  methods: {
    /**
     * 查询列表
     */
    handleSearch() {
      this.displayList = getReinspectionList(
        this.activeStatus,
        this.searchKeyword
      );
    },
    /**
     * 切换状态筛选
     * @param {string} key - 状态 key
     */
    handleStatusChange(key) {
      this.activeStatus = key;
      this.handleSearch();
    },
    /**
     * 状态标签样式
     * @param {string} statusKey - 状态 key
     */
    getStatusTagClass(statusKey) {
      const map = {
        todo: "is-todo",
        follow: "is-follow",
        draft: "is-draft"
      };
      return map[statusKey] || "";
    },
    /**
     * 跳转详情
     * @param {Object} item - 隐患项
     */
    handleCardClick(item) {
      this.$router.push({
        name: "PingHuEhsMobileHazardReinspectionDetail",
        params: { id: String(item.id) }
      });
    },
    /**
     * 去复查登记
     */
    handleGoRegister() {
      this.$message.info("隐患复查登记功能待开发");
    },
    /**
     * 筛选
     */
    handleFilter() {
      this.$message.info("筛选功能待开发");
    },
    /**
     * 知识库 Tab
     */
    handleKnowledgeTab() {
      this.mainTab = "knowledge";
    },
    /**
     * 返回
     */
    handleGoBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-hazard-reinspection-page {
  min-height: 100vh;
  background: #f5f6f8;
  padding-bottom: 24px;
}

.m-page-header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;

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
    color: #303133;
    cursor: pointer;

    i {
      font-size: 20px;
    }
  }

  &__title {
    flex: 1;
    margin: 0;
    font-size: 17px;
    font-weight: 600;
    text-align: center;
    color: #303133;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-action-banner {
  display: flex;
  align-items: center;
  margin: 12px;
  padding: 16px;
  background: linear-gradient(135deg, #e8f4ff 0%, #f5faff 60%, #fff 100%);
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.08);

  &__icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    margin-right: 12px;
    background: linear-gradient(135deg, #409eff, #66b1ff);
    border-radius: 10px;
    color: #fff;
    font-size: 26px;
  }

  &__text {
    flex: 1;
    min-width: 0;
  }

  &__title {
    display: block;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 4px;
  }

  &__desc {
    font-size: 12px;
    color: #909399;
  }

  &__btn {
    flex-shrink: 0;
    padding: 8px 14px;
    border: none;
    border-radius: 18px;
    background: #409eff;
    color: #fff;
    font-size: 13px;
    cursor: pointer;

    &:active {
      opacity: 0.9;
    }
  }
}

.m-main-tabs {
  display: flex;
  padding: 0 12px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;

  &__item {
    flex: 1;
    height: 44px;
    border: none;
    background: transparent;
    font-size: 15px;
    color: #909399;
    cursor: pointer;
    position: relative;

    &.is-active {
      color: #303133;
      font-weight: 600;

      &::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: 0;
        transform: translateX(-50%);
        width: 32px;
        height: 3px;
        background: #303133;
        border-radius: 2px;
      }
    }
  }
}

.m-status-tabs {
  display: flex;
  gap: 8px;
  padding: 12px;
  overflow-x: auto;
  background: #fff;

  &__item {
    flex-shrink: 0;
    padding: 6px 14px;
    border: none;
    border-radius: 16px;
    background: #f0f2f5;
    font-size: 13px;
    color: #606266;
    cursor: pointer;
    white-space: nowrap;

    &.is-active {
      background: #ecf5ff;
      color: #409eff;
      font-weight: 500;
    }
  }
}

.m-filter-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px 12px;
  background: #fff;
}

.m-search-box {
  flex: 1;
  display: flex;
  align-items: center;
  height: 34px;
  padding: 0 12px;
  background: #f5f7fa;
  border-radius: 17px;

  i {
    font-size: 14px;
    color: #c0c4cc;
    margin-right: 6px;
  }

  input {
    flex: 1;
    border: none;
    outline: none;
    font-size: 13px;
    background: transparent;

    &::placeholder {
      color: #c0c4cc;
    }
  }
}

.m-filter-btn {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 8px;
  height: 34px;
  border: none;
  background: transparent;
  font-size: 13px;
  color: #606266;
  cursor: pointer;

  i {
    font-size: 14px;
  }
}

.m-list-wrap {
  padding: 0 12px 12px;
}

.m-hazard-card {
  margin-bottom: 12px;
  padding: 14px 16px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  cursor: pointer;

  &:active {
    background: #fafafa;
  }

  &__head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }

  &__title {
    flex: 1;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
  }

  &__tag {
    flex-shrink: 0;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;

    &.is-follow {
      color: #e6a23c;
      background: #fdf6ec;
    }

    &.is-todo {
      color: #409eff;
      background: #ecf5ff;
    }

    &.is-draft {
      color: #909399;
      background: #f4f4f5;
    }
  }

  &__row {
    margin-bottom: 6px;
    font-size: 13px;
    line-height: 1.5;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__label {
    color: #909399;
  }

  &__value {
    color: #606266;

    &--ellipsis {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }
}

.m-empty,
.m-knowledge-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 16px;
  color: #c0c4cc;

  i {
    font-size: 48px;
    margin-bottom: 12px;
  }

  p {
    margin: 0;
    font-size: 14px;
  }
}

@media (min-width: 769px) {
  .mobile-hazard-reinspection-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }
}
</style>
