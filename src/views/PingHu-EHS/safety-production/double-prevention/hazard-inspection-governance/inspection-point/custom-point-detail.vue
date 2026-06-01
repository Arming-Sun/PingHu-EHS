<template>
  <page-card
    v-if="detailReady"
    title="自定义巡检点详情"
    border
    :go-back="handleGoBack"
    class="custom-point-detail-page"
  >
    <div class="m-detail-header">
      <div class="m-detail-header__main">
        <h2 class="m-detail-header__name">{{ detailData.pointName }}</h2>
        <div class="m-detail-header__meta">
          <span class="u-meta-item">编号：{{ detailData.pointCode }}</span>
          <el-tag size="small" effect="plain">{{
            detailData.pointType
          }}</el-tag>
          <el-tag size="small" effect="plain">{{
            detailData.pointSource
          }}</el-tag>
          <el-tag :type="detailData.keySite ? 'danger' : 'info'" size="mini">
            {{ detailData.keySiteLabel }}重点部位
          </el-tag>
          <span class="u-status-tag" :style="getStatusStyle(detailData.status)">
            {{ detailData.status }}
          </span>
        </div>
      </div>
      <div class="m-detail-header__stats">
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.checkSheetCount
          }}</span>
          <span class="m-stat-item__label">关联检查表</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.totalCheckItems
          }}</span>
          <span class="m-stat-item__label">检查项合计</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{
            detailData.inspectFrequency
          }}</span>
          <span class="m-stat-item__label">排查频次</span>
        </div>
        <div class="m-stat-item">
          <span class="m-stat-item__value">{{ inspectRecordCount }}</span>
          <span class="m-stat-item__label">近期排查</span>
        </div>
      </div>
    </div>

    <detail-table
      title="基本信息"
      :data="detailData"
      :props="baseInfoProps"
      label-width="140px"
    >
      <template #keySite="{ data }">
        <el-tag :type="data.keySite ? 'danger' : 'info'" size="mini">
          {{ data.keySiteLabel }}
        </el-tag>
      </template>
      <template #status="{ data }">
        <span
          class="u-status-tag u-status-tag--inline"
          :style="getStatusStyle(data.status)"
        >
          {{ data.status }}
        </span>
      </template>
      <template #relatedRiskCode="{ data }">
        <span v-if="data.relatedRiskCode && data.relatedRiskCode !== '--'">
          {{ data.relatedRiskCode }}
          <span v-if="data.relatedRiskName !== '--'" class="u-sub-text">
            （{{ data.relatedRiskName }}）
          </span>
        </span>
        <span v-else class="u-empty-text">--</span>
      </template>
    </detail-table>

    <detail-table
      title="位置与责任"
      :data="detailData"
      :props="dutyInfoProps"
      label-width="140px"
    />

    <div class="m-detail-tabs-wrap">
      <el-tabs v-model="activeTab" class="m-page-tabs">
        <el-tab-pane :label="`关联检查表(${sheetCount})`" name="sheet" />
        <el-tab-pane :label="`排查记录(${inspectRecordCount})`" name="record" />
      </el-tabs>

      <div v-show="activeTab === 'sheet'" class="m-tab-panel">
        <el-table
          :data="detailData.checkSheets || []"
          border
          size="small"
          row-key="id"
          class="m-sheet-table"
        >
          <el-table-column type="expand">
            <template slot-scope="scope">
              <div
                v-for="item in scope.row.checkItems"
                :key="item.id"
                class="m-check-item-block"
              >
                <div class="m-check-item-block__title">{{ item.itemName }}</div>
                <el-table :data="item.contents" border size="small">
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
                </el-table>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            type="index"
            label="序号"
            width="55"
            align="center"
          />
          <el-table-column prop="sheetCode" label="检查表编号" width="130" />
          <el-table-column
            prop="sheetName"
            label="检查表名称"
            min-width="200"
            show-overflow-tooltip
          />
          <el-table-column prop="sheetType" label="检查表类型" width="100" />
          <el-table-column
            prop="itemCount"
            label="检查项数"
            width="90"
            align="center"
          />
          <el-table-column
            prop="contentCount"
            label="检查内容数"
            width="100"
            align="center"
          />
        </el-table>
        <el-empty v-if="!sheetCount" description="暂未关联检查表" />
      </div>

      <div v-show="activeTab === 'record'" class="m-tab-panel">
        <el-table
          :data="detailData.inspectRecords || []"
          border
          size="small"
          stripe
        >
          <el-table-column
            type="index"
            label="序号"
            width="55"
            align="center"
          />
          <el-table-column prop="taskCode" label="任务编号" min-width="140" />
          <el-table-column
            prop="planName"
            label="所属计划"
            min-width="180"
            show-overflow-tooltip
          />
          <el-table-column
            prop="inspector"
            label="排查人"
            width="90"
            align="center"
          />
          <el-table-column
            prop="inspectTime"
            label="排查时间"
            min-width="160"
          />
          <el-table-column label="任务状态" width="100" align="center">
            <template slot-scope="scope">
              <span
                class="u-status-tag u-status-tag--inline"
                :style="getStatusStyle(scope.row.taskStatus)"
              >
                {{ scope.row.taskStatus }}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="foundHazardCount"
            label="发现隐患数"
            width="100"
            align="center"
          />
        </el-table>
      </div>
    </div>
  </page-card>
</template>

<script>
import { getCustomPointDetailById } from "./mock/custom-point-detail-mock";
import { getStatusTagStyle } from "../mock/hazard-governance-constants";

export default {
  name: "PhEhsCustomInspectionPointDetail",
  data() {
    return {
      detailReady: false,
      detailData: null,
      activeTab: "sheet"
    };
  },
  computed: {
    /**
     * 关联检查表数量
     */
    sheetCount() {
      return this.detailData && this.detailData.checkSheets
        ? this.detailData.checkSheets.length
        : 0;
    },
    /**
     * 排查记录数量
     */
    inspectRecordCount() {
      return this.detailData && this.detailData.inspectRecords
        ? this.detailData.inspectRecords.length
        : 0;
    },
    /**
     * 基本信息展示配置
     */
    baseInfoProps() {
      return [
        { label: "巡检点编号", prop: "pointCode", span: 8 },
        { label: "巡检点名称", prop: "pointName", span: 16 },
        { label: "巡检点来源", prop: "pointSource", span: 8 },
        { label: "巡检点类型", prop: "pointType", span: 8 },
        { label: "重点部位", prop: "keySite", span: 8, slot: true },
        { label: "状态", prop: "status", span: 8, slot: true },
        { label: "排查频次", prop: "inspectFrequency", span: 8 },
        { label: "关联风险点", prop: "relatedRiskCode", span: 16, slot: true },
        { label: "创建人", prop: "createBy", span: 8 },
        { label: "创建时间", prop: "createTime", span: 8 },
        { label: "更新时间", prop: "updateTime", span: 8 },
        { label: "点位描述", prop: "pointDesc", span: 24 }
      ];
    },
    /**
     * 位置与责任展示配置
     */
    dutyInfoProps() {
      return [
        { label: "所属单位", prop: "orgName", span: 8 },
        { label: "所属区域", prop: "areaName", span: 16 },
        { label: "详细位置", prop: "location", span: 24 },
        { label: "点位负责人", prop: "pointLeader", span: 8 },
        { label: "隐患整改人", prop: "rectifyPerson", span: 8 },
        { label: "隐患复核人", prop: "reviewPerson", span: 8 }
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
        this.$message.error("缺少巡检点参数");
        this.handleGoBack();
        return;
      }
      try {
        const detail = getCustomPointDetailById(idStr);
        if (!detail) {
          this.$message.error("未找到自定义巡检点数据");
          this.handleGoBack();
          return;
        }
        this.detailData = {
          ...detail,
          reviewPerson: detail.reviewPerson || "--"
        };
        this.activeTab = "sheet";
        this.detailReady = true;
      } catch (err) {
        console.error("自定义巡检点详情加载失败:", err);
        this.$message.error("页面数据加载失败，请刷新重试");
      }
    },
    /**
     * 返回巡检点管理列表（自定义标签）
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsInspectionPoint",
        query: { tab: "custom" }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.custom-point-detail-page {
  .m-detail-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 20px;
    padding: 20px 24px;
    background: linear-gradient(135deg, #2d8f6f 0%, #1e6b52 100%);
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
      font-size: 22px;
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

  .m-detail-tabs-wrap {
    margin-top: 8px;
  }

  .m-page-tabs {
    ::v-deep .el-tabs__header {
      margin-bottom: 16px;
    }
  }

  .m-tab-panel {
    min-height: 120px;
  }

  .m-sheet-table {
    width: 100%;

    ::v-deep .el-table__expanded-cell {
      padding: 12px 20px;
      background: #fafbfc;
    }
  }

  .m-check-item-block {
    margin-bottom: 12px;

    &:last-child {
      margin-bottom: 0;
    }

    &__title {
      margin-bottom: 8px;
      padding-left: 8px;
      font-size: 13px;
      font-weight: 600;
      color: #303133;
      border-left: 3px solid #409eff;
    }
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

  .u-sub-text {
    color: #909399;
    font-size: 12px;
  }

  .u-empty-text {
    color: #c0c4cc;
  }

  ::v-deep .el-table th {
    background-color: #eef3f9 !important;
    color: #303133;
    font-weight: 600;
  }
}
</style>
