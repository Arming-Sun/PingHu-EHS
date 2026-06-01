<template>
  <el-card class="production-report" shadow="never">
    <div slot="header" class="card-header">
      <span>生产报表</span>
      <div class="header-controls">
        <el-date-picker
          v-model="selectedDate"
          type="date"
          size="small"
          placeholder="选择日期"
        >
        </el-date-picker>
        <el-select v-model="selectedShift" size="small" placeholder="选择班次">
          <el-option label="早班" value="morning"></el-option>
          <el-option label="中班" value="middle"></el-option>
          <el-option label="晚班" value="night"></el-option>
        </el-select>
        <el-button-group>
          <el-button
            size="small"
            type="primary"
            icon="el-icon-refresh"
            @click="refreshData"
            >刷新</el-button
          >
          <el-button
            size="small"
            type="primary"
            icon="el-icon-download"
            @click="exportReport"
            >导出</el-button
          >
        </el-button-group>
      </div>
    </div>

    <div class="report-content">
      <el-row :gutter="20">
        <!-- 当班产量 -->
        <el-col :span="8">
          <div class="report-section">
            <h3 class="section-title">
              <i class="el-icon-data-line"></i>
              当班产量
            </h3>
            <el-table :data="productionData" border size="small" :stripe="true">
              <el-table-column prop="name" label="产品名称"></el-table-column>
              <el-table-column prop="value" label="产量">
                <template slot-scope="scope">
                  <span
                    :class="{
                      'warning-text': scope.row.value < scope.row.target
                    }"
                  >
                    {{ scope.row.value }} {{ scope.row.unit }}
                  </span>
                </template>
              </el-table-column>
              <el-table-column prop="target" label="计划">
                <template slot-scope="scope">
                  {{ scope.row.target }} {{ scope.row.unit }}
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-col>

        <!-- 能耗数据 -->
        <el-col :span="8">
          <div class="report-section">
            <h3 class="section-title">
              <i class="el-icon-odometer"></i>
              能耗数据
            </h3>
            <el-table :data="energyData" border size="small" :stripe="true">
              <el-table-column prop="name" label="项目"></el-table-column>
              <el-table-column prop="value" label="消耗量">
                <template slot-scope="scope">
                  <span :class="{ 'warning-text': isOverStandard(scope.row) }">
                    {{ scope.row.value }} {{ scope.row.unit }}
                  </span>
                </template>
              </el-table-column>
              <el-table-column prop="standard" label="标准">
                <template slot-scope="scope">
                  {{ scope.row.standard }} {{ scope.row.unit }}
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-col>

        <!-- 质量合格率 -->
        <el-col :span="8">
          <div class="report-section">
            <h3 class="section-title">
              <i class="el-icon-s-data"></i>
              质量合格率
            </h3>
            <el-table :data="qualityData" border size="small" :stripe="true">
              <el-table-column prop="name" label="产品"></el-table-column>
              <el-table-column prop="rate" label="合格率">
                <template slot-scope="scope">
                  <el-progress
                    :percentage="scope.row.rate"
                    :color="getQualityColor(scope.row.rate)"
                    :format="percentageFormat"
                  >
                  </el-progress>
                </template>
              </el-table-column>
              <el-table-column prop="unqualified" label="不合格处理">
                <template slot-scope="scope">
                  <el-button
                    v-if="scope.row.unqualified > 0"
                    type="text"
                    size="mini"
                    @click="showUnqualifiedDetail(scope.row)"
                  >
                    查看详情 ({{ scope.row.unqualified }}批)
                  </el-button>
                  <span v-else class="no-data">无</span>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- 不合格品处理详情弹窗 -->
    <el-dialog
      title="不合格品处理详情"
      :visible.sync="unqualifiedVisible"
      width="60%"
      custom-class="unqualified-dialog"
    >
      <div v-if="currentUnqualified" class="unqualified-content">
        <div class="product-info">
          <span class="label">产品：</span>
          <span class="value">{{ currentUnqualified.name }}</span>
          <span class="label ml20">合格率：</span>
          <span class="value">{{ currentUnqualified.rate }}%</span>
        </div>
        <el-table
          :data="currentUnqualified.details"
          border
          size="small"
          :stripe="true"
        >
          <el-table-column prop="batch" label="批次号"></el-table-column>
          <el-table-column prop="problem" label="不合格原因"></el-table-column>
          <el-table-column prop="solution" label="处理方案"></el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template slot-scope="scope">
              <el-tag :type="getStatusType(scope.row.status)" size="mini">
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-dialog>
  </el-card>
</template>

<script>
export default {
  name: "ProductionReport",
  data() {
    return {
      selectedDate: new Date(),
      selectedShift: "morning",
      unqualifiedVisible: false,
      currentUnqualified: null,
      productionData: [
        { name: "原油加工量", value: 1200, target: 1250, unit: "t" },
        { name: "汽油产量", value: 450, target: 460, unit: "t" },
        { name: "柴油产量", value: 580, target: 570, unit: "t" },
        { name: "润滑油产量", value: 85, target: 90, unit: "t" }
      ],
      energyData: [
        { name: "综合能耗", value: 38.5, standard: "≤40", unit: "kg标油/t" },
        { name: "电耗", value: 25.8, standard: "≤28", unit: "kWh/t" },
        { name: "水耗", value: 0.6, standard: "≤0.8", unit: "t/t" },
        { name: "蒸汽消耗", value: 0.45, standard: "≤0.5", unit: "t/t" }
      ],
      qualityData: [
        {
          name: "汽油",
          rate: 98.5,
          unqualified: 1,
          details: [
            {
              batch: "G20240402-01",
              problem: "辛烷值不达标",
              solution: "降级销售",
              status: "已处理"
            }
          ]
        },
        {
          name: "柴油",
          rate: 99.2,
          unqualified: 0
        },
        {
          name: "润滑油",
          rate: 97.8,
          unqualified: 2,
          details: [
            {
              batch: "L20240402-01",
              problem: "粘度超标",
              solution: "返工重提",
              status: "处理中"
            },
            {
              batch: "L20240402-02",
              problem: "色度异常",
              solution: "降级销售",
              status: "已处理"
            }
          ]
        }
      ]
    };
  },
  methods: {
    refreshData() {
      this.$message.success("数据已更新");
    },
    exportReport() {
      this.$message.info("报表导出功能开发中");
    },
    getQualityColor(rate) {
      if (rate >= 98) return "#67C23A";
      if (rate >= 95) return "#E6A23C";
      return "#F56C6C";
    },
    getStatusType(status) {
      const types = {
        已处理: "success",
        处理中: "warning",
        待处理: "danger"
      };
      return types[status];
    },
    showUnqualifiedDetail(row) {
      this.currentUnqualified = row;
      this.unqualifiedVisible = true;
    },
    isOverStandard(row) {
      const standardValue = parseFloat(row.standard.replace(/[^0-9.]/g, ""));
      return row.value > standardValue;
    },
    percentageFormat(percentage) {
      return `${percentage}%`;
    }
  }
};
</script>

<style lang="scss" scoped>
.production-report {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .header-controls {
      display: flex;
      gap: 10px;
      align-items: center;
    }
  }

  .report-content {
    .report-section {
      .section-title {
        margin: 0 0 15px;
        font-size: 16px;
        font-weight: 500;
        color: #303133;
        display: flex;
        align-items: center;
        gap: 8px;

        i {
          font-size: 18px;
          color: #409eff;
        }
      }
    }
  }

  .warning-text {
    color: #e6a23c;
  }

  .no-data {
    color: #909399;
    font-size: 13px;
  }
}

.unqualified-dialog {
  .unqualified-content {
    .product-info {
      margin-bottom: 15px;
      padding: 10px;
      background-color: #f5f7fa;
      border-radius: 4px;

      .label {
        color: #606266;
      }

      .value {
        color: #303133;
        font-weight: 500;
      }

      .ml20 {
        margin-left: 20px;
      }
    }
  }
}

::v-deep {
  .el-progress-bar__outer {
    background-color: #ebeef5;
  }

  .el-table {
    th {
      background-color: #f5f7fa;
      color: #606266;
      font-weight: 500;
    }
  }
}
</style>
