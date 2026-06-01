<template>
  <el-card class="m-wb-card m-todo-center" shadow="hover">
    <div slot="header" class="m-wb-card__header">
      <span>待办任务</span>
      <el-button type="text" size="small" @click="handleViewAll"
        >查看全部</el-button
      >
    </div>
    <el-tabs v-model="activeTab">
      <el-tab-pane :label="'隐患排查 ' + hazardList.length" name="hazard">
        <div class="m-todo-grid">
          <div
            v-for="item in hazardList"
            :key="item.id"
            class="m-todo-card"
            @click="handleTodoClick(item, 'hazard')"
          >
            <div class="m-todo-card__head">
              <el-tag size="mini" :type="item.levelType">{{
                item.level
              }}</el-tag>
              <span class="m-todo-card__time">{{ item.time }}</span>
            </div>
            <div class="m-todo-card__title">{{ item.title }}</div>
            <div class="m-todo-card__desc">{{ item.desc }}</div>
            <div class="m-todo-card__loc">
              <i class="el-icon-location-outline" />
              {{ item.location }}
            </div>
          </div>
        </div>
      </el-tab-pane>
      <el-tab-pane :label="'作业待办 ' + operationList.length" name="operation">
        <div class="m-todo-grid">
          <div
            v-for="item in operationList"
            :key="item.id"
            class="m-todo-card"
            @click="handleTodoClick(item, 'operation')"
          >
            <div class="m-todo-card__head">
              <el-tag size="mini" :type="item.levelType">{{
                item.level
              }}</el-tag>
              <span class="m-todo-card__time">{{ item.time }}</span>
            </div>
            <div class="m-todo-card__title">{{ item.title }}</div>
            <div class="m-todo-card__desc">{{ item.desc }}</div>
            <div class="m-todo-card__loc">
              <i class="el-icon-location-outline" />
              {{ item.location }}
            </div>
          </div>
        </div>
      </el-tab-pane>
      <el-tab-pane :label="'应急演练 ' + drillList.length" name="drill">
        <div class="m-todo-grid">
          <div
            v-for="item in drillList"
            :key="item.id"
            class="m-todo-card"
            @click="handleTodoClick(item, 'drill')"
          >
            <div class="m-todo-card__head">
              <el-tag size="mini" :type="item.levelType">{{
                item.level
              }}</el-tag>
              <span class="m-todo-card__time">{{ item.time }}</span>
            </div>
            <div class="m-todo-card__title">{{ item.title }}</div>
            <div class="m-todo-card__desc">{{ item.desc }}</div>
            <div class="m-todo-card__loc">
              <i class="el-icon-location-outline" />
              {{ item.location }}
            </div>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </el-card>
</template>

<script>
import {
  TODO_HAZARD_LIST,
  TODO_OPERATION_LIST,
  TODO_DRILL_LIST
} from "../mock/workbench-mock";

export default {
  name: "TodoCenter",
  data() {
    return {
      activeTab: "hazard",
      hazardList: TODO_HAZARD_LIST,
      operationList: TODO_OPERATION_LIST,
      drillList: TODO_DRILL_LIST
    };
  },
  methods: {
    handleViewAll() {
      const pathMap = {
        hazard:
          "/pinghu-ehs/safety-production/double-prevention/hazard-inspection-governance/my-tasks",
        operation: "/pinghu-ehs/safety-production/work-management",
        drill: "/pinghu-ehs/emergency-accident/emergency-management"
      };
      this.$router.push(pathMap[this.activeTab] || pathMap.hazard);
    },
    handleTodoClick(item, type) {
      this.$message.info(`处理待办：${item.title}`);
      this.handleViewAll();
    }
  }
};
</script>

<style lang="scss" scoped>
.m-todo-center {
  min-height: 420px;

  .m-wb-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 15px;
    font-weight: 600;
  }
}

.m-todo-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  max-height: 320px;
  overflow-y: auto;
  padding: 4px 0;
}

.m-todo-card {
  padding: 10px 12px;
  background: #f5f7fa;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  cursor: pointer;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 2px 8px rgba(64, 158, 255, 0.15);
    border-color: #c6e2ff;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;
  }

  &__time {
    font-size: 11px;
    color: #909399;
  }

  &__title {
    font-size: 13px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 4px;
  }

  &__desc {
    font-size: 12px;
    color: #606266;
    margin-bottom: 6px;
  }

  &__loc {
    font-size: 11px;
    color: #909399;

    i {
      margin-right: 2px;
    }
  }
}
</style>
