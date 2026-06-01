<template>
  <div class="space-table-page">
    <!-- 查询表单 -->
    <div
      v-if="searchFormConfig && searchFormConfig.length > 0"
      class="query-form"
    >
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        :inline="true"
        :label-width="'100px'"
      >
        <el-form-item
          v-for="(item, index) in searchFormConfig"
          :key="index"
          :label="item.label"
          :prop="item.prop"
        >
          <!-- 输入框 -->
          <el-input
            v-if="item.type === 'input'"
            v-model="searchForm[item.prop]"
            :placeholder="item.placeholder || '请输入' + item.label"
            clearable
          ></el-input>

          <!-- 选择器 -->
          <el-select
            v-else-if="item.type === 'select'"
            v-model="searchForm[item.prop]"
            :placeholder="item.placeholder || '请选择' + item.label"
            clearable
            style="width: 100%;"
          >
            <el-option
              v-for="option in item.options"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            ></el-option>
          </el-select>

          <!-- 日期选择器 -->
          <el-date-picker
            v-else-if="item.type === 'date'"
            v-model="searchForm[item.prop]"
            type="date"
            :placeholder="item.placeholder || '选择日期'"
            clearable
            style="width: 100%;"
            value-format="yyyy-MM-dd"
          ></el-date-picker>

          <!-- 日期范围选择器 -->
          <el-date-picker
            v-else-if="item.type === 'daterange'"
            v-model="searchForm[item.prop]"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            clearable
            style="width: 100%;"
            value-format="yyyy-MM-dd"
            :picker-options="item.pickerOptions"
          ></el-date-picker>
        </el-form-item>

        <!-- 查询和重置按钮 -->
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 工具栏 -->
    <div class="table-toolbar">
      <div class="toolbar-left">
        <slot name="toolbarLeft"></slot>
      </div>
      <div class="toolbar-right">
        <slot name="toolbarRight"></slot>
      </div>
    </div>

    <!-- 表格区域 -->
    <div class="table-container">
      <el-table
        ref="tableRef"
        v-loading="loading"
        :data="tableData"
        border
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <!-- 多选列 -->
        <el-table-column
          v-if="showSelection"
          type="selection"
          width="55"
        ></el-table-column>

        <!-- 序号列 -->
        <el-table-column
          v-if="showIndex"
          type="index"
          label="序号"
          width="60"
        ></el-table-column>

        <!-- 数据列 -->
        <template v-for="(column, index) in columns">
          <el-table-column
            v-if="column.slotName"
            :key="index"
            :prop="column.prop"
            :label="column.label"
            :width="column.width"
            :min-width="column.minWidth"
            :sortable="column.sortable"
            :fixed="column.fixed"
          >
            <template slot-scope="scope">
              <slot
                :name="column.slotName"
                :row="scope.row"
                :index="scope.$index"
              ></slot>
            </template>
          </el-table-column>
          <el-table-column
            v-else
            :key="index"
            :prop="column.prop"
            :label="column.label"
            :width="column.width"
            :min-width="column.minWidth"
            :sortable="column.sortable"
            :fixed="column.fixed"
          ></el-table-column>
        </template>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          :current-page="pagination.pageNum"
          :page-sizes="[10, 20, 30, 50]"
          :page-size="pagination.pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        >
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SpaceTablePage",
  props: {
    // 数据请求函数
    dataRequestFunc: {
      type: Function,
      required: true
    },
    // 列配置
    columns: {
      type: Array,
      required: true
    },
    // 查询表单数据
    searchForm: {
      type: Object,
      default: () => ({})
    },
    // 查询表单配置
    searchFormConfig: {
      type: Array,
      default: () => []
    },
    // 是否显示多选框
    showSelection: {
      type: Boolean,
      default: false
    },
    // 是否显示序号列
    showIndex: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      // 表格数据
      tableData: [],
      // 加载状态
      loading: false,
      // 分页配置
      pagination: {
        pageNum: 1,
        pageSize: 10
      },
      // 总记录数
      total: 0,
      // 选中的行数据
      selectedRows: []
    };
  },
  created() {
    this.fetchData();
  },
  methods: {
    // 获取数据
    async fetchData() {
      if (!this.dataRequestFunc) {
        console.warn("未配置数据请求方法");
        return;
      }

      this.loading = true;
      try {
        const params = {
          ...this.searchForm,
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize
        };
        const res = await this.dataRequestFunc(params);
        if (res && typeof res === "object") {
          this.tableData = res.list || [];
          this.total = res.total || 0;
        } else {
          console.error("返回数据格式不正确", res);
          this.tableData = [];
          this.total = 0;
        }
      } catch (error) {
        console.error("获取数据失败", error);
        this.$message.error("获取数据失败");
        this.tableData = [];
        this.total = 0;
      } finally {
        this.loading = false;
      }
    },
    // 处理查询
    handleSearch() {
      this.pagination.pageNum = 1;
      this.fetchData();
      this.$emit("search", this.searchForm);
    },
    // 处理重置
    handleReset() {
      if (this.$refs.searchFormRef) {
        this.$refs.searchFormRef.resetFields();
      }
      this.pagination.pageNum = 1;
      this.fetchData();
      this.$emit("reset");
    },
    // 处理多选变化
    handleSelectionChange(selection) {
      this.selectedRows = selection;
      this.$emit("selection-change", selection);
    },
    // 处理页码变化
    handleCurrentChange(pageNum) {
      this.pagination.pageNum = pageNum;
      this.fetchData();
    },
    // 处理每页数量变化
    handleSizeChange(pageSize) {
      this.pagination.pageSize = pageSize;
      this.pagination.pageNum = 1;
      this.fetchData();
    },
    // 刷新表格数据
    refresh() {
      this.fetchData();
    },
    // 重置并刷新
    resetAndRefresh() {
      this.handleReset();
    }
  }
};
</script>

<style lang="scss" scoped>
.space-table-page {
  .query-form {
    padding: 15px;
    margin-bottom: 15px;
    background-color: #fff;
    border-radius: 4px;
  }

  .table-toolbar {
    margin-bottom: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .toolbar-left {
      .el-button {
        margin-right: 10px;
      }
    }
  }

  .table-container {
    background-color: #fff;
    padding: 15px;
    border-radius: 4px;

    .pagination-container {
      margin-top: 15px;
      text-align: right;
    }
  }
}
</style>
