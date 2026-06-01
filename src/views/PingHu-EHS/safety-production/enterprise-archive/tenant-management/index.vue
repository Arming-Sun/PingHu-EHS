<template>
  <page-card border class="tenant-management-page ph-ehs-tabs-left">
    <template #header>
      <el-tabs
        v-model="activeTab"
        class="m-page-tabs m-main-tabs"
        @tab-click="handleTabChange"
      >
        <el-tab-pane label="服务项目" name="service" />
        <el-tab-pane label="黑名单列表" name="blacklist" />
      </el-tabs>
    </template>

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
        <span class="u-search-label">资源类型：</span>
        <el-select
          v-model="searchForm.resourceType"
          placeholder="请选择资源类型"
          clearable
          style="width: 160px"
          @change="handleSearch"
        >
          <el-option
            v-for="item in resourceTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <span class="u-search-label">搜索查询：</span>
        <el-input
          v-model="searchForm.keyword"
          placeholder="请输入客户查询关键词"
          clearable
          prefix-icon="el-icon-search"
          class="f-keyword-input"
          @keyup.enter.native="handleSearch"
        />
        <div class="f-search-actions">
          <el-button
            v-if="activeTab === 'service'"
            type="primary"
            icon="el-icon-plus"
            @click="handleAdd"
          >
            新增
          </el-button>
          <el-button
            type="primary"
            plain
            icon="el-icon-upload2"
            @click="handleImport"
            >导入</el-button
          >
        </div>
      </template>

      <template #customerNature="{ row }">
        <span
          class="u-nature-tag"
          :class="
            row.customerNature === '企业客户'
              ? 'is-enterprise'
              : 'is-individual'
          "
        >
          {{ row.customerNature }}
        </span>
      </template>

      <template #columnAfter>
        <el-table-column
          label="操作"
          :width="activeTab === 'service' ? 300 : 260"
          fixed="right"
          align="center"
        >
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click="handleProjectDetail(scope.row)"
              >项目详情</el-button
            >
            <el-button type="text" size="small" @click="handleEdit(scope.row)"
              >编辑</el-button
            >
            <el-button
              v-if="activeTab === 'service'"
              type="text"
              size="small"
              @click="handleAddBlacklist(scope.row)"
            >
              加入黑名单
            </el-button>
            <el-button
              v-else
              type="text"
              size="small"
              @click="handleRemoveBlacklist(scope.row)"
            >
              移出黑名单
            </el-button>
            <el-button
              type="text"
              size="small"
              class="u-danger-text"
              @click="handleDelete(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import {
  RESOURCE_TYPE_OPTIONS,
  MOCK_SERVICE_PROJECT_LIST,
  MOCK_BLACKLIST_LIST
} from "./mock/tenant-management-mock";

export default {
  name: "PhEhsEaTenantManagement",
  data() {
    return {
      activeTab: "service",
      resourceTypeOptions: RESOURCE_TYPE_OPTIONS,
      serviceList: [],
      blacklistList: [],
      tableData: [],
      tableLoading: false,
      searchForm: {
        resourceType: "",
        keyword: ""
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
      },
      tableProps: [
        {
          prop: "customerName",
          label: "客户名称",
          attrs: { minWidth: 180, showOverflowTooltip: true, fixed: "left" }
        },
        { prop: "adminAccount", label: "管理员账号", attrs: { minWidth: 120 } },
        {
          prop: "customerNature",
          label: "客户性质",
          attrs: { minWidth: 110, align: "center" },
          slot: true
        },
        { prop: "chargePerson", label: "客户负责人", attrs: { minWidth: 100 } },
        {
          prop: "chargePhone",
          label: "客户负责人手机号",
          attrs: { minWidth: 140 }
        }
      ]
    };
  },
  mounted() {
    this.serviceList = MOCK_SERVICE_PROJECT_LIST.map(item => ({ ...item }));
    this.blacklistList = MOCK_BLACKLIST_LIST.map(item => ({ ...item }));
    this.handleSearch();
  },
  methods: {
    /**
     * 切换标签页
     */
    handleTabChange() {
      this.searchForm = { resourceType: "", keyword: "" };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 当前数据源
     */
    getCurrentAllData() {
      return this.activeTab === "service"
        ? this.serviceList
        : this.blacklistList;
    },
    /**
     * 筛选列表
     */
    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      const resourceType = this.searchForm.resourceType;
      return this.getCurrentAllData().filter(row => {
        const matchType = !resourceType || row.resourceType === resourceType;
        const fields = [
          row.customerName,
          row.adminAccount,
          row.chargePerson,
          row.chargePhone,
          row.customerNature
        ];
        const matchKw =
          !kw ||
          fields.some(v =>
            String(v || "")
              .toLowerCase()
              .includes(kw)
          );
        return matchType && matchKw;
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
    handleAdd() {
      this.$message.info("新增客户功能待开发");
    },
    handleImport() {
      this.$message.info("导入功能待开发");
    },
    handleProjectDetail(row) {
      this.$router.push({
        name: "PingHuEhsEaTenantProjectDetail",
        params: { id: String(row.id) }
      });
    },
    handleEdit(row) {
      this.$message.info(`编辑客户：${row.customerName}`);
    },
    handleAddBlacklist(row) {
      this.$confirm(`确认将「${row.customerName}」加入黑名单？`, "提示", {
        type: "warning"
      })
        .then(() => {
          const idx = this.serviceList.findIndex(item => item.id === row.id);
          if (idx > -1) {
            const [item] = this.serviceList.splice(idx, 1);
            item.isBlacklisted = true;
            this.blacklistList.unshift(item);
          }
          this.$message.success("已加入黑名单");
          this.handleSearch();
        })
        .catch(() => {});
    },
    handleRemoveBlacklist(row) {
      this.$confirm(`确认将「${row.customerName}」移出黑名单？`, "提示", {
        type: "warning"
      })
        .then(() => {
          const idx = this.blacklistList.findIndex(item => item.id === row.id);
          if (idx > -1) {
            const [item] = this.blacklistList.splice(idx, 1);
            item.isBlacklisted = false;
            this.serviceList.unshift(item);
          }
          this.$message.success("已移出黑名单");
          this.handleSearch();
        })
        .catch(() => {});
    },
    handleDelete(row) {
      this.$confirm(`确认删除客户「${row.customerName}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          const list = this.getCurrentAllData();
          const idx = list.findIndex(item => item.id === row.id);
          if (idx > -1) {
            list.splice(idx, 1);
          }
          this.$message.success("删除成功");
          this.handleSearch();
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../../styles/page-tabs-left.scss";

.tenant-management-page {
  @include ph-ehs-page-tabs-left;

  .m-main-tabs {
    ::v-deep .el-tabs__item.is-active {
      color: #409eff;
      font-weight: 500;
    }
    ::v-deep .el-tabs__active-bar {
      background-color: #409eff;
    }
  }

  .u-search-label {
    margin: 0 4px 0 12px;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;

    &:first-child {
      margin-left: 0;
    }
  }

  .f-keyword-input {
    width: 240px;
  }

  .f-search-actions {
    margin-left: auto;
    display: inline-flex;
    gap: 8px;
  }

  .u-nature-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;

    &.is-enterprise {
      color: #409eff;
      background: #ecf5ff;
      border-color: #b3d8ff;
    }

    &.is-individual {
      color: #e6a23c;
      background: #fdf6ec;
      border-color: #f5dab1;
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
