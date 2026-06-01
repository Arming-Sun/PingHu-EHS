<template>
  <page-card border class="enterprise-param-config-page">
    <div
      v-for="section in sectionList"
      :key="section.key"
      class="m-config-block"
    >
      <div class="m-config-block__head">
        <span class="m-config-block__title">
          <i class="el-icon-caret-right" />
          {{ section.title }}
        </span>
        <el-button
          type="primary"
          size="small"
          icon="el-icon-plus"
          @click="handleAdd(section)"
        >
          新增
        </el-button>
      </div>

      <el-table
        v-loading="sectionLoading[section.key]"
        :data="sectionTableData[section.key]"
        border
        stripe
        size="small"
        class="m-config-table"
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column
          :prop="section.nameProp"
          :label="section.nameLabel"
          min-width="160"
          show-overflow-tooltip
        />
        <el-table-column
          prop="creator"
          label="创建人"
          width="100"
          align="center"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.creator || "--" }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          label="创建时间"
          min-width="160"
          align="center"
        />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template slot-scope="scope">
            <span
              class="u-status-tag"
              :class="
                scope.row.status === '启用' ? 'is-enabled' : 'is-disabled'
              "
            >
              {{ scope.row.status }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160" align="center" fixed="right">
          <template slot-scope="scope">
            <template v-if="scope.row.status === '禁用'">
              <el-button
                type="text"
                size="small"
                @click="handleEdit(section, scope.row)"
                >编辑</el-button
              >
              <el-button
                type="text"
                size="small"
                @click="handleToggleStatus(section, scope.row)"
                >启用</el-button
              >
              <el-button
                type="text"
                size="small"
                class="u-danger-text"
                @click="handleDelete(section, scope.row)"
              >
                删除
              </el-button>
            </template>
            <template v-else>
              <el-button
                type="text"
                size="small"
                class="u-danger-text"
                @click="handleToggleStatus(section, scope.row)"
              >
                禁用
              </el-button>
            </template>
          </template>
        </el-table-column>
      </el-table>

      <div class="m-pagination-wrap">
        <el-pagination
          :current-page="sectionPage[section.key].currentPage"
          :page-size="sectionPage[section.key].pageSize"
          :total="sectionPage[section.key].total"
          :page-sizes="[10, 20, 50]"
          layout="total, prev, pager, next, sizes, jumper"
          small
          @size-change="size => handleSizeChange(section.key, size)"
          @current-change="page => handlePageChange(section.key, page)"
        />
      </div>
    </div>
  </page-card>
</template>

<script>
import {
  CONFIG_SECTION_LIST,
  MOCK_RESOURCE_TYPE_LIST,
  MOCK_TENANT_SOURCE_LIST,
  MOCK_PLAN_MODE_LIST
} from "./mock/enterprise-param-config-mock";

export default {
  name: "PhEhsEaEnterpriseParamConfig",
  data() {
    const sectionData = {};
    const sectionPage = {};
    const sectionTableData = {};
    const sectionLoading = {};
    CONFIG_SECTION_LIST.forEach(s => {
      sectionData[s.key] = [];
      sectionPage[s.key] = { currentPage: 1, pageSize: 10, total: 0 };
      sectionTableData[s.key] = [];
      sectionLoading[s.key] = false;
    });
    return {
      sectionList: CONFIG_SECTION_LIST,
      sectionData,
      sectionPage,
      sectionTableData,
      sectionLoading
    };
  },
  mounted() {
    this.sectionData.resourceType = MOCK_RESOURCE_TYPE_LIST.map(i => ({
      ...i
    }));
    this.sectionData.tenantSource = MOCK_TENANT_SOURCE_LIST.map(i => ({
      ...i
    }));
    this.sectionData.planMode = MOCK_PLAN_MODE_LIST.map(i => ({ ...i }));
    this.sectionList.forEach(s => this.loadSectionTable(s.key));
  },
  methods: {
    /**
     * 加载区块表格数据
     * @param {string} sectionKey - 区块 key
     */
    loadSectionTable(sectionKey) {
      this.sectionLoading[sectionKey] = true;
      const list = this.sectionData[sectionKey] || [];
      const page = this.sectionPage[sectionKey];
      page.total = list.length;
      const start = (page.currentPage - 1) * page.pageSize;
      this.sectionTableData[sectionKey] = list.slice(
        start,
        start + page.pageSize
      );
      this.$nextTick(() => {
        this.sectionLoading[sectionKey] = false;
      });
    },
    handlePageChange(sectionKey, page) {
      this.sectionPage[sectionKey].currentPage = page;
      this.loadSectionTable(sectionKey);
    },
    handleSizeChange(sectionKey, size) {
      this.sectionPage[sectionKey].pageSize = size;
      this.sectionPage[sectionKey].currentPage = 1;
      this.loadSectionTable(sectionKey);
    },
    handleAdd(section) {
      this.$message.info(`${section.title} - 新增功能待开发`);
    },
    handleEdit(section, row) {
      this.$message.info(`编辑「${row.configName}」`);
    },
    handleToggleStatus(section, row) {
      const next = row.status === "启用" ? "禁用" : "启用";
      const action = next === "启用" ? "启用" : "禁用";
      this.$confirm(`确认${action}「${row.configName}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          row.status = next;
          this.$message.success(`${action}成功`);
          this.loadSectionTable(section.key);
        })
        .catch(() => {});
    },
    handleDelete(section, row) {
      this.$confirm(`确认删除「${row.configName}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          const list = this.sectionData[section.key];
          const idx = list.findIndex(i => i.id === row.id);
          if (idx > -1) {
            list.splice(idx, 1);
          }
          this.$message.success("删除成功");
          this.loadSectionTable(section.key);
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.enterprise-param-config-page {
  ::v-deep .page-card__content {
    padding: 16px;
  }

  .m-config-block {
    margin-bottom: 24px;

    &:last-child {
      margin-bottom: 0;
    }

    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 16px;
      margin-bottom: 0;
      background: #eef3f9;
      border: 1px solid #e4e7ed;
      border-bottom: none;
      border-radius: 4px 4px 0 0;
    }

    &__title {
      display: flex;
      align-items: center;
      font-size: 14px;
      font-weight: 500;
      color: #303133;

      i {
        margin-right: 6px;
        color: #409eff;
        font-size: 16px;
      }
    }
  }

  .m-config-table {
    width: 100%;
  }

  .m-pagination-wrap {
    display: flex;
    justify-content: flex-end;
    padding: 12px 0 4px;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 10px;
    font-size: 12px;
    border-radius: 2px;
    color: #fff;

    &.is-enabled {
      background: #67c23a;
    }

    &.is-disabled {
      background: #f56c6c;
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
