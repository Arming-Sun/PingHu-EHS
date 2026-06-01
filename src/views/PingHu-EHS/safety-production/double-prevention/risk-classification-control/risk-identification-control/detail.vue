<template>
  <div class="risk-identification-detail-wrap">
    <page-card
      v-if="detailReady"
      title="风险辨识详情"
      border
      :go-back="handleGoBack"
      class="risk-identification-detail-page"
    >
      <detail-table
        title="风险点信息"
        :data="detailData"
        :props="baseInfoProps"
        label-width="140px"
      >
        <template #currentRisk="{ data }">
          <el-tag
            :style="getRiskLevelStyle(data.currentRisk)"
            size="small"
            effect="plain"
          >
            {{ data.currentRisk }}
          </el-tag>
        </template>
        <template #controlStatus="{ data }">
          <span
            class="u-control-status"
            :class="
              data.controlStatus === '受控'
                ? 'is-controlled'
                : 'is-uncontrolled'
            "
          >
            <i class="u-control-dot" />
            {{ data.controlStatus }}
          </span>
        </template>
      </detail-table>

      <div class="m-detail-tabs-wrap">
        <div class="m-tab-toolbar">
          <el-tabs
            v-model="activeTab"
            class="m-page-tabs"
            @tab-click="handleTabClick"
          >
            <el-tab-pane
              :label="`风险辨识(${identifyCount})`"
              name="identify"
            />
            <el-tab-pane :label="`风险告知卡(${notifyCount})`" name="notify" />
            <el-tab-pane :label="`检查事项(${inspectCount})`" name="inspect" />
            <el-tab-pane :label="`变更记录(${changeCount})`" name="change" />
          </el-tabs>
          <div v-if="activeTab === 'identify'" class="m-tab-actions">
            <el-button size="small" @click="handleImport">导入</el-button>
            <el-button
              type="primary"
              size="small"
              @click="handleAddHazardSource"
            >
              添加危险源
            </el-button>
          </div>
        </div>

        <!-- 风险辨识 -->
        <div v-show="activeTab === 'identify'" class="m-tab-panel">
          <el-table
            v-loading="tableLoading"
            :data="detailData.riskIdentifyList || []"
            border
            size="small"
            class="m-identify-table"
          >
            <el-table-column
              type="index"
              label="序号"
              width="55"
              align="center"
              fixed="left"
            />
            <el-table-column
              prop="stepName"
              label="步骤/子单位"
              min-width="120"
              fixed="left"
            />
            <el-table-column
              prop="hazardSource"
              label="危险源"
              min-width="140"
            />
            <el-table-column
              prop="accidentTypes"
              label="事故类型"
              min-width="130"
            />
            <el-table-column label="事故原因" min-width="160">
              <template slot-scope="scope">
                <div class="u-cell-multiline">
                  {{ scope.row.accidentCauses }}
                </div>
              </template>
            </el-table-column>
            <el-table-column label="安全风险评估(固有风险)" align="center">
              <el-table-column label="评估方法" min-width="130">
                <template slot-scope="scope">
                  <div>{{ scope.row.evalFormula }}</div>
                  <div class="u-eval-method">{{ scope.row.evalMethod }}</div>
                </template>
              </el-table-column>
              <el-table-column label="风险等级" width="100" align="center">
                <template slot-scope="scope">
                  <el-tag
                    :style="getRiskLevelStyle(scope.row.riskLevel)"
                    size="small"
                    effect="plain"
                  >
                    {{ scope.row.riskLevel }}
                  </el-tag>
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="风险管控层级" align="center">
              <el-table-column
                prop="controlLevel"
                label="管控层级"
                width="90"
                align="center"
              />
              <el-table-column
                prop="controlPerson"
                label="管控责任人"
                width="100"
                align="center"
              />
            </el-table-column>
            <el-table-column
              label="操作"
              width="160"
              fixed="right"
              align="center"
            >
              <template slot-scope="scope">
                <el-button type="text" @click="handleHazardDetail(scope.row)">
                  详情
                </el-button>
                <el-button type="text" @click="handleHazardEdit(scope.row)">
                  编辑
                </el-button>
                <el-button type="text" @click="handleHazardDelete(scope.row)">
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          <div class="m-detail-footer">
            <span>管控责任人：{{ detailData.controlPerson }}</span>
            <span>管控层级：{{ detailData.controlLevel }}</span>
            <span>辨识状态：{{ detailData.identifyStatus }}</span>
            <span>辨识周期：{{ detailData.identifyCycle }}</span>
          </div>
        </div>

        <!-- 风险告知卡 -->
        <div v-show="activeTab === 'notify'" class="m-tab-panel">
          <div class="m-tab-panel-toolbar">
            <el-input
              v-model="notifySearchForm.cardName"
              placeholder="请输入告知卡名称"
              clearable
              class="m-notify-search"
              size="small"
              @keyup.enter.native="handleNotifySearch"
            >
              <el-button
                slot="append"
                icon="el-icon-search"
                @click="handleNotifySearch"
              />
            </el-input>
            <div class="m-tab-panel-actions">
              <el-button type="primary" size="small" @click="handleNotifyAdd">
                新增
              </el-button>
              <el-button
                type="primary"
                plain
                size="small"
                :disabled="!notifySelected.length"
                @click="handleNotifyBatchDelete"
              >
                批量删除
              </el-button>
            </div>
          </div>
          <el-table
            v-loading="notifyTableLoading"
            :data="notifyTablePageData"
            border
            size="small"
            class="m-notify-table"
            @selection-change="handleNotifySelectionChange"
          >
            <el-table-column type="selection" width="48" align="center" />
            <el-table-column
              type="index"
              label="序号"
              width="55"
              align="center"
              :index="notifyIndexMethod"
            />
            <el-table-column
              prop="cardName"
              label="告知卡名称"
              min-width="180"
              show-overflow-tooltip
            />
            <el-table-column
              prop="status"
              label="状态"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <el-tag
                  :type="getNotifyStatusType(scope.row.status)"
                  size="small"
                  effect="plain"
                >
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="creator" label="创建人" width="100" />
            <el-table-column prop="createTime" label="创建时间" width="170" />
            <el-table-column
              prop="lastModifier"
              label="最近修改人"
              width="110"
            />
            <el-table-column
              prop="lastModifyTime"
              label="最近修改时间"
              width="170"
            />
            <el-table-column
              label="操作"
              width="120"
              fixed="right"
              align="center"
            >
              <template slot-scope="scope">
                <el-button type="text" @click="handleNotifyEdit(scope.row)">
                  编辑
                </el-button>
                <el-button type="text" @click="handleNotifyDelete(scope.row)">
                  删除
                </el-button>
              </template>
            </el-table-column>
            <template slot="empty">
              <el-empty description="暂无数据" :image-size="80" />
            </template>
          </el-table>
          <div class="m-tab-pagination">
            <el-pagination
              :current-page="notifyPageProps.currentPage"
              :page-size="notifyPageProps.pageSize"
              :total="notifyFilteredList.length"
              :page-sizes="[10, 20, 50]"
              layout="total, sizes, prev, pager, next, jumper"
              background
              small
              @size-change="handleNotifySizeChange"
              @current-change="handleNotifyPageChange"
            />
          </div>
        </div>

        <!-- 检查事项 -->
        <div v-show="activeTab === 'inspect'" class="m-tab-panel">
          <el-table
            :data="detailData.inspectItemList || []"
            border
            size="small"
          >
            <el-table-column
              type="index"
              label="序号"
              width="55"
              align="center"
            />
            <el-table-column prop="itemName" label="检查事项" min-width="180" />
            <el-table-column prop="cycle" label="排查周期" width="100" />
            <el-table-column prop="responsible" label="责任人" width="120" />
            <el-table-column prop="content" label="检查内容" min-width="200" />
          </el-table>
        </div>

        <!-- 变更记录 -->
        <div v-show="activeTab === 'change'" class="m-tab-panel">
          <el-table
            :data="detailData.changeRecordList || []"
            border
            size="small"
          >
            <el-table-column
              type="index"
              label="序号"
              width="55"
              align="center"
            />
            <el-table-column prop="changeTime" label="变更时间" width="170" />
            <el-table-column prop="changeType" label="变更类型" width="120" />
            <el-table-column
              prop="changeContent"
              label="变更内容"
              min-width="220"
            />
            <el-table-column prop="operator" label="操作人" width="100" />
          </el-table>
        </div>
      </div>
    </page-card>
    <div v-else v-loading="pageLoading" class="m-page-loading" />

    <hazard-source-form-dialog
      ref="hazardSourceFormDialog"
      @submit="handleHazardFormSubmit"
    />
    <hazard-source-detail-dialog ref="hazardSourceDetailDialog" />
    <risk-notify-card-form-dialog
      ref="riskNotifyCardFormDialog"
      @submit="handleNotifyFormSubmit"
    />
  </div>
</template>

<script>
import HazardSourceFormDialog from "./components/HazardSourceFormDialog.vue";
import HazardSourceDetailDialog from "./components/HazardSourceDetailDialog.vue";
import RiskNotifyCardFormDialog from "./components/RiskNotifyCardFormDialog.vue";
import {
  getRiskPointDetail,
  DETAIL_TAB_KEYS,
  NOTIFY_CARD_STATUS
} from "./mock/risk-identification-detail-mock";
import {
  MOCK_RISK_IDENTIFICATION_LIST,
  RISK_LEVEL_OPTIONS
} from "./mock/risk-identification-mock";

const VALID_TABS = Object.values(DETAIL_TAB_KEYS);

export default {
  name: "PhEhsRiskIdentificationDetail",
  components: {
    HazardSourceFormDialog,
    HazardSourceDetailDialog,
    RiskNotifyCardFormDialog
  },
  data() {
    return {
      pageLoading: false,
      detailReady: false,
      tableLoading: false,
      notifyTableLoading: false,
      activeTab: DETAIL_TAB_KEYS.IDENTIFY,
      detailData: {},
      riskLevelOptions: RISK_LEVEL_OPTIONS,
      notifySearchForm: {
        cardName: ""
      },
      notifySelected: [],
      notifyPageProps: {
        currentPage: 1,
        pageSize: 10
      }
    };
  },
  computed: {
    identifyCount() {
      return (this.detailData.riskIdentifyList || []).length;
    },
    notifyCount() {
      return (this.detailData.notifyCardList || []).length;
    },
    /**
     * 告知卡筛选后列表
     */
    notifyFilteredList() {
      const keyword = (this.notifySearchForm.cardName || "").trim();
      const list = this.detailData.notifyCardList || [];
      if (!keyword) {
        return list;
      }
      return list.filter(item =>
        item.cardName.toLowerCase().includes(keyword.toLowerCase())
      );
    },
    /**
     * 告知卡分页数据
     */
    notifyTablePageData() {
      const start =
        (this.notifyPageProps.currentPage - 1) * this.notifyPageProps.pageSize;
      return this.notifyFilteredList.slice(
        start,
        start + this.notifyPageProps.pageSize
      );
    },
    inspectCount() {
      return (this.detailData.inspectItemList || []).length;
    },
    changeCount() {
      return (this.detailData.changeRecordList || []).length;
    },
    /**
     * 风险点基础信息展示配置
     */
    baseInfoProps() {
      return [
        { label: "风险点编号", prop: "riskPointCode", span: 8 },
        { label: "风险点名称", prop: "riskPointName", span: 8 },
        { label: "风险点类型", prop: "riskPointType", span: 8 },
        { label: "风险点评估方法", prop: "evaluationMethod", span: 8 },
        { label: "风险区域位置", prop: "location", span: 8 },
        { label: "风险点描述", prop: "riskPointDesc", span: 8 },
        { label: "辨识负责人", prop: "identifyLeader", span: 8 },
        { label: "参与人员", prop: "participants", span: 8 },
        { label: "图示", prop: "illustration", span: 8 },
        { label: "现状风险", prop: "currentRisk", span: 8, slot: true },
        { label: "管控状态", prop: "controlStatus", span: 8, slot: true }
      ];
    }
  },
  watch: {
    "$route.query": {
      handler() {
        this.initPage();
      },
      deep: true
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化详情页
     */
    initPage() {
      const { id, tab } = this.$route.query;
      const idStr = id != null ? String(id) : "";
      if (!idStr) {
        this.$message.error("缺少风险点参数");
        this.handleGoBack();
        return;
      }
      this.pageLoading = true;
      this.detailReady = false;
      try {
        const listItem = MOCK_RISK_IDENTIFICATION_LIST.find(
          item => String(item.id) === idStr
        );
        const detail = getRiskPointDetail(idStr, listItem);
        if (!detail) {
          this.$message.error("未找到风险点数据");
          this.handleGoBack();
          return;
        }
        this.detailData = detail;
        const tabKey = VALID_TABS.includes(tab)
          ? tab
          : DETAIL_TAB_KEYS.IDENTIFY;
        this.activeTab = tabKey;
        this.resetNotifyTabState();
        this.detailReady = true;
      } catch (err) {
        console.error("风险辨识详情加载失败:", err);
        this.$message.error("页面数据加载失败，请刷新重试");
      } finally {
        this.pageLoading = false;
      }
    },
    /**
     * 重置告知卡 Tab 状态
     */
    resetNotifyTabState() {
      this.notifySearchForm.cardName = "";
      this.notifySelected = [];
      this.notifyPageProps.currentPage = 1;
    },
    /**
     * 获取风险等级样式
     * @param {string} level - 风险等级
     */
    getRiskLevelStyle(level) {
      const item = this.riskLevelOptions.find(opt => opt.value === level);
      if (!item) {
        return {};
      }
      return {
        color: item.color,
        borderColor: item.color,
        backgroundColor: item.bg
      };
    },
    /**
     * Tab 切换同步路由 query
     */
    handleTabClick() {
      this.$router.replace({
        name: "PingHuEhsRiskIdentificationDetail",
        query: {
          ...this.$route.query,
          tab: this.activeTab
        }
      });
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsRiskIdentificationControl"
      });
    },
    /**
     * 导入
     */
    handleImport() {
      this.$message.info("导入功能待开发");
    },
    /**
     * 添加危险源
     */
    handleAddHazardSource() {
      if (!this.$refs.hazardSourceFormDialog) {
        return;
      }
      this.$refs.hazardSourceFormDialog.open({
        mode: "add",
        evaluationMethod: this.detailData.evaluationMethod,
        controlLevel: this.detailData.controlLevel,
        controlPerson: this.detailData.controlPerson
      });
    },
    /**
     * 危险源详情
     * @param {Object} row - 行数据
     */
    handleHazardDetail(row) {
      if (this.$refs.hazardSourceDetailDialog) {
        this.$refs.hazardSourceDetailDialog.open(row);
      }
    },
    /**
     * 编辑危险源
     * @param {Object} row - 行数据
     */
    handleHazardEdit(row) {
      if (!this.$refs.hazardSourceFormDialog) {
        return;
      }
      this.$refs.hazardSourceFormDialog.open({
        mode: "edit",
        row,
        evaluationMethod: this.detailData.evaluationMethod,
        controlLevel: this.detailData.controlLevel,
        controlPerson: this.detailData.controlPerson
      });
    },
    /**
     * 删除危险源
     * @param {Object} row - 行数据
     */
    handleHazardDelete(row) {
      this.$confirm(`确认删除危险源「${row.hazardSource}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          if (!this.detailData.riskIdentifyList) {
            this.$set(this.detailData, "riskIdentifyList", []);
          }
          this.detailData.riskIdentifyList = this.detailData.riskIdentifyList.filter(
            item => item.id !== row.id
          );
          this.$message.success("删除成功");
        })
        .catch(() => {});
    },
    /**
     * 危险源表单提交
     * @param {Object} payload - 提交数据
     */
    handleHazardFormSubmit(payload) {
      const { mode, row } = payload || {};
      if (!row) {
        return;
      }
      if (!this.detailData.riskIdentifyList) {
        this.$set(this.detailData, "riskIdentifyList", []);
      }
      if (mode === "edit") {
        const index = this.detailData.riskIdentifyList.findIndex(
          item => item.id === row.id
        );
        if (index > -1) {
          this.$set(this.detailData.riskIdentifyList, index, { ...row });
        } else {
          this.detailData.riskIdentifyList.push({ ...row });
        }
        this.$message.success("编辑成功");
        return;
      }
      this.detailData.riskIdentifyList.push({ ...row });
      this.$message.success("添加成功");
    },
    /**
     * 告知卡状态标签类型
     * @param {string} status - 状态
     */
    getNotifyStatusType(status) {
      if (status === NOTIFY_CARD_STATUS.PUBLISHED) {
        return "success";
      }
      if (status === NOTIFY_CARD_STATUS.DRAFT) {
        return "warning";
      }
      return "info";
    },
    /**
     * 告知卡表格序号
     * @param {number} index - 行索引
     */
    notifyIndexMethod(index) {
      return (
        (this.notifyPageProps.currentPage - 1) * this.notifyPageProps.pageSize +
        index +
        1
      );
    },
    /**
     * 告知卡搜索
     */
    handleNotifySearch() {
      this.notifyTableLoading = true;
      this.notifyPageProps.currentPage = 1;
      this.$nextTick(() => {
        this.notifyTableLoading = false;
      });
    },
    /**
     * 告知卡多选
     * @param {Array} rows - 选中行
     */
    handleNotifySelectionChange(rows) {
      this.notifySelected = rows || [];
    },
    /**
     * 告知卡分页大小变更
     * @param {number} size - 每页条数
     */
    handleNotifySizeChange(size) {
      this.notifyPageProps.pageSize = size;
      this.notifyPageProps.currentPage = 1;
    },
    /**
     * 告知卡页码变更
     * @param {number} page - 页码
     */
    handleNotifyPageChange(page) {
      this.notifyPageProps.currentPage = page;
    },
    /**
     * 获取告知卡弹窗上下文
     */
    getNotifyCardContext() {
      return {
        riskPointName: this.detailData.riskPointName || "",
        currentRisk: this.detailData.currentRisk || "",
        controlLevel: this.detailData.controlLevel || "",
        controlPerson: this.detailData.controlPerson || ""
      };
    },
    /**
     * 新增告知卡
     */
    handleNotifyAdd() {
      if (!this.$refs.riskNotifyCardFormDialog) {
        return;
      }
      this.$refs.riskNotifyCardFormDialog.open({
        mode: "add",
        ...this.getNotifyCardContext()
      });
    },
    /**
     * 编辑告知卡
     * @param {Object} row - 行数据
     */
    handleNotifyEdit(row) {
      if (!this.$refs.riskNotifyCardFormDialog) {
        return;
      }
      this.$refs.riskNotifyCardFormDialog.open({
        mode: "edit",
        row,
        ...this.getNotifyCardContext()
      });
    },
    /**
     * 告知卡表单提交
     * @param {Object} payload - 提交数据
     */
    handleNotifyFormSubmit(payload) {
      const { mode, row } = payload || {};
      if (!row) {
        return;
      }
      if (!this.detailData.notifyCardList) {
        this.$set(this.detailData, "notifyCardList", []);
      }
      if (mode === "edit") {
        const index = this.detailData.notifyCardList.findIndex(
          item => item.id === row.id
        );
        if (index > -1) {
          this.$set(this.detailData.notifyCardList, index, { ...row });
        } else {
          this.detailData.notifyCardList.unshift({ ...row });
        }
        this.$message.success("编辑成功");
      } else {
        this.detailData.notifyCardList.unshift({ ...row });
        this.$message.success("新增成功");
      }
      this.handleNotifySearch();
    },
    /**
     * 删除告知卡
     * @param {Object} row - 行数据
     */
    handleNotifyDelete(row) {
      this.$confirm(`确认删除告知卡「${row.cardName}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          this.detailData.notifyCardList = (
            this.detailData.notifyCardList || []
          ).filter(item => item.id !== row.id);
          this.notifySelected = [];
          this.$message.success("删除成功");
          this.handleNotifySearch();
        })
        .catch(() => {});
    },
    /**
     * 批量删除告知卡
     */
    handleNotifyBatchDelete() {
      if (!this.notifySelected.length) {
        this.$message.warning("请先选择数据");
        return;
      }
      this.$confirm(
        `确认删除所选 ${this.notifySelected.length} 条告知卡？`,
        "提示",
        { type: "warning" }
      )
        .then(() => {
          const ids = this.notifySelected.map(item => item.id);
          this.detailData.notifyCardList = (
            this.detailData.notifyCardList || []
          ).filter(item => !ids.includes(item.id));
          this.notifySelected = [];
          this.$message.success("删除成功");
          this.handleNotifySearch();
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../../../styles/page-tabs-left.scss";

.m-page-loading {
  min-height: 400px;
}

.risk-identification-detail-page {
  .m-detail-tabs-wrap {
    margin-top: 16px;
  }

  .m-tab-toolbar {
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    border-bottom: 1px solid #e4e7ed;

    .m-page-tabs {
      flex: 0 1 auto;
      @include ph-ehs-body-tabs-left;
    }

    .m-tab-actions {
      margin-left: auto;
      padding-top: 4px;
      flex-shrink: 0;
    }
  }

  .m-tab-panel {
    padding-top: 16px;
  }

  .m-identify-table,
  .m-notify-table {
    width: 100%;

    ::v-deep .el-table th {
      background-color: #f5f7fa;
      color: #303133;
      font-weight: 600;
    }
  }

  .m-tab-panel-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    .m-notify-search {
      width: 280px;
    }

    .m-tab-panel-actions {
      display: flex;
      gap: 8px;
      flex-shrink: 0;
    }
  }

  .m-tab-pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
  }

  .u-cell-multiline {
    font-size: 12px;
    line-height: 1.6;
    color: #606266;
    white-space: pre-wrap;
  }

  .u-eval-method {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
  }

  .m-detail-footer {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    margin-top: 16px;
    padding: 12px 16px;
    background: #f5f7fa;
    border-radius: 4px;
    font-size: 13px;
    color: #606266;
  }

  .u-control-status {
    display: inline-flex;
    align-items: center;
    font-size: 13px;

    .u-control-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      margin-right: 6px;
    }

    &.is-controlled {
      color: #67c23a;

      .u-control-dot {
        background: #67c23a;
      }
    }

    &.is-uncontrolled {
      color: #909399;

      .u-control-dot {
        background: #c0c4cc;
      }
    }
  }
}
</style>
