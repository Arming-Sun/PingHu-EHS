<template>
  <div class="env-data">
    <el-row :gutter="20">
      <!-- 排放监测 -->
      <el-col :span="16">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>排放监测</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >导出数据</el-button
            >
          </div>
          <el-tabs v-model="activeTab">
            <el-tab-pane label="废水监测" name="water">
              <div class="monitor-grid">
                <div
                  v-for="(item, index) in waterMonitorData"
                  :key="index"
                  class="monitor-item"
                >
                  <div class="monitor-title">{{ item.name }}</div>
                  <div
                    class="monitor-value"
                    :class="{ warning: item.isWarning }"
                  >
                    {{ item.value }}
                    <span class="unit">{{ item.unit }}</span>
                  </div>
                  <div class="monitor-standard">
                    标准值：{{ item.standard }} {{ item.unit }}
                  </div>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="废气监测" name="gas">
              <div class="monitor-grid">
                <div
                  v-for="(item, index) in gasMonitorData"
                  :key="index"
                  class="monitor-item"
                >
                  <div class="monitor-title">{{ item.name }}</div>
                  <div
                    class="monitor-value"
                    :class="{ warning: item.isWarning }"
                  >
                    {{ item.value }}
                    <span class="unit">{{ item.unit }}</span>
                  </div>
                  <div class="monitor-standard">
                    标准值：{{ item.standard }} {{ item.unit }}
                  </div>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>

      <!-- 设施监控 -->
      <el-col :span="8">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>设施监控</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >查看详情</el-button
            >
          </div>
          <div class="facility-list">
            <div
              v-for="(item, index) in facilityList"
              :key="index"
              class="facility-item"
            >
              <div class="facility-header">
                <span>{{ item.name }}</span>
                <el-tag :type="getFacilityStatusType(item.status)" size="mini">
                  {{ item.status }}
                </el-tag>
              </div>
              <div class="facility-params">
                <div
                  v-for="(param, pIndex) in item.params"
                  :key="pIndex"
                  class="param-item"
                >
                  <span class="param-label">{{ param.label }}：</span>
                  <span class="param-value"
                    >{{ param.value }} {{ param.unit }}</span
                  >
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 固废管理 -->
    <el-row style="margin-top: 20px">
      <el-col :span="24">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>固废管理</span>
            <el-button-group style="float: right">
              <el-button size="mini" type="primary" icon="el-icon-plus"
                >新增记录</el-button
              >
              <el-button size="mini" type="success" icon="el-icon-download"
                >导出报表</el-button
              >
            </el-button-group>
          </div>
          <space-table-page
            :table-data="wasteList"
            :columns="wasteColumns"
            :pagination="{ total: 100 }"
          >
            <template #status="{ row }">
              <el-tag :type="row.status === '已处置' ? 'success' : 'warning'">{{
                row.status
              }}</el-tag>
            </template>
            <template #operation="{ row }">
              <el-button type="text" size="mini" @click="viewDetail(row)"
                >查看</el-button
              >
              <el-button type="text" size="mini" @click="viewQualification(row)"
                >查看资质</el-button
              >
            </template>
          </space-table-page>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: "EnvData",
  data() {
    return {
      activeTab: "water",
      waterMonitorData: [
        {
          name: "COD",
          value: 45.2,
          unit: "mg/L",
          standard: 50,
          isWarning: false
        },
        { name: "氨氮", value: 8.1, unit: "mg/L", standard: 5, isWarning: true }
      ],
      gasMonitorData: [
        {
          name: "SO₂",
          value: 35,
          unit: "mg/m³",
          standard: 50,
          isWarning: false
        },
        {
          name: "NOₓ",
          value: 42,
          unit: "mg/m³",
          standard: 100,
          isWarning: false
        },
        {
          name: "颗粒物",
          value: 28,
          unit: "mg/m³",
          standard: 20,
          isWarning: true
        }
      ],
      facilityList: [
        {
          name: "污水处理站",
          status: "运行",
          params: [
            { label: "处理量", value: "120", unit: "t/h" },
            { label: "药剂添加量", value: "25", unit: "kg/h" }
          ]
        },
        {
          name: "脱硫装置",
          status: "故障",
          params: [
            { label: "处理量", value: "0", unit: "t/h" },
            { label: "药剂添加量", value: "0", unit: "kg/h" }
          ]
        }
      ],
      wasteList: [
        {
          type: "废矿物油",
          quantity: "2.5",
          unit: "吨",
          generateTime: "2024-03-25",
          status: "待处置",
          disposalUnit: "某环保科技有限公司",
          disposalTime: "-"
        },
        {
          type: "废催化剂",
          quantity: "1.8",
          unit: "吨",
          generateTime: "2024-03-24",
          status: "已处置",
          disposalUnit: "某资源回收有限公司",
          disposalTime: "2024-03-25"
        }
      ],
      wasteColumns: [
        { label: "废物类型", prop: "type" },
        { label: "数量", prop: "quantity" },
        { label: "单位", prop: "unit" },
        { label: "产生时间", prop: "generateTime" },
        { label: "状态", prop: "status", slot: true },
        { label: "处置单位", prop: "disposalUnit" },
        { label: "处置时间", prop: "disposalTime" },
        { label: "操作", prop: "operation", slot: true }
      ]
    };
  },
  methods: {
    getFacilityStatusType(status) {
      const types = {
        运行: "success",
        停运: "info",
        故障: "danger"
      };
      return types[status] || "info";
    },
    viewDetail(row) {
      // 查看详情
      this.$message.info("查看详情：" + row.type);
    },
    viewQualification(row) {
      // 查看资质
      this.$message.info("查看处置单位资质：" + row.disposalUnit);
    }
  }
};
</script>

<style lang="scss" scoped>
.env-data {
  .monitor-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    padding: 10px;
  }

  .monitor-item {
    text-align: center;
    padding: 20px;
    background: #f5f7fa;
    border-radius: 4px;

    .monitor-title {
      font-size: 16px;
      margin-bottom: 10px;
    }

    .monitor-value {
      font-size: 24px;
      font-weight: bold;
      color: #67c23a;
      margin-bottom: 10px;

      &.warning {
        color: #f56c6c;
      }

      .unit {
        font-size: 14px;
        margin-left: 5px;
      }
    }

    .monitor-standard {
      font-size: 12px;
      color: #909399;
    }
  }

  .facility-list {
    .facility-item {
      padding: 15px;
      border-bottom: 1px solid #ebeef5;

      &:last-child {
        border-bottom: none;
      }

      .facility-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
      }

      .facility-params {
        .param-item {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          margin-top: 5px;
          color: #606266;

          .param-label {
            color: #909399;
          }
        }
      }
    }
  }
}
</style>
