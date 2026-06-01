<template>
  <div class="certificate-review-dialog-wrap">
    <space-dialog
      title="证书复审"
      :visible.sync="innerVisible"
      width="920px"
      top="6vh"
      :append-to-body="true"
      :modal-append-to-body="true"
      :destroy-on-close="false"
      class="certificate-review-dialog"
      @handleClose="handleDialogClose"
    >
      <!-- 证书信息 -->
      <div class="m-detail-section">
        <div class="m-detail-section__header">证书信息</div>
        <div class="m-detail-section__body">
          <el-row :gutter="24">
            <el-col :span="12">
              <div class="m-detail-item">
                <span class="m-detail-item__label">证书编号</span>
                <span class="m-detail-item__value">{{
                  certInfo.certNumber || "--"
                }}</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="m-detail-item">
                <span class="m-detail-item__label">员工</span>
                <span class="m-detail-item__value">{{
                  certInfo.employeeName || "--"
                }}</span>
              </div>
            </el-col>
          </el-row>
          <el-row :gutter="24">
            <el-col :span="12">
              <div class="m-detail-item">
                <span class="m-detail-item__label">证书名称</span>
                <span class="m-detail-item__value">{{
                  certInfo.certName || "--"
                }}</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="m-detail-item">
                <span class="m-detail-item__label">发证日期</span>
                <span class="m-detail-item__value">{{
                  certInfo.issueDate || "--"
                }}</span>
              </div>
            </el-col>
          </el-row>
          <el-row :gutter="24">
            <el-col :span="12">
              <div class="m-detail-item m-detail-item--last">
                <span class="m-detail-item__label">证书类型</span>
                <span class="m-detail-item__value">{{
                  certInfo.certType || "--"
                }}</span>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>

      <!-- 复审记录 -->
      <div class="m-detail-section">
        <div class="m-detail-section__header">复审记录</div>
        <div class="m-detail-section__body m-record-section">
          <div class="m-record-toolbar">
            <el-input
              v-model="recordKeyword"
              placeholder="请输入记录人进行模糊查询"
              clearable
              prefix-icon="el-icon-search"
              size="small"
              class="f-record-search"
              @keyup.enter.native="handleRecordSearch"
              @clear="handleRecordSearch"
            />
            <el-button
              type="primary"
              size="small"
              icon="el-icon-plus"
              @click="handleAddRecord"
            >
              新增
            </el-button>
          </div>

          <el-table
            v-loading="recordLoading"
            :data="recordTableData"
            border
            size="small"
            class="m-record-table"
          >
            <el-table-column
              type="index"
              label="序号"
              width="60"
              align="center"
            />
            <el-table-column
              prop="lastReviewDate"
              label="最近复审日期"
              min-width="120"
              align="center"
            />
            <el-table-column
              prop="nextReviewDate"
              label="下次复审日期"
              min-width="120"
              align="center"
            />
            <el-table-column
              prop="recorder"
              label="记录人"
              min-width="90"
              align="center"
            />
            <el-table-column
              prop="recordTime"
              label="记录时间"
              min-width="160"
              align="center"
              show-overflow-tooltip
            />
            <el-table-column
              label="操作"
              width="120"
              align="center"
              fixed="right"
            >
              <template slot-scope="scope">
                <el-button
                  type="text"
                  size="small"
                  @click="handleEditRecord(scope.row)"
                  >编辑</el-button
                >
                <el-button
                  type="text"
                  size="small"
                  class="u-danger-text"
                  @click="handleDeleteRecord(scope.row)"
                >
                  删除
                </el-button>
              </template>
            </el-table-column>
            <template slot="empty">
              <div class="m-table-empty">
                <i class="el-icon-document m-table-empty__icon" />
                <p>暂无数据</p>
              </div>
            </template>
          </el-table>

          <div class="m-record-pagination">
            <span class="u-total-text">共 {{ recordPage.total }} 条</span>
            <el-pagination
              :current-page.sync="recordPage.currentPage"
              :page-size.sync="recordPage.pageSize"
              :total="recordPage.total"
              :page-sizes="[10, 20, 50]"
              layout="prev, pager, next, sizes, jumper"
              small
              @size-change="handleRecordSearch"
              @current-change="handleRecordSearch"
            />
          </div>
        </div>
      </div>

      <template slot="footer">
        <el-button @click="handleClose">关闭</el-button>
      </template>
    </space-dialog>

    <review-record-form-dialog
      ref="recordFormDialog"
      @confirm="handleRecordFormConfirm"
    />
  </div>
</template>

<script>
import ReviewRecordFormDialog from "./ReviewRecordFormDialog.vue";
import {
  getReviewRecords,
  addReviewRecord,
  updateReviewRecord,
  removeReviewRecord,
  enrichCertificateInfo
} from "../mock/certificate-review-mock";

export default {
  name: "CertificateReviewDialog",
  components: { ReviewRecordFormDialog },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    certRow: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      innerVisible: false,
      recordLoading: false,
      certInfo: {},
      recordKeyword: "",
      allRecords: [],
      recordTableData: [],
      recordPage: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      }
    };
  },
  watch: {
    visible: {
      immediate: true,
      handler(val) {
        this.innerVisible = val;
        if (val && this.certRow && this.certRow.id) {
          this.initDialog(this.certRow);
        }
      }
    },
    innerVisible(val) {
      this.$emit("update:visible", val);
      if (!val) {
        this.resetState();
      }
    }
  },
  methods: {
    /**
     * 打开证书复审弹窗（兼容 ref 调用）
     * @param {Object} row - 证书行数据
     */
    open(row) {
      this.initDialog(row);
      this.innerVisible = true;
      this.$emit("update:visible", true);
    },
    /**
     * 初始化弹窗数据
     * @param {Object} row - 证书行数据
     */
    initDialog(row) {
      if (!row) {
        return;
      }
      this.certInfo = enrichCertificateInfo(row);
      this.recordKeyword = "";
      this.recordPage.currentPage = 1;
      this.loadRecords();
    },
    handleDialogClose() {
      this.handleClose();
    },
    handleClose() {
      this.innerVisible = false;
    },
    resetState() {
      this.certInfo = {};
      this.recordKeyword = "";
      this.allRecords = [];
      this.recordTableData = [];
      this.recordPage = { total: 0, currentPage: 1, pageSize: 10 };
    },
    /**
     * 加载复审记录
     */
    loadRecords() {
      if (!this.certInfo.id) {
        return;
      }
      this.recordLoading = true;
      this.allRecords = getReviewRecords(this.certInfo.id).map(item => ({
        ...item
      }));
      this.handleRecordSearch();
      this.$nextTick(() => {
        this.recordLoading = false;
      });
    },
    /**
     * 筛选并分页复审记录
     */
    handleRecordSearch() {
      const kw = (this.recordKeyword || "").trim().toLowerCase();
      const filtered = this.allRecords.filter(item => {
        if (!kw) {
          return true;
        }
        return String(item.recorder || "")
          .toLowerCase()
          .includes(kw);
      });
      this.recordPage.total = filtered.length;
      const start =
        (this.recordPage.currentPage - 1) * this.recordPage.pageSize;
      this.recordTableData = filtered.slice(
        start,
        start + this.recordPage.pageSize
      );
    },
    handleAddRecord() {
      this.$refs.recordFormDialog.open("add");
    },
    handleEditRecord(row) {
      this.$refs.recordFormDialog.open("edit", row);
    },
    handleRecordFormConfirm({ mode, data }) {
      if (mode === "add") {
        addReviewRecord(this.certInfo.id, {
          ...data,
          recorder: "系统管理员"
        });
        this.$message.success("新增复审记录成功");
      } else {
        updateReviewRecord(this.certInfo.id, data);
        this.$message.success("编辑复审记录成功");
      }
      this.loadRecords();
    },
    handleDeleteRecord(row) {
      this.$confirm("确认删除该复审记录？", "提示", { type: "warning" })
        .then(() => {
          removeReviewRecord(this.certInfo.id, row.id);
          this.$message.success("删除成功");
          const maxPage =
            Math.ceil((this.recordPage.total - 1) / this.recordPage.pageSize) ||
            1;
          if (this.recordPage.currentPage > maxPage) {
            this.recordPage.currentPage = maxPage;
          }
          this.loadRecords();
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.certificate-review-dialog-wrap {
  ::v-deep .certificate-review-dialog {
    .m-detail-section {
      margin-bottom: 16px;
      border: 1px solid #dce8f5;
      border-radius: 4px;
      overflow: hidden;

      &__header {
        padding: 10px 14px;
        font-size: 14px;
        font-weight: 600;
        color: #303133;
        background: linear-gradient(90deg, #e8f4ff 0%, #f0f7ff 100%);
        border-bottom: 1px solid #dce8f5;
      }

      &__body {
        padding: 16px 18px 8px;
        background: #fff;
      }
    }

    .m-detail-item {
      display: flex;
      align-items: flex-start;
      font-size: 13px;
      margin-bottom: 14px;
      line-height: 1.5;

      &--last {
        margin-bottom: 6px;
      }

      &__label {
        flex-shrink: 0;
        width: 72px;
        color: #909399;
      }

      &__value {
        flex: 1;
        color: #303133;
        word-break: break-all;
      }
    }

    .m-record-section {
      padding-bottom: 12px;
    }

    .m-record-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    .f-record-search {
      width: 280px;
    }

    .m-record-table {
      width: 100%;

      th {
        background: #eef3f9 !important;
        font-weight: 600;
        color: #303133;
      }
    }

    .m-table-empty {
      padding: 32px 0;
      text-align: center;
      color: #c0c4cc;

      &__icon {
        font-size: 48px;
        margin-bottom: 8px;
        display: block;
      }

      p {
        margin: 0;
        font-size: 13px;
        color: #909399;
      }
    }

    .m-record-pagination {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      margin-top: 12px;
      gap: 12px;
    }

    .u-total-text {
      font-size: 13px;
      color: #606266;
      white-space: nowrap;
    }

    .u-danger-text {
      color: #f56c6c !important;
    }
  }
}
</style>
