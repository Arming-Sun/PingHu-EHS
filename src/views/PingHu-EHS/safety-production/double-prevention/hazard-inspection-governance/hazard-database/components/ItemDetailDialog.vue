<template>
  <space-dialog
    title="检查项详情"
    :visible.sync="dialogVisible"
    width="720px"
    @cancel="handleClose"
  >
    <div class="m-detail-section">
      <div class="m-detail-section__header">基本信息</div>
      <div class="m-detail-section__body">
        <el-row :gutter="16">
          <el-col :span="12">
            <div class="m-detail-item">
              <span class="m-detail-item__label">检查项</span>
              <span class="m-detail-item__value">{{ detail.itemTitle }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="m-detail-item">
              <span class="m-detail-item__label">隐患分类</span>
              <span class="m-detail-item__value">{{
                detail.categoryPath
              }}</span>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <div class="m-detail-item">
              <span class="m-detail-item__label">隐患等级</span>
              <span class="m-detail-item__value">{{ detail.hazardLevel }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="m-detail-item">
              <span class="m-detail-item__label">创建方式</span>
              <span class="m-detail-item__value">{{ detail.createType }}</span>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="24">
            <div class="m-detail-item">
              <span class="m-detail-item__label">关联隐患编号</span>
              <span class="m-detail-item__value">{{
                displayCode(detail.hazardCode)
              }}</span>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
    <div class="m-detail-section">
      <div class="m-detail-section__header">检查内容</div>
      <div class="m-detail-section__body m-detail-text">
        {{ detail.checkContent }}
      </div>
    </div>
    <div class="m-detail-section">
      <div class="m-detail-section__header">常见隐患</div>
      <div class="m-detail-section__body">
        <div
          v-for="(text, idx) in detail.commonHazards"
          :key="idx"
          class="m-hazard-line"
        >
          {{ idx + 1 }}. {{ text }}
        </div>
      </div>
    </div>
    <div v-if="detail.hazardDesc" class="m-detail-section">
      <div class="m-detail-section__header">隐患描述</div>
      <div class="m-detail-section__body m-detail-text">
        {{ detail.hazardDesc }}
      </div>
    </div>
    <template #footer>
      <el-button @click="handleClose">关闭</el-button>
    </template>
  </space-dialog>
</template>

<script>
export default {
  name: "ItemDetailDialog",
  data() {
    return {
      dialogVisible: false,
      detail: {}
    };
  },
  methods: {
    open(row) {
      this.detail = { ...row };
      this.dialogVisible = true;
    },
    handleClose() {
      this.dialogVisible = false;
    },
    displayCode(code) {
      return code || "--";
    }
  }
};
</script>

<style lang="scss" scoped>
.m-detail-section {
  margin-bottom: 12px;
  border: 1px solid #dce8f5;
  border-radius: 4px;
  overflow: hidden;

  &__header {
    padding: 8px 12px;
    font-size: 13px;
    font-weight: 600;
    background: linear-gradient(90deg, #eef5ff 0%, #f5faff 100%);
    border-bottom: 1px solid #dce8f5;
  }

  &__body {
    padding: 12px;
    background: #fff;
  }
}

.m-detail-item {
  display: flex;
  font-size: 13px;
  margin-bottom: 8px;

  &__label {
    width: 96px;
    color: #909399;
    flex-shrink: 0;
  }

  &__value {
    color: #303133;
    word-break: break-all;
  }
}

.m-detail-text {
  font-size: 13px;
  color: #303133;
  line-height: 1.6;
}

.m-hazard-line {
  font-size: 13px;
  color: #303133;
  line-height: 1.8;
}
</style>
