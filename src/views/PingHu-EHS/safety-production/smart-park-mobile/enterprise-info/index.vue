<template>
  <div class="mobile-enterprise-info-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">企业信息</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="detailData">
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
        <!-- 企业信息 -->
        <div v-show="activeTab === 'enterprise'" class="m-tab-panel__inner">
          <h2 v-if="detailData.enterpriseName" class="m-enterprise-name">
            {{ detailData.enterpriseName }}
          </h2>
          <div class="m-info-list">
            <div
              v-for="item in enterpriseInfoFields"
              :key="item.prop"
              class="m-info-row"
              :class="{
                'm-info-row--attach':
                  item.type === 'license' || item.type === 'file'
              }"
            >
              <span class="m-info-row__label">{{ item.label }}：</span>
              <template v-if="item.type === 'license'">
                <div
                  v-if="detailData.hasBusinessLicense"
                  class="m-license-thumb"
                  @click="handlePreviewLicense"
                >
                  <div class="m-license-thumb__img">
                    <i class="el-icon-document" />
                  </div>
                  <span class="m-license-thumb__name">{{
                    detailData.businessLicenseName
                  }}</span>
                </div>
                <span v-else class="m-info-row__value">--</span>
              </template>
              <template v-else-if="item.type === 'file'">
                <span
                  v-if="formatDisplayValue(item.prop) !== '--'"
                  class="m-info-row__value m-info-row__value--link"
                  @click="handlePreviewFile(item.prop)"
                >
                  {{ formatDisplayValue(item.prop) }}
                </span>
                <span v-else class="m-info-row__value">--</span>
              </template>
              <span v-else class="m-info-row__value">{{
                formatDisplayValue(item.prop)
              }}</span>
            </div>
          </div>
        </div>

        <!-- 资质证书 -->
        <div v-show="activeTab === 'cert'" class="m-tab-panel__inner">
          <template v-if="detailData.certList.length">
            <div
              v-for="item in detailData.certList"
              :key="item.id"
              class="m-list-card"
            >
              <p class="m-list-card__title">{{ item.certName }}</p>
              <p class="m-list-card__row">证书编号：{{ item.certNo }}</p>
              <p class="m-list-card__row">发证机关：{{ item.issueOrg }}</p>
              <p class="m-list-card__row">发证日期：{{ item.issueDate }}</p>
              <p class="m-list-card__row">有效期至：{{ item.expireDate }}</p>
              <span
                class="m-list-card__tag"
                :class="getCertStatusClass(item.status)"
              >
                {{ item.status }}
              </span>
            </div>
          </template>
          <div v-else class="m-empty">
            <i class="el-icon-document" />
            <p>暂无数据</p>
          </div>
        </div>

        <!-- 合同记录 -->
        <div v-show="activeTab === 'contract'" class="m-tab-panel__inner">
          <template v-if="detailData.contractList.length">
            <div
              v-for="item in detailData.contractList"
              :key="item.id"
              class="m-list-card"
            >
              <p class="m-list-card__title">{{ item.contractName }}</p>
              <p class="m-list-card__row">合同编号：{{ item.contractNo }}</p>
              <p class="m-list-card__row">合同类型：{{ item.contractType }}</p>
              <p class="m-list-card__row">签订日期：{{ item.signDate }}</p>
              <p class="m-list-card__row">到期日期：{{ item.endDate }}</p>
              <p class="m-list-card__row">
                合同金额：{{ item.contractAmount }}
              </p>
              <span
                class="m-list-card__tag"
                :class="getContractStatusClass(item.status)"
              >
                {{ item.status }}
              </span>
            </div>
          </template>
          <div v-else class="m-empty">
            <i class="el-icon-tickets" />
            <p>暂无数据</p>
          </div>
        </div>
      </div>

      <footer class="m-app-footer">
        <button type="button" class="m-app-footer__btn" @click="handleEdit">
          编辑
        </button>
      </footer>
    </template>

    <div v-else class="m-empty-page">
      <p>未找到企业信息</p>
      <button type="button" class="m-empty-page__btn" @click="handleGoBack">
        返回
      </button>
    </div>
  </div>
</template>

<script>
import { getEnterpriseInfoById } from "./mock/enterprise-info-mock";

export default {
  name: "PhEhsMobileEnterpriseInfo",
  data() {
    return {
      detailData: null,
      activeTab: "enterprise",
      tabList: [
        { key: "enterprise", label: "企业信息" },
        { key: "cert", label: "资质证书" },
        { key: "contract", label: "合同记录" }
      ],
      enterpriseInfoFields: [
        { label: "统一社会信用代码", prop: "creditCode" },
        { label: "详细地址", prop: "detailAddress" },
        { label: "相关方类型", prop: "stakeholderType" },
        { label: "注册资金", prop: "registeredCapital" },
        { label: "企业负责人", prop: "enterpriseLeader" },
        { label: "企业负责人手机号", prop: "enterpriseLeaderPhone" },
        { label: "相关方监管人", prop: "supervisor" },
        { label: "相关方现场负责人", prop: "siteLeader" },
        { label: "现场负责人手机号", prop: "siteLeaderPhone" },
        { label: "营业执照", prop: "businessLicense", type: "license" },
        { label: "安全协议附件", prop: "safetyAgreementText", type: "file" },
        { label: "其他附件", prop: "otherAttachmentsText", type: "file" }
      ]
    };
  },
  mounted() {
    this.loadDetail();
  },
  methods: {
    /**
     * 加载企业信息
     */
    loadDetail() {
      const id = this.$route.params.id || this.$route.query.id || "1";
      this.detailData = getEnterpriseInfoById(id);
    },
    /**
     * 格式化展示值
     * @param {string} prop - 字段名
     */
    formatDisplayValue(prop) {
      const val = this.detailData[prop];
      if (val === null || val === undefined || val === "") {
        return "--";
      }
      return val;
    },
    /**
     * 证书状态样式
     * @param {string} status - 状态
     */
    getCertStatusClass(status) {
      if (status === "即将到期") {
        return "is-warn";
      }
      if (status === "已过期") {
        return "is-danger";
      }
      return "is-success";
    },
    /**
     * 预览营业执照
     */
    handlePreviewLicense() {
      this.$message.info(
        `预览「${this.detailData.businessLicenseName}」功能待开发`
      );
    },
    /**
     * 预览附件
     * @param {string} prop - 字段名
     */
    handlePreviewFile(prop) {
      const name = this.detailData[prop];
      this.$message.info(`预览附件「${name}」功能待开发`);
    },
    /**
     * 合同状态样式
     * @param {string} status - 状态
     */
    getContractStatusClass(status) {
      if (status === "已到期") {
        return "is-danger";
      }
      if (status === "待签订") {
        return "is-warn";
      }
      return "is-success";
    },
    /**
     * 编辑企业信息
     */
    handleEdit() {
      this.$message.info(`编辑「${this.detailData.enterpriseName}」功能待开发`);
    },
    /**
     * 返回上一页
     */
    handleGoBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-enterprise-info-page {
  min-height: 100vh;
  background: #e8ecf1;
  padding-bottom: 80px;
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

.m-tab-bar {
  position: fixed;
  top: 44px;
  left: 0;
  right: 0;
  z-index: 1000;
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
    }
  }
}

.m-tab-panel {
  margin-top: 88px;
  background: #fff;
  min-height: calc(100vh - 88px - 72px);

  &__inner {
    padding: 8px 16px 24px;
  }
}

.m-enterprise-name {
  margin: 4px 0 16px;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  line-height: 1.4;
}

.m-info-list {
  .m-info-row {
    padding: 12px 0;
    border-bottom: 1px solid #f0f2f5;
    font-size: 14px;
    line-height: 1.6;

    &:last-child {
      border-bottom: none;
    }

    &--attach {
      .m-info-row__label {
        display: block;
        margin-bottom: 8px;
      }
    }

    &__label {
      color: #606266;
    }

    &__value {
      color: #303133;
      word-break: break-all;

      &--link {
        color: #409eff;
        cursor: pointer;
      }
    }
  }
}

.m-license-thumb {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  cursor: pointer;

  &__img {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 80px;
    height: 56px;
    background: linear-gradient(135deg, #f0f5ff 0%, #e8ecf1 100%);
    border: 1px solid #dcdfe6;
    border-radius: 4px;

    i {
      font-size: 28px;
      color: #909399;
    }
  }

  &__name {
    margin-top: 6px;
    font-size: 12px;
    color: #909399;
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.m-list-card {
  position: relative;
  padding: 14px 16px;
  margin-bottom: 12px;
  background: #f9fafb;
  border: 1px solid #ebeef5;
  border-radius: 8px;

  &__title {
    margin: 0 0 8px;
    padding-right: 56px;
    font-size: 15px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
  }

  &__row {
    margin: 0 0 4px;
    font-size: 13px;
    color: #909399;
    line-height: 1.5;

    &:last-of-type {
      margin-bottom: 0;
    }
  }

  &__tag {
    position: absolute;
    top: 14px;
    right: 12px;
    font-size: 12px;

    &.is-success {
      color: #67c23a;
    }

    &.is-warn {
      color: #e6a23c;
    }

    &.is-danger {
      color: #f56c6c;
    }
  }
}

.m-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 16px;
  color: #c0c4cc;

  i {
    font-size: 48px;
    margin-bottom: 12px;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: #909399;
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

  &__btn {
    width: 100%;
    height: 44px;
    border: none;
    border-radius: 22px;
    background: #409eff;
    color: #fff;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;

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
  .mobile-enterprise-info-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header,
  .m-tab-bar,
  .m-app-footer {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
