<template>
  <div class="mobile-tenant-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">承租方管理</h1>
      <div class="m-app-header__right" />
    </header>

    <div class="m-app-body">
      <div v-for="item in tenantList" :key="item.id" class="m-tenant-card">
        <div class="m-tenant-card__body">
          <div class="m-info-row m-info-row--title">
            <span class="m-info-row__label">单位名称：</span>
            <span class="m-info-row__value m-info-row__value--bold">{{
              item.customerName
            }}</span>
          </div>
          <div class="m-info-row">
            <span class="m-info-row__label">账号：</span>
            <span class="m-info-row__value">{{
              item.adminAccount || "—"
            }}</span>
          </div>
          <div class="m-info-row">
            <span class="m-info-row__label">资源类型：</span>
            <span class="m-info-row__value">{{
              item.resourceType || "—"
            }}</span>
          </div>
          <div class="m-info-row">
            <span class="m-info-row__label">负责人：</span>
            <span class="m-info-row__value">{{
              item.chargePerson || "—"
            }}</span>
          </div>
          <div class="m-info-row">
            <span class="m-info-row__label">负责人手机号：</span>
            <span class="m-info-row__value">{{ item.chargePhone || "—" }}</span>
          </div>
        </div>
        <div class="m-tenant-card__footer">
          <button
            type="button"
            class="m-tenant-card__btn m-tenant-card__btn--full"
            @click="handleTenantHistory(item)"
          >
            承租方履历
          </button>
        </div>
      </div>

      <div v-if="!tenantList.length" class="m-empty">
        <i class="el-icon-office-building" />
        <p>暂无承租方数据</p>
      </div>
    </div>
  </div>
</template>

<script>
import { MOCK_SERVICE_PROJECT_LIST } from "../../enterprise-archive/tenant-management/mock/tenant-management-mock";

export default {
  name: "PhEhsMobileTenantManagement",
  data() {
    return {
      tenantList: []
    };
  },
  mounted() {
    this.tenantList = MOCK_SERVICE_PROJECT_LIST.map(item => ({ ...item }));
  },
  methods: {
    /**
     * 返回上一页
     */
    handleGoBack() {
      this.$router.go(-1);
    },
    /**
     * 跳转承租方履历（详情）
     * @param {Object} row - 承租方行数据
     */
    handleTenantHistory(row) {
      this.$router.push({
        name: "PingHuEhsMobileTenantDetail",
        params: { id: String(row.id) }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-tenant-page {
  min-height: 100vh;
  background: #f5f6f8;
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

.m-app-body {
  padding: 56px 12px 16px;
}

.m-tenant-card {
  margin-bottom: 12px;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);

  &__body {
    padding: 14px 16px 10px;
  }

  &__footer {
    display: flex;
    align-items: stretch;
    border-top: 1px solid #ebeef5;
  }

  &__btn {
    flex: 1;
    height: 44px;

    &--full {
      flex: 1;
    }
    margin: 0;
    padding: 0;
    border: none;
    background: #fff;
    font-size: 15px;
    color: #409eff;
    cursor: pointer;

    &:active {
      background: #f5f7fa;
    }
  }

  &__divider {
    width: 1px;
    background: #ebeef5;
  }
}

.m-info-row {
  display: flex;
  align-items: flex-start;
  margin-bottom: 8px;
  font-size: 14px;
  line-height: 1.5;

  &:last-child {
    margin-bottom: 0;
  }

  &--title {
    margin-bottom: 10px;
  }

  &__label {
    flex-shrink: 0;
    color: #606266;
  }

  &__value {
    flex: 1;
    color: #303133;
    word-break: break-all;

    &--bold {
      font-weight: 600;
      font-size: 15px;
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

@media (min-width: 769px) {
  .mobile-tenant-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
