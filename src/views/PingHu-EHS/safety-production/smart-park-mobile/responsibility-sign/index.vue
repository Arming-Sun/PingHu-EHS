<template>
  <div class="mobile-responsibility-sign-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">责任制签署文件管理</h1>
      <div class="m-app-header__right" />
      <div class="m-search-bar">
        <i class="el-icon-search m-search-bar__icon" />
        <input
          v-model="searchKeyword"
          type="search"
          class="m-search-bar__input"
          placeholder="请输入姓名名称搜索"
          @input="handleSearch"
        />
      </div>
    </header>

    <div class="m-app-body">
      <template v-if="displayList.length">
        <div v-for="item in displayList" :key="item.id" class="m-sign-card">
          <div class="m-sign-card__body">
            <div class="m-sign-card__row m-sign-card__row--name">
              <span class="m-sign-card__label">姓名：</span>
              <span class="m-sign-card__value m-sign-card__value--bold">{{
                item.name
              }}</span>
              <span
                class="m-sign-card__status"
                :style="{ color: getStatusColor(item.signStatus) }"
              >
                {{ item.signStatus }}
              </span>
            </div>
            <div class="m-sign-card__row">
              <span class="m-sign-card__label">加入时间：</span>
              <span class="m-sign-card__value">{{ item.joinTime }}</span>
            </div>
            <div class="m-sign-card__row">
              <span class="m-sign-card__label">手机号：</span>
              <span class="m-sign-card__value">{{ item.phone }}</span>
            </div>
            <div class="m-sign-card__row">
              <span class="m-sign-card__label">账号：</span>
              <span class="m-sign-card__value">{{ item.account }}</span>
            </div>
            <div class="m-sign-card__row">
              <span class="m-sign-card__label">所属部门：</span>
              <span class="m-sign-card__value">{{ item.department }}</span>
            </div>
            <div class="m-sign-card__row">
              <span class="m-sign-card__label">职位：</span>
              <span class="m-sign-card__value">{{ item.position }}</span>
            </div>
            <div class="m-sign-card__row">
              <span class="m-sign-card__label">文件名称：</span>
              <span class="m-sign-card__value">{{ item.documentName }}</span>
            </div>
            <div class="m-sign-card__row">
              <span class="m-sign-card__label">签字文件：</span>
              <span class="m-sign-card__value">{{
                item.signedFile || "--"
              }}</span>
            </div>
          </div>
          <div class="m-sign-card__footer">
            <button
              type="button"
              class="m-sign-card__link"
              @click="handleUploadRecord(item)"
            >
              上传记录
            </button>
          </div>
        </div>
      </template>

      <div v-else class="m-empty">
        <div class="m-empty__illus">
          <i class="el-icon-document" />
        </div>
        <p class="m-empty__text">暂无数据~</p>
      </div>
    </div>
  </div>
</template>

<script>
import {
  filterSignListByName,
  SIGN_STATUS_OPTIONS
} from "./mock/responsibility-sign-mock";

export default {
  name: "PhEhsMobileResponsibilitySign",
  data() {
    return {
      searchKeyword: "",
      displayList: []
    };
  },
  mounted() {
    this.handleSearch();
  },
  activated() {
    this.handleSearch();
  },
  methods: {
    /**
     * 搜索列表
     */
    handleSearch() {
      this.displayList = filterSignListByName(this.searchKeyword);
    },
    /**
     * 签署状态颜色
     * @param {string} status - 状态
     */
    getStatusColor(status) {
      const item = SIGN_STATUS_OPTIONS.find(o => o.value === status);
      return item ? item.color : "#303133";
    },
    /**
     * 跳转上传记录页
     * @param {Object} row - 人员数据
     */
    handleUploadRecord(row) {
      this.$router.push({
        name: "PingHuEhsMobileResponsibilityUpload",
        params: { id: String(row.id) }
      });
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
.mobile-responsibility-sign-page {
  min-height: 100vh;
  background: #e8ecf1;
  padding-bottom: 24px;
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
    font-size: 16px;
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
  padding: 104px 12px 16px;
}

.m-sign-card {
  margin-bottom: 12px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  overflow: hidden;

  &__body {
    padding: 14px 16px 10px;
  }

  &__row {
    margin-bottom: 10px;
    font-size: 14px;
    line-height: 1.5;

    &:last-child {
      margin-bottom: 0;
    }

    &--name {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }
  }

  &__label {
    color: #606266;
  }

  &__value {
    color: #303133;
    word-break: break-all;

    &--bold {
      font-weight: 600;
      font-size: 15px;
    }
  }

  &__status {
    margin-left: auto;
    font-size: 12px;
    font-weight: 500;
  }

  &__footer {
    border-top: 1px solid #ebeef5;
    padding: 12px 16px;
    text-align: center;
  }

  &__link {
    border: none;
    background: transparent;
    font-size: 15px;
    color: #409eff;
    cursor: pointer;
    padding: 0;

    &:active {
      opacity: 0.8;
    }
  }
}

.m-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 16px;

  &__illus {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 120px;
    height: 100px;
    margin-bottom: 16px;
    background: linear-gradient(145deg, #eef1f6 0%, #e4e7ed 100%);
    border-radius: 12px;

    i {
      font-size: 48px;
      color: #c0c4cc;
    }
  }

  &__text {
    margin: 0;
    font-size: 14px;
    color: #c0c4cc;
  }
}

@media (min-width: 769px) {
  .mobile-responsibility-sign-page {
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
