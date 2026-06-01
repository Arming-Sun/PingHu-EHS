<template>
  <space-dialog
    :visible.sync="visible"
    title="活动详情"
    width="800px"
    :show-footer="false"
    custom-class="activity-detail-dialog"
  >
    <el-table :data="tableData" border size="small" class="detail-table">
      <el-table-column label="项目" width="120" align="center">
        <template slot-scope="{ row }">
          {{ row.label }}
        </template>
      </el-table-column>
      <el-table-column label="内容">
        <template slot-scope="{ row }">
          <template v-if="row.type === 'photos'">
            <div v-if="row.value && row.value.length" class="photo-list">
              <el-image
                v-for="(url, index) in row.value"
                :key="index"
                :src="url"
                :preview-src-list="row.value"
                fit="cover"
                class="photo-item"
              >
                <div slot="error" class="image-slot">
                  <i class="el-icon-picture-outline"></i>
                </div>
              </el-image>
            </div>
            <span v-else>--</span>
          </template>
          <template v-else-if="row.type === 'files'">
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
  name: "ActivityDetailDialog",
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
        { label: "活动主题", value: this.form.title },
        { label: "活动时间", value: this.form.activityTime },
        { label: "活动地点", value: this.form.location },
        { label: "参加人员", value: this.form.participants },
        { label: "活动详情", value: this.form.record },
        { label: "活动照片", value: this.form.photos, type: "photos" },
        { label: "签到表附件", value: this.form.signInFiles, type: "files" }
      ];
    }
  }
};
</script>

<style lang="scss" scoped>
.activity-detail-dialog {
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
  .photo-list {
    display: flex;
    flex-wrap: wrap;
    margin: -8px;
    .photo-item {
      width: 120px;
      height: 120px;
      margin: 8px;
      border-radius: 4px;
      border: 1px solid #ebeef5;
      overflow: hidden;
      cursor: pointer;
      &:hover {
        border-color: #409eff;
      }
      ::v-deep {
        .el-image__inner {
          transition: all 0.3s;
          &:hover {
            transform: scale(1.05);
          }
        }
        .image-slot {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 100%;
          background: #f5f7fa;
          color: #909399;
          font-size: 30px;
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
