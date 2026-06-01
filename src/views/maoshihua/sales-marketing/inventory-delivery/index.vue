<template>
  <div class="inventory-delivery">
    <el-row :gutter="20">
      <!-- 库存监控 -->
      <el-col :span="16">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>库存监控</span>
            <el-select
              v-model="selectedLocation"
              size="small"
              style="margin-left: 20px"
            >
              <el-option label="全部站点" value="all"></el-option>
              <el-option label="上海主库" value="shanghai"></el-option>
              <el-option label="浦东油库" value="pudong"></el-option>
              <el-option label="宝山油库" value="baoshan"></el-option>
            </el-select>
            <el-button-group style="float: right">
              <el-button type="primary" size="small" icon="el-icon-plus"
                >新增入库</el-button
              >
              <el-button type="success" size="small" icon="el-icon-download"
                >导出报表</el-button
              >
            </el-button-group>
          </div>
          <div class="inventory-grid">
            <div
              v-for="(item, index) in inventoryList"
              :key="index"
              class="inventory-item"
            >
              <div class="inventory-header">
                <span class="product-name">{{ item.product }}</span>
                <el-tag :type="getInventoryStatusType(item.status)" size="mini">
                  {{ item.status }}
                </el-tag>
              </div>
              <div class="inventory-body">
                <div class="current-stock">
                  <span class="label">当前库存</span>
                  <span
                    class="value"
                    :class="{ warning: item.stock <= item.minStock }"
                  >
                    {{ item.stock }}吨
                  </span>
                </div>
                <el-progress
                  :percentage="(item.stock / item.maxStock) * 100"
                  :status="
                    getProgressStatus(item.stock, item.minStock, item.maxStock)
                  "
                ></el-progress>
                <div class="stock-limits">
                  <span>库存下限：{{ item.minStock }}吨</span>
                  <span>库存上限：{{ item.maxStock }}吨</span>
                </div>
              </div>
              <div class="inventory-footer">
                <el-button
                  v-if="item.stock <= item.minStock"
                  type="warning"
                  size="mini"
                  >申请补货</el-button
                >
                <el-button type="text" size="mini">查看记录</el-button>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 库存预警 -->
      <el-col :span="8">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>库存预警</span>
            <el-radio-group
              v-model="alertLevel"
              size="mini"
              style="margin-left: 15px"
            >
              <el-radio-button label="all">全部</el-radio-button>
              <el-radio-button label="urgent">紧急</el-radio-button>
              <el-radio-button label="normal">一般</el-radio-button>
            </el-radio-group>
          </div>
          <div class="alert-list">
            <div
              v-for="(alert, index) in stockAlerts"
              :key="index"
              class="alert-item"
            >
              <div class="alert-header">
                <el-tag
                  :type="alert.level === '紧急' ? 'danger' : 'warning'"
                  size="mini"
                >
                  {{ alert.level }}
                </el-tag>
                <span class="alert-time">{{ alert.time }}</span>
              </div>
              <div class="alert-content">
                <div class="alert-title">{{ alert.title }}</div>
                <div class="alert-detail">
                  <span>当前库存：{{ alert.currentStock }}吨</span>
                  <span>建议补货：{{ alert.suggestedReplenishment }}吨</span>
                </div>
              </div>
              <div class="alert-footer">
                <el-button type="text" size="mini">处理</el-button>
                <el-button type="text" size="mini">忽略</el-button>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 配送车辆状态 -->
        <el-card class="box-card" style="margin-top: 20px">
          <div slot="header" class="clearfix">
            <span>配送车辆状态</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >查看地图</el-button
            >
          </div>
          <div class="vehicle-list">
            <div
              v-for="(vehicle, index) in vehicleList"
              :key="index"
              class="vehicle-item"
            >
              <div class="vehicle-info">
                <span class="vehicle-name">{{ vehicle.name }}</span>
                <el-tag
                  :type="getVehicleStatusType(vehicle.status)"
                  size="mini"
                >
                  {{ vehicle.status }}
                </el-tag>
              </div>
              <div class="vehicle-detail">
                <div class="detail-item">
                  <span class="label">当前位置：</span>
                  <span>{{ vehicle.location }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">配送订单：</span>
                  <span>{{ vehicle.orderNo }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">预计送达：</span>
                  <span>{{ vehicle.eta }}</span>
                </div>
              </div>
              <div class="vehicle-progress">
                <el-progress
                  :percentage="vehicle.progress"
                  :status="vehicle.status === '故障' ? 'exception' : ''"
                ></el-progress>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 配送调度 -->
    <el-row style="margin-top: 20px">
      <el-col :span="24">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>配送调度</span>
            <el-radio-group
              v-model="deliveryTab"
              size="small"
              style="margin-left: 20px"
            >
              <el-radio-button label="pending">待调度</el-radio-button>
              <el-radio-button label="processing">配送中</el-radio-button>
              <el-radio-button label="completed">已完成</el-radio-button>
            </el-radio-group>
            <el-button-group style="float: right">
              <el-button type="primary" size="small" icon="el-icon-set-up"
                >自动调度</el-button
              >
              <el-button type="success" size="small" icon="el-icon-refresh"
                >刷新路况</el-button
              >
            </el-button-group>
          </div>
          <space-table-page
            :table-data="deliveryList"
            :columns="deliveryColumns"
            :pagination="{ total: 100 }"
          >
            <template #status="{ row }">
              <el-tag :type="getDeliveryStatusType(row.status)">{{
                row.status
              }}</el-tag>
            </template>
            <template #priority="{ row }">
              <el-tag :type="getPriorityType(row.priority)" size="mini">{{
                row.priority
              }}</el-tag>
            </template>
            <template #operation="{ row }">
              <el-button
                v-if="row.status === '待调度'"
                type="text"
                size="mini"
                @click="handleDispatch(row)"
                >调度</el-button
              >
              <el-button
                v-if="row.status === '配送中'"
                type="text"
                size="mini"
                @click="viewDeliveryDetail(row)"
                >追踪</el-button
              >
              <el-button
                type="text"
                size="mini"
                @click="viewDeliveryDetail(row)"
                >详情</el-button
              >
            </template>
          </space-table-page>
        </el-card>
      </el-col>
    </el-row>

    <!-- 调度弹窗 -->
    <space-dialog
      :visible.sync="dispatchDialogVisible"
      title="配送调度"
      width="700px"
    >
      <div v-if="selectedDelivery" class="dispatch-form">
        <el-form ref="dispatchForm" :model="dispatchForm" label-width="100px">
          <el-form-item label="订单编号">
            <span>{{ selectedDelivery.orderNo }}</span>
          </el-form-item>
          <el-form-item label="配送地址">
            <span>{{ selectedDelivery.address }}</span>
          </el-form-item>
          <el-form-item label="配送车辆" required>
            <el-select
              v-model="dispatchForm.vehicleId"
              placeholder="请选择配送车辆"
            >
              <el-option
                v-for="vehicle in availableVehicles"
                :key="vehicle.id"
                :label="vehicle.name"
                :value="vehicle.id"
              >
                <span>{{ vehicle.name }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">
                  {{ vehicle.capacity }}吨
                </span>
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="配送路线" required>
            <el-radio-group v-model="dispatchForm.routeType">
              <el-radio label="recommended">推荐路线</el-radio>
              <el-radio label="shortest">最短路线</el-radio>
              <el-radio label="custom">自定义</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="预计用时">
            <span>{{ dispatchForm.estimatedTime || "--" }} 分钟</span>
          </el-form-item>
        </el-form>
        <div class="route-map">
          <!-- 这里后续接入实际的地图组件 -->
          <div class="map-placeholder">
            配送路线地图
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="dispatchDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitDispatch">确定</el-button>
      </template>
    </space-dialog>
  </div>
</template>

<script>
export default {
  name: "InventoryDelivery",
  data() {
    return {
      selectedLocation: "all",
      alertLevel: "all",
      deliveryTab: "pending",
      inventoryList: [
        {
          product: "95#汽油",
          status: "正常",
          stock: 800,
          minStock: 500,
          maxStock: 1000
        },
        {
          product: "92#汽油",
          status: "预警",
          stock: 400,
          minStock: 450,
          maxStock: 900
        },
        {
          product: "0#柴油",
          status: "紧急",
          stock: 200,
          minStock: 400,
          maxStock: 800
        }
      ],
      stockAlerts: [
        {
          level: "紧急",
          time: "10分钟前",
          title: "0#柴油库存不足",
          currentStock: 200,
          suggestedReplenishment: 300
        },
        {
          level: "一般",
          time: "30分钟前",
          title: "92#汽油接近下限",
          currentStock: 400,
          suggestedReplenishment: 200
        }
      ],
      vehicleList: [
        {
          name: "沪A12345",
          status: "在途",
          location: "浦东新区张江路",
          orderNo: "SO20240325001",
          eta: "30分钟",
          progress: 65
        },
        {
          name: "沪B67890",
          status: "空闲",
          location: "主库停车场",
          orderNo: "-",
          eta: "-",
          progress: 100
        },
        {
          name: "沪C13579",
          status: "故障",
          location: "宝山区沪太路",
          orderNo: "SO20240325003",
          eta: "待处理",
          progress: 30
        }
      ],
      deliveryColumns: [
        { label: "订单编号", prop: "orderNo" },
        { label: "配送地址", prop: "address" },
        { label: "油品类型", prop: "product" },
        { label: "数量(吨)", prop: "quantity" },
        { label: "优先级", prop: "priority", slot: true },
        { label: "状态", prop: "status", slot: true },
        { label: "期望送达", prop: "expectedDelivery" },
        { label: "操作", prop: "operation", slot: true }
      ],
      deliveryList: [
        {
          orderNo: "SO20240325001",
          address: "上海市浦东新区XX路XX号",
          product: "95#汽油",
          quantity: 30,
          priority: "高",
          status: "待调度",
          expectedDelivery: "2024-03-26 14:00"
        },
        {
          orderNo: "SO20240325002",
          address: "上海市黄浦区XX路XX号",
          product: "92#汽油",
          quantity: 20,
          priority: "中",
          status: "配送中",
          expectedDelivery: "2024-03-26 16:00"
        }
      ],
      dispatchDialogVisible: false,
      selectedDelivery: null,
      dispatchForm: {
        vehicleId: "",
        routeType: "recommended",
        estimatedTime: 45
      },
      availableVehicles: [
        { id: 1, name: "沪B67890", capacity: 30 },
        { id: 2, name: "沪D24680", capacity: 25 }
      ]
    };
  },
  methods: {
    getInventoryStatusType(status) {
      const types = {
        正常: "success",
        预警: "warning",
        紧急: "danger"
      };
      return types[status] || "info";
    },
    getProgressStatus(current, min, max) {
      if (current <= min) return "exception";
      if (current <= min * 1.2) return "warning";
      return "success";
    },
    getVehicleStatusType(status) {
      const types = {
        在途: "primary",
        空闲: "success",
        故障: "danger"
      };
      return types[status] || "info";
    },
    getDeliveryStatusType(status) {
      const types = {
        待调度: "info",
        配送中: "primary",
        已完成: "success"
      };
      return types[status] || "info";
    },
    getPriorityType(priority) {
      const types = {
        高: "danger",
        中: "warning",
        低: "info"
      };
      return types[priority] || "info";
    },
    handleDispatch(row) {
      this.selectedDelivery = row;
      this.dispatchDialogVisible = true;
    },
    viewDeliveryDetail(row) {
      this.$message.info("查看配送详情：" + row.orderNo);
    },
    submitDispatch() {
      // 提交调度
      this.$message.success("调度任务已分配");
      this.dispatchDialogVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
.inventory-delivery {
  .inventory-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    margin-top: 10px;

    .inventory-item {
      background: #f5f7fa;
      border-radius: 4px;
      padding: 15px;

      .inventory-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;

        .product-name {
          font-size: 16px;
          font-weight: bold;
        }
      }

      .inventory-body {
        .current-stock {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;

          .label {
            color: #909399;
          }

          .value {
            font-size: 20px;
            font-weight: bold;
            color: #67c23a;

            &.warning {
              color: #f56c6c;
            }
          }
        }

        .stock-limits {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #909399;
          margin-top: 5px;
        }
      }

      .inventory-footer {
        margin-top: 15px;
        text-align: right;
      }
    }
  }

  .alert-list {
    .alert-item {
      padding: 15px;
      border-bottom: 1px solid #ebeef5;

      &:last-child {
        border-bottom: none;
      }

      .alert-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;

        .alert-time {
          font-size: 12px;
          color: #909399;
        }
      }

      .alert-content {
        .alert-title {
          font-size: 14px;
          color: #303133;
          margin-bottom: 8px;
        }

        .alert-detail {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          color: #606266;
        }
      }

      .alert-footer {
        margin-top: 10px;
        text-align: right;
      }
    }
  }

  .vehicle-list {
    .vehicle-item {
      padding: 15px;
      border-bottom: 1px solid #ebeef5;

      &:last-child {
        border-bottom: none;
      }

      .vehicle-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;

        .vehicle-name {
          font-weight: bold;
        }
      }

      .vehicle-detail {
        .detail-item {
          display: flex;
          margin-bottom: 5px;
          font-size: 13px;

          .label {
            color: #909399;
            width: 80px;
          }
        }
      }

      .vehicle-progress {
        margin-top: 10px;
      }
    }
  }

  .dispatch-form {
    .route-map {
      margin-top: 20px;

      .map-placeholder {
        height: 300px;
        background: #f5f7fa;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #909399;
      }
    }
  }
}
</style>
