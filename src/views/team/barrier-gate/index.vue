<template>
  <page-card :title="$route.meta.title" border>
    <space-table-page
      ref="tableRef"
      :columns="columns"
      :table-data="tableData"
      :loading="loading"
      :action="getList"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
    >
      <!-- 搜索栏 -->
      <template #search>
        <el-form-item label="道闸编号">
          <el-input
            v-model="searchForm.code"
            placeholder="请输入道闸编号"
            clearable
          />
        </el-form-item>
        <el-form-item label="道闸位置">
          <el-input
            v-model="searchForm.location"
            placeholder="请输入道闸位置"
            clearable
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="searchForm.status"
            placeholder="请选择状态"
            clearable
          >
            <el-option label="开启" value="open" />
            <el-option label="关闭" value="closed" />
            <el-option label="故障" value="fault" />
          </el-select>
        </el-form-item>
      </template>

      <!-- 工具栏 -->
      <template #toolbar>
        <el-button type="primary" @click="handleAdd">新增道闸</el-button>
      </template>

      <!-- 状态列 -->
      <template #status="{ row }">
        <el-tag :type="getStatusType(row.status)">
          {{ getStatusText(row.status) }}
        </el-tag>
      </template>

      <!-- 操作列 -->
      <template #columnAfter>
        <el-table-column label="操作" width="280" fixed="right">
          <template slot-scope="scope">
            <button-set
              :btn-data="getOperationButtons(scope.row)"
              :option="{
                isHidden: false,
                showNum: 4,
                trigger: 'click',
                placement: 'top'
              }"
            >
              <el-button type="text" @click="handleControl(scope.row)"
                >远程控制</el-button
              >
              <el-button type="text" @click="handleVideo(scope.row)"
                >视频监控</el-button
              >
              <el-button type="text" @click="handleEdit(scope.row)"
                >编辑</el-button
              >
              <el-button type="text" @click="handleDelete(scope.row)"
                >删除</el-button
              >
            </button-set>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <!-- 远程控制弹窗 -->
    <space-dialog
      title="远程控制"
      :visible.sync="controlDialogVisible"
      width="400px"
      :show-footer="true"
    >
      <div class="control-panel">
        <div class="status-info">
          <span class="label">当前状态：</span>
          <el-tag :type="getStatusType(currentGate.status)">{{
            getStatusText(currentGate.status)
          }}</el-tag>
        </div>
        <div class="control-buttons">
          <el-button
            type="primary"
            :disabled="currentGate.status === 'open'"
            @click="handleGateControl('open')"
            >开启道闸</el-button
          >
          <el-button
            type="warning"
            :disabled="currentGate.status === 'closed'"
            @click="handleGateControl('close')"
            >关闭道闸</el-button
          >
        </div>
      </div>
    </space-dialog>

    <!-- 视频监控弹窗 -->
    <space-dialog
      title="视频监控"
      :visible.sync="videoDialogVisible"
      width="800px"
      :show-footer="false"
      custom-class="video-dialog"
    >
      <div class="video-container">
        <div class="video-player">
          <!-- 这里放置视频播放器组件 -->
          <div class="video-placeholder">
            <i class="el-icon-video-camera"></i>
            <span>视频加载中...</span>
          </div>
        </div>
        <div class="video-info">
          <p><span class="label">道闸编号：</span>{{ currentGate.code }}</p>
          <p><span class="label">道闸位置：</span>{{ currentGate.location }}</p>
          <p><span class="label">监控时间：</span>{{ currentTime }}</p>
        </div>
      </div>
    </space-dialog>
  </page-card>
</template>

<script>
export default {
  name: "BarrierGate",
  data() {
    return {
      loading: false,
      // 搜索表单
      searchForm: {
        code: "",
        location: "",
        status: ""
      },
      // 搜索配置
      searchProps: {
        labelWidth: "80px",
        resetBtn: true,
        resetText: "重置",
        queryBtn: true,
        queryText: "查询"
      },
      // 分页配置
      pageProps: {
        pageSize: 10,
        pageSizes: [10, 20, 50],
        currentPage: 1,
        total: 0,
        layout: "total, sizes, prev, pager, next, jumper"
      },
      // 表格列配置
      columns: [
        {
          prop: "code",
          label: "道闸编号",
          sortable: true,
          attrs: {
            minWidth: 120
          }
        },
        {
          prop: "location",
          label: "道闸位置",
          attrs: {
            minWidth: 150
          }
        },
        {
          prop: "lastOperateTime",
          label: "最后操作时间",
          sortable: true,
          attrs: {
            minWidth: 160
          }
        },
        {
          prop: "operator",
          label: "操作人",
          attrs: {
            minWidth: 120
          }
        },
        {
          prop: "status",
          label: "状态",
          slot: true,
          attrs: {
            minWidth: 100,
            align: "center"
          }
        }
      ],
      // 表格数据
      tableData: [],
      // 当前选中的道闸
      currentGate: {},
      // 控制弹窗显示
      controlDialogVisible: false,
      videoDialogVisible: false,
      // 当前时间
      currentTime: ""
    };
  },
  mounted() {
    this.getList();
    this.startTimeUpdate();
  },
  beforeDestroy() {
    this.stopTimeUpdate();
  },
  methods: {
    // 获取列表数据
    async getList() {
      this.loading = true;
      try {
        // 模拟接口请求
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockData = [
          {
            id: 1,
            code: "DZ001",
            location: "东门入口",
            lastOperateTime: "2024-03-20 10:30:00",
            operator: "张三",
            status: "open"
          },
          {
            id: 2,
            code: "DZ002",
            location: "西门出口",
            lastOperateTime: "2024-03-20 09:15:00",
            operator: "李四",
            status: "closed"
          },
          {
            id: 3,
            code: "DZ003",
            location: "南门入口",
            lastOperateTime: "2024-03-19 16:45:00",
            operator: "王五",
            status: "fault"
          }
        ];

        // 根据搜索条件筛选数据
        let filteredData = [...mockData];

        if (this.searchForm.code) {
          filteredData = filteredData.filter(item =>
            item.code.toLowerCase().includes(this.searchForm.code.toLowerCase())
          );
        }

        if (this.searchForm.location) {
          filteredData = filteredData.filter(item =>
            item.location.includes(this.searchForm.location)
          );
        }

        if (this.searchForm.status) {
          filteredData = filteredData.filter(
            item => item.status === this.searchForm.status
          );
        }

        // 更新分页数据
        const { currentPage, pageSize } = this.pageProps;
        const start = (currentPage - 1) * pageSize;
        const end = start + pageSize;

        this.tableData = filteredData.slice(start, end);
        this.pageProps.total = filteredData.length;
      } catch (error) {
        console.error(error);
        this.$message.error("获取列表失败");
      } finally {
        this.loading = false;
      }
    },
    // 获取状态类型
    getStatusType(status) {
      const statusMap = {
        open: "success",
        closed: "info",
        fault: "danger"
      };
      return statusMap[status] || "info";
    },
    // 获取状态文本
    getStatusText(status) {
      const statusMap = {
        open: "开启",
        closed: "关闭",
        fault: "故障"
      };
      return statusMap[status] || "未知";
    },
    // 获取操作按钮配置
    getOperationButtons(row) {
      return [
        {
          label: "远程控制",
          type: "text",
          onClick: () => this.handleControl(row)
        },
        {
          label: "视频监控",
          type: "text",
          onClick: () => this.handleVideo(row)
        },
        {
          label: "编辑",
          type: "text",
          onClick: () => this.handleEdit(row)
        },
        {
          label: "删除",
          type: "text",
          onClick: () => this.handleDelete(row)
        }
      ];
    },
    // 远程控制
    handleControl(row) {
      this.currentGate = { ...row };
      this.controlDialogVisible = true;
    },
    // 视频监控
    handleVideo(row) {
      this.currentGate = { ...row };
      this.videoDialogVisible = true;
    },
    // 编辑
    handleEdit(row) {
      this.$router.push({
        path: `/team-dashboard/barrier-gate/edit/${row.id}`
      });
    },
    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该道闸吗？", "提示", {
        type: "warning"
      })
        .then(async () => {
          try {
            // 模拟删除请求
            await new Promise(resolve => setTimeout(resolve, 1000));
            this.$message.success("删除成功");
            this.getList();
          } catch (error) {
            console.error(error);
            this.$message.error("删除失败");
          }
        })
        .catch(() => {});
    },
    // 道闸控制
    async handleGateControl(action) {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        this.currentGate.status = action === "open" ? "open" : "closed";
        this.$message.success(`道闸${action === "open" ? "开启" : "关闭"}成功`);
        this.getList();
      } catch (error) {
        console.error(error);
        this.$message.error(`道闸${action === "open" ? "开启" : "关闭"}失败`);
      }
    },
    // 开始时间更新
    startTimeUpdate() {
      this.updateCurrentTime();
      this.timeInterval = setInterval(this.updateCurrentTime, 1000);
    },
    // 停止时间更新
    stopTimeUpdate() {
      if (this.timeInterval) {
        clearInterval(this.timeInterval);
      }
    },
    // 更新当前时间
    updateCurrentTime() {
      const now = new Date();
      this.currentTime = now.toLocaleString();
    }
  }
};
</script>

<style lang="scss" scoped>
.control-panel {
  .status-info {
    margin-bottom: 20px;
    .label {
      margin-right: 10px;
    }
  }
  .control-buttons {
    display: flex;
    justify-content: space-around;
    margin-top: 20px;
  }
}

.video-dialog {
  .video-container {
    .video-player {
      width: 100%;
      height: 400px;
      background: #000;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      justify-content: center;

      .video-placeholder {
        text-align: center;
        color: #909399;

        i {
          font-size: 48px;
          margin-bottom: 10px;
        }

        span {
          display: block;
        }
      }
    }

    .video-info {
      background: #f5f7fa;
      padding: 15px;
      border-radius: 4px;

      p {
        margin: 5px 0;

        .label {
          color: #606266;
          margin-right: 10px;
        }
      }
    }
  }
}
</style>
