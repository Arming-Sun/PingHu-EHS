<template>
  <div class="mobile-personnel-page">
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
        <div
          v-for="item in displayList"
          :key="item.id"
          class="m-person-card"
          @click="handleCardClick(item)"
        >
          <div class="m-person-card__head">
            <span class="m-person-card__name">{{ item.name }}</span>
            <span
              v-if="item.isSpecialWorker"
              class="m-person-card__tag m-person-card__tag--special"
            >
              特种作业
            </span>
            <span class="m-person-card__tag m-person-card__tag--insurance">
              {{ item.insuranceStatus }}
            </span>
          </div>
          <div class="m-person-card__row">
            <span class="m-person-card__label">所属部门：</span>
            <span class="m-person-card__value">{{ item.department }}</span>
          </div>
          <div class="m-person-card__row">
            <span class="m-person-card__label">职位：</span>
            <span class="m-person-card__value">{{ item.position }}</span>
          </div>
          <div class="m-person-card__row">
            <span class="m-person-card__label">联系电话：</span>
            <span class="m-person-card__value">{{ item.phone }}</span>
          </div>
        </div>
      </template>

      <div v-else class="m-empty">
        <div class="m-empty__illus">
          <i class="el-icon-search" />
        </div>
        <p class="m-empty__text">暂无数据~</p>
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
import { filterPersonnelByName } from "./mock/personnel-info-mock";

export default {
  name: "PhEhsMobilePersonnelInfo",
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
     * 搜索人员
     */
    handleSearch() {
      this.displayList = filterPersonnelByName(this.searchKeyword);
    },
    /**
     * 返回上一页
     */
    handleGoBack() {
      this.$router.go(-1);
    },
    /**
     * 跳转新增人员
     */
    handleAdd() {
      this.$router.push({ name: "PingHuEhsMobilePersonnelAdd" });
    },
    /**
     * 点击人员卡片
     * @param {Object} item - 人员数据
     */
    handleCardClick(item) {
      this.$message.info(`查看「${item.name}」详情功能待开发`);
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-personnel-page {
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
  padding: 16px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  cursor: pointer;

  &:active {
    background: #fafafa;
  }

  &__head {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 12px;
  }

  &__name {
    font-size: 17px;
    font-weight: 600;
    color: #303133;
  }

  &__tag {
    padding: 2px 8px;
    font-size: 11px;
    border-radius: 2px;

    &--special {
      color: #e6a23c;
      background: #fdf6ec;
      border: 1px solid #f5dab1;
    }

    &--insurance {
      color: #67c23a;
      background: #f0f9eb;
      border: 1px solid #c2e7b0;
    }
  }

  &__row {
    margin-bottom: 8px;
    font-size: 14px;
    line-height: 1.5;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__label {
    color: #909399;
  }

  &__value {
    color: #303133;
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
  .mobile-personnel-page {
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
