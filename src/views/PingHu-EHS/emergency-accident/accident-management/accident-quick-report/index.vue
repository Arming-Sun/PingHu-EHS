<template>
  <page-card border class="accident-quick-report-page ph-ehs-tabs-left">
    <template #header>
      <div class="m-tab-bar">
        <button
          v-for="tab in tabList"
          :key="tab.key"
          type="button"
          class="m-tab-bar__item"
          :class="{ 'is-active': activeTab === tab.key }"
          @click="handleTabChange(tab.key)"
        >
          {{ tab.label }}
        </button>
      </div>
    </template>

    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :table-index="true"
      index-lable="序号"
      size="small"
    >
      <template #search>
        <span class="u-search-label">事故事件名称</span>
        <el-input
          v-model="searchForm.eventName"
          placeholder="请输入内容"
          clearable
          class="f-event-name-input"
          @keyup.enter.native="handleSearch"
        />
        <span class="u-search-label">事故事件发生时间</span>
        <el-date-picker
          v-model="searchForm.occurTimeRange"
          type="datetimerange"
          range-separator="-"
          start-placeholder="请输入开始时间"
          end-placeholder="请输入结束时间"
          value-format="yyyy-MM-dd HH:mm:ss"
          :default-time="['00:00:00', '23:59:59']"
          class="f-date-range"
          @change="handleSearch"
        />
        <div class="f-search-actions">
          <el-button type="primary" icon="el-icon-plus" @click="handleAdd"
            >新增事故快报</el-button
          >
        </div>
      </template>

      <template #eventName="{ row }">
        <span class="u-ellipsis" :title="row.eventName">{{
          row.eventName
        }}</span>
      </template>

      <template #overview="{ row }">
        <span class="u-ellipsis" :title="row.overview">{{
          row.overview || "--"
        }}</span>
      </template>

      <template #attachments="{ row }">
        <template v-if="row.attachments && row.attachments.length">
          <el-button
            v-for="(file, index) in row.attachments"
            :key="index"
            type="text"
            size="small"
            class="u-attach-link"
            @click="handlePreviewAttachment(file)"
          >
            {{ file.name }}
          </el-button>
        </template>
        <span v-else class="u-empty-text">--</span>
      </template>

      <template #columnAfter>
        <el-table-column
          label="操作"
          :width="activeTab === 'received' ? 80 : 160"
          fixed="right"
          align="center"
        >
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)"
              >详情</el-button
            >
            <template v-if="activeTab !== 'received'">
              <el-divider direction="vertical" />
              <el-button type="text" size="small" @click="handleEdit(scope.row)"
                >编辑</el-button
              >
              <el-divider direction="vertical" />
              <el-button
                type="text"
                size="small"
                class="u-danger-text"
                @click="handleDelete(scope.row)"
              >
                删除
              </el-button>
            </template>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <accident-quick-report-dialog
      ref="quickReportDialog"
      @confirm="handleDialogConfirm"
    />
  </page-card>
</template>

<script>
import AccidentQuickReportDialog from "./components/AccidentQuickReportDialog.vue";
import {
  QUICK_REPORT_TAB_LIST,
  MOCK_ACCIDENT_QUICK_REPORT_LIST
} from "./mock/accident-quick-report-mock";

export default {
  name: "PhEhsEaAccidentQuickReport",
  components: {
    AccidentQuickReportDialog
  },
  data() {
    return {
      activeTab: "reported",
      tabList: QUICK_REPORT_TAB_LIST,
      allData: [],
      tableData: [],
      tableLoading: false,
      searchForm: {
        eventName: "",
        occurTimeRange: null
      },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      }
    };
  },
  computed: {
    tableProps() {
      return [
        {
          prop: "eventName",
          label: "事故事件名称",
          attrs: { minWidth: 180, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "occurTime",
          label: "事故事件发生时间",
          attrs: { minWidth: 160 }
        },
        {
          prop: "occurLocation",
          label: "事故事件发生地点",
          attrs: { minWidth: 160, showOverflowTooltip: true }
        },
        {
          prop: "overview",
          label: "事故事件概况",
          attrs: { minWidth: 200, showOverflowTooltip: true },
          slot: true
        },
        {
          prop: "attachments",
          label: "附件",
          attrs: { minWidth: 140 },
          slot: true
        },
        {
          prop: "eventType",
          label: "事故事件类型",
          attrs: { minWidth: 110, align: "center" }
        },
        {
          prop: "occurParty",
          label: "发生方",
          attrs: { minWidth: 120, showOverflowTooltip: true }
        }
      ];
    }
  },
  mounted() {
    const tab = this.$route.query.tab;
    if (tab && this.tabList.some(item => item.key === tab)) {
      this.activeTab = tab;
    }
    this.allData = MOCK_ACCIDENT_QUICK_REPORT_LIST.map(item => ({ ...item }));
    this.handleSearch();
  },
  methods: {
    /**
     * 按页签筛选数据源
     */
    getTabScopedList() {
      if (this.activeTab === "all") {
        return this.allData;
      }
      return this.allData.filter(item => item.scope === this.activeTab);
    },
    /**
     * 综合筛选列表
     */
    getFilteredList() {
      const nameKw = (this.searchForm.eventName || "").trim().toLowerCase();
      const range = this.searchForm.occurTimeRange || [];
      const [start, end] = range;
      return this.getTabScopedList().filter(row => {
        const matchName =
          !nameKw ||
          String(row.eventName || "")
            .toLowerCase()
            .includes(nameKw);
        let matchTime = true;
        if (start && end) {
          matchTime = row.occurTime >= start && row.occurTime <= end;
        }
        return matchName && matchTime;
      });
    },
    /**
     * 查询列表
     */
    handleSearch() {
      this.tableLoading = true;
      const list = this.getFilteredList();
      this.pageProps.total = list.length;
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      this.tableData = list.slice(start, start + this.pageProps.pageSize);
      this.$nextTick(() => {
        this.tableLoading = false;
      });
    },
    /**
     * 切换页签
     * @param {string} tabKey - 页签标识
     */
    handleTabChange(tabKey) {
      if (this.activeTab === tabKey) {
        return;
      }
      this.activeTab = tabKey;
      this.searchForm = { eventName: "", occurTimeRange: null };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 新增事故快报
     */
    handleAdd() {
      this.$refs.quickReportDialog.open("add");
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      this.$router.push({
        name: "PingHuEhsEaAccidentQuickReportDetail",
        params: { id: String(row.id) },
        query: this.activeTab !== "all" ? { tab: this.activeTab } : {}
      });
    },
    /**
     * 编辑事故快报
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      this.$refs.quickReportDialog.open("edit", row);
    },
    /**
     * 弹窗提交回调
     * @param {Object} payload - 提交数据
     */
    handleDialogConfirm(payload) {
      const { mode, row, form } = payload;
      const record = {
        id: mode === "edit" && row ? row.id : `aqr-${Date.now()}`,
        scope: "reported",
        eventName: form.eventName,
        occurTime: form.occurTime,
        occurLocation: form.occurLocation,
        overview: form.overview || "",
        attachments: form.attachments || [],
        eventType: form.eventType || "",
        occurParty: form.occurParty || "",
        casualtyInfo: form.casualtyInfo || "",
        recipients: form.recipients || []
      };
      if (mode === "edit" && row) {
        const idx = this.allData.findIndex(item => item.id === row.id);
        if (idx > -1) {
          this.allData.splice(idx, 1, record);
        }
      } else {
        this.allData.unshift(record);
      }
      if (this.activeTab !== "all" && this.activeTab !== "reported") {
        this.activeTab = "reported";
      }
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 删除事故快报
     * @param {Object} row - 行数据
     */
    handleDelete(row) {
      this.$confirm(`确认删除事故快报「${row.eventName}」？`, "提示", {
        type: "warning"
      })
        .then(() => {
          this.allData = this.allData.filter(item => item.id !== row.id);
          this.handleSearch();
          this.$message.success("删除成功");
        })
        .catch(() => {});
    },
    /**
     * 预览附件
     * @param {Object} file - 附件信息
     */
    handlePreviewAttachment(file) {
      this.$message.info(`预览附件「${file.name}」，功能待开发`);
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../../../safety-production/styles/page-tabs-left.scss";

.accident-quick-report-page {
  @include ph-ehs-page-tabs-left;

  .m-tab-bar {
    display: flex;
    border-radius: 4px;
    overflow: hidden;

    &__item {
      min-width: 140px;
      height: 40px;
      padding: 0 20px;
      border: none;
      cursor: pointer;
      font-size: 14px;
      color: #606266;
      background: #e8eef5;
      transition: all 0.2s;

      &:not(:last-child) {
        border-right: 1px solid #dce4ed;
      }

      &.is-active {
        color: #fff;
        font-weight: 500;
        background: #409eff;
      }
    }
  }

  .u-search-label {
    margin: 0 8px 0 0;
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
  }

  .f-event-name-input {
    width: 200px;
    margin-right: 16px;
  }

  .f-date-range {
    width: 380px;
    margin-right: 8px;
  }

  .f-search-actions {
    margin-left: auto;
    display: inline-flex;
    gap: 8px;
  }

  .u-ellipsis {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    vertical-align: middle;
  }

  .u-attach-link {
    display: block;
    padding: 0;
    line-height: 22px;
    text-align: left;
  }

  .u-empty-text {
    color: #c0c4cc;
  }

  .u-danger-text {
    color: #f56c6c !important;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
