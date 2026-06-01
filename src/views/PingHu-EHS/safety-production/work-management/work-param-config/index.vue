<template>
  <page-card border class="work-param-config-page ph-ehs-tabs-left">
    <template #header>
      <div class="m-header-inner">
        <div class="m-breadcrumb">
          <span class="m-breadcrumb__parent">作业管理</span>
          <span class="m-breadcrumb__sep">/</span>
          <span class="m-breadcrumb__current">作业参数配置</span>
        </div>
        <el-tabs
          v-model="mainTab"
          class="m-page-tabs m-main-tabs"
          @tab-click="handleMainTabChange"
        >
          <el-tab-pane
            v-for="tab in mainTabList"
            :key="tab.key"
            :label="tab.label"
            :name="tab.key"
          />
        </el-tabs>
      </div>
    </template>

    <!-- 综合配置 -->
    <template v-if="mainTab === 'comprehensive'">
      <div class="m-switch-list">
        <div v-for="item in switchList" :key="item.key" class="m-switch-row">
          <span class="m-switch-row__label">{{ item.label }}</span>
          <el-radio-group
            v-model="item.enabled"
            size="small"
            class="m-switch-row__toggle"
          >
            <el-radio-button :label="true">开启</el-radio-button>
            <el-radio-button :label="false">关闭</el-radio-button>
          </el-radio-group>
          <span class="m-switch-row__desc">{{ item.desc }}</span>
        </div>
      </div>

      <div class="m-section m-gas-section">
        <div class="m-section__head">
          <span class="m-section__title">检测气体</span>
          <el-button
            type="primary"
            size="small"
            icon="el-icon-plus"
            @click="handleAddGas"
            >新增气体</el-button
          >
        </div>
        <el-table
          v-loading="gasTableLoading"
          :data="gasTableData"
          border
          stripe
          size="small"
          class="m-config-table"
        >
          <el-table-column
            type="index"
            label="序号"
            width="55"
            align="center"
          />
          <el-table-column
            prop="gasName"
            label="气体名称"
            min-width="120"
            show-overflow-tooltip
          />
          <el-table-column
            prop="gasUnit"
            label="气体单位"
            width="100"
            align="center"
          />
          <el-table-column
            prop="qualifyStandard"
            label="合格标准"
            min-width="140"
            show-overflow-tooltip
          />
          <el-table-column
            label="操作"
            width="120"
            align="center"
            fixed="right"
          >
            <template slot-scope="scope">
              <el-button
                type="text"
                size="small"
                @click="handleEditGas(scope.row)"
                >编辑</el-button
              >
              <span class="u-op-divider">|</span>
              <el-button
                type="text"
                size="small"
                class="u-danger-text"
                @click="handleDeleteGas(scope.row)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </div>
    </template>

    <!-- 结束确认标准：取消/暂停原因（图二样式子标签） -->
    <template v-else-if="mainTab === 'endConfirm'">
      <div class="m-sub-tabs-wrap">
        <el-tabs
          v-model="reasonTab"
          class="m-sub-tabs"
          @tab-click="handleReasonTabChange"
        >
          <el-tab-pane label="取消原因" name="cancel" />
          <el-tab-pane label="暂停原因" name="suspend" />
        </el-tabs>
        <el-button
          type="primary"
          size="small"
          icon="el-icon-plus"
          class="m-sub-add-btn"
          @click="handleAddReason"
        >
          新增
        </el-button>
      </div>
      <el-table
        v-loading="reasonTableLoading"
        :data="reasonTableData"
        border
        stripe
        size="small"
        class="m-config-table"
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column
          prop="reason"
          :label="reasonColumnLabel"
          min-width="280"
          show-overflow-tooltip
        />
        <el-table-column label="操作" width="120" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click="handleEditReason(scope.row)"
              >编辑</el-button
            >
            <span class="u-op-divider">|</span>
            <el-button
              type="text"
              size="small"
              class="u-danger-text"
              @click="handleDeleteReason(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </template>

    <!-- 其他配置标签：通用列表 -->
    <template v-else>
      <div class="m-toolbar">
        <el-button
          type="primary"
          size="small"
          icon="el-icon-plus"
          @click="handleAddConfig"
          >新增</el-button
        >
      </div>
      <el-table
        v-loading="configTableLoading"
        :data="configTableData"
        border
        stripe
        size="small"
        class="m-config-table"
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column
          prop="configName"
          label="配置名称"
          min-width="200"
          show-overflow-tooltip
        />
        <el-table-column prop="configCode" label="配置编码" min-width="140" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template slot-scope="scope">
            <span
              class="u-status-tag"
              :class="scope.row.status === '启用' ? 'is-on' : ''"
              >{{ scope.row.status }}</span
            >
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              @click="handleEditConfig(scope.row)"
              >编辑</el-button
            >
            <span class="u-op-divider">|</span>
            <el-button
              type="text"
              size="small"
              class="u-danger-text"
              @click="handleDeleteConfig(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </template>
  </page-card>
</template>

<script>
import {
  MAIN_TAB_LIST,
  MOCK_COMPREHENSIVE_SWITCHES,
  MOCK_DETECTION_GAS_LIST,
  MOCK_CANCEL_REASON_LIST,
  MOCK_SUSPEND_REASON_LIST
} from "./mock/work-param-config-mock";

const GENERIC_CONFIG_MOCK = {
  workType: [
    { id: 1, configName: "动火作业", configCode: "DHZY", status: "启用" },
    { id: 2, configName: "高处作业", configCode: "GCZY", status: "启用" }
  ],
  riskContent: [
    { id: 1, configName: "火灾爆炸风险", configCode: "RISK_01", status: "启用" }
  ],
  safetyBriefing: [
    {
      id: 1,
      configName: "动火安全交底模板",
      configCode: "JD_DH",
      status: "启用"
    }
  ]
};

export default {
  name: "PhEhsWorkParamConfig",
  data() {
    return {
      mainTab: "comprehensive",
      mainTabList: MAIN_TAB_LIST,
      switchList: [],
      gasTableData: [],
      gasTableLoading: false,
      reasonTab: "cancel",
      cancelReasonList: [],
      suspendReasonList: [],
      reasonTableData: [],
      reasonTableLoading: false,
      configTableData: [],
      configTableLoading: false
    };
  },
  computed: {
    reasonColumnLabel() {
      return this.reasonTab === "cancel" ? "取消原因" : "暂停原因";
    }
  },
  mounted() {
    this.switchList = MOCK_COMPREHENSIVE_SWITCHES.map(item => ({ ...item }));
    this.gasTableData = MOCK_DETECTION_GAS_LIST.map(item => ({ ...item }));
    this.cancelReasonList = MOCK_CANCEL_REASON_LIST.map(item => ({ ...item }));
    this.suspendReasonList = MOCK_SUSPEND_REASON_LIST.map(item => ({
      ...item
    }));
    this.loadReasonTable();
  },
  methods: {
    handleMainTabChange() {
      if (this.mainTab === "endConfirm") {
        this.reasonTab = "cancel";
        this.loadReasonTable();
      } else if (this.mainTab !== "comprehensive") {
        this.loadConfigTable();
      }
    },
    handleReasonTabChange() {
      this.loadReasonTable();
    },
    loadReasonTable() {
      this.reasonTableLoading = true;
      const list =
        this.reasonTab === "cancel"
          ? this.cancelReasonList
          : this.suspendReasonList;
      this.reasonTableData = list.map(item => ({ ...item }));
      this.$nextTick(() => {
        this.reasonTableLoading = false;
      });
    },
    loadConfigTable() {
      this.configTableLoading = true;
      const list = GENERIC_CONFIG_MOCK[this.mainTab] || [];
      this.configTableData = list.map(item => ({ ...item }));
      this.$nextTick(() => {
        this.configTableLoading = false;
      });
    },
    handleAddGas() {
      this.$message.info("新增气体功能待开发");
    },
    handleEditGas(row) {
      this.$message.info(`编辑气体：${row.gasName}`);
    },
    handleDeleteGas(row) {
      this.$confirm(`确认删除气体「${row.gasName}」？`, "提示", {
        type: "warning"
      })
        .then(() => this.$message.success("删除成功"))
        .catch(() => {});
    },
    handleAddReason() {
      this.$message.info("新增原因功能待开发");
    },
    handleEditReason(row) {
      this.$message.info(`编辑：${row.reason}`);
    },
    handleDeleteReason(row) {
      this.$confirm(`确认删除「${row.reason}」？`, "提示", { type: "warning" })
        .then(() => this.$message.success("删除成功"))
        .catch(() => {});
    },
    handleAddConfig() {
      this.$message.info("新增配置功能待开发");
    },
    handleEditConfig(row) {
      this.$message.info(`编辑：${row.configName}`);
    },
    handleDeleteConfig(row) {
      this.$confirm(`确认删除「${row.configName}」？`, "提示", {
        type: "warning"
      })
        .then(() => this.$message.success("删除成功"))
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../../styles/page-tabs-left.scss";

.work-param-config-page {
  @include ph-ehs-page-tabs-left;

  .m-header-inner {
    width: 100%;
  }

  .m-breadcrumb {
    margin-bottom: 12px;
    font-size: 13px;
    line-height: 20px;
    .m-breadcrumb__parent {
      color: #606266;
    }
    .m-breadcrumb__sep {
      margin: 0 6px;
      color: #c0c4cc;
    }
    .m-breadcrumb__current {
      color: #303133;
      font-weight: 500;
    }
  }

  .m-main-tabs {
    ::v-deep .el-tabs__item.is-active {
      color: #409eff;
      font-weight: 500;
    }
    ::v-deep .el-tabs__active-bar {
      background-color: #409eff;
    }
  }

  .m-switch-list {
    margin-bottom: 24px;
  }

  .m-switch-row {
    display: flex;
    align-items: center;
    padding: 16px 20px;
    margin-bottom: 12px;
    background: #fff;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    &__label {
      flex-shrink: 0;
      width: 200px;
      font-size: 14px;
      color: #303133;
      font-weight: 500;
    }

    &__toggle {
      flex-shrink: 0;
      margin: 0 24px;
    }

    &__desc {
      flex: 1;
      font-size: 13px;
      color: #909399;
      line-height: 1.5;
    }
  }

  .m-section {
    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    &__title {
      font-size: 15px;
      font-weight: 500;
      color: #303133;
    }
  }

  .m-sub-tabs-wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
    border-bottom: 1px solid #e4e7ed;
  }

  .m-sub-tabs {
    flex: 1;
    ::v-deep .el-tabs__header {
      margin-bottom: 0;
    }
    ::v-deep .el-tabs__item.is-active {
      color: #409eff;
    }
    ::v-deep .el-tabs__active-bar {
      background-color: #409eff;
    }
  }

  .m-sub-add-btn {
    margin-bottom: 8px;
  }

  .m-toolbar {
    margin-bottom: 12px;
  }

  .m-config-table {
    width: 100%;
  }

  .u-op-divider {
    margin: 0 4px;
    color: #dcdfe6;
    font-size: 12px;
  }

  .u-danger-text {
    color: #f56c6c !important;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    color: #909399;
    background: #f4f4f5;
    border-radius: 2px;
    &.is-on {
      color: #67c23a;
      background: #f0f9eb;
    }
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
