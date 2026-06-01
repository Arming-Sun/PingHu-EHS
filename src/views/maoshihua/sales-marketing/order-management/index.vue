<template>
  <div class="order-management">
    <!-- 订单处理区域 -->
    <el-row :gutter="20">
      <el-col :span="16">
        <!-- 订单列表 -->
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <el-radio-group v-model="orderStatus" size="small">
              <el-radio-button label="pending">待审核</el-radio-button>
              <el-radio-button label="processing">处理中</el-radio-button>
              <el-radio-button label="completed">已完成</el-radio-button>
              <el-radio-button label="abnormal">异常订单</el-radio-button>
            </el-radio-group>
            <el-button-group style="float: right">
              <el-button type="primary" size="small" icon="el-icon-plus"
                >新建订单</el-button
              >
              <el-button type="success" size="small" icon="el-icon-download"
                >导出订单</el-button
              >
            </el-button-group>
          </div>
          <space-table-page
            :table-data="orderList"
            :columns="columns"
            :pagination="{ total: 100 }"
          >
            <template #status="{ row }">
              <el-tag :type="getOrderStatusTag(row.status)">{{
                row.status
              }}</el-tag>
            </template>
            <template #paymentStatus="{ row }">
              <el-tag :type="getPaymentStatusTag(row.paymentStatus)">{{
                row.paymentStatus
              }}</el-tag>
            </template>
            <template #deliveryStatus="{ row }">
              <el-tag :type="getDeliveryStatusTag(row.deliveryStatus)">{{
                row.deliveryStatus
              }}</el-tag>
            </template>
            <template #operation="{ row }">
              <el-button
                v-if="row.status === '待审核'"
                type="text"
                size="mini"
                @click="handleApprove(row)"
                >审核</el-button
              >
              <el-button
                v-if="row.status === '异常'"
                type="text"
                size="mini"
                @click="handleException(row)"
                >处理异常</el-button
              >
              <el-button type="text" size="mini" @click="viewOrderDetail(row)"
                >查看</el-button
              >
            </template>
          </space-table-page>
        </el-card>
      </el-col>

      <el-col :span="8">
        <!-- 异常订单汇总 -->
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>异常订单汇总</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >查看全部</el-button
            >
          </div>
          <div class="exception-list">
            <div
              v-for="(type, index) in exceptionSummary"
              :key="index"
              class="exception-item"
            >
              <div class="exception-info">
                <el-tag :type="type.type" size="mini">{{ type.name }}</el-tag>
                <span class="exception-count">{{ type.count }}单</span>
              </div>
              <div class="exception-progress">
                <el-progress
                  :percentage="(type.count / exceptionTotal) * 100"
                  :color="type.color"
                ></el-progress>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 订单通知 -->
        <el-card class="box-card" style="margin-top: 20px;">
          <div slot="header" class="clearfix">
            <span>订单通知</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >全部标记已读</el-button
            >
          </div>
          <div class="notification-list">
            <div
              v-for="(notice, index) in notifications"
              :key="index"
              class="notification-item"
            >
              <div class="notification-icon" :class="notice.type">
                <i :class="getNotificationIcon(notice.type)"></i>
              </div>
              <div class="notification-content">
                <div class="notification-title">{{ notice.title }}</div>
                <div class="notification-time">{{ notice.time }}</div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 订单审核弹窗 -->
    <space-dialog
      :visible.sync="approveDialogVisible"
      title="订单审核"
      width="600px"
    >
      <div v-if="selectedOrder" class="approve-form">
        <el-form ref="approveForm" :model="approveForm" label-width="100px">
          <el-form-item label="订单编号">
            <span>{{ selectedOrder.orderNo }}</span>
          </el-form-item>
          <el-form-item label="客户名称">
            <span>{{ selectedOrder.customer }}</span>
          </el-form-item>
          <el-form-item label="订单金额">
            <span>¥{{ selectedOrder.amount }}</span>
          </el-form-item>
          <el-form-item label="油品类型">
            <span>{{ selectedOrder.product }}</span>
          </el-form-item>
          <el-form-item label="订购数量">
            <span>{{ selectedOrder.quantity }}吨</span>
          </el-form-item>
          <el-form-item label="期望送达">
            <span>{{ selectedOrder.expectedDelivery }}</span>
          </el-form-item>
          <el-form-item label="审核结果" required>
            <el-radio-group v-model="approveForm.result">
              <el-radio label="approve">通过</el-radio>
              <el-radio label="reject">驳回</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="审核意见" required>
            <el-input
              v-model="approveForm.comment"
              type="textarea"
              :rows="4"
              placeholder="请输入审核意见"
            ></el-input>
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <el-button @click="approveDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApproval">确定</el-button>
      </template>
    </space-dialog>

    <!-- 异常处理弹窗 -->
    <space-dialog
      :visible.sync="exceptionDialogVisible"
      title="异常处理"
      width="600px"
    >
      <div v-if="selectedOrder" class="exception-form">
        <el-form ref="exceptionForm" :model="exceptionForm" label-width="100px">
          <el-form-item label="异常类型" required>
            <el-select
              v-model="exceptionForm.type"
              placeholder="请选择异常类型"
            >
              <el-option label="支付失败" value="payment"></el-option>
              <el-option label="库存不足" value="inventory"></el-option>
              <el-option label="配送延迟" value="delivery"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="处理方案" required>
            <el-input
              v-model="exceptionForm.solution"
              type="textarea"
              :rows="4"
              placeholder="请输入处理方案"
            ></el-input>
          </el-form-item>
          <el-form-item label="通知客户">
            <el-switch v-model="exceptionForm.notifyCustomer"></el-switch>
          </el-form-item>
          <el-form-item v-if="exceptionForm.notifyCustomer" label="通知方式">
            <el-checkbox-group v-model="exceptionForm.notifyMethods">
              <el-checkbox label="sms">短信</el-checkbox>
              <el-checkbox label="app">APP通知</el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <el-button @click="exceptionDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitException">确定</el-button>
      </template>
    </space-dialog>
  </div>
</template>

<script>
export default {
  name: "OrderManagement",
  data() {
    return {
      orderStatus: "pending",
      columns: [
        { label: "订单编号", prop: "orderNo" },
        { label: "客户名称", prop: "customer" },
        { label: "油品类型", prop: "product" },
        { label: "数量(吨)", prop: "quantity" },
        { label: "订单状态", prop: "status", slot: true },
        { label: "支付状态", prop: "paymentStatus", slot: true },
        { label: "配送状态", prop: "deliveryStatus", slot: true },
        { label: "期望送达", prop: "expectedDelivery" },
        { label: "操作", prop: "operation", slot: true }
      ],
      orderList: [
        {
          orderNo: "SO20240325001",
          customer: "上海某石化公司",
          product: "95#汽油",
          quantity: 100,
          status: "待审核",
          paymentStatus: "未支付",
          deliveryStatus: "未出库",
          expectedDelivery: "2024-03-27",
          amount: "850,000"
        },
        {
          orderNo: "SO20240325002",
          customer: "某加油站",
          product: "92#汽油",
          quantity: 50,
          status: "异常",
          paymentStatus: "支付失败",
          deliveryStatus: "未出库",
          expectedDelivery: "2024-03-26",
          amount: "400,000"
        }
      ],
      exceptionSummary: [
        { name: "支付失败", count: 5, type: "danger", color: "#f56c6c" },
        { name: "库存不足", count: 3, type: "warning", color: "#e6a23c" },
        { name: "配送延迟", count: 2, type: "info", color: "#909399" }
      ],
      notifications: [
        {
          type: "new",
          title: "新订单待审核 #SO20240325001",
          time: "10分钟前"
        },
        {
          type: "warning",
          title: "订单 #SO20240325002 支付异常",
          time: "30分钟前"
        },
        {
          type: "success",
          title: "订单 #SO20240324099 已完成配送",
          time: "1小时前"
        }
      ],
      approveDialogVisible: false,
      exceptionDialogVisible: false,
      selectedOrder: null,
      approveForm: {
        result: "approve",
        comment: ""
      },
      exceptionForm: {
        type: "",
        solution: "",
        notifyCustomer: true,
        notifyMethods: ["sms", "app"]
      }
    };
  },
  computed: {
    exceptionTotal() {
      return this.exceptionSummary.reduce((sum, item) => sum + item.count, 0);
    }
  },
  methods: {
    getOrderStatusTag(status) {
      const types = {
        待审核: "warning",
        处理中: "primary",
        已完成: "success",
        异常: "danger"
      };
      return types[status] || "info";
    },
    getPaymentStatusTag(status) {
      const types = {
        未支付: "info",
        已支付: "success",
        支付失败: "danger"
      };
      return types[status] || "info";
    },
    getDeliveryStatusTag(status) {
      const types = {
        未出库: "info",
        已出库: "warning",
        在途: "primary",
        已送达: "success"
      };
      return types[status] || "info";
    },
    getNotificationIcon(type) {
      const icons = {
        new: "el-icon-plus",
        warning: "el-icon-warning",
        success: "el-icon-success"
      };
      return icons[type] || "el-icon-info";
    },
    handleApprove(row) {
      this.selectedOrder = row;
      this.approveDialogVisible = true;
    },
    handleException(row) {
      this.selectedOrder = row;
      this.exceptionDialogVisible = true;
    },
    viewOrderDetail(row) {
      this.$message.info("查看订单详情：" + row.orderNo);
    },
    submitApproval() {
      // 提交审核结果
      this.$message.success("审核提交成功");
      this.approveDialogVisible = false;
    },
    submitException() {
      // 提交异常处理
      this.$message.success("异常处理方案已提交");
      this.exceptionDialogVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
.order-management {
  .exception-list {
    .exception-item {
      margin-bottom: 15px;

      &:last-child {
        margin-bottom: 0;
      }

      .exception-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 5px;

        .exception-count {
          font-size: 14px;
          color: #606266;
        }
      }
    }
  }

  .notification-list {
    .notification-item {
      display: flex;
      align-items: flex-start;
      padding: 10px 0;
      border-bottom: 1px solid #ebeef5;

      &:last-child {
        border-bottom: none;
      }

      .notification-icon {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 10px;

        &.new {
          background-color: #409eff;
          color: #fff;
        }

        &.warning {
          background-color: #e6a23c;
          color: #fff;
        }

        &.success {
          background-color: #67c23a;
          color: #fff;
        }
      }

      .notification-content {
        flex: 1;

        .notification-title {
          color: #303133;
          margin-bottom: 5px;
        }

        .notification-time {
          font-size: 12px;
          color: #909399;
        }
      }
    }
  }

  .approve-form,
  .exception-form {
    padding: 20px;
  }
}
</style>
