<template>
  <page-card :title="$route.meta.title" border>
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
            placeholder="用户名/姓名/手机号"
            @keyup.enter.native="searchRes"
          >
            <em
              slot="suffix"
              class="el-input__icon el-icon-search"
              @click="searchRes"
            ></em>
          </el-input>
          <el-date-picker
            v-model="searchForm.dateRange"
            class="date-picker"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
            @change="searchRes"
          />
        </div>
      </template>
      <template #searchBtns>
        <el-button
          type="primary"
          icon="el-icon-plus"
          class="addbtn"
          @click="addItem"
        >
          新增用户
        </el-button>
      </template>
      <template #status="{ row }">
        <el-tag :type="row.status === 1 ? 'success' : 'info'">
          {{ row.status === 1 ? "启用" : "禁用" }}
        </el-tag>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="260" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="viewDetail(scope.row)">
              抽屉详情
            </el-button>
            <el-button type="text" @click="detailItem(scope.row)">
              页面详情
            </el-button>
            <el-button type="text" @click="resetPassword(scope.row)">
              弹窗确认
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <!-- 用户详情抽屉 -->
    <user-detail-drawer ref="userDetailDrawer" />
  </page-card>
</template>
<script>
import UserDetailDrawer from "./components/UserDetailDrawer.vue";

export default {
  components: {
    UserDetailDrawer
  },
  data() {
    return {
      searchForm: {
        searchKey: "",
        status: "", // 1-启用，0-禁用
        dateRange: []
      },
      // 分页参数
      pageProps: {
        pageSize: 10,
        currentPage: 1,
        total: 10,
        totalPage: 1
      },
      // 搜索栏配置
      searchProps: {
        resetBtn: true, // 是否显示重置按钮
        queryBtn: false, // 是否显示搜索按钮
        addBtn: false, // 是否显示新增按钮
        filterBtn: true, // 是否显示 控制列显示 按钮
        handleReset: this.reset
      },
      tableData: [
        {
          id: 1,
          username: "admin",
          name: "管理员",
          phone: "13800138000",
          email: "admin@example.com",
          department: "技术部",
          position: "系统管理员",
          status: 1,
          createTime: "2024-03-20 10:00:00",
          planStatus: 1
        },
        {
          id: 2,
          username: "zhangsan",
          name: "张三",
          phone: "13800138001",
          email: "zhangsan@example.com",
          department: "市场部",
          position: "市场经理",
          status: 1,
          createTime: "2024-03-20 10:01:00",
          planStatus: 2
        },
        {
          id: 3,
          username: "lisi",
          name: "李四",
          phone: "13800138002",
          email: "lisi@example.com",
          department: "销售部",
          position: "销售总监",
          status: 1,
          createTime: "2024-03-20 10:02:00",
          planStatus: 1
        },
        {
          id: 4,
          username: "wangwu",
          name: "王五",
          phone: "13800138003",
          email: "wangwu@example.com",
          department: "人事部",
          position: "HR主管",
          status: 1,
          createTime: "2024-03-20 10:03:00",
          planStatus: 2
        },
        {
          id: 5,
          username: "zhaoliu",
          name: "赵六",
          phone: "13800138004",
          email: "zhaoliu@example.com",
          department: "财务部",
          position: "财务经理",
          status: 0,
          createTime: "2024-03-20 10:04:00",
          planStatus: 1
        },
        {
          id: 6,
          username: "qianqi",
          name: "钱七",
          phone: "13800138005",
          email: "qianqi@example.com",
          department: "技术部",
          position: "前端开发",
          status: 1,
          createTime: "2024-03-20 10:05:00",
          planStatus: 2
        },
        {
          id: 7,
          username: "sunba",
          name: "孙八",
          phone: "13800138006",
          email: "sunba@example.com",
          department: "技术部",
          position: "后端开发",
          status: 1,
          createTime: "2024-03-20 10:06:00",
          planStatus: 1
        },
        {
          id: 8,
          username: "zhoujiu",
          name: "周九",
          phone: "13800138007",
          email: "zhoujiu@example.com",
          department: "产品部",
          position: "产品经理",
          status: 0,
          createTime: "2024-03-20 10:07:00",
          planStatus: 2
        },
        {
          id: 9,
          username: "wushi",
          name: "吴十",
          phone: "13800138008",
          email: "wushi@example.com",
          department: "设计部",
          position: "UI设计师",
          status: 1,
          createTime: "2024-03-20 10:08:00",
          planStatus: 1
        },
        {
          id: 10,
          username: "zhengshi",
          name: "郑十一",
          phone: "13800138009",
          email: "zhengshi@example.com",
          department: "运营部",
          position: "运营专员",
          status: 1,
          createTime: "2024-03-20 10:09:00",
          planStatus: 2
        }
      ],
      tableProps: [
        {
          prop: "username",
          label: "用户名",
          invisible: false,
          attrs: {
            minWidth: "120"
          }
        },
        {
          prop: "name",
          label: "姓名",
          invisible: false,
          attrs: {
            minWidth: "100"
          }
        },
        {
          prop: "phone",
          label: "手机号",
          invisible: false,
          attrs: {
            minWidth: "120"
          }
        },
        {
          prop: "email",
          label: "邮箱",
          invisible: false,
          attrs: {
            minWidth: "180"
          }
        },
        {
          prop: "department",
          label: "部门",
          invisible: false,
          attrs: {
            minWidth: "120"
          }
        },
        {
          prop: "planStatus",
          label: "计划状态",
          invisible: false,
          filtertable: true,
          dict: [
            { label: "未开始", value: 1 },
            { label: "进行中", value: 2 },
            { label: "已结束", value: 3 }
          ],
          attrs: {
            minWidth: "120"
          },
          formatter(row) {
            return row.planStatus === 1
              ? "未开始"
              : row.planStatus === 2
              ? "进行中"
              : "已结束";
          }
        },
        {
          prop: "position",
          label: "职位",
          invisible: false,
          attrs: {
            minWidth: "120"
          }
        },
        {
          prop: "status",
          label: "状态",
          invisible: false,
          slot: true,
          attrs: {
            minWidth: "80"
          }
        },
        {
          prop: "createTime",
          label: "创建时间",
          invisible: false,
          attrs: {
            minWidth: "160"
          }
        }
      ],
      tableLoading: false
    };
  },
  methods: {
    search() {
      this.tableLoading = true;
      // 模拟API请求延迟
      setTimeout(() => {
        this.tableLoading = false;
      }, 500);
    },
    searchRes() {
      this.pageProps.currentPage = 1;
      this.search();
    },
    reset() {
      this.searchForm = {
        searchKey: "",
        status: ""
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
    addItem() {
      this.$router.push({
        path: "/demo/table/create"
      });
    },
    detailItem(row) {
      this.$router.push({
        path: "/demo/table/detail",
        query: { id: row.id }
      });
    },
    resetPassword(row) {
      this.$confirm("此操作将永久删除该文件, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.$message({
            type: "success",
            message: "删除成功!"
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    toggleStatus(row) {
      const action = row.status === 1 ? "禁用" : "启用";
      this.$message.success(`点击了${action}按钮，用户ID：${row.id}`);
    },
    viewDetail(row) {
      this.$router.push({
        path: "/demo/table/detail",
        query: { id: row.id }
      });
    }
  }
};
</script>
<style lang="scss" scoped>
.search-input {
  width: 200px;
}
</style>
