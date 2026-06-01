<template>
  <el-card class="m-wb-card" shadow="hover">
    <div slot="header" class="m-wb-card__header">
      <span>业务模块快捷入口</span>
      <el-button
        type="text"
        size="small"
        icon="el-icon-setting"
        @click="configVisible = true"
      >
        自定义
      </el-button>
    </div>
    <div class="m-quick-grid">
      <div
        v-for="item in visibleModules"
        :key="item.id"
        class="m-quick-item"
        @click="handleNavigate(item)"
      >
        <div
          class="m-quick-item__icon"
          :style="{ background: item.color + '20', color: item.color }"
        >
          <i :class="item.icon" />
        </div>
        <span class="m-quick-item__title">{{ item.title }}</span>
      </div>
      <div class="m-quick-item m-quick-item--add" @click="configVisible = true">
        <i class="el-icon-plus" />
        <span>配置入口</span>
      </div>
    </div>
    <quick-entry-config-dialog
      :visible.sync="configVisible"
      :selected-ids="selectedIds"
      @confirm="handleConfigConfirm"
    />
  </el-card>
</template>

<script>
import { QUICK_MODULES } from "../mock/workbench-mock";
import QuickEntryConfigDialog from "./QuickEntryConfigDialog.vue";

export default {
  name: "QuickEntry",
  components: { QuickEntryConfigDialog },
  data() {
    const defaultIds = QUICK_MODULES.filter(m => m.visible).map(m => m.id);
    return {
      configVisible: false,
      selectedIds: defaultIds,
      allModules: QUICK_MODULES
    };
  },
  computed: {
    visibleModules() {
      return this.allModules.filter(m => this.selectedIds.includes(m.id));
    }
  },
  methods: {
    handleNavigate(item) {
      if (item.path) {
        this.$router.push(item.path);
      }
    },
    handleConfigConfirm(ids) {
      this.selectedIds = ids;
    }
  }
};
</script>

<style lang="scss" scoped>
.m-wb-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 600;
}

.m-quick-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.m-quick-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px 8px;
  background: #f5f7fa;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #409eff;
    box-shadow: 0 2px 8px rgba(64, 158, 255, 0.12);
  }

  &__icon {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    font-size: 20px;
    margin-bottom: 6px;
  }

  &__title {
    font-size: 12px;
    color: #606266;
    text-align: center;
  }

  &--add {
    color: #909399;
    font-size: 12px;
    border-style: dashed;

    i {
      font-size: 20px;
      margin-bottom: 4px;
    }
  }
}
</style>
