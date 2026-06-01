<template>
  <page-card border class="courseware-library-page">
    <div class="m-breadcrumb">
      <span class="m-breadcrumb__parent">资源管理</span>
      <span class="m-breadcrumb__sep">/</span>
      <span class="m-breadcrumb__current">课件库</span>
    </div>

    <div class="m-lib-tab-bar">
      <button
        v-for="tab in libraryTabList"
        :key="tab.key"
        type="button"
        class="m-lib-tab-bar__item"
        :class="{ 'is-active': activeLibraryTab === tab.key }"
        @click="handleLibraryTabChange(tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="m-main-layout">
      <!-- 左侧课件目录 -->
      <div class="m-catalog-panel">
        <div class="m-catalog-panel__header">
          <i class="el-icon-folder-opened" />
          <span>课件目录</span>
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

      <!-- 右侧课件列表 -->
      <div class="m-table-panel">
        <space-table-page
          v-loading="tableLoading"
          :action="handleSearch"
          :columns="tableProps"
          :table-data="tableData"
          :search-form="searchForm"
          :search-props="searchProps"
          :page-props="pageProps"
          :table-index="false"
          size="small"
        >
          <template #search>
            <span class="u-search-label">课件格式</span>
            <el-select
              v-model="searchForm.format"
              placeholder="请选择课件格式"
              clearable
              class="f-format-select"
              @change="handleSearch"
            >
              <el-option
                v-for="item in formatOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <el-input
              v-model="searchForm.keyword"
              placeholder="请输入名称关键词搜索"
              clearable
              prefix-icon="el-icon-search"
              class="f-keyword-input"
              @keyup.enter.native="handleSearch"
            />
            <el-button type="primary" size="small" @click="handleSearch"
              >搜索</el-button
            >
            <div class="f-search-actions">
              <el-button
                type="primary"
                icon="el-icon-plus"
                size="small"
                @click="handleUpload"
              >
                上传
              </el-button>
            </div>
          </template>

          <template #coursewareName="{ row }">
            <div class="m-courseware-name">
              <i :class="cpFileIconClass(row.format)" />
              <span class="u-ellipsis" :title="row.coursewareName">{{
                row.coursewareName
              }}</span>
            </div>
          </template>

          <template #columnAfter>
            <el-table-column
              label="操作"
              width="180"
              fixed="right"
              align="center"
            >
              <template slot-scope="scope">
                <el-button
                  type="text"
                  size="small"
                  @click="handlePreview(scope.row)"
                  >预览</el-button
                >
                <el-button
                  type="text"
                  size="small"
                  @click="handleEdit(scope.row)"
                  >编辑</el-button
                >
                <el-button
                  type="text"
                  size="small"
                  class="u-danger-text"
                  @click="handleDelete(scope.row)"
                >
                  删除
                </el-button>
              </template>
            </el-table-column>
          </template>
        </space-table-page>
      </div>
    </div>
  </page-card>
</template>

<script>
import {
  LIBRARY_TAB_LIST,
  COURSEWARE_FORMAT_OPTIONS,
  COURSEWARE_CATALOG_TREE,
  loadCoursewareList,
  saveCoursewareList,
  collectCategoryIds
} from "./mock/courseware-library-mock";

export default {
  name: "PhEhsPtCoursewareLibrary",
  data() {
    return {
      activeLibraryTab: "group",
      activeCategoryId: "cat-safety",
      libraryTabList: LIBRARY_TAB_LIST,
      formatOptions: COURSEWARE_FORMAT_OPTIONS,
      catalogTree: COURSEWARE_CATALOG_TREE,
      treeProps: { label: "label", children: "children" },
      allData: [],
      tableData: [],
      tableLoading: false,
      searchForm: {
        format: "",
        keyword: ""
      },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: false
      },
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 20
      }
    };
  },
  computed: {
    tableProps() {
      return [
        {
          prop: "coursewareName",
          label: "课件名称",
          attrs: { minWidth: 280, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "format",
          label: "课件格式",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "fileSize",
          label: "课件大小",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "learnDuration",
          label: "学习时长",
          attrs: { minWidth: 110, align: "center" }
        },
        {
          prop: "allowDownload",
          label: "是否允许下载",
          attrs: { minWidth: 110, align: "center" }
        },
        {
          prop: "uploader",
          label: "上传人",
          attrs: { minWidth: 120, showOverflowTooltip: true }
        },
        { prop: "uploadTime", label: "上传时间", attrs: { minWidth: 160 } }
      ];
    }
  },
  mounted() {
    this.restoreRouteContext();
    this.initList();
  },
  activated() {
    this.restoreRouteContext();
    this.initList();
  },
  methods: {
    /**
     * 文件图标样式
     * @param {string} format - 课件格式
     */
    /**
     * 初始化列表
     */
    initList() {
      this.allData = loadCoursewareList();
      this.handleSearch();
    },
    /**
     * 恢复路由上下文（上传返回后）
     */
    restoreRouteContext() {
      const { libraryType, categoryId } = this.$route.query;
      if (libraryType && this.libraryTabList.some(t => t.key === libraryType)) {
        this.activeLibraryTab = libraryType;
      }
      if (categoryId) {
        this.activeCategoryId = categoryId;
      }
    },
    /**
     * 文件图标样式
     * @param {string} format - 课件格式
     */
    cpFileIconClass(format) {
      const f = (format || "").toUpperCase();
      if (f === "MP4") {
        return "el-icon-video-play u-file-icon u-file-icon--video";
      }
      if (f === "PDF") {
        return "el-icon-document u-file-icon u-file-icon--pdf";
      }
      return "el-icon-document u-file-icon";
    },
    /**
     * 筛选列表
     */
    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const format = this.searchForm.format;
      const categoryIds = collectCategoryIds(this.activeCategoryId);
      return this.allData.filter(row => {
        if (row.libraryType !== this.activeLibraryTab) {
          return false;
        }
        if (!categoryIds.includes(row.categoryId)) {
          return false;
        }
        const matchKw =
          !kw ||
          String(row.coursewareName || "")
            .toLowerCase()
            .includes(kw);
        const matchFormat = !format || row.format === format;
        return matchKw && matchFormat;
      });
    },
    /**
     * 查询列表
     */
    handleSearch() {
      this.tableLoading = true;
      const list = this.getFilteredList();
      this.pageProps.total = list.length;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.tableData = list.slice(start, start + this.pageProps.pageSize);
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 切换课件库类型
     * @param {string} key - 库类型
     */
    handleLibraryTabChange(key) {
      if (this.activeLibraryTab === key) {
        return;
      }
      this.activeLibraryTab = key;
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 目录树节点点击
     * @param {Object} data - 节点数据
     */
    handleCategoryClick(data) {
      if (!data || !data.id) {
        return;
      }
      this.activeCategoryId = data.id;
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 上传课件
     */
    handleUpload() {
      this.$router.push({
        name: "PingHuEhsPtCoursewareUpload",
        query: {
          libraryType: this.activeLibraryTab,
          categoryId: this.activeCategoryId
        }
      });
    },
    /**
     * 预览课件
     * @param {Object} row - 行数据
     */
    handlePreview(row) {
      this.$router.push({
        name: "PingHuEhsPtCoursewarePreview",
        params: { id: String(row.id) },
        query: {
          libraryType: this.activeLibraryTab,
          categoryId: this.activeCategoryId
        }
      });
    },
    /**
     * 编辑课件
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      this.$router.push({
        name: "PingHuEhsPtCoursewareUpload",
        query: {
          id: row.id,
          libraryType: row.libraryType,
          categoryId: row.categoryId
        }
      });
    },
    /**
     * 删除课件
     * @param {Object} row - 行数据
     */
    handleDelete(row) {
      this.$confirm(`确认删除课件「${row.coursewareName}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          this.allData = this.allData.filter(item => item.id !== row.id);
          saveCoursewareList(this.allData);
          this.handleSearch();
          this.$message.success("删除成功");
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.courseware-library-page {
  ::v-deep .page-card__content {
    padding-top: 12px;
  }

  .m-breadcrumb {
    margin-bottom: 12px;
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

  .m-lib-tab-bar {
    display: flex;
    margin-bottom: 16px;
    border-radius: 4px;
    overflow: hidden;

    &__item {
      flex: 1;
      max-width: 200px;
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
    width: 220px;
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
    max-height: 560px;
    overflow-y: auto;
  }

  .m-table-panel {
    flex: 1;
    min-width: 0;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    padding: 12px;
    background: #fff;
  }

  .u-search-label {
    margin-right: 8px;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  .f-format-select {
    width: 150px;
    margin-right: 12px;
  }

  .f-keyword-input {
    width: 220px;
    margin-right: 8px;
  }

  .f-search-actions {
    margin-left: auto;
    display: inline-flex;
    gap: 8px;
  }

  .m-courseware-name {
    display: flex;
    align-items: center;
    gap: 8px;

    .u-file-icon {
      flex-shrink: 0;
      font-size: 18px;
      color: #909399;

      &--video {
        color: #f56c6c;
      }

      &--pdf {
        color: #f56c6c;
      }
    }

    .u-ellipsis {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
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
