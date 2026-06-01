<template>
  <page-card :title="$route.meta.title" border>
    <!-- 统计卡片区域 -->
    <div class="stat-cards">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card shadow="hover" class="stat-card">
            <div class="stat-card-header">
              <div class="stat-card-title">制度总数</div>
              <i class="el-icon-document stat-icon"></i>
            </div>
            <div class="stat-card-value">{{ totalRegulations }}</div>
            <div class="stat-card-footer">
              <span>本月新增: {{ getMonthlyNewCount() }}</span>
              <span>待更新: {{ getPendingUpdateCount() }}</span>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card shadow="hover" class="stat-card">
            <div class="stat-card-header">
              <div class="stat-card-title">状态分布</div>
              <i class="el-icon-s-data stat-icon"></i>
            </div>
            <div class="stat-card-value">
              <el-tag type="success" size="medium"
                >生效: {{ getStatusCount("active") }}</el-tag
              >
              <el-tag type="warning" size="medium" style="margin-left: 10px;"
                >待审核: {{ getStatusCount("pending") }}</el-tag
              >
              <el-tag type="info" size="medium" style="margin-left: 10px;"
                >已过期: {{ getStatusCount("expired") }}</el-tag
              >
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card shadow="hover" class="stat-card">
            <div class="stat-card-header">
              <div class="stat-card-title">部门分布</div>
              <i class="el-icon-office-building stat-icon"></i>
            </div>
            <div class="stat-card-chart">
              <el-progress
                :percentage="getDepartmentPercentage('安全环保部')"
                :color="'#409EFF'"
                :show-text="false"
              ></el-progress>
              <div class="stat-progress-label">
                <span>安全环保部</span>
                <span>{{ getDepartmentCount("安全环保部") }}</span>
              </div>
              <el-progress
                :percentage="getDepartmentPercentage('生产部')"
                :color="'#67C23A'"
                :show-text="false"
              ></el-progress>
              <div class="stat-progress-label">
                <span>生产部</span>
                <span>{{ getDepartmentCount("生产部") }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card shadow="hover" class="stat-card">
            <div class="stat-card-header">
              <div class="stat-card-title">更新提醒</div>
              <i class="el-icon-bell stat-icon"></i>
            </div>
            <div class="stat-card-chart">
              <el-progress
                :percentage="getUpdatePercentage()"
                :color="'#E6A23C'"
                :show-text="false"
              ></el-progress>
              <div class="stat-progress-label">
                <span>本月待更新</span>
                <span>{{ getMonthlyUpdateCount() }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <space-table-page
      v-loading="tableLoading"
      :action="search"
      :columns="tableProps"
      :table-data="tableData"
      :search-props="searchProps"
      :page-props="pageProps"
      @filter-method="filterMethod"
    >
      <template #search>
        <div class="flex align-center" style="margin-right: 5px;">
          <el-input
            v-model="searchForm.searchKey"
            class="search-input"
            placeholder="制度名称/编号"
            @keyup.enter.native="searchRes"
          >
            <em
              slot="suffix"
              class="el-input__icon el-icon-search"
              @click="searchRes"
            ></em>
          </el-input>
          <el-select
            v-model="searchForm.status"
            placeholder="状态"
            clearable
            @change="searchRes"
          >
            <el-option
              v-for="item in statusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-model="searchForm.department"
            placeholder="责任部门"
            clearable
            @change="searchRes"
          >
            <el-option
              v-for="item in departmentOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
      </template>
      <template #searchBtns>
        <el-button-group>
          <el-button type="primary" icon="el-icon-plus" @click="handleCreate">
            新增制度
          </el-button>
          <el-button
            type="primary"
            icon="el-icon-upload2"
            @click="handleImport"
          >
            导入
          </el-button>
          <el-button
            type="primary"
            icon="el-icon-download"
            @click="handleExport"
          >
            导出
          </el-button>
          <el-button type="primary" icon="el-icon-refresh" @click="refreshData">
            刷新
          </el-button>
        </el-button-group>
      </template>

      <template #status="{ row }">
        <el-tag :type="getStatusType(row.status)">
          {{ getStatusText(row.status) }}
        </el-tag>
      </template>

      <template #regulationName="{ row }">
        <el-link type="primary" @click="viewDetail(row)">{{
          row.regulationName
        }}</el-link>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="280" fixed="right">
          <template slot-scope="scope">
            <button-set
              :btn-data="getOperationButtons(scope.row)"
              :option="{
                isHidden: true,
                showNum: 4,
                trigger: 'click',
                placement: 'top'
              }"
            ></button-set>
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
import ButtonSet from "@/components/buttonSet";

export default {
  components: {
    ButtonSet
  },
  data() {
    return {
      searchForm: {
        searchKey: "",
        status: "",
        department: ""
      },
      // 分页参数
      pageProps: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
        totalPage: 1
      },
      // 搜索栏配置
      searchProps: {
        resetBtn: true,
        queryBtn: false,
        addBtn: false,
        filterBtn: true,
        handleReset: this.reset
      },
      // 状态选项
      statusOptions: [
        { label: "生效", value: "active" },
        { label: "待审核", value: "pending" },
        { label: "已过期", value: "expired" }
      ],
      // 部门选项
      departmentOptions: [
        { label: "安全环保部", value: "安全环保部" },
        { label: "生产部", value: "生产部" },
        { label: "人力资源部", value: "人力资源部" }
      ],
      tableData: [
        {
          id: 1,
          regulationName: "安全生产管理制度",
          regulationCode: "AQ-2024-001",
          version: "V1.0",
          department: "安全环保部",
          status: "active",
          effectiveDate: "2024-01-01",
          expiryDate: "2024-12-31",
          lastUpdateTime: "2024-03-20 10:00:00",
          nextReviewTime: "2024-09-20 10:00:00"
        },
        {
          id: 2,
          regulationName: "环境保护管理制度",
          regulationCode: "HB-2024-001",
          version: "V1.0",
          department: "安全环保部",
          status: "pending",
          effectiveDate: "2024-04-01",
          expiryDate: "2025-03-31",
          lastUpdateTime: "2024-03-19 14:30:00",
          nextReviewTime: "2024-09-19 14:30:00"
        }
      ],
      tableProps: [
        {
          prop: "regulationName",
          label: "制度名称",
          invisible: false,
          slot: true,
          attrs: {
            minWidth: "180"
          }
        },
        {
          prop: "regulationCode",
          label: "制度编号",
          invisible: false,
          attrs: {
            minWidth: "120"
          }
        },
        {
          prop: "department",
          label: "责任部门",
          invisible: false,
          attrs: {
            minWidth: "120"
          }
        },
        {
          prop: "version",
          label: "版本",
          invisible: false,
          attrs: {
            minWidth: "80"
          }
        },
        {
          prop: "status",
          label: "状态",
          invisible: false,
          slot: true,
          attrs: {
            minWidth: "100"
          }
        },
        {
          prop: "effectiveDate",
          label: "生效日期",
          invisible: false,
          attrs: {
            minWidth: "120"
          }
        },
        {
          prop: "expiryDate",
          label: "到期日期",
          invisible: false,
          attrs: {
            minWidth: "120"
          }
        },
        {
          prop: "lastUpdateTime",
          label: "最后更新",
          invisible: false,
          attrs: {
            minWidth: "160"
          }
        }
      ],
      tableLoading: false
    };
  },
  computed: {
    totalRegulations() {
      return this.tableData.length;
    }
  },
  methods: {
    search() {
      this.tableLoading = true;
      // 模拟API请求延迟
      setTimeout(() => {
        this.tableLoading = false;
        // 模拟分页数据
        this.pageProps.total = this.tableData.length;
        this.pageProps.totalPage = Math.ceil(
          this.tableData.length / this.pageProps.pageSize
        );
      }, 500);
    },
    searchRes() {
      this.pageProps.currentPage = 1;
      this.search();
    },
    reset() {
      this.searchForm = {
        searchKey: "",
        status: "",
        department: ""
      };
      this.pageProps.currentPage = 1;
      this.pageProps.pageSize = 10;
      this.search();
    },
    filterMethod(val) {
      this.pageProps.currentPage = 1;
      this.searchForm = { ...this.searchForm, ...val };
      this.search();
    },
    viewDetail(row) {
      this.$router.push({
        path: "/system/regulation/detail",
        query: { id: row.id }
      });
    },
    handleCreate() {
      this.$router.push("/system/regulation/create");
    },
    handleImport() {
      this.$message.info("导入功能待实现");
    },
    handleExport() {
      this.$message.info("导出功能待实现");
    },
    refreshData() {
      this.search();
      this.$message.success("数据已刷新");
    },
    getStatusType(status) {
      const types = {
        active: "success",
        pending: "warning",
        expired: "info"
      };
      return types[status] || "info";
    },
    getStatusText(status) {
      const option = this.statusOptions.find(item => item.value === status);
      return option ? option.label : "未知状态";
    },
    getStatusCount(status) {
      return this.tableData.filter(item => item.status === status).length;
    },
    getDepartmentCount(department) {
      return this.tableData.filter(item => item.department === department)
        .length;
    },
    getDepartmentPercentage(department) {
      if (this.totalRegulations === 0) return 0;
      return Math.round(
        (this.getDepartmentCount(department) / this.totalRegulations) * 100
      );
    },
    getMonthlyNewCount() {
      const thisMonth = new Date().getMonth();
      return this.tableData.filter(item => {
        const updateDate = new Date(item.lastUpdateTime);
        return updateDate.getMonth() === thisMonth;
      }).length;
    },
    getPendingUpdateCount() {
      const today = new Date();
      return this.tableData.filter(item => {
        const nextReviewDate = new Date(item.nextReviewTime);
        return nextReviewDate <= today;
      }).length;
    },
    getUpdatePercentage() {
      // 模拟更新进度百分比
      return 75;
    },
    getMonthlyUpdateCount() {
      // 模拟本月待更新数量
      return 5;
    },
    getOperationButtons(row) {
      return [
        {
          name: "详情",
          handler: () => this.viewDetail(row),
          v_if: () => true
        },
        {
          name: "编辑",
          handler: () => this.handleEdit(row),
          v_if: () => row.status !== "expired"
        },
        {
          name: "审核",
          handler: () => this.handleReview(row),
          v_if: () => row.status === "pending"
        },
        {
          name: "删除",
          handler: () => this.handleDelete(row),
          v_if: () => true
        }
      ];
    },
    handleEdit(row) {
      this.$router.push({
        path: "/system/regulation/create",
        query: { id: row.id }
      });
    },
    handleReview(row) {
      this.$message.info("审核功能待实现");
    },
    handleDelete(row) {
      this.$confirm("确认删除该制度？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.$message.success("删除成功");
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.search-input {
  width: 240px;
  margin-right: 10px;
}

.flex {
  display: flex;
}

.align-center {
  align-items: center;
}

.ml-10 {
  margin-left: 10px;
}

.stat-cards {
  margin-bottom: 20px;
}

.stat-card {
  height: 160px;

  .stat-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;

    .stat-card-title {
      font-size: 16px;
      font-weight: bold;
      color: #303133;
    }

    .stat-icon {
      font-size: 24px;
      color: #409eff;
    }
  }

  .stat-card-value {
    font-size: 24px;
    font-weight: bold;
    color: #303133;
    margin-bottom: 15px;
  }

  .stat-card-chart {
    margin-top: 5px;
  }

  .stat-card-footer {
    font-size: 12px;
    color: #909399;
    margin-top: 15px;
    display: flex;
    justify-content: space-between;
  }

  .stat-progress-label {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #606266;
    margin: 5px 0 10px 0;
  }
}
</style>
