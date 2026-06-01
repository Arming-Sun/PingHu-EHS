<template>
  <page-card :title="$route.meta.title" border class="yin-huan-qd-page">
    <template #header>
      <el-button type="primary" icon="el-icon-plus" @click="handleAdd">
        + 隐患登记
      </el-button>
    </template>
    <!-- 统计卡片区域 -->
    <div class="statistics-cards">
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-label">总计</div>
          <div class="stat-value">{{ statistics.total }}</div>
          <div class="stat-date">{{ currentDate }}</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-label">超期未整改</div>
          <div class="stat-value overdue">{{ statistics.overdue }}</div>
          <div class="stat-date">{{ currentDate }}</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-label">待整改</div>
          <div class="stat-value">{{ statistics.pending }}</div>
          <div class="stat-date">{{ currentDate }}</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-label">整改中</div>
          <div class="stat-value">{{ statistics.inProgress }}</div>
          <div class="stat-date">{{ currentDate }}</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-label">待验收</div>
          <div class="stat-value">{{ statistics.pendingAcceptance }}</div>
          <div class="stat-date">{{ currentDate }}</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-label">待复查</div>
          <div class="stat-value">{{ statistics.pendingReview }}</div>
          <div class="stat-date">{{ currentDate }}</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-label">已整改</div>
          <div class="stat-value completed">{{ statistics.completed }}</div>
          <div class="stat-date">{{ currentDate }}</div>
        </div>
      </el-card>
    </div>

    <!-- 表格区域 -->
    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :selected="selected"
      :reserve-selection="false"
      :table-index="true"
      size="small"
      @selection-change="handleSelectionChange"
    >
      <!-- 自定义搜索栏 -->
      <template #search>
        <el-input
          v-model="searchForm.keyword"
          class="search-input"
          placeholder="隐患描述/所属对象/所属单元/整改人/整改责任部门"
          clearable
          style="width: 500px; margin-right: 10px;"
          @keyup.enter.native="handleSearch"
        >
          <em
            slot="suffix"
            class="el-input__icon el-icon-search"
            @click="handleSearch"
          />
        </el-input>
        <el-button @click="handleReset">重置</el-button>
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          align="right"
          prefix-icon="el-icon-time"
          unlink-panels
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          style="margin-left: 10px;"
          @change="handleDateChange"
        />
        <el-button style="margin-left: 10px;" @click="handleExport"
          >导出</el-button
        >
        <el-button style="margin-left: 10px;" @click="handleExport"
          >导出</el-button
        >
      </template>

      <!-- 隐患状态自定义渲染 -->
      <template #hazardStatus="{ row }">
        <el-tag
          :type="getStatusTagType(row.hazardStatus)"
          :effect="getStatusTagEffect(row.hazardStatus)"
          size="small"
        >
          <span
            class="status-dot"
            :class="getStatusDotClass(row.hazardStatus)"
          ></span>
          {{ row.hazardStatus }}
        </el-tag>
      </template>

      <!-- 操作列 -->
      <template #columnAfter>
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleDetail(scope.row)">
              详情
            </el-button>
            <el-button
              v-if="scope.row.canDelay"
              type="text"
              @click="handleDelay(scope.row)"
            >
              延期
            </el-button>
            <el-button type="text" @click="handleSupervise(scope.row)">
              督办
            </el-button>
            <el-button type="text" @click="handleDelete(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </template>

      <!-- 多选栏按钮 -->
      <template #multiple>
        <el-button
          :disabled="selected.length === 0"
          type="danger"
          @click="handleBatchDelete"
        >
          批量删除
        </el-button>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
export default {
  name: "YinHuanQD",
  data() {
    return {
      // 当前日期
      currentDate: "",
      // 统计数据
      statistics: {
        total: 375,
        overdue: 70,
        pending: 67,
        inProgress: 0,
        pendingAcceptance: 40,
        pendingReview: 1,
        completed: 197
      },
      // 表格加载状态
      tableLoading: false,
      // 表格数据
      tableData: [],
      // 分页配置
      pageProps: {
        total: 375,
        currentPage: 1,
        pageSize: 10
      },
      // 搜索栏配置
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      // 搜索表单
      searchForm: {
        keyword: ""
      },
      // 日期范围
      dateRange: [],
      // 选中的行数据
      selected: []
    };
  },
  computed: {
    /**
     * 表格列配置
     */
    tableProps() {
      return [
        {
          prop: "hazardDescription",
          label: "隐患描述",
          attrs: { minWidth: 180 }
        },
        {
          prop: "belongObject",
          label: "所属对象",
          attrs: { minWidth: 150 },
          filtertable: true,
          sortable: true
        },
        {
          prop: "belongUnit",
          label: "所属单元",
          attrs: { minWidth: 150 },
          filtertable: true,
          sortable: true
        },
        {
          prop: "hazardLevel",
          label: "隐患等级",
          attrs: { minWidth: 120 },
          filtertable: true,
          sortable: true,
          dict: [
            { label: "一般隐患", value: "一般隐患" },
            { label: "重大隐患", value: "重大隐患" }
          ]
        },
        {
          prop: "hazardSource",
          label: "隐患来源",
          attrs: { minWidth: 120 },
          filtertable: true,
          sortable: true,
          dict: [
            { label: "专业性排查", value: "专业性排查" },
            { label: "日常检查", value: "日常检查" }
          ]
        },
        {
          prop: "hazardLocation",
          label: "隐患位置",
          attrs: { minWidth: 200 }
        },
        {
          prop: "rectificationType",
          label: "整改类型",
          attrs: { minWidth: 120 },
          filtertable: true,
          sortable: true,
          dict: [
            { label: "限期整改", value: "限期整改" },
            { label: "立即整改", value: "立即整改" }
          ]
        },
        {
          prop: "rectificationMeasures",
          label: "整改措施",
          attrs: { minWidth: 200 }
        },
        {
          prop: "acceptor",
          label: "验收人",
          attrs: { minWidth: 100 }
        },
        {
          prop: "registrant",
          label: "登记人",
          attrs: { minWidth: 100 }
        },
        {
          prop: "hazardCheckTime",
          label: "隐患排查时间",
          attrs: { minWidth: 160 },
          sortable: true
        },
        {
          prop: "rectificationPerson",
          label: "整改人",
          attrs: { minWidth: 100 }
        },
        {
          prop: "rectificationDepartment",
          label: "整改责任部门",
          attrs: { minWidth: 150 },
          filtertable: true,
          sortable: true,
          dict: [
            { label: "EHS组", value: "EHS组" },
            { label: "产品部", value: "产品部" },
            { label: "测试部", value: "测试部" }
          ]
        },
        {
          prop: "plannedCompletionTime",
          label: "完成时间",
          attrs: { minWidth: 160 },
          sortable: true
        },
        {
          prop: "hazardStatus",
          label: "隐患状态",
          attrs: { minWidth: 120 },
          filtertable: true,
          sortable: true,
          slot: true,
          dict: [
            { label: "待审核", value: "待审核" },
            { label: "超期未整改", value: "超期未整改" },
            { label: "待整改", value: "待整改" },
            { label: "已整改", value: "已整改" },
            { label: "待验收", value: "待验收" }
          ]
        }
      ];
    }
  },
  mounted() {
    this.initData();
  },
  methods: {
    /**
     * 初始化数据
     */
    initData() {
      // 设置当前日期
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      this.currentDate = `${year}/${month}/${day}`;

      // 加载表格数据
      this.loadTableData();
    },
    /**
     * 加载表格数据
     */
    loadTableData() {
      this.tableLoading = true;
      // 模拟API调用
      setTimeout(() => {
        // Mock数据
        this.tableData = [
          {
            id: 1,
            hazardDescription: "验收测试",
            belongObject: "消防装置123",
            belongUnit: "消防设备单元",
            hazardLevel: "一般隐患",
            hazardSource: "专业性排查",
            hazardLocation: "思倍云项目A1栋G层",
            rectificationType: "限期整改",
            rectificationMeasures: "syd",
            acceptor: "-",
            registrant: "颜吉军",
            hazardCheckTime: "2026-02-04 14:48:04",
            rectificationPerson: "-",
            rectificationDepartment: "EHS组",
            plannedCompletionTime: "2026-02-05 14:50:00",
            hazardStatus: "待审核",
            canDelay: false
          },
          {
            id: 2,
            hazardDescription: "隐患流程验证0204",
            belongObject: "消防装置123",
            belongUnit: "消防设备单元",
            hazardLevel: "重大隐患",
            hazardSource: "专业性排查",
            hazardLocation: "思倍云项目A1栋G层",
            rectificationType: "立即整改",
            rectificationMeasures: "隐患流程验证0204",
            acceptor: "-",
            registrant: "刘燕燕",
            hazardCheckTime: "2026-02-04 15:20:10",
            rectificationPerson: "颜吉军",
            rectificationDepartment: "产品部",
            plannedCompletionTime: "2026-02-06 10:00:00",
            hazardStatus: "超期未整改",
            canDelay: true
          },
          {
            id: 3,
            hazardDescription: "多人",
            belongObject: "装置分析对象",
            belongUnit: "DY1206-1",
            hazardLevel: "一般隐患",
            hazardSource: "专业性排查",
            hazardLocation: "思倍云项目B1栋18层",
            rectificationType: "限期整改",
            rectificationMeasures: "多人",
            acceptor: "颜吉军",
            registrant: "孙既明",
            hazardCheckTime: "2026-02-04 16:30:15",
            rectificationPerson: "王俊杰",
            rectificationDepartment: "测试部",
            plannedCompletionTime: "2026-02-07 16:00:00",
            hazardStatus: "待整改",
            canDelay: false
          },
          {
            id: 4,
            hazardDescription: "热舞热菜",
            belongObject: "消防装置123",
            belongUnit: "消防设备单元",
            hazardLevel: "一般隐患",
            hazardSource: "专业性排查",
            hazardLocation: "思倍云项目A1栋G层",
            rectificationType: "立即整改",
            rectificationMeasures: "热舞热菜",
            acceptor: "-",
            registrant: "刘燕燕",
            hazardCheckTime: "2026-02-04 17:10:20",
            rectificationPerson: "孙既明",
            rectificationDepartment: "EHS组",
            plannedCompletionTime: "2026-02-05 18:00:00",
            hazardStatus: "已整改",
            canDelay: false
          },
          {
            id: 5,
            hazardDescription: "多喝点水",
            belongObject: "消防装置123",
            belongUnit: "消防设备单元",
            hazardLevel: "一般隐患",
            hazardSource: "专业性排查",
            hazardLocation: "思倍云项目A1栋G层",
            rectificationType: "限期整改",
            rectificationMeasures: "多喝点水",
            acceptor: "蓝文耀",
            registrant: "颜吉军",
            hazardCheckTime: "2026-02-04 18:20:30",
            rectificationPerson: "王俊杰",
            rectificationDepartment: "产品部",
            plannedCompletionTime: "2026-02-08 12:00:00",
            hazardStatus: "待验收",
            canDelay: false
          },
          {
            id: 6,
            hazardDescription: "测试测试",
            belongObject: "消防装置123",
            belongUnit: "消防设备单元",
            hazardLevel: "一般隐患",
            hazardSource: "专业性排查",
            hazardLocation: "思倍云项目A1栋G层",
            rectificationType: "立即整改",
            rectificationMeasures: "立即整改",
            acceptor: "-",
            registrant: "孙既明",
            hazardCheckTime: "2026-02-04 19:00:45",
            rectificationPerson: "-",
            rectificationDepartment: "EHS组",
            plannedCompletionTime: "2026-02-05 20:00:00",
            hazardStatus: "待审核",
            canDelay: true
          },
          {
            id: 7,
            hazardDescription: "更换新的",
            belongObject: "装置分析对象",
            belongUnit: "DY1206-1",
            hazardLevel: "重大隐患",
            hazardSource: "专业性排查",
            hazardLocation: "思倍云项目B1栋18层",
            rectificationType: "限期整改",
            rectificationMeasures: "更换新的",
            acceptor: "-",
            registrant: "王俊杰",
            hazardCheckTime: "2026-02-05 09:15:10",
            rectificationPerson: "刘燕燕",
            rectificationDepartment: "测试部",
            plannedCompletionTime: "2026-02-10 15:00:00",
            hazardStatus: "待整改",
            canDelay: false
          },
          {
            id: 8,
            hazardDescription: "测试隐患消息验收人",
            belongObject: "消防装置123",
            belongUnit: "消防设备单元",
            hazardLevel: "一般隐患",
            hazardSource: "专业性排查",
            hazardLocation: "思倍云项目A1栋G层",
            rectificationType: "立即整改",
            rectificationMeasures: "测试隐患消息验收人",
            acceptor: "颜吉军",
            registrant: "颜吉军",
            hazardCheckTime: "2026-02-05 10:30:20",
            rectificationPerson: "孙既明",
            rectificationDepartment: "产品部",
            plannedCompletionTime: "2026-02-06 14:00:00",
            hazardStatus: "已整改",
            canDelay: false
          },
          {
            id: 9,
            hazardDescription: "设备安全隐患排查",
            belongObject: "生产装置456",
            belongUnit: "生产设备单元",
            hazardLevel: "重大隐患",
            hazardSource: "日常检查",
            hazardLocation: "思倍云项目B2栋1层",
            rectificationType: "限期整改",
            rectificationMeasures: "制定详细整改计划并执行",
            acceptor: "-",
            registrant: "李四",
            hazardCheckTime: "2026-02-05 11:45:30",
            rectificationPerson: "王五",
            rectificationDepartment: "EHS组",
            plannedCompletionTime: "2026-02-12 16:00:00",
            hazardStatus: "超期未整改",
            canDelay: true
          },
          {
            id: 10,
            hazardDescription: "消防通道安全检查",
            belongObject: "消防装置123",
            belongUnit: "消防设备单元",
            hazardLevel: "一般隐患",
            hazardSource: "专业性排查",
            hazardLocation: "思倍云项目A1栋G层",
            rectificationType: "立即整改",
            rectificationMeasures: "清理通道障碍物",
            acceptor: "蓝文耀",
            registrant: "钱七",
            hazardCheckTime: "2026-02-05 13:20:40",
            rectificationPerson: "赵六",
            rectificationDepartment: "测试部",
            plannedCompletionTime: "2026-02-06 10:00:00",
            hazardStatus: "待验收",
            canDelay: false
          }
        ];
        this.pageProps.total = 375;
        this.tableLoading = false;
      }, 300);
    },
    /**
     * 处理搜索（SpaceTablePage的action方法）
     */
    handleSearch() {
      this.tableLoading = true;
      // 模拟搜索
      setTimeout(() => {
        let filteredData = [...this.tableData];
        const keyword = this.searchForm.keyword?.trim();

        if (keyword) {
          filteredData = this.tableData.filter(item => {
            return (
              item.hazardDescription?.includes(keyword) ||
              item.belongObject?.includes(keyword) ||
              item.belongUnit?.includes(keyword) ||
              item.rectificationPerson?.includes(keyword) ||
              item.rectificationDepartment?.includes(keyword)
            );
          });
        }

        this.tableData = filteredData;
        this.pageProps.total = filteredData.length;
        this.pageProps.currentPage = 1;
        this.tableLoading = false;
      }, 300);
    },
    /**
     * 重置搜索条件
     */
    handleReset() {
      this.searchForm.keyword = "";
      this.dateRange = [];
      this.loadTableData();
    },
    /**
     * 处理日期范围变化
     */
    handleDateChange(value) {
      if (value && value.length === 2) {
        // 可以根据日期范围过滤数据
        this.handleSearch();
      }
    },
    /**
     * 处理选择变化
     */
    handleSelectionChange(selection) {
      this.selected = selection;
    },
    /**
     * 获取状态标签类型
     */
    getStatusTagType(status) {
      const statusMap = {
        待审核: "info",
        超期未整改: "danger",
        待整改: "warning",
        已整改: "success",
        待验收: ""
      };
      return statusMap[status] || "";
    },
    /**
     * 获取状态标签效果
     */
    getStatusTagEffect(status) {
      return status === "待验收" ? "plain" : "dark";
    },
    /**
     * 获取状态点样式类
     */
    getStatusDotClass(status) {
      const statusMap = {
        待审核: "dot-info",
        超期未整改: "dot-danger",
        待整改: "dot-warning",
        已整改: "dot-success",
        待验收: "dot-primary"
      };
      return statusMap[status] || "";
    },
    /**
     * 查看详情
     */
    handleDetail(row) {
      this.$router.push({
        name: "HazardDetail",
        params: {
          id: row.id
        }
      });
    },
    /**
     * 督办
     */
    handleSupervise(row) {
      this.$confirm(`确认督办隐患 "${row.hazardDescription}" 吗？`, "提示", {
        type: "warning"
      })
        .then(() => {
          // TODO: 调用督办API
          this.$message.success("督办成功");
        })
        .catch(() => {
          this.$message.info("已取消督办");
        });
    },
    /**
     * 延期
     */
    handleDelay(row) {
      this.$prompt("请输入延期原因", "延期", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputType: "textarea",
        inputPlaceholder: "请输入延期原因"
      })
        .then(({ value }) => {
          // TODO: 调用延期API
          this.$message.success("延期申请已提交");
        })
        .catch(() => {
          this.$message.info("已取消延期");
        });
    },
    /**
     * 删除
     */
    handleDelete(row) {
      this.$confirm(`确认删除隐患 "${row.hazardDescription}" 吗？`, "提示", {
        type: "warning"
      })
        .then(() => {
          // TODO: 调用删除API
          const index = this.tableData.findIndex(item => item.id === row.id);
          if (index > -1) {
            this.tableData.splice(index, 1);
            this.pageProps.total = this.tableData.length;
            this.statistics.total--;
          }
          this.$message.success("删除成功");
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    },
    /**
     * 批量删除
     */
    handleBatchDelete() {
      if (this.selected.length === 0) {
        this.$message.warning("请先选择要删除的数据");
        return;
      }
      this.$confirm(
        `确认删除选中的 ${this.selected.length} 条数据吗？`,
        "提示",
        {
          type: "warning"
        }
      )
        .then(() => {
          // TODO: 调用批量删除API
          const selectedIds = this.selected.map(item => item.id);
          this.tableData = this.tableData.filter(
            item => !selectedIds.includes(item.id)
          );
          this.pageProps.total = this.tableData.length;
          this.statistics.total -= this.selected.length;
          this.selected = [];
          this.$message.success("批量删除成功");
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    },
    /**
     * 导出
     */
    handleExport() {
      this.$message.info("导出功能待实现");
      // TODO: 实现导出功能
    },
    /**
     * 新增隐患登记
     */
    handleAdd() {
      this.$router.push({
        name: "YinHuanRegister"
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.yin-huan-qd-page {
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }
  }
}

.statistics-cards {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  flex-wrap: wrap;

  .stat-card {
    flex: 1;
    min-width: 140px;
    max-width: 200px;

    ::v-deep {
      .el-card__body {
        padding: 16px;
      }
    }

    .stat-content {
      text-align: center;

      .stat-label {
        font-size: 14px;
        color: #606266;
        margin-bottom: 8px;
      }

      .stat-value {
        font-size: 24px;
        font-weight: bold;
        color: #303133;
        margin-bottom: 4px;

        &.overdue {
          color: #f56c6c;
        }

        &.completed {
          color: #67c23a;
        }
      }

      .stat-date {
        font-size: 12px;
        color: #909399;
      }
    }
  }
}

.search-input {
  ::v-deep {
    .el-input__suffix {
      cursor: pointer;
    }
  }
}

.status-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-right: 4px;
  vertical-align: middle;

  &.dot-info {
    background-color: #909399;
  }

  &.dot-danger {
    background-color: #f56c6c;
  }

  &.dot-warning {
    background-color: #e6a23c;
  }

  &.dot-success {
    background-color: #67c23a;
  }

  &.dot-primary {
    background-color: #409eff;
  }
}
</style>
