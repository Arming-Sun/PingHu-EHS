<template>
  <page-card
    v-if="detailReady"
    title="检查表详情"
    border
    :go-back="handleGoBack"
    class="check-sheet-detail-page"
  >
    <div class="m-detail-header">
      <div class="m-detail-header__main">
        <h2 class="m-detail-header__name">{{ detailData.sheetName }}</h2>
        <div class="m-detail-header__meta">
          <span class="u-meta-item">编号：{{ detailData.sheetCode }}</span>
          <el-tag size="small" effect="plain">{{
            detailData.sheetType
          }}</el-tag>
          <el-tag size="small" effect="plain">{{
            detailData.applyRiskType
          }}</el-tag>
          <span class="u-status-tag" :style="getStatusStyle(detailData.status)">
            {{ detailData.status }}
          </span>
        </div>
      </div>
      <div class="m-detail-header__stats">
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.itemCount }}</span>
          <span class="m-stat-item__label">检查项</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ detailData.contentCount }}</span>
          <span class="m-stat-item__label">检查内容</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.relatedRiskPointCount
          }}</span>
          <span class="m-stat-item__label">关联风险点</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">V{{ detailData.version }}</span>
          <span class="m-stat-item__label">当前版本</span>
        </div>
      </div>
    </div>

    <detail-table
      title="基本信息"
      :data="detailData"
      :props="baseInfoProps"
      label-width="140px"
    >
      <template #status="{ data }">
        <span
          class="u-status-tag u-status-tag--inline"
          :style="getStatusStyle(data.status)"
        >
          {{ data.status }}
        </span>
      </template>
      <template #relatedRiskPoints="{ data }">
        <span v-if="!data.relatedRiskPoints || data.relatedRiskPoints === '--'"
          >--</span
        >
        <span v-else>{{ data.relatedRiskPoints }}</span>
      </template>
    </detail-table>

    <div class="m-detail-section">
      <div class="m-detail-section__title">检查项清单</div>
      <el-table
        :data="detailData.checkItems || []"
        border
        size="small"
        row-key="id"
        class="m-check-item-table"
      >
        <el-table-column type="expand">
          <template slot-scope="scope">
            <el-table
              :data="scope.row.contents"
              border
              size="small"
              class="m-content-sub-table"
            >
              <el-table-column
                type="index"
                label="序号"
                width="55"
                align="center"
              />
              <el-table-column
                prop="checkContent"
                label="检查内容"
                min-width="200"
                show-overflow-tooltip
              />
              <el-table-column
                prop="checkStandard"
                label="检查标准"
                min-width="220"
                show-overflow-tooltip
              />
              <el-table-column
                prop="commonHazard"
                label="常见隐患"
                min-width="180"
                show-overflow-tooltip
              />
            </el-table>
          </template>
        </el-table-column>
        <el-table-column prop="index" label="序号" width="55" align="center" />
        <el-table-column
          prop="itemName"
          label="检查项"
          min-width="160"
          show-overflow-tooltip
        />
        <el-table-column
          prop="contentCount"
          label="检查内容数"
          width="100"
          align="center"
        />
        <el-table-column label="常见隐患" min-width="280">
          <template slot-scope="scope">
            <div
              v-if="scope.row.hazards && scope.row.hazards.length"
              class="m-hazard-tags"
            >
              <el-tag
                v-for="(h, idx) in scope.row.hazards"
                :key="idx"
                size="mini"
                type="warning"
                effect="plain"
              >
                {{ h }}
              </el-tag>
            </div>
            <span v-else class="u-empty-text">--</span>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div
      v-if="
        detailData.relatedRiskPointList &&
          detailData.relatedRiskPointList.length
      "
      class="m-detail-section"
    >
      <div class="m-detail-section__title">关联风险点</div>
      <el-table
        :data="detailData.relatedRiskPointList"
        border
        size="small"
        stripe
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="riskPointCode" label="风险点编号" width="120" />
        <el-table-column
          prop="riskPointName"
          label="风险点名称"
          min-width="160"
          show-overflow-tooltip
        />
        <el-table-column
          prop="riskLevel"
          label="风险等级"
          width="100"
          align="center"
        />
      </el-table>
    </div>

    <div class="m-detail-section">
      <div class="m-detail-section__title">版本记录</div>
      <el-table
        :data="detailData.versionHistory || []"
        border
        size="small"
        stripe
      >
        <el-table-column
          prop="version"
          label="版本号"
          width="80"
          align="center"
        >
          <template slot-scope="scope">V{{ scope.row.version }}</template>
        </el-table-column>
        <el-table-column prop="updateTime" label="更新时间" min-width="160" />
        <el-table-column
          prop="operator"
          label="操作人"
          width="100"
          align="center"
        />
        <el-table-column
          prop="remark"
          label="备注"
          min-width="200"
          show-overflow-tooltip
        />
      </el-table>
    </div>
  </page-card>
</template>

<script>
import { getCheckSheetDetailById } from "./mock/check-sheet-detail-mock";
import { getStatusTagStyle } from "../mock/hazard-governance-constants";

export default {
  name: "PhEhsCheckSheetDetail",
  data() {
    return {
      detailReady: false,
      detailData: null
    };
  },
  computed: {
    /**
     * 基本信息展示配置
     */
    baseInfoProps() {
      return [
        { label: "检查表编号", prop: "sheetCode", span: 8 },
        { label: "检查表名称", prop: "sheetName", span: 16 },
        { label: "检查表类型", prop: "sheetType", span: 8 },
        { label: "适用风险点类型", prop: "applyRiskType", span: 8 },
        { label: "创建方式", prop: "createType", span: 8 },
        { label: "状态", prop: "status", span: 8, slot: true },
        { label: "版本号", prop: "versionLabel", span: 8 },
        { label: "检查项数量", prop: "itemCount", span: 8 },
        { label: "创建人", prop: "creator", span: 8 },
        { label: "创建时间", prop: "createTime", span: 8 },
        { label: "更新时间", prop: "updateTime", span: 8 },
        {
          label: "关联风险点",
          prop: "relatedRiskPoints",
          span: 24,
          slot: true
        },
        { label: "说明", prop: "sheetDesc", span: 24 }
      ];
    }
  },
  watch: {
    "$route.params.id"() {
      this.initPage();
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    getStatusStyle: getStatusTagStyle,
    /**
     * 初始化详情页
     */
    initPage() {
      const idStr =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!idStr) {
        this.$message.error("缺少检查表参数");
        this.handleGoBack();
        return;
      }
      try {
        const detail = getCheckSheetDetailById(idStr);
        if (!detail) {
          this.$message.error("未找到检查表数据");
          this.handleGoBack();
          return;
        }
        this.detailData = {
          ...detail,
          versionLabel: detail.version != null ? `V${detail.version}` : "--",
          relatedRiskPoints: detail.relatedRiskPoints || "--"
        };
        this.detailReady = true;
      } catch (err) {
        console.error("检查表详情加载失败:", err);
        this.$message.error("页面数据加载失败，请刷新重试");
      }
    },
    /**
     * 返回检查表列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsCheckSheet" });
    }
  }
};
</script>

<style lang="scss" scoped>
.check-sheet-detail-page {
  .m-detail-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 20px;
    padding: 20px 24px;
    background: linear-gradient(135deg, #5b6abf 0%, #4a56a8 100%);
    border-radius: 4px;
    color: #fff;

    &__name {
      margin: 0 0 12px;
      font-size: 20px;
      font-weight: 600;
      line-height: 1.3;
    }

    &__meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 13px;

      .u-meta-item {
        margin-right: 4px;
        opacity: 0.92;
      }

      ::v-deep .el-tag {
        border-color: rgba(255, 255, 255, 0.5);
        background: rgba(255, 255, 255, 0.15);
        color: #fff;
      }

      .u-status-tag {
        border: 1px solid rgba(255, 255, 255, 0.5);
        background: rgba(255, 255, 255, 0.2);
        color: #fff;
      }
    }

    &__stats {
      display: flex;
      gap: 20px;
      flex-shrink: 0;
    }
  }

  .m-stat-item {
    text-align: center;
    min-width: 72px;

    &__value {
      display: block;
      font-size: 24px;
      font-weight: 600;
      line-height: 1.2;
    }

    &__label {
      display: block;
      margin-top: 4px;
      font-size: 12px;
      opacity: 0.85;
    }
  }

  .m-detail-section {
    margin-top: 20px;

    &__title {
      margin-bottom: 12px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      border-left: 3px solid #409eff;
    }
  }

  .m-check-item-table {
    width: 100%;

    ::v-deep .el-table__expanded-cell {
      padding: 12px 20px;
      background: #fafbfc;
    }
  }

  .m-content-sub-table {
    width: 100%;
  }

  .m-hazard-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }

  .u-status-tag {
    display: inline-block;
    padding: 2px 10px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;

    &--inline {
      vertical-align: middle;
    }
  }

  .u-empty-text {
    color: #c0c4cc;
    font-size: 12px;
  }

  ::v-deep .el-table th {
    background-color: #eef3f9 !important;
    color: #303133;
    font-weight: 600;
  }
}
</style>
