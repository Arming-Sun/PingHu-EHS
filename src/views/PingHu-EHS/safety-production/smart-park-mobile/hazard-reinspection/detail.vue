<template>
  <div class="mobile-hazard-reinspection-detail-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">隐患复查详情</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="detailData">
      <div class="m-detail-body">
        <!-- 概要信息 -->
        <div class="m-summary-block">
          <div
            v-for="item in summaryFields"
            :key="item.prop"
            class="m-summary-row"
            :class="{ 'm-summary-row--image': item.type === 'image' }"
          >
            <span class="m-summary-row__label">{{ item.label }}</span>
            <template v-if="item.type === 'image'">
              <div class="m-hazard-thumb" @click="handlePreviewImage">
                <i class="el-icon-picture-outline" />
              </div>
            </template>
            <span v-else class="m-summary-row__value">{{
              detailData[item.prop] || "—"
            }}</span>
          </div>
        </div>

        <!-- Tab 区域 -->
        <div class="m-tab-bar">
          <button
            type="button"
            class="m-tab-bar__item"
            :class="{ 'is-active': activeTab === 'inspection' }"
            @click="activeTab = 'inspection'"
          >
            检查信息
          </button>
          <button
            type="button"
            class="m-tab-bar__item"
            :class="{ 'is-active': activeTab === 'rectification' }"
            @click="activeTab = 'rectification'"
          >
            整改记录
          </button>
        </div>

        <div class="m-tab-content">
          <!-- 检查信息 -->
          <div v-show="activeTab === 'inspection'" class="m-info-list">
            <div
              v-for="item in inspectionInfoFields"
              :key="item.prop"
              class="m-info-item"
            >
              <span class="m-info-item__label">{{ item.label }}</span>
              <span class="m-info-item__value">
                {{ detailData.inspectionInfo[item.prop] || "—" }}
              </span>
            </div>
          </div>

          <!-- 整改记录 -->
          <div v-show="activeTab === 'rectification'">
            <template v-if="detailData.rectificationRecords.length">
              <div
                v-for="record in detailData.rectificationRecords"
                :key="record.id"
                class="m-record-card"
              >
                <div class="m-record-card__row">
                  <span class="m-record-card__label">整改人</span>
                  <span class="m-record-card__value">{{
                    record.rectifier
                  }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">整改时间</span>
                  <span class="m-record-card__value">{{
                    record.rectificationTime
                  }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">整改说明</span>
                  <span class="m-record-card__value">{{
                    record.rectificationDesc
                  }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">状态</span>
                  <span class="m-record-card__value u-success">{{
                    record.status
                  }}</span>
                </div>
              </div>
            </template>
            <div v-else class="m-tab-empty">暂无整改记录</div>
          </div>
        </div>
      </div>

      <footer class="m-app-footer">
        <button type="button" class="m-app-footer__btn" @click="handleAudit">
          复查审核
        </button>
      </footer>
    </template>

    <div v-else class="m-empty-page">
      <p>未找到隐患信息</p>
      <button type="button" class="m-empty-page__btn" @click="handleGoBack">
        返回
      </button>
    </div>
  </div>
</template>

<script>
import { getReinspectionDetailById } from "./mock/hazard-reinspection-mock";

export default {
  name: "PhEhsMobileHazardReinspectionDetail",
  data() {
    return {
      detailData: null,
      activeTab: "inspection",
      summaryFields: [
        { label: "隐患位置", prop: "hazardLocation" },
        { label: "隐患来源", prop: "hazardSource" },
        { label: "检查人", prop: "inspector" },
        { label: "检查时间", prop: "inspectionTime" },
        { label: "上报时间", prop: "reportTime" },
        { label: "隐患整改人员", prop: "rectificationPerson" },
        { label: "备注", prop: "remarks" },
        { label: "隐患图片", prop: "hazardImage", type: "image" }
      ],
      inspectionInfoFields: [
        { label: "检查类别", prop: "inspectionCategory" },
        { label: "检查内容", prop: "inspectionContent" },
        { label: "法规依据", prop: "regulatoryBasis" },
        { label: "合规要求", prop: "complianceRequirements" },
        { label: "法律原文", prop: "legalText" },
        { label: "法律责任", prop: "legalLiability" },
        { label: "图例", prop: "legend" }
      ]
    };
  },
  mounted() {
    this.loadDetail();
  },
  methods: {
    /**
     * 加载详情
     */
    loadDetail() {
      const id = this.$route.params.id;
      this.detailData = getReinspectionDetailById(id);
    },
    /**
     * 预览隐患图片
     */
    handlePreviewImage() {
      this.$message.info("预览隐患图片功能待开发");
    },
    /**
     * 复查审核
     */
    handleAudit() {
      this.$confirm("确认提交复查审核？", "提示", { type: "warning" })
        .then(() => {
          this.$message.success("复查审核提交成功（演示）");
        })
        .catch(() => {});
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsMobileHazardReinspection" });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-hazard-reinspection-detail-page {
  min-height: 100vh;
  background: #f5f6f8;
  padding-bottom: 72px;
}

.m-app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  background: #409eff;
  color: #fff;

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;

    i {
      font-size: 20px;
    }
  }

  &__title {
    flex: 1;
    margin: 0;
    font-size: 17px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-detail-body {
  padding-top: 44px;
}

.m-summary-block {
  padding: 12px 16px;
  background: #fff;
}

.m-summary-row {
  display: flex;
  align-items: flex-start;
  padding: 12px 0;
  border-bottom: 1px solid #f5f7fa;
  font-size: 14px;
  line-height: 1.5;

  &:last-child {
    border-bottom: none;
  }

  &--image {
    align-items: center;
  }

  &__label {
    flex-shrink: 0;
    width: 110px;
    color: #909399;
  }

  &__value {
    flex: 1;
    color: #303133;
    word-break: break-all;
  }
}

.m-hazard-thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #e8ecf1, #dcdfe6);
  border-radius: 4px;
  cursor: pointer;

  i {
    font-size: 28px;
    color: #909399;
  }
}

.m-tab-bar {
  display: flex;
  margin-top: 8px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;

  &__item {
    flex: 1;
    height: 44px;
    border: none;
    background: transparent;
    font-size: 15px;
    color: #909399;
    cursor: pointer;
    position: relative;

    &.is-active {
      color: #409eff;
      font-weight: 600;

      &::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: 0;
        transform: translateX(-50%);
        width: 40px;
        height: 3px;
        background: #409eff;
        border-radius: 2px;
      }
    }
  }
}

.m-tab-content {
  min-height: 200px;
  background: #fff;
}

.m-info-list {
  padding: 4px 16px 16px;
}

.m-info-item {
  padding: 14px 0;
  border-bottom: 1px solid #f5f7fa;

  &:last-child {
    border-bottom: none;
  }

  &__label {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
    color: #909399;
  }

  &__value {
    display: block;
    font-size: 14px;
    color: #303133;
    line-height: 1.6;
    word-break: break-all;
  }
}

.m-record-card {
  margin: 12px 16px;
  padding: 14px;
  background: #f9fafb;
  border: 1px solid #ebeef5;
  border-radius: 8px;

  &__row {
    display: flex;
    margin-bottom: 8px;
    font-size: 14px;
    line-height: 1.5;

    &:last-child {
      margin-bottom: 0;
    }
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

.u-success {
  color: #67c23a;
}

.m-tab-empty {
  padding: 48px 16px;
  text-align: center;
  font-size: 14px;
  color: #c0c4cc;
}

.m-app-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
  padding: 10px 16px;
  background: #fff;
  border-top: 1px solid #ebeef5;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);

  &__btn {
    padding: 10px 28px;
    border: 1px solid #409eff;
    border-radius: 4px;
    background: #fff;
    color: #409eff;
    font-size: 15px;
    cursor: pointer;

    &:active {
      background: #ecf5ff;
    }
  }
}

.m-empty-page {
  padding: 140px 16px;
  text-align: center;
  color: #909399;

  &__btn {
    margin-top: 16px;
    padding: 8px 24px;
    border: 1px solid #409eff;
    border-radius: 4px;
    background: #fff;
    color: #409eff;
    font-size: 14px;
    cursor: pointer;
  }
}

@media (min-width: 769px) {
  .mobile-hazard-reinspection-detail-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header,
  .m-app-footer {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
