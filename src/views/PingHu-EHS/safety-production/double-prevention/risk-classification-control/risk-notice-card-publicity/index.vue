<template>
  <div class="risk-notice-card-publicity-wrap">
    <page-card
      :title="$route.meta.title"
      border
      class="risk-notice-card-publicity-page"
    >
      <!-- 筛选区 -->
      <div class="m-search-bar">
        <el-button
          type="text"
          class="f-expand-btn"
          @click="searchExpanded = !searchExpanded"
        >
          {{ searchExpanded ? "收起" : "展开" }}
          <i
            :class="searchExpanded ? 'el-icon-arrow-up' : 'el-icon-arrow-right'"
          />
        </el-button>
        <template v-if="searchExpanded">
          <span class="u-search-label">风险告知卡名称：</span>
          <el-input
            v-model="searchForm.cardName"
            placeholder="请输入"
            clearable
            class="search-item"
            style="width: 160px"
            @keyup.enter.native="handleSearch"
          />
          <span class="u-search-label">风险点名称：</span>
          <el-input
            v-model="searchForm.riskPointName"
            placeholder="请输入"
            clearable
            class="search-item"
            style="width: 160px"
            @keyup.enter.native="handleSearch"
          />
          <el-button @click="handleReset">重置</el-button>
        </template>
        <div class="m-search-bar__actions">
          <el-button type="primary" size="small" @click="handleExport">
            导出风险告知卡
          </el-button>
        </div>
      </div>

      <!-- 统计卡片 -->
      <div class="m-stat-cards">
        <div
          v-for="card in statCards"
          :key="card.key"
          class="m-stat-card"
          :class="`m-stat-card--${card.theme}`"
        >
          <div class="m-stat-card__body">
            <div class="m-stat-card__value" :style="{ color: card.valueColor }">
              {{ card.count }}
            </div>
            <div class="m-stat-card__label">{{ card.label }}</div>
          </div>
          <i :class="[card.icon, 'm-stat-card__icon']" />
        </div>
      </div>

      <!-- 告知卡网格 -->
      <div v-loading="listLoading" class="m-card-grid">
        <el-empty
          v-if="!pageList.length"
          description="暂无风险告知卡"
          :image-size="80"
        />
        <div v-for="item in pageList" :key="item.id" class="m-notice-card">
          <i class="el-icon-microphone m-notice-card__watermark" />
          <div class="m-notice-card__header">
            <span class="m-notice-card__title" :title="item.cardName">
              {{ item.cardName }}
            </span>
            <el-button
              type="text"
              class="m-notice-card__detail"
              @click.stop="handleDetail(item)"
            >
              详情 &gt;&gt;
            </el-button>
          </div>
          <div class="m-notice-card__body">
            <div class="m-notice-card__row">
              <span class="u-label">风险等级：</span>
              <span
                class="u-risk-tag"
                :style="getRiskLevelStyle(item.riskLevel)"
              >
                {{ item.riskLevel }}
              </span>
            </div>
            <div class="m-notice-card__row">
              <span class="u-label">责任部门：</span>
              <span class="u-value">{{ item.responsibleDept }}</span>
            </div>
            <div class="m-notice-card__row">
              <span class="u-label">管控责任人：</span>
              <span class="u-value">{{ item.controlPerson }}</span>
            </div>
            <div class="m-notice-card__row">
              <span class="u-label">联系电话：</span>
              <span class="u-value">{{ item.contactPhone }}</span>
            </div>
            <div class="m-notice-card__row m-notice-card__row--block">
              <span class="u-label">事故后果：</span>
              <span class="u-value">{{ item.accidentConsequence }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="m-pagination">
        <el-pagination
          :current-page="pageProps.currentPage"
          :page-size="pageProps.pageSize"
          :total="filteredList.length"
          :page-sizes="[8, 16, 24]"
          layout="total, sizes, prev, pager, next, jumper"
          background
          small
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </page-card>

    <!-- 详情弹窗挂载到 body，避免被 page-card 裁剪 -->
    <el-dialog
      title="风险告知卡详情"
      :visible.sync="detailDlgVisible"
      width="720px"
      append-to-body
      :close-on-click-modal="false"
      custom-class="risk-notice-card-detail-dialog"
      @closed="handleDetailDlgClosed"
    >
      <div v-if="currentDetail" class="m-detail-dialog-body">
        <detail-table
          title="基本信息"
          :data="currentDetail"
          :props="detailBaseProps"
          label-width="120px"
          class="m-detail-block"
        >
          <template #status="{ data }">
            <el-tag
              :type="getNotifyStatusType(data.status)"
              size="small"
              effect="plain"
            >
              {{ data.status }}
            </el-tag>
          </template>
        </detail-table>

        <detail-table
          title="风险信息"
          :data="currentDetail"
          :props="detailRiskProps"
          label-width="120px"
          class="m-detail-block"
        >
          <template #riskLevel="{ data }">
            <el-tag
              :style="getRiskLevelStyle(data.riskLevel)"
              size="small"
              effect="plain"
            >
              {{ data.riskLevel }}
            </el-tag>
          </template>
        </detail-table>

        <detail-table
          title="管控与应急"
          :data="currentDetail"
          :props="detailControlProps"
          label-width="120px"
          class="m-detail-block"
        />

        <detail-table
          title="责任信息"
          :data="currentDetail"
          :props="detailDutyProps"
          label-width="120px"
          class="m-detail-block"
        />

        <detail-table
          title="登记信息"
          :data="currentDetail"
          :props="detailAuditProps"
          label-width="120px"
          class="m-detail-block"
        />
      </div>

      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="detailDlgVisible = false"
          >关闭</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  MOCK_RISK_NOTICE_CARD_LIST,
  RISK_LEVEL_STYLE
} from "./mock/risk-notice-card-publicity-mock";
import {
  buildNotifyCardDetail,
  NOTIFY_CARD_STATUS
} from "./mock/risk-notice-card-detail-mock";

export default {
  name: "PhEhsRiskNoticeCardPublicity",
  data() {
    return {
      listLoading: false,
      searchExpanded: true,
      allData: [],
      searchForm: {
        cardName: "",
        riskPointName: ""
      },
      pageProps: {
        currentPage: 1,
        pageSize: 8
      },
      detailDlgVisible: false,
      currentDetail: null
    };
  },
  computed: {
    detailBaseProps() {
      return [
        { label: "告知卡名称", prop: "cardName", span: 12 },
        { label: "关联风险点", prop: "riskPointName", span: 12 },
        { label: "状态", prop: "status", span: 12, slot: true }
      ];
    },
    detailRiskProps() {
      return [
        { label: "风险等级", prop: "riskLevel", span: 12, slot: true },
        { label: "危险因素", prop: "hazardFactors", span: 24 },
        { label: "事故后果", prop: "accidentConsequence", span: 24 }
      ];
    },
    detailControlProps() {
      return [
        { label: "管控措施", prop: "controlMeasures", span: 24 },
        { label: "应急措施", prop: "emergencyMeasures", span: 24 },
        { label: "安全警示标志", prop: "safetySigns", span: 24 }
      ];
    },
    detailDutyProps() {
      return [
        { label: "责任部门", prop: "responsibleDept", span: 12 },
        { label: "管控责任人", prop: "controlPerson", span: 12 },
        { label: "联系电话", prop: "contactPhone", span: 12 }
      ];
    },
    detailAuditProps() {
      return [
        { label: "创建人", prop: "creator", span: 12 },
        { label: "创建时间", prop: "createTime", span: 12 },
        { label: "最近修改人", prop: "lastModifier", span: 12 },
        { label: "最近修改时间", prop: "lastModifyTime", span: 12 }
      ];
    },
    statCards() {
      const list = this.filteredList;
      const levelCount = { 重大风险: 0, 较大风险: 0, 一般风险: 0, 低风险: 0 };
      list.forEach(row => {
        if (levelCount[row.riskLevel] !== undefined) {
          levelCount[row.riskLevel] += 1;
        }
      });
      return [
        {
          key: "created",
          label: "已创建风险告知卡（个）",
          count: list.length,
          theme: "success",
          valueColor: "#67c23a",
          icon: "el-icon-document"
        },
        {
          key: "major",
          label: "重大风险（个）",
          count: levelCount["重大风险"],
          theme: "danger",
          valueColor: "#f56c6c",
          icon: "el-icon-document"
        },
        {
          key: "large",
          label: "较大风险（个）",
          count: levelCount["较大风险"],
          theme: "warning",
          valueColor: "#e6a23c",
          icon: "el-icon-document"
        },
        {
          key: "general",
          label: "一般风险（个）",
          count: levelCount["一般风险"],
          theme: "yellow",
          valueColor: "#e6c23c",
          icon: "el-icon-document"
        },
        {
          key: "low",
          label: "低风险（个）",
          count: levelCount["低风险"],
          theme: "low",
          valueColor: "#409eff",
          icon: "el-icon-document"
        }
      ];
    },
    filteredList() {
      const { cardName, riskPointName } = this.searchForm;
      return this.allData.filter(row => {
        const matchCard =
          !cardName ||
          row.cardName.toLowerCase().includes(cardName.trim().toLowerCase());
        const matchPoint =
          !riskPointName ||
          row.riskPointName
            .toLowerCase()
            .includes(riskPointName.trim().toLowerCase());
        return matchCard && matchPoint;
      });
    },
    pageList() {
      const start = (this.pageProps.currentPage - 1) * this.pageProps.pageSize;
      return this.filteredList.slice(start, start + this.pageProps.pageSize);
    }
  },
  mounted() {
    this.initData();
  },
  methods: {
    /**
     * 初始化列表数据
     */
    initData() {
      this.allData = MOCK_RISK_NOTICE_CARD_LIST.map(item => ({ ...item }));
      this.handleSearch();
    },
    /**
     * 获取风险等级样式
     * @param {string} level - 风险等级
     */
    getRiskLevelStyle(level) {
      const style = RISK_LEVEL_STYLE[level];
      if (!style) {
        return {};
      }
      return {
        color: style.color,
        backgroundColor: style.bg,
        borderColor: style.border
      };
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
      if (status === NOTIFY_CARD_STATUS.DISABLED) {
        return "info";
      }
      return "";
    },
    /**
     * 查询
     */
    handleSearch() {
      this.listLoading = true;
      this.pageProps.currentPage = 1;
      this.$nextTick(() => {
        this.listLoading = false;
      });
    },
    /**
     * 重置
     */
    handleReset() {
      this.searchForm = {
        cardName: "",
        riskPointName: ""
      };
      this.handleSearch();
    },
    /**
     * 导出
     */
    handleExport() {
      this.$message.success(
        `已筛选 ${this.filteredList.length} 条，导出功能待开发`
      );
    },
    /**
     * 打开风险告知卡详情弹窗
     * @param {Object} row - 告知卡卡片数据
     */
    handleDetail(row) {
      if (!row) {
        return;
      }
      try {
        this.currentDetail = buildNotifyCardDetail(row);
        this.detailDlgVisible = true;
      } catch (err) {
        console.error("风险告知卡详情加载失败:", err);
        this.$message.error("详情加载失败，请稍后重试");
      }
    },
    /**
     * 详情弹窗关闭后清理
     */
    handleDetailDlgClosed() {
      this.currentDetail = null;
    },
    /**
     * 分页大小变更
     * @param {number} size - 每页条数
     */
    handleSizeChange(size) {
      this.pageProps.pageSize = size;
      this.pageProps.currentPage = 1;
    },
    /**
     * 页码变更
     * @param {number} page - 页码
     */
    handlePageChange(page) {
      this.pageProps.currentPage = page;
    }
  }
};
</script>

<style lang="scss" scoped>
.risk-notice-card-publicity-wrap {
  width: 100%;
}

.risk-notice-card-publicity-page {
  .m-detail-block {
    margin-bottom: 8px;
  }

  .m-search-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    padding: 12px 16px;
    margin-bottom: 12px;
    background: #f8fafc;
    border: 1px solid #ebeef5;
    border-radius: 4px;

    .f-expand-btn {
      margin-right: 8px;
      padding-left: 0;
      color: #409eff;
    }

    .u-search-label {
      margin: 0 4px 0 8px;
      font-size: 13px;
      color: #606266;
    }

    .search-item {
      margin-right: 8px;
    }

    &__actions {
      margin-left: auto;
    }
  }

  .m-stat-cards {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
  }

  .m-stat-card {
    flex: 1;
    min-width: 140px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    border-radius: 6px;
    background: #f4f8fc;
    border: 1px solid #e8eef5;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);

    &--success {
      background: linear-gradient(135deg, #f0f9eb 0%, #e8f5e0 100%);
    }

    &--danger {
      background: linear-gradient(135deg, #fff5f5 0%, #ffeded 100%);
    }

    &--warning {
      background: linear-gradient(135deg, #fff9f0 0%, #fff3e0 100%);
    }

    &--yellow {
      background: linear-gradient(135deg, #fffef5 0%, #fffbe6 100%);
    }

    &--low {
      background: linear-gradient(135deg, #f0f5ff 0%, #e8f0fe 100%);
    }

    &__label {
      font-size: 13px;
      color: #606266;
      margin-top: 4px;
    }

    &__value {
      font-size: 28px;
      font-weight: 600;
      line-height: 1.2;
    }

    &__icon {
      font-size: 36px;
      opacity: 0.2;
      color: #909399;
    }
  }

  .m-card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 16px;
    min-height: 200px;
    margin-bottom: 16px;
  }

  .m-notice-card {
    position: relative;
    padding: 16px 18px;
    border-radius: 8px;
    border: 1px solid #dce8f5;
    background: linear-gradient(145deg, #f7fbff 0%, #eef5fc 100%);
    box-shadow: 0 2px 8px rgba(64, 158, 255, 0.08);
    overflow: hidden;

    &__watermark {
      position: absolute;
      top: 12px;
      right: 14px;
      font-size: 48px;
      color: #409eff;
      opacity: 0.08;
      transform: rotate(-15deg);
      pointer-events: none;
      z-index: 0;
    }

    &__header {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
      padding-bottom: 10px;
      border-bottom: 1px dashed #d9e6f2;
    }

    &__title {
      flex: 1;
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding-right: 8px;
    }

    &__detail {
      position: relative;
      z-index: 3;
      flex-shrink: 0;
      padding: 0;
      font-size: 13px;
    }

    &__body {
      position: relative;
      z-index: 1;
    }

    &__row {
      display: flex;
      align-items: flex-start;
      margin-bottom: 10px;
      font-size: 13px;
      line-height: 1.5;

      &--block {
        flex-direction: column;

        .u-value {
          margin-top: 4px;
        }
      }

      &:last-child {
        margin-bottom: 0;
      }
    }
  }

  .u-label {
    flex-shrink: 0;
    color: #909399;
    min-width: 84px;
  }

  .u-value {
    color: #303133;
    word-break: break-all;
  }

  .u-risk-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  .m-pagination {
    display: flex;
    justify-content: flex-end;
  }
}

.m-detail-dialog-body {
  max-height: 62vh;
  overflow-y: auto;
  padding-right: 4px;
}
</style>

<style lang="scss">
.risk-notice-card-detail-dialog {
  .el-dialog__body {
    padding: 16px 24px 8px;
  }
}
</style>
