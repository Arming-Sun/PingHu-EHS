<template>
  <space-dialog
    title="详情"
    :visible.sync="dialogVisible"
    width="960px"
    top="5vh"
    cancel-text="关闭"
    @cancel="handleClose"
  >
    <!-- 随手拍信息 -->
    <div class="m-detail-section">
      <div class="m-detail-section__header">随手拍信息</div>
      <div class="m-detail-section__body">
        <el-row :gutter="20" class="m-detail-row">
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">上报人员</span>
              <span class="m-detail-item__value">{{
                displayText(detail.reporter)
              }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">上报人员组织机构</span>
              <span class="m-detail-item__value">{{
                displayText(detail.reporterOrg)
              }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">隐患单位</span>
              <span class="m-detail-item__value">{{
                displayText(detail.hazardUnit)
              }}</span>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="20" class="m-detail-row">
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">隐患分类</span>
              <span class="m-detail-item__value">{{
                displayText(detail.hazardCategoryPath)
              }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">隐患描述</span>
              <span class="m-detail-item__value" :title="detail.hazardDesc">{{
                displayText(detail.hazardDesc)
              }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">上报时间</span>
              <span class="m-detail-item__value">{{
                displayText(detail.reportTime)
              }}</span>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="20" class="m-detail-row">
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">楼栋</span>
              <span class="m-detail-item__value">{{
                displayText(detail.building)
              }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">楼层</span>
              <span class="m-detail-item__value">{{
                displayText(detail.floor)
              }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item m-detail-item--image">
              <span class="m-detail-item__label">隐患图片</span>
              <div class="m-hazard-images">
                <template
                  v-if="detail.hazardImages && detail.hazardImages.length"
                >
                  <el-image
                    v-for="(img, idx) in detail.hazardImages"
                    :key="idx"
                    :src="img"
                    :preview-src-list="detail.hazardImages"
                    fit="cover"
                    class="m-hazard-images__thumb"
                  />
                </template>
                <div v-else class="m-hazard-images__placeholder">
                  <i class="el-icon-picture-outline" />
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="20" class="m-detail-row">
          <el-col :span="18">
            <div class="m-detail-item">
              <span class="m-detail-item__label">隐患位置</span>
              <span class="m-detail-item__value">{{
                displayText(detail.hazardLocation)
              }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <el-button
              type="text"
              class="m-view-location-btn"
              @click="handleViewLocation('report')"
            >
              查看位置
            </el-button>
          </el-col>
        </el-row>
      </div>
    </div>

    <!-- 审核信息 -->
    <div class="m-detail-section">
      <div class="m-detail-section__header">审核信息</div>
      <div class="m-detail-section__body">
        <el-row :gutter="20" class="m-detail-row">
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">审核状态</span>
              <span
                class="u-status-tag"
                :style="getStatusStyle(detail.auditStatus)"
              >
                {{ displayText(detail.auditStatus) }}
              </span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">隐患确认</span>
              <span
                class="u-status-tag"
                :style="getStatusStyle(detail.confirmStatus)"
              >
                {{ displayText(detail.confirmStatus) }}
              </span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">审核人员</span>
              <span class="m-detail-item__value">{{
                displayText(detail.auditor)
              }}</span>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="20" class="m-detail-row">
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">审核时间</span>
              <span class="m-detail-item__value">{{
                displayText(detail.auditTime)
              }}</span>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>

    <!-- 隐患信息 -->
    <div v-if="cpShowHazardInfo" class="m-detail-section">
      <div class="m-detail-section__header">隐患信息</div>
      <div class="m-detail-section__body">
        <el-row :gutter="20" class="m-detail-row">
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">隐患整改人员</span>
              <span class="m-detail-item__value">{{
                displayText(detail.rectifyPerson)
              }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item m-detail-item--inline">
              <span class="m-detail-item__label">隐患位置</span>
              <span class="m-detail-item__value">{{
                displayText(detail.formalHazardLocation)
              }}</span>
              <el-button
                type="text"
                class="m-view-location-btn"
                @click="handleViewLocation('formal')"
              >
                查看位置
              </el-button>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">隐患等级</span>
              <span class="m-detail-item__value">{{
                displayText(detail.hazardLevel)
              }}</span>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="20" class="m-detail-row">
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">法规依据</span>
              <span class="m-detail-item__value">{{
                displayText(detail.legalBasis)
              }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">合规要求</span>
              <span class="m-detail-item__value">{{
                displayText(detail.complianceRequirement)
              }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="m-detail-item">
              <span class="m-detail-item__label">法律原文</span>
              <span class="m-detail-item__value">{{
                displayText(detail.legalText)
              }}</span>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>

    <template #footer>
      <el-button @click="handleClose">关闭</el-button>
    </template>
  </space-dialog>
</template>

<script>
import { getStatusTagStyle } from "../../mock/hazard-governance-constants";
import { buildSnapshotDetail } from "../mock/snapshot-detail-mock";

const EMPTY_DETAIL = () => buildSnapshotDetail();

export default {
  name: "SnapshotDetailDialog",
  data() {
    return {
      dialogVisible: false,
      detail: EMPTY_DETAIL()
    };
  },
  computed: {
    cpShowHazardInfo() {
      return (
        this.detail.auditStatus === "已审核" &&
        this.detail.confirmStatus === "已确认"
      );
    }
  },
  methods: {
    getStatusStyle: getStatusTagStyle,
    displayText(val) {
      return val === undefined || val === null || val === "" ? "--" : val;
    },
    open(row) {
      this.detail = buildSnapshotDetail(row);
      this.dialogVisible = true;
    },
    handleClose() {
      this.dialogVisible = false;
    },
    handleViewLocation(type) {
      const loc =
        type === "formal"
          ? this.detail.formalHazardLocation
          : this.detail.hazardLocation;
      this.$message.info(`查看隐患位置：${loc || "--"}`);
    }
  }
};
</script>

<style lang="scss" scoped>
.m-detail-section {
  margin-bottom: 16px;
  border: 1px solid #dce8f5;
  border-radius: 4px;
  overflow: hidden;

  &:last-child {
    margin-bottom: 0;
  }

  &__header {
    padding: 10px 16px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    background: linear-gradient(90deg, #eef5ff 0%, #f5faff 100%);
    border-bottom: 1px solid #dce8f5;
  }

  &__body {
    padding: 16px 16px 4px;
    background: #fff;
  }
}

.m-detail-row {
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
}

.m-detail-item {
  display: flex;
  align-items: flex-start;
  font-size: 13px;
  line-height: 1.6;
  min-height: 32px;

  &__label {
    flex-shrink: 0;
    width: 112px;
    color: #909399;
  }

  &__value {
    flex: 1;
    color: #303133;
    word-break: break-all;
  }

  &--image {
    align-items: center;
  }

  &--inline {
    flex-wrap: wrap;
    align-items: center;

    .m-view-location-btn {
      margin-left: 4px;
    }
  }
}

.m-hazard-images {
  display: flex;
  gap: 8px;

  &__thumb {
    width: 72px;
    height: 72px;
    border-radius: 4px;
    border: 1px solid #ebeef5;
  }

  &__placeholder {
    width: 72px;
    height: 72px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f5f7fa;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
    color: #c0c4cc;
    font-size: 28px;
  }
}

.m-view-location-btn {
  padding: 0 8px;
  font-size: 12px;
  color: #409eff;
  background: #ecf5ff;
  border-radius: 2px;
  line-height: 24px;
  height: 24px;

  &:hover {
    color: #66b1ff;
    background: #d9ecff;
  }
}

.u-status-tag {
  display: inline-block;
  padding: 2px 8px;
  font-size: 12px;
  border-radius: 2px;
  border: 1px solid;
}
</style>
