<template>
  <div class="space-table">
    <el-table
      ref="table"
      v-loading="loading"
      :data="data"
      border
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <!-- 多选列 -->
      <el-table-column
        v-if="selection"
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
          v-if="column.slot"
          :key="index"
          :prop="column.prop"
          :label="column.label"
          :width="column.width"
          :min-width="column.minWidth"
          :sortable="column.sortable"
        >
          <template slot-scope="scope">
            <slot :name="column.prop" :row="scope.row"></slot>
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
          :formatter="column.formatter"
        ></el-table-column>
      </template>

      <!-- 操作列 -->
      <el-table-column
        v-if="operateBtns && operateBtns.length > 0"
        label="操作"
        width="180"
        fixed="right"
      >
        <template slot-scope="scope">
          <template v-for="(btn, index) in rowBtns">
            <el-button
              v-if="!btn.show || btn.show(scope.row)"
              :key="index"
              :type="btn.type || 'text'"
              size="small"
              @click="handleRowBtnClick(btn.code, scope.row, scope.$index)"
            >
              {{ btn.label }}
            </el-button>
          </template>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div v-if="pagination" class="pagination-container">
      <el-pagination
        :current-page="currentPage"
        :page-sizes="pageSizes"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
export default {
  name: "SpaceTable",
  props: {
    // 表格数据
    data: {
      type: Array,
      required: true
    },
    // 表格列配置
    columns: {
      type: Array,
      required: true
    },
    // 加载状态
    loading: {
      type: Boolean,
      default: false
    },
    // 是否显示多选框
    selection: {
      type: Boolean,
      default: false
    },
    // 是否显示序号列
    showIndex: {
      type: Boolean,
      default: false
    },
    // 操作按钮配置
    operateBtns: {
      type: Array,
      default: () => []
    },
    // 是否显示分页
    pagination: {
      type: Boolean,
      default: true
    },
    // 当前页码
    currentPage: {
      type: Number,
      default: 1
    },
    // 每页大小
    pageSize: {
      type: Number,
      default: 10
    },
    // 分页大小选项
    pageSizes: {
      type: Array,
      default: () => [10, 20, 30, 50]
    },
    // 总记录数
    total: {
      type: Number,
      default: 0
    }
  },
  computed: {
    // 行内按钮
    rowBtns() {
      return this.operateBtns.filter(btn => btn.position === "row");
    }
  },
  methods: {
    // 处理多选变化
    handleSelectionChange(selection) {
      this.$emit("selection-change", selection);
    },
    // 处理行内按钮点击
    handleRowBtnClick(code, row, index) {
      this.$emit(code, row, index);
    },
    // 处理页码变化
    handleCurrentChange(currentPage) {
      this.$emit("current-change", currentPage);
    },
    // 处理每页数量变化
    handleSizeChange(pageSize) {
      this.$emit("size-change", pageSize);
    }
  }
};
</script>

<style lang="scss" scoped>
.space-table {
  .pagination-container {
    margin-top: 15px;
    text-align: right;
  }
}
</style>
