<template>
  <div class="sales-marketing">
    <el-row
      v-if="!$route.name || $route.name === 'SalesMarketing'"
      :gutter="20"
    >
      <!-- 顶部统计卡片 -->
      <el-col :span="24">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-header">
                <i class="el-icon-money" style="color: #409eff;"></i>
                <span>今日销售额</span>
              </div>
              <div class="stat-body">
                <div class="stat-number">¥{{ stats.todaySales.amount }}</div>
                <div class="stat-detail">
                  <span>目标完成率: {{ stats.todaySales.completion }}%</span>
                  <el-tag size="mini" :type="stats.todaySales.status">
                    {{ stats.todaySales.trend }}
                  </el-tag>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-header">
                <i class="el-icon-s-order" style="color: #67c23a;"></i>
                <span>待处理订单</span>
              </div>
              <div class="stat-body">
                <div class="stat-number">{{ stats.pendingOrders.total }}</div>
                <div class="stat-detail">
                  <span>待审核: {{ stats.pendingOrders.review }}</span>
                  <span>异常: {{ stats.pendingOrders.abnormal }}</span>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-header">
                <i class="el-icon-user" style="color: #e6a23c;"></i>
                <span>客户跟进</span>
              </div>
              <div class="stat-body">
                <div class="stat-number">{{ stats.customerFollow.total }}</div>
                <div class="stat-detail">
                  <span>今日新增: {{ stats.customerFollow.newToday }}</span>
                  <span>待跟进: {{ stats.customerFollow.pending }}</span>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-header">
                <i class="el-icon-warning" style="color: #f56c6c;"></i>
                <span>库存预警</span>
              </div>
              <div class="stat-body">
                <div class="stat-number">{{ stats.inventory.alerts }}</div>
                <div class="stat-detail">
                  <span>紧急: {{ stats.inventory.urgent }}</span>
                  <span>一般: {{ stats.inventory.normal }}</span>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </el-col>

      <!-- 快捷入口 -->
      <el-col :span="24" style="margin-top: 20px;">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>快捷入口</span>
          </div>
          <el-row :gutter="20">
            <el-col v-for="(item, index) in quickLinks" :key="index" :span="4">
              <div class="quick-link-item" @click="navigateTo(item.path)">
                <i :class="item.icon"></i>
                <span>{{ item.title }}</span>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>

      <!-- 待办任务 -->
      <el-col :span="12" style="margin-top: 20px;">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>待办任务</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >查看更多</el-button
            >
          </div>
          <div class="task-list">
            <div
              v-for="(task, index) in todoList"
              :key="index"
              class="task-item"
            >
              <el-tag :type="task.type" size="mini">{{ task.category }}</el-tag>
              <span class="task-content">{{ task.content }}</span>
              <span class="task-deadline">{{ task.deadline }}</span>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 销售排行 -->
      <el-col :span="12" style="margin-top: 20px;">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>销售排行</span>
            <el-radio-group v-model="rankType" size="mini" style="float: right">
              <el-radio-button label="product">产品</el-radio-button>
              <el-radio-button label="region">区域</el-radio-button>
            </el-radio-group>
          </div>
          <div class="rank-list">
            <div
              v-for="(item, index) in rankList"
              :key="index"
              class="rank-item"
            >
              <span class="rank-index" :class="{ top3: index < 3 }">{{
                index + 1
              }}</span>
              <span class="rank-name">{{ item.name }}</span>
              <div class="rank-progress">
                <el-progress
                  :percentage="(item.value / rankList[0].value) * 100"
                  :show-text="false"
                ></el-progress>
              </div>
              <span class="rank-value"
                >{{ item.value
                }}{{ rankType === "product" ? "吨" : "万元" }}</span
              >
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <router-view v-else />
  </div>
</template>

<script>
export default {
  name: "SalesMarketing",
  data() {
    return {
      stats: {
        todaySales: {
          amount: "1,234,567",
          completion: 95,
          trend: "同比增长8%",
          status: "success"
        },
        pendingOrders: {
          total: 28,
          review: 15,
          abnormal: 3
        },
        customerFollow: {
          total: 156,
          newToday: 12,
          pending: 45
        },
        inventory: {
          alerts: 8,
          urgent: 2,
          normal: 6
        }
      },
      quickLinks: [
        {
          title: "客户管理",
          icon: "el-icon-user",
          path: "/maoshihua/sales-marketing/customer-center"
        },
        {
          title: "订单管理",
          icon: "el-icon-s-order",
          path: "/maoshihua/sales-marketing/order-management"
        },
        {
          title: "库存配送",
          icon: "el-icon-truck",
          path: "/maoshihua/sales-marketing/inventory-delivery"
        },
        {
          title: "销售分析",
          icon: "el-icon-data-analysis",
          path: "/maoshihua/sales-marketing/sales-analysis"
        },
        {
          title: "文化建设",
          icon: "el-icon-trophy",
          path: "/maoshihua/sales-marketing/culture-building"
        }
      ],
      todoList: [
        {
          category: "订单",
          type: "warning",
          content: "审核新订单 #12345",
          deadline: "今天 14:30"
        },
        {
          category: "客户",
          type: "info",
          content: "跟进客户需求-某石化公司",
          deadline: "今天 16:00"
        },
        {
          category: "库存",
          type: "danger",
          content: "处理95#汽油库存预警",
          deadline: "今天 12:00"
        },
        {
          category: "配送",
          type: "success",
          content: "确认送达回执",
          deadline: "今天 17:30"
        }
      ],
      rankType: "product",
      rankList: [
        { name: "95#汽油", value: 1200 },
        { name: "92#汽油", value: 1000 },
        { name: "0#柴油", value: 800 },
        { name: "98#汽油", value: 500 },
        { name: "-10#柴油", value: 300 }
      ]
    };
  },
  watch: {
    rankType(val) {
      // 切换排行榜数据
      if (val === "product") {
        this.rankList = [
          { name: "95#汽油", value: 1200 },
          { name: "92#汽油", value: 1000 },
          { name: "0#柴油", value: 800 },
          { name: "98#汽油", value: 500 },
          { name: "-10#柴油", value: 300 }
        ];
      } else {
        this.rankList = [
          { name: "上海市", value: 850 },
          { name: "北京市", value: 720 },
          { name: "广州市", value: 650 },
          { name: "深圳市", value: 580 },
          { name: "杭州市", value: 450 }
        ];
      }
    }
  },
  methods: {
    navigateTo(path) {
      this.$router.push(path);
    }
  }
};
</script>

<style lang="scss" scoped>
.sales-marketing {
  .stat-card {
    .stat-header {
      display: flex;
      align-items: center;
      margin-bottom: 15px;

      i {
        font-size: 20px;
        margin-right: 8px;
      }
    }

    .stat-body {
      .stat-number {
        font-size: 24px;
        font-weight: bold;
        color: #303133;
        margin-bottom: 10px;
      }

      .stat-detail {
        display: flex;
        justify-content: space-between;
        font-size: 13px;
        color: #909399;
      }
    }
  }

  .quick-link-item {
    text-align: center;
    padding: 20px 0;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      background-color: #f5f7fa;
      border-radius: 4px;
    }

    i {
      font-size: 24px;
      margin-bottom: 8px;
      display: block;
      color: #409eff;
    }

    span {
      font-size: 14px;
      color: #606266;
    }
  }

  .task-list {
    .task-item {
      display: flex;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid #ebeef5;

      &:last-child {
        border-bottom: none;
      }

      .task-content {
        flex: 1;
        margin: 0 10px;
        color: #606266;
      }

      .task-deadline {
        color: #909399;
        font-size: 13px;
      }
    }
  }

  .rank-list {
    .rank-item {
      display: flex;
      align-items: center;
      padding: 10px 0;

      .rank-index {
        width: 24px;
        height: 24px;
        line-height: 24px;
        text-align: center;
        background: #f5f7fa;
        border-radius: 4px;
        margin-right: 10px;
        color: #909399;

        &.top3 {
          background: #ffd04b;
          color: #fff;
        }
      }

      .rank-name {
        width: 80px;
        color: #606266;
      }

      .rank-progress {
        flex: 1;
        margin: 0 15px;
      }

      .rank-value {
        width: 80px;
        text-align: right;
        color: #303133;
        font-weight: bold;
      }
    }
  }
}
</style>
