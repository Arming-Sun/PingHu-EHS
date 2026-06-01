<template>
  <page-card :title="$route.meta.title" border class="special-course">
    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-props="searchProps"
      :page-props="pageProps"
      :selected="selectedRows"
      @selection-change="handleSelectionChange"
    >
      <template #search>
        <el-input
          v-model="searchForm.courseName"
          class="search-input"
          placeholder="课程名称"
          @keyup.enter.native="handleSearch"
        >
          <em
            slot="suffix"
            class="el-input__icon el-icon-search"
            @click="handleSearch"
          ></em>
        </el-input>

        <el-select
          v-model="searchForm.trainingTarget"
          placeholder="培训对象"
          clearable
          style="width: 140px; margin-right: 10px;"
        >
          <el-option label="新员工" value="新员工" />
          <el-option label="转岗" value="转岗" />
          <el-option label="复岗" value="复岗" />
        </el-select>

        <el-date-picker
          v-model="searchForm.createDate"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          style="width: 240px; margin-right: 10px;"
        />

        <el-button @click="handleReset">重置</el-button>
      </template>

      <template #searchBtns>
        <el-button type="primary" icon="el-icon-plus" @click="handleCreate">
          + 创建专项课程
        </el-button>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="180" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleDetail(scope.row)">
              详情
            </el-button>
            <el-button type="text" @click="handleEdit(scope.row)">
              编辑
            </el-button>
            <el-button type="text" @click="handleDelete(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
export default {
  name: "SpecialCourse",
  data() {
    return {
      // 表格加载状态
      tableLoading: false,
      // 搜索表单
      searchForm: {
        courseName: "",
        trainingTarget: "",
        createDate: []
      },
      // 表格数据
      tableData: [],
      // 分页配置
      pageProps: {
        total: 0,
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
      // 选中的行数据
      selectedRows: []
    };
  },
  computed: {
    // 表格列配置
    tableProps() {
      return [
        {
          prop: "trainingTarget",
          label: "培训对象",
          attrs: { minWidth: 100 }
        },
        {
          prop: "trainingType",
          label: "课程类型",
          attrs: { minWidth: 120 }
        },
        {
          prop: "courseName",
          label: "课程名称",
          attrs: { minWidth: 180 }
        },
        {
          prop: "creator",
          label: "创建人",
          attrs: { minWidth: 100 }
        },
        {
          prop: "createTime",
          label: "创建时间",
          attrs: { minWidth: 160 }
        },
        {
          prop: "updateTime",
          label: "最近变更时间",
          attrs: { minWidth: 160 }
        }
      ];
    }
  },
  created() {
    this.initData();
  },
  methods: {
    /**
     * 初始化数据
     */
    initData() {
      this.handleSearch();
    },
    /**
     * 搜索
     */
    handleSearch() {
      this.tableLoading = true;
      // TODO: 调用API获取数据
      // 模拟API调用
      setTimeout(() => {
        // Mock数据
        this.tableData = [
          {
            id: 1,
            trainingTarget: "新员工",
            trainingType: "岗位技术",
            courseName: "新员工岗位技术入门培训",
            creator: "张三",
            createTime: "2024-01-15 10:30:00",
            updateTime: "2024-01-15 10:30:00"
          },
          {
            id: 2,
            trainingTarget: "转岗",
            trainingType: "法律法规",
            courseName: "转岗安全生产法律法规培训",
            creator: "李四",
            createTime: "2024-01-16 14:20:00",
            updateTime: "2024-01-16 15:30:00"
          },
          {
            id: 3,
            trainingTarget: "复岗",
            trainingType: "岗位技术",
            courseName: "复岗安全技能 refresher 课程",
            creator: "王五",
            createTime: "2024-01-17 09:00:00",
            updateTime: "2024-01-17 09:00:00"
          }
        ];
        this.pageProps.total = this.tableData.length;
        this.tableLoading = false;
      }, 300);
    },
    /**
     * 重置搜索
     */
    handleReset() {
      this.searchForm = {
        courseName: "",
        trainingTarget: "",
        createDate: []
      };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 创建专项课程
     */
    handleCreate() {
      this.$router.push({
        path: "/education-training/special-course/create"
      });
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      this.$message.info(`查看详情：${row.courseName}`);
      // TODO: 打开详情弹窗或跳转详情页
    },
    /**
     * 编辑
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      this.$message.info(`编辑：${row.courseName}`);
      // TODO: 跳转编辑页面
      this.$router.push({
        path: "/education-training/special-course/create",
        query: { id: row.id, mode: "edit" }
      });
    },
    /**
     * 删除
     * @param {Object} row - 行数据
     */
    handleDelete(row) {
      this.$confirm("确认删除该专项课程吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          // TODO: 调用删除API
          const index = this.tableData.findIndex(item => item.id === row.id);
          if (index > -1) {
            this.tableData.splice(index, 1);
            this.pageProps.total = this.tableData.length;
          }
          this.$message.success("删除成功");
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    },
    /**
     * 处理多选变化
     * @param {Array} selection - 选中的行数据
     */
    handleSelectionChange(selection) {
      this.selectedRows = selection;
    }
  }
};
</script>

<style lang="scss" scoped>
.special-course {
  height: 100%;
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }
  }
}

.search-input {
  width: 200px;
  margin-right: 10px;
}
</style>
