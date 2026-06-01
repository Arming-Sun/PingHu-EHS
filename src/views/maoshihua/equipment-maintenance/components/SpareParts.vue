<!--
 * @Description: 备品备件组件
 * @Author: AI
 * @Date: 2024-04-02
-->

<template>
  <el-card class="spare-parts" shadow="hover">
    <div slot="header" class="card-header">
      <span class="title">备品备件</span>
      <el-button-group>
        <el-button
          size="small"
          type="primary"
          icon="el-icon-plus"
          @click="handleApply"
          >申请备件</el-button
        >
        <el-button
          size="small"
          type="primary"
          icon="el-icon-download"
          @click="handleExport"
          >导出</el-button
        >
      </el-button-group>
    </div>

    <div class="content-wrapper">
      <!-- 库存监控 -->
      <div class="inventory-monitor">
        <el-table :data="inventoryList" border stripe>
          <el-table-column type="expand">
            <template slot-scope="props">
              <div class="part-detail">
                <el-descriptions :column="2" border>
                  <el-descriptions-item label="规格型号">{{
                    props.row.specification
                  }}</el-descriptions-item>
                  <el-descriptions-item label="存放位置">{{
                    props.row.location
                  }}</el-descriptions-item>
                  <el-descriptions-item label="适用设备">{{
                    props.row.applicableDevices.join("、")
                  }}</el-descriptions-item>
                  <el-descriptions-item label="最近出库">{{
                    props.row.lastOutbound
                  }}</el-descriptions-item>
                </el-descriptions>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="备件名称">
            <template slot-scope="scope">
              <div class="part-name">
                <el-tag
                  v-if="scope.row.isKey"
                  size="mini"
                  type="danger"
                  effect="dark"
                >
                  关键
                </el-tag>
                {{ scope.row.name }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="code"
            label="备件编号"
            width="120"
          ></el-table-column>
          <el-table-column label="库存状态" width="120">
            <template slot-scope="scope">
              <div class="inventory-status">
                <span :class="{ 'warning-text': isLowStock(scope.row) }">
                  {{ scope.row.currentStock }}/{{ scope.row.safetyStock }}
                </span>
                <el-tag v-if="isLowStock(scope.row)" size="mini" type="warning">
                  库存预警
                </el-tag>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="unit"
            label="单位"
            width="80"
          ></el-table-column>
        </el-table>
      </div>

      <!-- 申请审批 -->
      <div class="application-approval mt20">
        <div class="section-title">申请审批</div>
        <el-table :data="applicationList" border stripe>
          <el-table-column
            prop="applicant"
            label="申请人"
            width="100"
          ></el-table-column>
          <el-table-column prop="parts" label="申请备件">
            <template slot-scope="scope">
              <div class="parts-list">
                <el-tag
                  v-for="part in scope.row.parts"
                  :key="part.id"
                  size="mini"
                  class="mr5"
                >
                  {{ part.name }} x {{ part.quantity }}{{ part.unit }}
                </el-tag>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="reason"
            label="申请原因"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template slot-scope="scope">
              <el-tag :type="getStatusType(scope.row.status)">
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="150" align="center">
            <template slot-scope="scope">
              <el-button
                v-if="scope.row.status === '待审批'"
                type="text"
                size="mini"
                @click="handleApprove(scope.row)"
              >
                审批
              </el-button>
              <el-button
                v-if="scope.row.status === '已审批'"
                type="text"
                size="mini"
                @click="handleOutbound(scope.row)"
              >
                生成出库单
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <!-- 备件申请弹窗 -->
    <el-dialog title="备件申请" :visible.sync="dialogVisible" width="50%">
      <el-form
        ref="form"
        :model="applicationForm"
        label-width="100px"
        size="small"
      >
        <el-form-item label="申请备件">
          <el-select
            v-model="selectedParts"
            multiple
            filterable
            placeholder="请选择备件"
          >
            <el-option
              v-for="item in inventoryList"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="申请数量">
          <el-input-number v-model="applicationForm.quantity" :min="1">
          </el-input-number>
        </el-form-item>
        <el-form-item label="申请原因">
          <el-input v-model="applicationForm.reason" type="textarea" :rows="3">
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">提 交</el-button>
      </div>
    </el-dialog>
  </el-card>
</template>

<script>
export default {
  name: "SpareParts",

  data() {
    return {
      dialogVisible: false,
      selectedParts: [],
      applicationForm: {
        quantity: 1,
        reason: ""
      },
      inventoryList: [
        {
          name: "泵轴",
          code: "P001",
          specification: "ZA-120",
          currentStock: 3,
          safetyStock: 5,
          unit: "个",
          isKey: true,
          location: "A区仓库-A12",
          applicableDevices: ["1号进料泵", "2号进料泵"],
          lastOutbound: "2024-03-28"
        }
      ],
      applicationList: [
        {
          id: 1,
          applicant: "张工",
          parts: [{ id: 1, name: "泵轴", quantity: 1, unit: "个" }],
          reason: "1号进料泵维修更换",
          status: "待审批"
        }
      ]
    };
  },

  methods: {
    isLowStock(item) {
      return item.currentStock < item.safetyStock;
    },

    getStatusType(status) {
      const types = {
        待审批: "warning",
        已审批: "success",
        已驳回: "danger",
        已完成: "info"
      };
      return types[status];
    },

    handleApply() {
      this.dialogVisible = true;
    },

    handleExport() {
      this.$message.info("导出功能开发中");
    },

    handleSubmit() {
      this.$message.success("申请提交成功");
      this.dialogVisible = false;
    },

    handleApprove(application) {
      this.$confirm("确认审批通过该申请？")
        .then(() => {
          this.$message.success("审批通过");
        })
        .catch(() => {});
    },

    handleOutbound(application) {
      this.$message.success("已生成出库单");
    }
  }
};
</script>

<style lang="scss" scoped>
.spare-parts {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .title {
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }
  }

  .content-wrapper {
    .section-title {
      margin: 0 0 15px;
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }

    .mt20 {
      margin-top: 20px;
    }

    .mr5 {
      margin-right: 5px;
    }

    .part-name {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .inventory-status {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .warning-text {
      color: #e6a23c;
    }

    .part-detail {
      padding: 15px 20px;
    }

    .parts-list {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }
  }
}
</style>
