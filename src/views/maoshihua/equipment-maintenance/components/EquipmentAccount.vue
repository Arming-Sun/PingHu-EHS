<!--
 * @Description: 设备台账组件
 * @Author: AI
 * @Date: 2024-04-02
-->

<template>
  <el-card class="equipment-account" shadow="hover">
    <!-- 卡片头部 -->
    <div slot="header" class="card-header">
      <span class="title">设备台账</span>
      <div class="header-actions">
        <el-button-group>
          <el-button
            size="small"
            type="primary"
            icon="el-icon-refresh"
            @click="handleRefresh"
          >
            刷新
          </el-button>
          <el-button
            size="small"
            type="primary"
            icon="el-icon-download"
            @click="handleExport"
          >
            导出
          </el-button>
        </el-button-group>
      </div>
    </div>

    <!-- 主体内容 -->
    <div class="account-content">
      <el-row :gutter="20">
        <!-- 左侧树形结构 -->
        <el-col :span="6">
          <div class="area-tree">
            <div class="tree-header">装置/区域</div>
            <el-tree
              :data="treeData"
              :props="defaultProps"
              node-key="id"
              highlight-current
              @node-click="handleNodeClick"
            >
              <span slot-scope="{ node, data }" class="custom-tree-node">
                <i :class="data.icon || 'el-icon-folder'"></i>
                <span>{{ node.label }}</span>
                <span v-if="data.count" class="count">({{ data.count }})</span>
              </span>
            </el-tree>
          </div>
        </el-col>

        <!-- 右侧设备列表 -->
        <el-col :span="18">
          <div class="equipment-list">
            <!-- 搜索栏 -->
            <div class="search-bar">
              <el-form :inline="true" size="small">
                <el-form-item>
                  <el-input
                    v-model="searchForm.keyword"
                    placeholder="搜索设备名称/编号"
                    prefix-icon="el-icon-search"
                    clearable
                    @clear="handleSearch"
                    @keyup.enter.native="handleSearch"
                  >
                  </el-input>
                </el-form-item>
                <el-form-item>
                  <el-select
                    v-model="searchForm.type"
                    placeholder="设备类型"
                    clearable
                    @change="handleSearch"
                  >
                    <el-option
                      v-for="item in equipmentTypes"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item>
                  <el-switch
                    v-model="searchForm.keyOnly"
                    active-text="仅显示关键设备"
                    @change="handleSearch"
                  >
                  </el-switch>
                </el-form-item>
              </el-form>
            </div>

            <!-- 设备表格 -->
            <el-table :data="tableData" border stripe style="width: 100%">
              <el-table-column type="expand">
                <template slot-scope="props">
                  <equipment-detail :detail="props.row" />
                </template>
              </el-table-column>
              <el-table-column prop="name" label="设备名称">
                <template slot-scope="scope">
                  <div class="equipment-name">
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
                label="设备编号"
                width="120"
              ></el-table-column>
              <el-table-column
                prop="model"
                label="型号"
                width="120"
              ></el-table-column>
              <el-table-column
                prop="manufactureDate"
                label="出厂日期"
                width="100"
              ></el-table-column>
              <el-table-column prop="runningYears" label="运行年限" width="100">
                <template slot-scope="scope">
                  {{ scope.row.runningYears }}年
                </template>
              </el-table-column>
              <el-table-column label="运行状态" width="100">
                <template slot-scope="scope">
                  <el-tag :type="getStatusType(scope.row.status)">
                    {{ scope.row.status }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="150" fixed="right">
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    size="mini"
                    @click="handleViewDocs(scope.row)"
                  >
                    查看文档
                  </el-button>
                  <el-button
                    type="text"
                    size="mini"
                    @click="handleViewHistory(scope.row)"
                  >
                    维保记录
                  </el-button>
                </template>
              </el-table-column>
            </el-table>

            <!-- 分页 -->
            <div class="pagination-container">
              <el-pagination
                :current-page="pagination.currentPage"
                :page-sizes="[10, 20, 50, 100]"
                :page-size="pagination.pageSize"
                layout="total, sizes, prev, pager, next, jumper"
                :total="pagination.total"
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
              >
              </el-pagination>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- 文档预览弹窗 -->
    <el-dialog
      title="技术文档"
      :visible.sync="docDialogVisible"
      width="70%"
      class="doc-dialog"
    >
      <doc-viewer
        v-if="docDialogVisible"
        :documents="currentDocs"
        @download="handleDocDownload"
      />
    </el-dialog>

    <!-- 维保记录弹窗 -->
    <el-dialog
      title="维保记录"
      :visible.sync="historyDialogVisible"
      width="60%"
      class="history-dialog"
    >
      <maintenance-history
        v-if="historyDialogVisible"
        :history="currentHistory"
      />
    </el-dialog>
  </el-card>
</template>

<script>
import EquipmentDetail from "./EquipmentDetail";
import DocViewer from "./DocViewer";
import MaintenanceHistory from "./MaintenanceHistory";

export default {
  name: "EquipmentAccount",

  components: {
    EquipmentDetail,
    DocViewer,
    MaintenanceHistory
  },

  data() {
    return {
      // 搜索表单
      searchForm: {
        keyword: "",
        type: "",
        keyOnly: false
      },

      // 设备类型选项
      equipmentTypes: [
        { label: "泵类", value: "pump" },
        { label: "压缩机", value: "compressor" },
        { label: "换热器", value: "exchanger" }
      ],

      // 树形数据
      treeData: [
        {
          id: 1,
          label: "催化裂化装置",
          icon: "el-icon-office-building",
          count: 12,
          children: [
            {
              id: 2,
              label: "反应区",
              icon: "el-icon-set-up",
              count: 5
            },
            {
              id: 3,
              label: "分馏区",
              icon: "el-icon-set-up",
              count: 7
            }
          ]
        }
      ],

      // 树形配置
      defaultProps: {
        children: "children",
        label: "label"
      },

      // 表格数据
      tableData: [],

      // 分页配置
      pagination: {
        currentPage: 1,
        pageSize: 10,
        total: 0
      },

      // 弹窗控制
      docDialogVisible: false,
      historyDialogVisible: false,

      // 当前选中数据
      currentDocs: [],
      currentHistory: []
    };
  },

  created() {
    this.fetchData();
  },

  methods: {
    // 获取数据
    fetchData() {
      // TODO: 实现数据获取逻辑
      this.tableData = [
        {
          name: "催化裂化反应器",
          code: "FCCU-R-001",
          model: "R-2000",
          manufactureDate: "2020-01-01",
          runningYears: 4,
          status: "运行中",
          isKey: true
        }
      ];
    },

    // 刷新数据
    handleRefresh() {
      this.fetchData();
      this.$message.success("数据已更新");
    },

    // 导出数据
    handleExport() {
      this.$message.info("导出功能开发中");
    },

    // 树节点点击
    handleNodeClick(data) {
      console.log("选中节点:", data);
      this.fetchData();
    },

    // 搜索
    handleSearch() {
      this.pagination.currentPage = 1;
      this.fetchData();
    },

    // 分页大小变化
    handleSizeChange(val) {
      this.pagination.pageSize = val;
      this.fetchData();
    },

    // 当前页变化
    handleCurrentChange(val) {
      this.pagination.currentPage = val;
      this.fetchData();
    },

    // 查看文档
    handleViewDocs(row) {
      this.currentDocs = row.documents || [];
      this.docDialogVisible = true;
    },

    // 查看维保记录
    handleViewHistory(row) {
      this.currentHistory = row.maintenanceRecords || [];
      this.historyDialogVisible = true;
    },

    // 文档下载
    handleDocDownload(doc) {
      this.$message.info("文档下载功能开发中");
    },

    // 获取状态类型
    getStatusType(status) {
      const types = {
        运行中: "success",
        待检修: "warning",
        检修中: "info",
        停用: "danger"
      };
      return types[status];
    }
  }
};
</script>

<style lang="scss" scoped>
.equipment-account {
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

  .account-content {
    .area-tree {
      border: 1px solid #e4e7ed;
      border-radius: 4px;

      .tree-header {
        padding: 12px 15px;
        border-bottom: 1px solid #e4e7ed;
        background-color: #f5f7fa;
        font-weight: 500;
        color: #303133;
      }

      ::v-deep .el-tree {
        .custom-tree-node {
          flex: 1;
          display: flex;
          align-items: center;
          font-size: 14px;
          padding-right: 8px;

          i {
            margin-right: 8px;
            font-size: 16px;
            color: #909399;
          }

          .count {
            margin-left: auto;
            color: #909399;
            font-size: 12px;
          }
        }
      }
    }

    .equipment-list {
      .search-bar {
        margin-bottom: 15px;
      }

      .equipment-name {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .pagination-container {
        margin-top: 20px;
        text-align: right;
      }
    }
  }
}
</style>
