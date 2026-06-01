<template>
  <div class="mobile-rules-library-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">规章制度库</h1>
      <div class="m-app-header__right" />
    </header>

    <div class="m-page-body">
      <!-- 分类导航 -->
      <div class="m-category-nav">
        <button
          v-for="cat in categoryList"
          :key="cat.key"
          type="button"
          class="m-category-nav__item"
          :class="{ 'is-active': activeCategory === cat.key }"
          @click="handleCategoryChange(cat.key)"
        >
          <span class="m-category-nav__icon">
            <i :class="cat.icon" />
          </span>
          <span class="m-category-nav__label">{{ cat.label }}</span>
        </button>
      </div>

      <!-- 搜索栏 -->
      <div class="m-search-row">
        <div class="m-search-input">
          <i class="el-icon-search" />
          <input
            v-model="searchKeyword"
            type="search"
            placeholder="请输入文档名称"
            @keyup.enter.native="handleSearch"
          />
          <i
            v-if="searchKeyword"
            class="el-icon-circle-close m-search-input__clear"
            @click="handleClearSearch"
          />
        </div>
        <button type="button" class="m-search-btn" @click="handleSearch">
          <i class="el-icon-search" />
        </button>
      </div>

      <!-- 文档列表卡片 -->
      <div class="m-doc-card">
        <div class="m-doc-card__head">
          <h2 class="m-doc-card__title">{{ sectionTitle }}</h2>
          <button
            type="button"
            class="m-doc-card__more"
            @click="handleViewMore"
          >
            更多
          </button>
        </div>

        <template v-if="displayList.length">
          <div
            v-for="item in displayList"
            :key="item.id"
            class="m-doc-item"
            @click="handleDocClick(item)"
          >
            <div class="m-doc-item__main">
              <p class="m-doc-item__title">
                <span v-if="item.isNew" class="m-doc-item__badge">新</span>
                {{ item.title }}
              </p>
              <p class="m-doc-item__meta">
                <span v-if="item.docNo" class="m-doc-item__no">{{
                  item.docNo
                }}</span>
                <span class="m-doc-item__date">{{ item.publishDate }}</span>
              </p>
            </div>
            <button
              type="button"
              class="m-doc-item__action"
              @click.stop="handleDocMenu(item)"
            >
              <i class="el-icon-more" />
            </button>
          </div>
        </template>

        <div v-else class="m-doc-empty">
          <i class="el-icon-document" />
          <p>暂无相关文档</p>
        </div>

        <!-- 分页指示器 -->
        <div v-if="pageDots.length > 1" class="m-page-dots">
          <span
            v-for="(dot, index) in pageDots"
            :key="index"
            class="m-page-dots__item"
            :class="{ 'is-active': currentPage === index }"
            @click="currentPage = index"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DOC_CATEGORY_LIST,
  CATEGORY_SECTION_TITLE,
  getDocListByCategory
} from "./mock/rules-regulations-library-mock";

/** 列表每页条数 */
const PAGE_SIZE = 5;

export default {
  name: "PhEhsMobileRulesLibrary",
  data() {
    return {
      categoryList: DOC_CATEGORY_LIST,
      activeCategory: "law",
      searchKeyword: "",
      allList: [],
      displayList: [],
      currentPage: 0
    };
  },
  computed: {
    sectionTitle() {
      return CATEGORY_SECTION_TITLE[this.activeCategory] || "最新动态";
    },
    pageDots() {
      const total = Math.ceil(this.allList.length / PAGE_SIZE) || 1;
      return Array.from({ length: total });
    }
  },
  watch: {
    currentPage() {
      this.updateDisplayList();
    }
  },
  mounted() {
    this.loadList();
  },
  methods: {
    /**
     * 加载文档列表
     */
    loadList() {
      this.allList = getDocListByCategory(
        this.activeCategory,
        this.searchKeyword
      );
      this.currentPage = 0;
      this.updateDisplayList();
    },
    /**
     * 更新当前页展示列表
     */
    updateDisplayList() {
      const start = this.currentPage * PAGE_SIZE;
      this.displayList = this.allList.slice(start, start + PAGE_SIZE);
    },
    /**
     * 切换分类
     * @param {string} key - 分类 key
     */
    handleCategoryChange(key) {
      if (this.activeCategory === key) {
        return;
      }
      this.activeCategory = key;
      this.loadList();
    },
    /**
     * 搜索文档
     */
    handleSearch() {
      this.loadList();
    },
    /**
     * 清空搜索
     */
    handleClearSearch() {
      this.searchKeyword = "";
      this.loadList();
    },
    /**
     * 查看更多
     */
    handleViewMore() {
      this.$router.push({
        name: "PingHuEhsMobileRulesLibraryMore",
        query: {
          category: this.activeCategory,
          keyword: this.searchKeyword || undefined
        }
      });
    },
    /**
     * 点击文档
     * @param {Object} item - 文档项
     */
    handleDocClick(item) {
      this.$message.info(`预览「${item.title}」功能待开发`);
    },
    /**
     * 文档菜单操作
     * @param {Object} item - 文档项
     */
    handleDocMenu(item) {
      this.$message.info(`「${item.title}」：下载 / 收藏功能待开发`);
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
.mobile-rules-library-page {
  min-height: 100vh;
  background: #f0f4f8;
}

.m-app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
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
    font-size: 17px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-page-body {
  padding: 44px 12px 24px;
}

.m-category-nav {
  display: flex;
  justify-content: space-between;
  gap: 4px;
  padding: 16px 8px 12px;
  margin-bottom: 12px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  &__item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 0;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;

    &.is-active {
      .m-category-nav__icon {
        background: linear-gradient(135deg, #409eff, #66b1ff);
        color: #fff;
        box-shadow: 0 4px 12px rgba(64, 158, 255, 0.35);
      }

      .m-category-nav__label {
        color: #409eff;
        font-weight: 600;
      }
    }
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    margin-bottom: 6px;
    border-radius: 50%;
    background: #ecf5ff;
    color: #409eff;
    font-size: 22px;
    transition: all 0.2s;
  }

  &__label {
    font-size: 11px;
    color: #606266;
    line-height: 1.3;
    text-align: center;
    word-break: keep-all;
  }
}

.m-search-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.m-search-input {
  flex: 1;
  display: flex;
  align-items: center;
  height: 36px;
  padding: 0 12px;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 6px;

  i {
    flex-shrink: 0;
    font-size: 16px;
    color: #c0c4cc;
    margin-right: 8px;
  }

  input {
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

  &__clear {
    margin-right: 0 !important;
    margin-left: 4px;
    cursor: pointer;
  }
}

.m-search-btn {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 36px;
  border: none;
  border-radius: 6px;
  background: #409eff;
  color: #fff;
  cursor: pointer;

  i {
    font-size: 18px;
  }

  &:active {
    opacity: 0.9;
  }
}

.m-doc-card {
  padding: 16px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0f2f5;
  }

  &__title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
  }

  &__more {
    flex-shrink: 0;
    border: none;
    background: transparent;
    font-size: 14px;
    color: #409eff;
    cursor: pointer;
    padding: 0;

    &:active {
      opacity: 0.8;
    }
  }
}

.m-doc-item {
  display: flex;
  align-items: flex-start;
  padding: 14px 0;
  border-bottom: 1px solid #f5f7fa;
  cursor: pointer;

  &:last-of-type {
    border-bottom: none;
  }

  &:active {
    background: #fafbfc;
    margin: 0 -8px;
    padding-left: 8px;
    padding-right: 8px;
    border-radius: 6px;
  }

  &__main {
    flex: 1;
    min-width: 0;
    padding-right: 8px;
  }

  &__title {
    margin: 0 0 6px;
    font-size: 15px;
    font-weight: 500;
    color: #303133;
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  &__badge {
    display: inline-block;
    margin-right: 6px;
    padding: 0 5px;
    font-size: 11px;
    font-weight: 600;
    color: #fff;
    background: #f56c6c;
    border-radius: 2px;
    vertical-align: middle;
  }

  &__meta {
    margin: 0;
    font-size: 12px;
    color: #909399;
    line-height: 1.4;
  }

  &__no {
    margin-right: 10px;
  }

  &__date {
    color: #c0c4cc;
  }

  &__action {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #c0c4cc;
    cursor: pointer;
    transform: rotate(90deg);

    i {
      font-size: 18px;
    }
  }
}

.m-doc-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48px 16px;

  i {
    font-size: 48px;
    color: #dcdfe6;
    margin-bottom: 12px;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: #c0c4cc;
  }
}

.m-page-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
  padding-top: 12px;

  &__item {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: transparent;
    border: 1px solid #409eff;
    cursor: pointer;
    transition: all 0.2s;

    &.is-active {
      background: #409eff;
      transform: scale(1.1);
    }
  }
}

@media (min-width: 769px) {
  .mobile-rules-library-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
