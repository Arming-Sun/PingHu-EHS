<template>
  <page-card border class="certificate-management-page ph-ehs-tabs-left">
    <template #header>
      <el-tabs v-model="activeTab" class="m-page-tabs m-main-tabs">
        <el-tab-pane label="证书清单" name="list" />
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
        <div class="m-filter-wrap">
          <div class="m-filter-row">
            <span class="u-search-label">证书分类</span>
            <el-select
              v-model="searchForm.certCategory"
              placeholder="全部"
              clearable
              class="f-filter-select"
              @change="handleFilterChange"
            >
              <el-option
                v-for="item in certCategoryOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <span class="u-search-label">证书类型</span>
            <el-select
              v-model="searchForm.certType"
              placeholder="全部"
              clearable
              class="f-filter-select"
              @change="handleFilterChange"
            >
              <el-option
                v-for="item in certTypeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <span class="u-search-label">复审状态</span>
            <el-select
              v-model="searchForm.reviewStatus"
              placeholder="全部"
              clearable
              class="f-filter-select"
              @change="handleFilterChange"
            >
              <el-option
                v-for="item in reviewStatusOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <span class="u-search-label">需要复审</span>
            <el-select
              v-model="searchForm.needReview"
              placeholder="全部"
              clearable
              class="f-filter-select f-filter-select--short"
              @change="handleFilterChange"
            >
              <el-option
                v-for="item in needReviewOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <span class="u-search-label">证书到期状态</span>
            <el-select
              v-model="searchForm.expiryStatus"
              placeholder="全部"
              clearable
              class="f-filter-select"
              @change="handleFilterChange"
            >
              <el-option
                v-for="item in expiryStatusOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
          <div class="m-filter-row m-filter-row--second">
            <el-input
              v-model="searchForm.keyword"
              placeholder="请输入证书名称/姓名搜索"
              clearable
              prefix-icon="el-icon-search"
              class="f-keyword-input"
              @keyup.enter.native="handleFilterChange"
            />
            <div class="f-search-actions">
              <el-button type="primary" icon="el-icon-plus" @click="handleAdd"
                >新增</el-button
              >
              <el-button
                type="primary"
                plain
                icon="el-icon-upload2"
                @click="handleImport"
                >导入</el-button
              >
              <el-button
                type="primary"
                plain
                icon="el-icon-download"
                @click="handleExport"
                >导出</el-button
              >
            </div>
          </div>
        </div>
      </template>

      <template #reviewStatus="{ row }">
        <span class="u-status-tag" :style="getStatusTagStyle(row.reviewStatus)">
          {{ row.reviewStatus }}
        </span>
      </template>

      <template #remainingDays="{ row }">
        <span :class="{ 'u-warn-days': isWarnDays(row) }">
          {{ formatRemainingDays(row.remainingDays) }}
        </span>
      </template>

      <template #expiryStatus="{ row }">
        <span class="u-status-tag" :style="getStatusTagStyle(row.expiryStatus)">
          {{ row.expiryStatus }}
        </span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="220" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleEdit(scope.row)"
              >编辑</el-button
            >
            <el-button type="text" size="small" @click="handleReview(scope.row)"
              >证书复审</el-button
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

    <certificate-review-dialog
      ref="reviewDialog"
      :visible.sync="reviewDialogVisible"
      :cert-row="reviewCertRow"
    />
  </page-card>
</template>

<script>
import CertificateReviewDialog from "./components/CertificateReviewDialog.vue";
import {
  CERT_CATEGORY_OPTIONS,
  CERT_TYPE_OPTIONS,
  REVIEW_STATUS_OPTIONS,
  NEED_REVIEW_OPTIONS,
  EXPIRY_STATUS_OPTIONS,
  MOCK_CERTIFICATE_LIST,
  buildExtendedCertificateList,
  getStatusTagStyle
} from "./mock/certificate-management-mock";

export default {
  name: "PhEhsDutyCertificateManagement",
  components: { CertificateReviewDialog },
  data() {
    return {
      activeTab: "list",
      certCategoryOptions: CERT_CATEGORY_OPTIONS,
      certTypeOptions: CERT_TYPE_OPTIONS,
      reviewStatusOptions: REVIEW_STATUS_OPTIONS,
      needReviewOptions: NEED_REVIEW_OPTIONS,
      expiryStatusOptions: EXPIRY_STATUS_OPTIONS,
      allData: [],
      tableData: [],
      tableLoading: false,
      searchForm: {
        certCategory: "",
        certType: "",
        reviewStatus: "",
        needReview: "",
        expiryStatus: "",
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
      reviewDialogVisible: false,
      reviewCertRow: null,
      tableProps: [
        {
          prop: "certCategory",
          label: "证书分类",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "certType",
          label: "证书类型",
          attrs: { minWidth: 130, showOverflowTooltip: true }
        },
        {
          prop: "employeeName",
          label: "员工姓名",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "employeePhone",
          label: "员工手机号",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "certName",
          label: "证书名称",
          attrs: { minWidth: 180, showOverflowTooltip: true }
        },
        {
          prop: "reviewStatus",
          label: "复审状态",
          attrs: { minWidth: 90, align: "center" },
          slot: true
        },
        {
          prop: "remainingDays",
          label: "剩余到期天数",
          attrs: { minWidth: 110, align: "center" },
          slot: true
        },
        {
          prop: "expiryStatus",
          label: "证书到期状态",
          attrs: { minWidth: 110, align: "center" },
          slot: true
        }
      ]
    };
  },
  mounted() {
    this.allData = buildExtendedCertificateList(MOCK_CERTIFICATE_LIST);
    this.pageProps.total = this.allData.length;
    this.handleSearch();
  },
  methods: {
    getStatusTagStyle,
    /**
     * 筛选条件变更时重置页码并查询
     */
    handleFilterChange() {
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 格式化剩余天数
     * @param {number|null} days - 剩余天数
     */
    formatRemainingDays(days) {
      if (days === null || days === undefined || days === "") {
        return "--";
      }
      return days;
    },
    /**
     * 是否预警天数
     * @param {Object} row - 行数据
     */
    isWarnDays(row) {
      return (
        typeof row.remainingDays === "number" &&
        row.remainingDays <= 30 &&
        row.remainingDays >= 0
      );
    },
    getFilteredList() {
      const kw = (this.searchForm.keyword || "").trim().toLowerCase();
      return this.allData.filter(row => {
        const matchCategory =
          !this.searchForm.certCategory ||
          row.certCategory === this.searchForm.certCategory;
        const matchType =
          !this.searchForm.certType ||
          row.certType === this.searchForm.certType;
        const matchReview =
          !this.searchForm.reviewStatus ||
          row.reviewStatus === this.searchForm.reviewStatus;
        const matchExpiry =
          !this.searchForm.expiryStatus ||
          row.expiryStatus === this.searchForm.expiryStatus;
        const matchNeedReview =
          !this.searchForm.needReview ||
          (this.searchForm.needReview === "yes"
            ? row.needReview
            : !row.needReview);
        const matchKw =
          !kw ||
          [
            row.certName,
            row.employeeName,
            row.employeePhone,
            row.certType
          ].some(v =>
            String(v || "")
              .toLowerCase()
              .includes(kw)
          );
        return (
          matchCategory &&
          matchType &&
          matchReview &&
          matchExpiry &&
          matchNeedReview &&
          matchKw
        );
      });
    },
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
      this.$router.push({ name: "PhEhsDutyCertificateAdd" });
    },
    handleImport() {
      this.$message.info("导入功能待开发");
    },
    handleExport() {
      this.$message.info("导出功能待开发");
    },
    handleEdit(row) {
      this.$message.info(`编辑证书：${row.certName}`);
    },
    handleReview(row) {
      if (!row) {
        return;
      }
      this.reviewCertRow = { ...row };
      this.reviewDialogVisible = true;
    },
    handleDelete(row) {
      this.$confirm(
        `确认删除「${row.employeeName}」的证书「${row.certName}」？`,
        "提示",
        {
          type: "warning"
        }
      )
        .then(() => {
          const idx = this.allData.findIndex(i => i.id === row.id);
          if (idx > -1) {
            this.allData.splice(idx, 1);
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

.certificate-management-page {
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

  .m-filter-wrap {
    width: 100%;
  }

  .m-filter-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    margin-bottom: 10px;

    &--second {
      margin-bottom: 0;
      justify-content: space-between;
    }
  }

  .u-search-label {
    margin: 0 6px 0 12px;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;

    &:first-child {
      margin-left: 0;
    }
  }

  .f-filter-select {
    width: 130px;

    &--short {
      width: 100px;
    }
  }

  .f-keyword-input {
    width: 260px;
  }

  .f-search-actions {
    display: inline-flex;
    gap: 8px;
    margin-left: auto;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 10px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
    line-height: 1.4;
  }

  .u-warn-days {
    color: #e6a23c;
    font-weight: 500;
  }

  .u-danger-text {
    color: #f56c6c !important;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
    color: #303133;
  }

  ::v-deep .el-table--striped .el-table__body tr.el-table__row--striped td {
    background: #fafbfc;
  }
}
</style>
