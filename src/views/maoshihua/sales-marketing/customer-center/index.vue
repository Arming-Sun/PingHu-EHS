<template>
  <div class="customer-center">
    <!-- 搜索栏 -->
    <el-card class="search-card">
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="客户类型">
          <el-select v-model="searchForm.type" placeholder="请选择">
            <el-option label="全部" value=""></el-option>
            <el-option label="零售客户" value="retail"></el-option>
            <el-option label="批发客户" value="wholesale"></el-option>
            <el-option label="工业客户" value="industry"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="信用等级">
          <el-select v-model="searchForm.creditLevel" placeholder="请选择">
            <el-option label="全部" value=""></el-option>
            <el-option label="A级" value="A"></el-option>
            <el-option label="B级" value="B"></el-option>
            <el-option label="C级" value="C"></el-option>
            <el-option label="D级" value="D"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="关键词">
          <el-input
            v-model="searchForm.keyword"
            placeholder="客户名称/联系人/联系方式"
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 客户列表 -->
    <el-card class="list-card">
      <div slot="header" class="clearfix">
        <el-button-group>
          <el-button type="primary" size="small" icon="el-icon-plus"
            >新增客户</el-button
          >
          <el-button type="success" size="small" icon="el-icon-upload2"
            >导入客户</el-button
          >
          <el-button type="warning" size="small" icon="el-icon-download"
            >导出数据</el-button
          >
        </el-button-group>
      </div>
      <space-table-page
        :table-data="customerList"
        :columns="columns"
        :pagination="{ total: 100 }"
      >
        <template #type="{ row }">
          <el-tag :type="getCustomerTypeTag(row.type)">{{ row.type }}</el-tag>
        </template>
        <template #creditLevel="{ row }">
          <el-tag :type="getCreditLevelTag(row.creditLevel)">{{
            row.creditLevel
          }}</el-tag>
        </template>
        <template #contact="{ row }">
          <div class="sensitive-info">
            {{ encryptSensitive(row.contact.name, "name") }}
            <el-tooltip
              effect="dark"
              content="点击查看完整信息"
              placement="top"
            >
              <i
                class="el-icon-view sensitive-icon"
                @click="viewSensitiveInfo(row.contact)"
              ></i>
            </el-tooltip>
          </div>
        </template>
        <template #contactInfo="{ row }">
          <div class="sensitive-info">
            {{ encryptSensitive(row.contact.phone, "phone") }}
            <el-tooltip
              effect="dark"
              content="点击查看完整信息"
              placement="top"
            >
              <i
                class="el-icon-view sensitive-icon"
                @click="viewSensitiveInfo(row.contact)"
              ></i>
            </el-tooltip>
          </div>
        </template>
        <template #tags="{ row }">
          <el-tag
            v-for="tag in row.tags"
            :key="tag"
            size="mini"
            style="margin-right: 5px;"
            >{{ tag }}</el-tag
          >
        </template>
        <template #operation="{ row }">
          <el-button type="text" size="mini" @click="viewCustomerProfile(row)"
            >查看画像</el-button
          >
          <el-button type="text" size="mini" @click="viewFollowRecords(row)"
            >跟进记录</el-button
          >
          <el-button type="text" size="mini" @click="editCustomer(row)"
            >编辑</el-button
          >
        </template>
      </space-table-page>
    </el-card>

    <!-- 客户画像弹窗 -->
    <space-dialog
      :visible.sync="profileDialogVisible"
      title="客户画像"
      width="800px"
    >
      <el-row v-if="selectedCustomer" :gutter="20">
        <el-col :span="8">
          <div class="profile-card basic-info">
            <div class="profile-header">
              <i class="el-icon-user"></i>
              <span>基本信息</span>
            </div>
            <div class="profile-content">
              <div class="info-item">
                <label>客户名称：</label>
                <span>{{ selectedCustomer.name }}</span>
              </div>
              <div class="info-item">
                <label>客户类型：</label>
                <el-tag
                  size="mini"
                  :type="getCustomerTypeTag(selectedCustomer.type)"
                >
                  {{ selectedCustomer.type }}
                </el-tag>
              </div>
              <div class="info-item">
                <label>信用等级：</label>
                <el-tag
                  size="mini"
                  :type="getCreditLevelTag(selectedCustomer.creditLevel)"
                >
                  {{ selectedCustomer.creditLevel }}
                </el-tag>
              </div>
              <div class="info-item">
                <label>注册时间：</label>
                <span>{{ selectedCustomer.registerTime }}</span>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="profile-card purchase-analysis">
            <div class="profile-header">
              <i class="el-icon-shopping-cart-full"></i>
              <span>采购分析</span>
            </div>
            <div class="profile-content">
              <div class="analysis-item">
                <label>累计交易额：</label>
                <span class="highlight"
                  >¥{{ selectedCustomer.totalAmount }}</span
                >
              </div>
              <div class="analysis-item">
                <label>近30天交易：</label>
                <span>{{ selectedCustomer.recentDeals }}笔</span>
              </div>
              <div class="analysis-item">
                <label>主要采购：</label>
                <el-tag
                  v-for="item in selectedCustomer.mainProducts"
                  :key="item"
                  size="mini"
                  style="margin-right: 5px;"
                  >{{ item }}</el-tag
                >
              </div>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="profile-card tags-analysis">
            <div class="profile-header">
              <i class="el-icon-collection-tag"></i>
              <span>标签分析</span>
            </div>
            <div class="profile-content">
              <el-tag
                v-for="tag in selectedCustomer.tags"
                :key="tag"
                size="mini"
                style="margin: 0 5px 5px 0;"
                >{{ tag }}</el-tag
              >
            </div>
          </div>
        </el-col>
      </el-row>
    </space-dialog>

    <!-- 跟进记录弹窗 -->
    <space-dialog
      :visible.sync="followDialogVisible"
      title="跟进记录"
      width="700px"
    >
      <div v-if="selectedCustomer" class="follow-records">
        <div class="record-header">
          <el-button
            type="primary"
            size="small"
            icon="el-icon-plus"
            @click="addFollowRecord"
          >
            新增记录
          </el-button>
        </div>
        <el-timeline>
          <el-timeline-item
            v-for="(record, index) in followRecords"
            :key="index"
            :type="getFollowRecordType(record.type)"
            :timestamp="record.time"
            placement="top"
          >
            <el-card class="record-card">
              <div class="record-type">
                <el-tag size="mini" :type="getFollowRecordType(record.type)">
                  {{ record.type }}
                </el-tag>
              </div>
              <div class="record-content">{{ record.content }}</div>
              <div class="record-footer">
                <span>跟进人：{{ record.follower }}</span>
                <span v-if="record.nextTime">
                  下次跟进：{{ record.nextTime }}
                </span>
              </div>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </div>
    </space-dialog>

    <!-- 敏感信息查看弹窗 -->
    <space-dialog
      :visible.sync="sensitiveDialogVisible"
      title="敏感信息查看"
      width="400px"
    >
      <div v-if="selectedContact" class="sensitive-detail">
        <el-form label-width="80px">
          <el-form-item label="联系人">
            <span>{{
              decryptSensitive(selectedContact.name, hasViewPermission)
            }}</span>
          </el-form-item>
          <el-form-item label="手机号">
            <span>{{
              decryptSensitive(selectedContact.phone, hasViewPermission)
            }}</span>
          </el-form-item>
          <el-form-item v-if="selectedContact.email" label="邮箱">
            <span>{{
              decryptSensitive(selectedContact.email, hasViewPermission)
            }}</span>
          </el-form-item>
        </el-form>
        <div v-if="!hasViewPermission" class="permission-tip">
          <i class="el-icon-warning-outline"></i>
          您暂无权限查看完整信息，请联系管理员申请权限
        </div>
      </div>
    </space-dialog>
  </div>
</template>

<script>
import { encryptSensitive, decryptSensitive } from "@/utils/encrypt";

export default {
  name: "CustomerCenter",
  data() {
    return {
      searchForm: {
        type: "",
        creditLevel: "",
        keyword: ""
      },
      columns: [
        { label: "客户名称", prop: "name" },
        { label: "客户类型", prop: "type", slot: true },
        { label: "信用等级", prop: "creditLevel", slot: true },
        { label: "联系人", prop: "contact", slot: true },
        { label: "联系方式", prop: "contactInfo", slot: true },
        { label: "地址", prop: "address" },
        { label: "历史交易量", prop: "historicalVolume" },
        { label: "客户标签", prop: "tags", slot: true },
        { label: "操作", prop: "operation", slot: true }
      ],
      customerList: [
        {
          name: "上海某石化公司",
          type: "工业客户",
          creditLevel: "A",
          contact: { name: "张三", phone: "13812345678" },
          address: "上海市浦东新区XX路XX号",
          historicalVolume: "1200吨",
          tags: ["高频采购", "优质客户", "偏好95#汽油"],
          registerTime: "2023-01-15",
          totalAmount: "1,234,567",
          recentDeals: 12,
          mainProducts: ["95#汽油", "0#柴油"]
        },
        {
          name: "某加油站",
          type: "零售客户",
          creditLevel: "B",
          contact: { name: "李四", phone: "13987654321" },
          address: "上海市黄浦区XX路XX号",
          historicalVolume: "500吨",
          tags: ["定期采购", "92#汽油为主"],
          registerTime: "2023-03-20",
          totalAmount: "567,890",
          recentDeals: 8,
          mainProducts: ["92#汽油"]
        }
      ],
      profileDialogVisible: false,
      followDialogVisible: false,
      sensitiveDialogVisible: false,
      selectedCustomer: null,
      selectedContact: null,
      hasViewPermission: false,
      followRecords: [
        {
          type: "拜访",
          time: "2024-03-25 14:30",
          content:
            "实地走访客户，了解近期采购需求，客户表示计划增加95#汽油的采购量。",
          follower: "张三",
          nextTime: "2024-04-01"
        },
        {
          type: "电话沟通",
          time: "2024-03-20 10:15",
          content: "电话跟进价格调整事宜，客户接受新价格方案。",
          follower: "李四"
        },
        {
          type: "问题处理",
          time: "2024-03-15 16:00",
          content: "处理客户反馈的配送延迟问题，已协调物流部门优化配送路线。",
          follower: "王五",
          nextTime: "2024-03-22"
        }
      ]
    };
  },
  methods: {
    encryptSensitive,
    decryptSensitive,
    handleSearch() {
      // 处理搜索
      this.$message.success("执行搜索");
    },
    resetSearch() {
      this.searchForm = {
        type: "",
        creditLevel: "",
        keyword: ""
      };
    },
    getCustomerTypeTag(type) {
      const types = {
        零售客户: "success",
        批发客户: "warning",
        工业客户: "danger"
      };
      return types[type] || "info";
    },
    getCreditLevelTag(level) {
      const types = {
        A: "success",
        B: "warning",
        C: "info",
        D: "danger"
      };
      return types[level] || "info";
    },
    getFollowRecordType(type) {
      const types = {
        拜访: "success",
        电话沟通: "primary",
        问题处理: "warning"
      };
      return types[type] || "info";
    },
    viewCustomerProfile(row) {
      this.selectedCustomer = row;
      this.profileDialogVisible = true;
    },
    viewFollowRecords(row) {
      this.selectedCustomer = row;
      this.followDialogVisible = true;
    },
    editCustomer(row) {
      this.$message.info("编辑客户：" + row.name);
    },
    viewSensitiveInfo(contact) {
      this.selectedContact = contact;
      this.hasViewPermission = false; // 这里应该根据实际权限判断
      this.sensitiveDialogVisible = true;
    },
    addFollowRecord() {
      this.$message.info("新增跟进记录");
    }
  }
};
</script>

<style lang="scss" scoped>
.customer-center {
  .search-card {
    margin-bottom: 20px;
  }

  .sensitive-info {
    display: flex;
    align-items: center;
    gap: 5px;

    .sensitive-icon {
      cursor: pointer;
      color: #409eff;

      &:hover {
        color: #66b1ff;
      }
    }
  }

  .profile-card {
    background: #f5f7fa;
    border-radius: 4px;
    padding: 15px;
    height: 100%;

    .profile-header {
      display: flex;
      align-items: center;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 1px solid #ebeef5;

      i {
        margin-right: 8px;
        font-size: 18px;
        color: #409eff;
      }
    }

    .profile-content {
      .info-item,
      .analysis-item {
        margin-bottom: 10px;

        label {
          color: #909399;
          margin-right: 5px;
        }

        .highlight {
          color: #f56c6c;
          font-weight: bold;
        }
      }
    }
  }

  .follow-records {
    .record-header {
      margin-bottom: 20px;
    }

    .record-card {
      .record-type {
        margin-bottom: 10px;
      }

      .record-content {
        color: #606266;
        margin-bottom: 10px;
      }

      .record-footer {
        display: flex;
        justify-content: space-between;
        font-size: 13px;
        color: #909399;
      }
    }
  }

  .sensitive-detail {
    .permission-tip {
      text-align: center;
      color: #e6a23c;
      margin-top: 15px;

      i {
        margin-right: 5px;
      }
    }
  }
}
</style>
