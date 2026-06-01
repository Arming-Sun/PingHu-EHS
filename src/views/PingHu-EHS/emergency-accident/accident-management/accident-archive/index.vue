<template>
  <page-card :title="$route.meta.title" border class="accident-archive-page">
    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :table-index="true"
      index-lable="序号"
      size="small"
    >
      <template #search>
        <span class="u-search-label">事故名称</span>
        <el-input
          v-model="searchForm.accidentName"
          placeholder="请输入事故名称"
          clearable
          class="f-name-input"
          @keyup.enter.native="handleSearch"
        />
        <span class="u-search-label">事故等级</span>
        <el-select
          v-model="searchForm.accidentLevel"
          placeholder="请选择事故等级"
          clearable
          class="f-level-select"
          @change="handleSearch"
        >
          <el-option
            v-for="item in accidentLevelOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <div class="f-search-actions">
          <el-button type="primary" icon="el-icon-plus" @click="handleAdd"
            >新增事故档案</el-button
          >
        </div>
      </template>

      <template #accidentName="{ row }">
        <span class="u-ellipsis" :title="row.accidentName">{{
          row.accidentName
        }}</span>
      </template>

      <template #accidentLevel="{ row }">
        <span
          class="u-level-tag"
          :style="getAccidentLevelStyle(row.accidentLevel)"
        >
          {{ row.accidentLevel }}
        </span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="160" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >详情</el-button
            >
            <el-divider direction="vertical" />
            <el-button type="text" size="small" @click="handleEdit(scope.row)"
              >编辑</el-button
            >
            <el-divider direction="vertical" />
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
  </page-card>
</template>

<script>
import {
  ACCIDENT_LEVEL_OPTIONS,
  MOCK_ACCIDENT_ARCHIVE_LIST,
  loadArchiveListFromStorage,
  saveArchiveListToStorage,
  getAccidentLevelStyle
} from "./mock/accident-archive-mock";

export default {
  name: "PhEhsEaAccidentArchive",
  data() {
    return {
      allData: [],
      tableData: [],
      tableLoading: false,
      accidentLevelOptions: ACCIDENT_LEVEL_OPTIONS,
      searchForm: {
        accidentName: "",
        accidentLevel: ""
      },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      }
    };
  },
  computed: {
    tableProps() {
      return [
        {
          prop: "incidentUnit",
          label: "事发单位",
          attrs: { minWidth: 130, showOverflowTooltip: true }
        },
        {
          prop: "accidentName",
          label: "事故名称",
          attrs: { minWidth: 200, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "accidentLocation",
          label: "事故位置",
          attrs: { minWidth: 160, showOverflowTooltip: true }
        },
        { prop: "occurTime", label: "事故发生时间", attrs: { minWidth: 160 } },
        {
          prop: "accidentLevel",
          label: "事故等级",
          attrs: { minWidth: 110, align: "center" },
          slot: true
        },
        { prop: "updateBy", label: "更新人员", attrs: { minWidth: 90 } },
        { prop: "updateTime", label: "更新时间", attrs: { minWidth: 160 } }
      ];
    }
  },
  mounted() {
    this.initList();
    this.handleSearch();
  },
  activated() {
    this.initList();
    this.handleSearch();
  },
  methods: {
    getAccidentLevelStyle,
    /**
     * 初始化列表数据
     */
    initList() {
      const cached = loadArchiveListFromStorage();
      this.allData = (cached || MOCK_ACCIDENT_ARCHIVE_LIST).map(item => ({
        ...item
      }));
    },
    /**
     * 持久化列表
     */
    persistList() {
      saveArchiveListToStorage(this.allData);
    },
    /**
     * 筛选列表
     */
    getFilteredList() {
      const nameKw = (this.searchForm.accidentName || "").trim().toLowerCase();
      const level = this.searchForm.accidentLevel;
      return this.allData.filter(row => {
        const matchName =
          !nameKw ||
          String(row.accidentName || "")
            .toLowerCase()
            .includes(nameKw);
        const matchLevel = !level || row.accidentLevel === level;
        return matchName && matchLevel;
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
     * 新增事故档案
     */
    handleAdd() {
      this.$router.push({ name: "PhEhsEaAccidentArchiveAdd" });
    },
    /**
     * 编辑
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      this.$router.push({
        name: "PhEhsEaAccidentArchiveAdd",
        query: { id: row.id }
      });
    },
    /**
     * 详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      this.$router.push({
        name: "PingHuEhsEaAccidentArchiveDetail",
        params: { id: String(row.id) }
      });
    },
    /**
     * 删除
     * @param {Object} row - 行数据
     */
    handleDelete(row) {
      this.$confirm(`确认删除事故档案「${row.accidentName}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          this.allData = this.allData.filter(item => item.id !== row.id);
          this.persistList();
          this.handleSearch();
          this.$message.success("删除成功");
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.accident-archive-page {
  .u-search-label {
    margin: 0 8px 0 0;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  .f-name-input {
    width: 200px;
    margin-right: 16px;
  }

  .f-level-select {
    width: 160px;
    margin-right: 8px;
  }

  .f-search-actions {
    margin-left: auto;
    display: inline-flex;
    gap: 8px;
  }

  .u-ellipsis {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    vertical-align: middle;
  }

  .u-level-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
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
