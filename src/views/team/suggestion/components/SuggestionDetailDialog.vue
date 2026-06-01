<template>
  <space-dialog
    :visible.sync="visible"
    title="建议详情"
    width="800px"
    :show-footer="false"
    custom-class="suggestion-detail-dialog"
  >
    <el-table :data="tableData" border size="small" class="detail-table">
      <el-table-column label="项目" width="120" align="center">
        <template slot-scope="{ row }">
          {{ row.label }}
        </template>
      </el-table-column>
      <el-table-column label="内容">
        <template slot-scope="{ row }">
          <template v-if="row.type === 'files'">
            <div v-if="row.value && row.value.length" class="file-list">
              <el-link
                v-for="(file, index) in row.value"
                :key="index"
                type="primary"
                :href="file.url"
                target="_blank"
                class="file-item"
              >
                <i class="el-icon-document"></i>
                {{ file.name }}
              </el-link>
            </div>
            <span v-else>--</span>
          </template>
          <template v-else-if="row.type === 'status'">
            <el-tag
              :type="
                row.value === 'pending'
                  ? 'warning'
                  : row.value === 'approved'
                  ? 'success'
                  : 'danger'
              "
            >
              {{
                row.value === "pending"
                  ? "待审核"
                  : row.value === "approved"
                  ? "已通过"
                  : "已驳回"
              }}
            </el-tag>
          </template>
          <template v-else>
            {{ row.value || "--" }}
          </template>
        </template>
      </el-table-column>
    </el-table>
  </space-dialog>
</template>

<script>
export default {
  name: "SuggestionDetailDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    form: {
      type: Object,
      default: () => ({})
    }
  },
  computed: {
    tableData() {
      return [
        { label: "建议标题", value: this.form.title },
        { label: "建议类型", value: this.form.type },
        { label: "提交人", value: this.form.submitter },
        { label: "提交时间", value: this.form.submitTime },
        { label: "审核状态", value: this.form.status, type: "status" },
        { label: "建议内容", value: this.form.content },
        { label: "附件", value: this.form.attachments, type: "files" },
        { label: "审核人", value: this.form.auditor },
        { label: "审核时间", value: this.form.auditTime },
        { label: "审核意见", value: this.form.auditRemark }
      ];
    }
  }
};
</script>

<style lang="scss" scoped>
.suggestion-detail-dialog {
  .detail-table {
    margin: -10px;
    ::v-deep {
      .el-table__header-wrapper {
        display: none;
      }
      .el-table__body {
        width: 100% !important;
      }
      .el-table__row {
        background-color: #fff;
      }
      .el-table__cell {
        padding: 12px;
        &:first-child {
          background-color: #f5f7fa;
          color: #606266;
          font-weight: normal;
        }
      }
    }
  }
  .file-list {
    display: flex;
    flex-wrap: wrap;
    margin: -4px;
    .file-item {
      margin: 4px 12px 4px 4px;
      .el-icon-document {
        margin-right: 4px;
      }
    }
  }
}
</style>
