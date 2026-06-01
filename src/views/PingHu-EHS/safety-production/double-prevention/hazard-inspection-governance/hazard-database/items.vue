<template>
  <page-card border :go-back="handleGoBack" class="hazard-database-items-page">
    <template #header>
      <div class="m-page-header">
        <span class="m-page-header__title">{{ libraryName }}</span>
        <span class="m-page-header__sub">隐患库检查项</span>
      </div>
    </template>

    <div class="m-toolbar">
      <el-input
        v-model="searchKeyword"
        placeholder="请输入隐患描述/检查内容模糊搜索"
        clearable
        maxlength="50"
        show-word-limit
        prefix-icon="el-icon-search"
        class="f-search-input"
        @keyup.enter.native="handleSearch"
      />
      <div class="m-toolbar__actions">
        <el-button type="primary" size="small" @click="handleSearch"
          >搜索</el-button
        >
        <el-button type="primary" size="small" plain @click="handleAdd"
          >新增</el-button
        >
        <el-button size="small" @click="handleImport">导入</el-button>
        <el-button size="small" @click="handleGoBack">返回</el-button>
      </div>
    </div>

    <div class="m-main-layout">
      <!-- 左侧分类树 -->
      <div class="m-category-panel">
        <div class="m-category-panel__header">
          <span>隐患分类</span>
          <el-button type="text" size="small" @click="handleEditCategory"
            >编辑</el-button
          >
        </div>
        <space-tree
          :data="categoryTree"
          :filter="true"
          search-text="请输入隐患分类"
          :default-expand-all="true"
          :set-default-key="activeCategoryId"
          node-key="id"
          :props="treeProps"
          class="m-category-tree"
          @node-click="handleCategoryClick"
        />
      </div>

      <!-- 右侧检查项卡片列表 -->
      <div v-loading="listLoading" class="m-item-panel">
        <div v-if="displayItems.length" class="m-item-list">
          <div v-for="item in displayItems" :key="item.id" class="m-item-card">
            <div class="m-item-card__header">
              <span class="m-item-card__title">{{ item.itemTitle }}</span>
              <div class="m-item-card__actions">
                <el-button
                  type="primary"
                  plain
                  size="mini"
                  @click="handleViewDetail(item)"
                >
                  查看详情
                </el-button>
                <el-button
                  type="primary"
                  size="mini"
                  @click="handleEditItem(item)"
                  >编辑</el-button
                >
              </div>
            </div>
            <div class="m-item-card__body">
              <div class="m-item-card__col">
                <div class="m-item-card__col-label">检查内容</div>
                <div class="m-item-card__col-value">
                  {{ item.checkContent }}
                </div>
              </div>
              <div class="m-item-card__col">
                <div class="m-item-card__col-label">常见隐患</div>
                <div class="m-item-card__col-value">
                  <div class="m-item-card__category">
                    {{ item.categoryPath }}
                  </div>
                  <el-tag size="mini" type="warning" class="m-level-tag">
                    {{ item.hazardLevel }}
                  </el-tag>
                  <div
                    v-for="(text, idx) in item.commonHazards"
                    :key="idx"
                    class="m-hazard-line"
                  >
                    {{ idx + 1 }}. {{ text }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="m-empty">暂无检查项数据</div>

        <div class="m-pagination">
          <el-pagination
            background
            layout="total, prev, pager, next, sizes, jumper"
            :total="filteredItems.length"
            :current-page.sync="pageProps.currentPage"
            :page-size.sync="pageProps.pageSize"
            :page-sizes="[10, 20, 50]"
            @current-change="handlePageChange"
            @size-change="handlePageChange"
          />
        </div>
      </div>
    </div>

    <item-detail-dialog ref="itemDetailDialog" />
  </page-card>
</template>

<script>
import ItemDetailDialog from "./components/ItemDetailDialog.vue";
import {
  getLibraryById,
  getCategoryTreeByLibrary,
  buildLibraryItems,
  collectCategoryIds,
  findCategoryNode
} from "./mock/hazard-library-mock";

export default {
  name: "PhEhsHazardDatabaseItems",
  components: {
    ItemDetailDialog
  },
  data() {
    return {
      libraryId: "",
      libraryName: "",
      libraryInfo: null,
      categoryTree: [],
      allItems: [],
      filteredItems: [],
      displayItems: [],
      activeCategoryId: "",
      searchKeyword: "",
      listLoading: false,
      treeProps: {
        label: "label",
        children: "children"
      },
      pageProps: {
        currentPage: 1,
        pageSize: 10
      }
    };
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化页面数据
     */
    initPage() {
      this.libraryId = this.$route.params.id;
      this.libraryName = this.$route.query.name || "隐患库";
      this.libraryInfo = getLibraryById(this.libraryId);
      if (this.libraryInfo) {
        this.libraryName = this.libraryInfo.libraryName;
      }
      this.categoryTree = getCategoryTreeByLibrary(this.libraryId);
      this.allItems = buildLibraryItems(this.libraryId);
      this.handleSearch();
    },
    /**
     * 返回隐患库列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsHazardDatabase" });
    },
    /**
     * 分类树点击
     */
    handleCategoryClick(data) {
      this.activeCategoryId = data.id;
      this.pageProps.currentPage = 1;
      this.applyFilter();
    },
    /**
     * 搜索
     */
    handleSearch() {
      this.pageProps.currentPage = 1;
      this.applyFilter();
    },
    /**
     * 应用筛选与分页
     */
    applyFilter() {
      this.listLoading = true;
      const kw = (this.searchKeyword || "").trim().toLowerCase();
      let list = [...this.allItems];

      if (this.activeCategoryId) {
        const node = findCategoryNode(this.categoryTree, this.activeCategoryId);
        const ids = node ? collectCategoryIds(node) : [this.activeCategoryId];
        list = list.filter(item => ids.includes(item.categoryId));
      }

      if (kw) {
        list = list.filter(
          item =>
            String(item.checkContent)
              .toLowerCase()
              .includes(kw) ||
            String(item.hazardDesc || "")
              .toLowerCase()
              .includes(kw) ||
            String(item.itemTitle)
              .toLowerCase()
              .includes(kw)
        );
      }

      this.filteredItems = list;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.displayItems = list.slice(start, start + this.pageProps.pageSize);
      this.$nextTick(() => {
        this.listLoading = false;
      });
    },
    handlePageChange() {
      this.applyFilter();
    },
    handleEditCategory() {
      this.$message.info("隐患分类编辑功能待对接");
    },
    handleAdd() {
      this.$message.info("新增检查项功能待开发，支持手动归档隐患清单数据");
    },
    handleImport() {
      this.$message.info("导入检查项功能待对接");
    },
    handleViewDetail(item) {
      this.$refs.itemDetailDialog.open(item);
    },
    handleEditItem(item) {
      this.$message.info(`编辑检查项「${item.itemTitle}」，功能待开发`);
    }
  }
};
</script>

<style lang="scss" scoped>
.hazard-database-items-page {
  .m-page-header {
    display: flex;
    align-items: baseline;
    gap: 12px;

    &__title {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
    }

    &__sub {
      font-size: 13px;
      color: #909399;
    }
  }

  .m-toolbar {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
    padding: 12px 16px;
    background: #fff;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    .f-search-input {
      width: 360px;
    }

    &__actions {
      margin-left: auto;
      display: flex;
      gap: 8px;
    }
  }

  .m-main-layout {
    display: flex;
    gap: 16px;
    min-height: 520px;
  }

  .m-category-panel {
    width: 260px;
    flex-shrink: 0;
    background: #fff;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    display: flex;
    flex-direction: column;

    &__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      font-size: 14px;
      font-weight: 600;
      border-bottom: 1px solid #ebeef5;
      background: #f8fafc;
    }
  }

  .m-category-tree {
    flex: 1;
    padding: 8px;
    overflow: auto;
  }

  .m-item-panel {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .m-item-list {
    flex: 1;
  }

  .m-item-card {
    margin-bottom: 12px;
    border: 1px solid #e4e7ed;
    border-radius: 4px;
    overflow: hidden;
    background: #fff;

    &__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 16px;
      background: linear-gradient(90deg, #eef5ff 0%, #f5faff 100%);
      border-bottom: 1px solid #dce8f5;
    }

    &__title {
      font-size: 14px;
      font-weight: 600;
      color: #303133;
    }

    &__actions {
      display: flex;
      gap: 8px;
    }

    &__body {
      display: flex;
      padding: 16px;
      gap: 24px;
    }

    &__col {
      flex: 1;
      min-width: 0;
    }

    &__col-label {
      font-size: 13px;
      color: #909399;
      margin-bottom: 8px;
    }

    &__col-value {
      font-size: 13px;
      color: #303133;
      line-height: 1.6;
    }

    &__category {
      margin-bottom: 6px;
      color: #606266;
    }
  }

  .m-level-tag {
    margin-bottom: 8px;
  }

  .m-hazard-line {
    margin-top: 4px;
  }

  .m-empty {
    padding: 80px 0;
    text-align: center;
    color: #909399;
    font-size: 14px;
    background: #fff;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
  }

  .m-pagination {
    margin-top: 16px;
    text-align: right;
  }
}
</style>
