<template>
  <div class="mobile-rules-library-more-page">
    <div class="m-page-top">
      <header class="m-app-header">
        <button type="button" class="m-app-header__back" @click="handleGoBack">
          <i class="el-icon-arrow-left" />
        </button>
        <h1 class="m-app-header__title">{{ cpPageTitle }}</h1>
        <div class="m-app-header__right" />
      </header>

      <div class="m-category-scroll">
        <button
          v-for="cat in categoryList"
          :key="cat.key"
          type="button"
          class="m-category-scroll__item"
          :class="{ 'is-active': activeCategory === cat.key }"
          @click="handleCategoryChange(cat.key)"
        >
          {{ cat.label }}
        </button>
      </div>

      <div class="m-search-row">
        <div class="m-search-input">
          <i class="el-icon-search" />
          <input
            v-model="searchKeyword"
            type="search"
            placeholder="请输入文档名称或编号"
            @keyup.enter="handleSearch"
          />
          <i
            v-if="searchKeyword"
            class="el-icon-circle-close m-search-input__clear"
            @click="handleClearSearch"
          />
        </div>
        <button type="button" class="m-search-btn" @click="handleSearch">
          搜索
        </button>
      </div>
    </div>

    <div class="m-app-body">
      <p class="m-result-tip">共 {{ displayList.length }} 条文档</p>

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
    </div>
  </div>
</template>

<script>
import {
  DOC_CATEGORY_LIST,
  CATEGORY_MORE_PAGE_TITLE,
  getDocListByCategory
} from "./mock/rules-regulations-library-mock";

export default {
  name: "PhEhsMobileRulesLibraryMore",
  data() {
    return {
      categoryList: DOC_CATEGORY_LIST,
      activeCategory: "law",
      searchKeyword: "",
      displayList: []
    };
  },
  computed: {
    cpPageTitle() {
      return CATEGORY_MORE_PAGE_TITLE[this.activeCategory] || "全部文档";
    }
  },
  watch: {
    "$route.query.category"(val) {
      if (val && val !== this.activeCategory) {
        this.activeCategory = val;
        this.loadList();
      }
    }
  },
  mounted() {
    this.initFromRoute();
    this.loadList();
  },
  activated() {
    this.initFromRoute();
    this.loadList();
  },
  methods: {
    /**
     * 从路由参数初始化筛选条件
     */
    initFromRoute() {
      const query = this.$route.query || {};
      const category = query.category;
      if (category && DOC_CATEGORY_LIST.some(c => c.key === category)) {
        this.activeCategory = category;
      }
      this.searchKeyword = query.keyword || "";
    },
    /**
     * 加载文档列表
     */
    loadList() {
      this.displayList = getDocListByCategory(
        this.activeCategory,
        this.searchKeyword
      );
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
.mobile-rules-library-more-page {
  max-width: 414px;
  min-height: 100vh;
  margin: 0 auto;
  background: #f0f4f8;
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
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__right {
    width: 40px;
  }
}

.m-category-scroll {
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

.m-search-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px 12px;
  background: #fff;
  border-bottom: 1px solid #f0f2f5;
}

.m-search-input {
  flex: 1;
  display: flex;
  align-items: center;
  height: 36px;
  padding: 0 12px;
  background: #f5f7fa;
  border-radius: 18px;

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
  height: 36px;
  padding: 0 14px;
  border: none;
  border-radius: 18px;
  background: #409eff;
  color: #fff;
  font-size: 14px;
  cursor: pointer;

  &:active {
    opacity: 0.9;
  }
}

.m-app-body {
  padding: 12px;
}

.m-result-tip {
  margin: 0 0 10px;
  font-size: 12px;
  color: #909399;
}

.m-doc-item {
  display: flex;
  align-items: flex-start;
  padding: 14px 16px;
  margin-bottom: 10px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  cursor: pointer;

  &:active {
    background: #fafbfc;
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
  padding: 80px 16px;
  background: #fff;
  border-radius: 10px;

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

@media (min-width: 769px) {
  .mobile-rules-library-more-page {
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }
}
</style>
