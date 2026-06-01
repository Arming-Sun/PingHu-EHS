<template>
  <page-card :title="$route.meta.title" border>
    <div class="search-form">
      <el-form :inline="true" :model="searchForm">
        <el-form-item label="储罐编号">
          <el-input
            v-model="searchForm.code"
            placeholder="请输入储罐编号"
            clearable
          />
        </el-form-item>
        <el-form-item label="储罐名称">
          <el-input
            v-model="searchForm.name"
            placeholder="请输入储罐名称"
            clearable
          />
        </el-form-item>
        <el-form-item label="储罐类型">
          <el-select
            v-model="searchForm.type"
            placeholder="请选择储罐类型"
            clearable
          >
            <el-option
              v-for="item in typeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button type="primary" @click="handleAdd">新增</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-table v-loading="loading" :data="tableData" border style="width: 100%">
      <el-table-column type="index" label="序号" width="50" />
      <el-table-column prop="code" label="储罐编号" width="120" />
      <el-table-column prop="name" label="储罐名称" min-width="150" />
      <el-table-column prop="type" label="储罐类型" width="120" />
      <el-table-column prop="pressureType" label="压力类型" width="100" />
      <el-table-column prop="buildDate" label="建造日期" width="120" />
      <el-table-column prop="maxStorage" label="最大储量(吨)" width="120" />
      <el-table-column
        prop="lastMaintenanceDate"
        label="最近检维修日期"
        width="150"
      />
      <el-table-column prop="location" label="区域位置" min-width="150" />
      <el-table-column
        prop="chemicalName"
        label="危险化学品名称"
        min-width="150"
      />
      <el-table-column prop="casNumber" label="CAS号" width="120" />
      <el-table-column prop="materialState" label="物质状态" width="100" />
      <el-table-column label="涉及重大危险源" width="120">
        <template slot-scope="scope">
          {{ scope.row.isHazardous ? "是" : "否" }}
        </template>
      </el-table-column>
      <el-table-column
        prop="hazardousSourceName"
        label="所属重大危险源"
        min-width="150"
      />
      <el-table-column
        prop="hazardousSourceCode"
        label="重大危险源编码"
        min-width="150"
      />
      <el-table-column label="操作" width="200" fixed="right">
        <template slot-scope="scope">
          <el-button type="text" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button type="text" @click="handleDelete(scope.row)"
            >删除</el-button
          >
          <el-button type="text" @click="handleReport(scope.row)"
            >上报</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination-container">
      <el-pagination
        :current-page.sync="pageNum"
        :page-sizes="[10, 20, 50, 100]"
        :page-size.sync="pageSize"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 新增/编辑弹窗 -->
    <tank-info-dialog ref="dialogRef" @success="handleSuccess" />
  </page-card>
</template>

<script>
import TankInfoDialog from "./components/TankInfoDialog.vue";
import { listService, deleteService, reportService } from "./api";

export default {
  name: "TankInfo",
  components: {
    TankInfoDialog
  },
  data() {
    return {
      loading: false,
      searchForm: {
        code: "",
        name: "",
        type: ""
      },
      tableData: [],
      pageNum: 1,
      pageSize: 10,
      total: 0,
      typeOptions: [
        { value: "固定顶罐", label: "固定顶罐" },
        { value: "内浮顶罐", label: "内浮顶罐" },
        { value: "外浮顶罐", label: "外浮顶罐" },
        { value: "球形储罐", label: "球形储罐" },
        { value: "卧式储罐", label: "卧式储罐" }
      ]
    };
  },
  created() {
    this.fetchData();
  },
  methods: {
    // 获取列表数据
    async fetchData() {
      this.loading = true;
      try {
        const res = await listService({
          pageNum: this.pageNum,
          pageSize: this.pageSize,
          ...this.searchForm
        });
        if (res.code === 200) {
          this.tableData = res.data.list;
          this.total = res.data.total;
        }
      } catch (error) {
        console.error("获取数据失败：", error);
        this.$message.error("获取数据失败");
      } finally {
        this.loading = false;
      }
    },

    // 处理每页条数变化
    handleSizeChange(val) {
      this.pageSize = val;
      this.fetchData();
    },

    // 处理页码变化
    handleCurrentChange(val) {
      this.pageNum = val;
      this.fetchData();
    },

    // 搜索
    handleSearch() {
      this.pageNum = 1;
      this.fetchData();
    },

    // 重置
    handleReset() {
      this.searchForm.code = "";
      this.searchForm.name = "";
      this.searchForm.type = "";
      this.pageNum = 1;
      this.fetchData();
    },

    // 新增
    handleAdd() {
      this.$refs.dialogRef.open();
    },

    // 编辑
    handleEdit(row) {
      this.$refs.dialogRef.open(row);
    },

    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该储罐信息吗？", "提示", {
        type: "warning"
      }).then(() => {
        deleteService(row.id).then(() => {
          this.$message.success("删除成功");
          this.fetchData();
        });
      });
    },

    // 上报
    handleReport(row) {
      this.$confirm("确认上报该储罐信息吗？", "提示", {
        type: "warning"
      }).then(() => {
        reportService(row.id).then(() => {
          this.$message.success("上报成功");
        });
      });
    },

    // 新增/编辑成功回调
    handleSuccess() {
      this.fetchData();
    }
  }
};
</script>

<style lang="scss" scoped>
.search-form {
  margin-bottom: 20px;
}

.pagination-container {
  margin-top: 20px;
  text-align: right;
}
</style>
