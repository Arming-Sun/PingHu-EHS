<template>
  <div class="mobile-tenant-detail-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">承租方履历</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="detailData">
      <div class="m-summary-card">
        <div class="m-info-row">
          <span class="m-info-row__label">单位名称：</span>
          <span class="m-info-row__value">{{ detailData.customerName }}</span>
        </div>
        <div class="m-info-row">
          <span class="m-info-row__label">法定代表人：</span>
          <span class="m-info-row__value">{{
            detailData.legalRepresentative || "—"
          }}</span>
        </div>
        <div class="m-info-row">
          <span class="m-info-row__label">联系方式：</span>
          <span class="m-info-row__value">{{
            detailData.contactPhone || "—"
          }}</span>
        </div>
        <div class="m-info-row">
          <span class="m-info-row__label">系统管理员账号：</span>
          <span class="m-info-row__value">{{
            detailData.adminAccount || "—"
          }}</span>
        </div>
      </div>

      <div class="m-tab-bar">
        <button
          v-for="tab in tabList"
          :key="tab.key"
          type="button"
          class="m-tab-bar__item"
          :class="{ 'is-active': activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="m-tab-panel">
        <div v-show="activeTab === 'basic'" class="m-tab-panel__inner">
          <div class="m-info-list">
            <div
              v-for="item in basicInfoFields"
              :key="item.prop"
              class="m-info-row"
              :class="{ 'is-link': item.linkable }"
              @click="item.linkable ? handleGoUpload() : null"
            >
              <span class="m-info-row__label">{{ item.label }}</span>
              <span class="m-info-row__value">
                {{ formatDisplayValue(item.prop) }}
                <i
                  v-if="item.linkable"
                  class="el-icon-arrow-right m-info-row__arrow"
                />
              </span>
            </div>
          </div>
        </div>

        <div v-show="activeTab === 'project'" class="m-tab-panel__inner">
          <div class="m-info-list">
            <div
              v-for="item in projectInfoFields"
              :key="item.prop"
              class="m-info-row"
            >
              <span class="m-info-row__label">{{ item.label }}</span>
              <span class="m-info-row__value">{{
                formatProjectValue(item.prop)
              }}</span>
            </div>
          </div>
        </div>
      </div>

      <footer class="m-app-footer m-app-footer--double">
        <button
          type="button"
          class="m-app-footer__btn m-app-footer__btn--outline"
          @click="handleGoUpload"
        >
          上传附件
        </button>
        <button
          type="button"
          class="m-app-footer__btn"
          @click="handleGoPersonnel"
        >
          人员信息
        </button>
      </footer>
    </template>

    <div v-else class="m-empty-page">
      <p>未找到承租方信息</p>
      <button type="button" class="m-empty-page__btn" @click="handleGoBack">
        返回列表
      </button>
    </div>
  </div>
</template>

<script>
import { getMobileTenantDetailById } from "./mock/tenant-mobile-mock";

export default {
  name: "PhEhsMobileTenantDetail",
  data() {
    return {
      detailData: null,
      activeTab: "basic",
      tabList: [
        { key: "basic", label: "企业基本信息" },
        { key: "project", label: "承租项目信息" }
      ],
      basicInfoFields: [
        { label: "单位名称", prop: "customerName" },
        { label: "统一社会信用代码", prop: "creditCode" },
        { label: "客户负责人", prop: "chargePerson" },
        { label: "客户负责人手机号", prop: "chargePhone" },
        { label: "客户性质", prop: "customerNature" },
        { label: "客户来源", prop: "customerSource" },
        { label: "所属公司", prop: "affiliatedCompany" },
        { label: "项目经营单位", prop: "operatingUnit" },
        { label: "营业执照", prop: "businessLicenseText", linkable: true },
        { label: "安全协议附件", prop: "safetyAgreementText", linkable: true },
        { label: "其他附件", prop: "otherAttachmentsText", linkable: true }
      ],
      projectInfoFields: [
        { label: "项目名称", prop: "projectName" },
        { label: "资源位置名称", prop: "resourceLocationName" },
        { label: "资源名称", prop: "resourceName" },
        { label: "资源类型", prop: "resourceType" },
        { label: "建筑面积（m²）", prop: "buildingArea" },
        { label: "使用面积（m²）", prop: "usableArea" }
      ]
    };
  },
  mounted() {
    this.loadDetail();
  },
  methods: {
    /**
     * 加载承租方履历详情
     */
    loadDetail() {
      const id = this.$route.params.id;
      this.detailData = getMobileTenantDetailById(id);
    },
    /**
     * 格式化展示值
     * @param {string} prop - 字段名
     */
    formatDisplayValue(prop) {
      const val = this.detailData[prop];
      if (val === null || val === undefined || val === "") {
        return "—";
      }
      return val;
    },
    /**
     * 格式化项目信息展示值
     * @param {string} prop - 字段名
     */
    formatProjectValue(prop) {
      const val = this.detailData[prop];
      if (val === null || val === undefined || val === "") {
        return "—";
      }
      return val;
    },
    /**
     * 返回承租方列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsMobileTenantManagement" });
    },
    /**
     * 跳转上传附件页
     */
    handleGoUpload() {
      this.$router.push({
        name: "PingHuEhsMobileTenantUploadAttachment",
        params: { id: String(this.$route.params.id) }
      });
    },
    /**
     * 跳转人员信息列表
     */
    handleGoPersonnel() {
      this.$router.push({
        name: "PingHuEhsMobileTenantPersonnel",
        params: { tenantId: String(this.$route.params.id) }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-tenant-detail-page {
  min-height: 100vh;
  background: #e8ecf1;
  padding-bottom: 88px;
}

.m-app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1001;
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

.m-summary-card {
  margin-top: 44px;
  padding: 16px;
  background: #fff;

  .m-info-row {
    display: flex;
    align-items: flex-start;
    margin-bottom: 10px;
    font-size: 14px;
    line-height: 1.5;

    &:last-child {
      margin-bottom: 0;
    }

    &__label {
      flex-shrink: 0;
      color: #606266;
    }

    &__value {
      flex: 1;
      color: #303133;
      word-break: break-all;
    }
  }
}

.m-tab-bar {
  display: flex;
  align-items: flex-end;
  height: 44px;
  padding: 0 8px;
  background: #e8ecf1;
  gap: 4px;

  &__item {
    flex: 1;
    height: 40px;
    margin: 0;
    padding: 0 4px;
    border: none;
    border-radius: 8px 8px 0 0;
    background: #dce3eb;
    font-size: 13px;
    color: #606266;
    cursor: pointer;
    line-height: 1.3;
    transition: all 0.2s;

    &.is-active {
      height: 44px;
      background: #fff;
      color: #303133;
      font-weight: 600;
      box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.04);
    }
  }
}

.m-tab-panel {
  background: #fff;
  min-height: calc(100vh - 44px - 140px - 72px);

  &__inner {
    padding: 8px 16px 24px;
  }
}

.m-info-list {
  .m-info-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 14px 0;
    border-bottom: 1px solid #f0f2f5;
    font-size: 14px;
    line-height: 1.5;

    &:last-child {
      border-bottom: none;
    }

    &.is-link {
      cursor: pointer;

      &:active {
        background: #f5f7fa;
      }

      .m-info-row__value {
        color: #409eff;
      }
    }

    &__label {
      flex-shrink: 0;
      max-width: 42%;
      color: #606266;
      padding-right: 12px;
    }

    &__value {
      flex: 1;
      color: #909399;
      text-align: right;
      word-break: break-all;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 4px;
    }

    &__arrow {
      font-size: 12px;
      color: #c0c4cc;
    }
  }
}

.m-app-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 12px 16px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);

  &--double {
    display: flex;
    gap: 12px;
  }

  &__btn {
    flex: 1;
    height: 44px;
    border: none;
    border-radius: 22px;
    background: #409eff;
    color: #fff;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;

    &--outline {
      background: #fff;
      color: #409eff;
      border: 1px solid #409eff;
    }

    &:active {
      opacity: 0.9;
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
  .mobile-tenant-detail-page {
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
