<template>
  <div class="mobile-tenant-personnel-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">人员信息</h1>
      <div class="m-app-header__right" />
      <div class="m-search-bar">
        <i class="el-icon-search m-search-bar__icon" />
        <input
          v-model="searchKeyword"
          type="search"
          class="m-search-bar__input"
          placeholder="请输入姓名搜索"
          @input="handleSearch"
        />
      </div>
    </header>

    <div class="m-app-body">
      <template v-if="displayList.length">
        <div v-for="item in displayList" :key="item.id" class="m-person-card">
          <div class="m-person-card__body">
            <div class="m-info-row">
              <span class="m-info-row__label">姓名：</span>
              <span class="m-info-row__value">{{ item.name }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">手机号：</span>
              <span class="m-info-row__value">{{ item.phone }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">账号：</span>
              <span class="m-info-row__value">{{ item.account || "—" }}</span>
            </div>
            <div class="m-info-row">
              <span class="m-info-row__label">身份证号：</span>
              <span class="m-info-row__value">{{ item.idNumber || "—" }}</span>
            </div>
          </div>
          <div class="m-person-card__footer">
            <button
              type="button"
              class="m-person-card__btn"
              @click="handleEdit(item)"
            >
              编辑
            </button>
            <span class="m-person-card__divider" />
            <button
              type="button"
              class="m-person-card__btn m-person-card__btn--danger"
              @click="handleDelete(item)"
            >
              删除
            </button>
          </div>
        </div>
      </template>

      <div v-else class="m-empty">
        <i class="el-icon-user" />
        <p>暂无人员数据</p>
      </div>
    </div>

    <button
      type="button"
      class="m-fab"
      aria-label="新增人员"
      @click="handleAdd"
    >
      <i class="el-icon-plus" />
    </button>
  </div>
</template>

<script>
import {
  filterTenantPersonnel,
  deleteTenantPersonnel
} from "../mock/tenant-personnel-mock";

export default {
  name: "PhEhsMobileTenantPersonnel",
  data() {
    return {
      tenantId: "",
      searchKeyword: "",
      displayList: []
    };
  },
  mounted() {
    this.tenantId = this.$route.params.tenantId;
    this.handleSearch();
  },
  activated() {
    this.handleSearch();
  },
  methods: {
    /**
     * 搜索人员列表
     */
    handleSearch() {
      this.displayList = filterTenantPersonnel(
        this.tenantId,
        this.searchKeyword
      );
    },
    /**
     * 返回承租方履历
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsMobileTenantDetail",
        params: { id: String(this.tenantId) }
      });
    },
    /**
     * 跳转新增人员
     */
    handleAdd() {
      this.$router.push({
        name: "PingHuEhsMobileTenantPersonnelAdd",
        params: { tenantId: String(this.tenantId) }
      });
    },
    /**
     * 跳转编辑人员
     * @param {Object} item - 人员数据
     */
    handleEdit(item) {
      this.$router.push({
        name: "PingHuEhsMobileTenantPersonnelEdit",
        params: {
          tenantId: String(this.tenantId),
          personId: String(item.id)
        }
      });
    },
    /**
     * 删除人员
     * @param {Object} item - 人员数据
     */
    handleDelete(item) {
      this.$confirm(`确定删除人员「${item.name}」吗？`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          deleteTenantPersonnel(this.tenantId, item.id);
          this.$message.success("删除成功");
          this.handleSearch();
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-tenant-personnel-page {
  min-height: 100vh;
  background: #f5f6f8;
  padding-bottom: 80px;
}

.m-app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding-bottom: 12px;
  background: #409eff;
  color: #fff;

  &__back {
    position: absolute;
    left: 4px;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 44px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;
    z-index: 2;

    i {
      font-size: 20px;
    }
  }

  &__title {
    margin: 0;
    padding: 0 48px;
    font-size: 17px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    position: absolute;
    right: 12px;
    top: 12px;
    width: 40px;
  }
}

.m-search-bar {
  display: flex;
  align-items: center;
  margin: 0 12px;
  padding: 0 14px;
  height: 36px;
  background: #fff;
  border-radius: 18px;

  &__icon {
    flex-shrink: 0;
    font-size: 16px;
    color: #c0c4cc;
    margin-right: 8px;
  }

  &__input {
    flex: 1;
    border: none;
    outline: none;
    font-size: 14px;
    color: #303133;
    background: transparent;

    &::placeholder {
      color: #c0c4cc;
    }
  }
}

.m-app-body {
  padding: 104px 12px 24px;
}

.m-person-card {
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
    margin: 0;
    padding: 0;
    border: none;
    background: #fff;
    font-size: 15px;
    color: #409eff;
    cursor: pointer;

    &--danger {
      color: #f56c6c;
    }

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

  &__label {
    flex-shrink: 0;
    color: #909399;
  }

  &__value {
    flex: 1;
    color: #303133;
    word-break: break-all;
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

.m-fab {
  position: fixed;
  right: 20px;
  bottom: 32px;
  z-index: 1001;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border: none;
  border-radius: 50%;
  background: #409eff;
  color: #fff;
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.45);
  cursor: pointer;

  i {
    font-size: 28px;
    font-weight: 600;
  }

  &:active {
    transform: scale(0.96);
  }
}

@media (min-width: 769px) {
  .mobile-tenant-personnel-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }

  .m-app-header {
    max-width: 414px;
    left: 50%;
    transform: translateX(-50%);
  }

  .m-fab {
    right: calc(50% - 414px / 2 + 20px);
  }
}
</style>
