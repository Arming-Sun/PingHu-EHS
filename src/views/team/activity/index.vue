<template>
  <page-card :title="$route.meta.title" border>
    <space-table-page
      ref="tableRef"
      :columns="columns"
      :action="getList"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :loading="loading"
      @filter-method="filterMethod"
      @sort-method="sortMethod"
    >
      <!-- 搜索栏 -->
      <template #search>
        <el-form-item label="活动主题">
          <el-input
            v-model="searchForm.title"
            placeholder="请输入活动主题"
            clearable
          />
        </el-form-item>
        <el-form-item label="活动时间">
          <el-date-picker
            v-model="searchForm.activityTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          />
        </el-form-item>
        <el-form-item label="参加人员">
          <el-input
            v-model="searchForm.participant"
            placeholder="请输入参加人员姓名"
            clearable
          />
        </el-form-item>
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
              <el-button type="text" @click="handleView(scope.row)"
                >查看</el-button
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

    <!-- 新增/编辑弹窗 -->
    <activity-dialog
      ref="activityDialog"
      :visible.sync="dialogVisible"
      :title="dialogTitle"
      :form="editForm"
      @success="handleSuccess"
      @close="handleDialogClose"
    />

    <!-- 查看弹窗 -->
    <activity-detail-dialog
      ref="activityDetailDialog"
      :visible.sync="detailVisible"
      :form="detailForm"
      @close="handleDetailClose"
    />
  </page-card>
</template>

<script>
export default {
  name: "TeamActivity",
  components: {
    ActivityDialog: () => import("./components/ActivityDialog.vue"),
    ActivityDetailDialog: () => import("./components/ActivityDetailDialog.vue")
  },
  data() {
    return {
      loading: false,
      // 查询参数
      searchForm: {
        title: "",
        activityTime: [],
        participant: ""
      },
      // 表格数据
      tableData: [],
      // 分页参数
      pageProps: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      // 搜索栏配置
      searchProps: {
        resetBtn: true,
        resetText: "重置",
        queryBtn: true,
        queryText: "查询",
        addBtn: true,
        addText: "新增活动",
        filterBtn: true,
        handleReset: this.handleReset,
        handleAdd: this.handleAdd,
        handleQuery: this.handleQuery
      },
      // 弹窗控制
      dialogVisible: false,
      detailVisible: false,
      dialogTitle: "",
      // 表单数据
      editForm: {},
      detailForm: {}
    };
  },
  computed: {
    columns() {
      return [
        {
          prop: "title",
          label: "活动主题",
          sortable: true,
          sortProps: {
            prop: "title"
          },
          attrs: {
            minWidth: 150
          }
        },
        {
          prop: "activityTime",
          label: "活动时间",
          sortable: true,
          sortProps: {
            prop: "activityTime"
          },
          attrs: {
            minWidth: 120,
            align: "center"
          }
        },
        {
          prop: "location",
          label: "活动地点",
          attrs: {
            minWidth: 120
          }
        },
        {
          prop: "participants",
          label: "参加人员",
          attrs: {
            minWidth: 150
          }
        },
        {
          prop: "record",
          label: "活动记录",
          attrs: {
            minWidth: 200
          }
        }
      ];
    }
  },
  methods: {
    // 获取操作按钮配置
    getOperationButtons(row) {
      return [
        {
          label: "查看",
          type: "text",
          onClick: () => this.handleView(row)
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

    // 获取列表数据
    async getList() {
      this.loading = true;
      try {
        // 模拟数据
        const allData = [
          {
            id: 1,
            title: "团建活动",
            activityTime: "2024-03-20",
            location: "公司会议室",
            participants: "张三、李四、王五",
            activityType: "团建活动",
            status: "已结束",
            record:
              "开展了团队建设活动，增进了团队成员之间的了解和信任，提高了团队凝聚力。\n1. 进行了团队破冰游戏\n2. 开展了团队协作训练\n3. 进行了经验分享和总结",
            photos: [
              "https://example.com/photo1.jpg",
              "https://example.com/photo2.jpg",
              "https://example.com/photo3.jpg"
            ]
          },
          {
            id: 2,
            title: "安全培训",
            activityTime: "2024-03-15",
            location: "培训室",
            participants: "张三、李四、王五、赵六",
            activityType: "安全培训",
            status: "已结束",
            record:
              "组织开展了安全生产培训活动，提高了员工的安全意识。\n1. 学习了安全生产规程\n2. 进行了应急演练\n3. 开展了安全知识问答",
            photos: [
              "https://example.com/safety1.jpg",
              "https://example.com/safety2.jpg"
            ]
          }
        ];

        // 根据搜索条件过滤数据
        let filteredData = allData.filter(item => {
          // 活动主题匹配
          if (
            this.searchForm.title &&
            !item.title.includes(this.searchForm.title)
          ) {
            return false;
          }

          // 活动时间范围匹配
          if (
            this.searchForm.activityTime &&
            this.searchForm.activityTime.length === 2
          ) {
            const [startDate, endDate] = this.searchForm.activityTime;
            const itemDate = new Date(item.activityTime);
            if (
              itemDate < new Date(startDate) ||
              itemDate > new Date(endDate)
            ) {
              return false;
            }
          }

          // 参加人员匹配
          if (
            this.searchForm.participant &&
            !item.participants.includes(this.searchForm.participant)
          ) {
            return false;
          }

          return true;
        });

        this.tableData = filteredData;
        this.pageProps.total = filteredData.length;
      } finally {
        this.loading = false;
      }
    },

    // 新增
    handleAdd() {
      this.dialogTitle = "新增班组活动";
      this.editForm = {};
      this.dialogVisible = true;
      // 确保查看弹窗关闭
      this.detailVisible = false;
    },

    // 编辑
    handleEdit(row) {
      this.dialogTitle = "编辑班组活动";
      this.editForm = { ...row };
      this.dialogVisible = true;
      // 确保查看弹窗关闭
      this.detailVisible = false;
    },

    // 查看
    handleView(row) {
      this.detailForm = { ...row };
      this.detailVisible = true;
      // 确保编辑弹窗关闭
      this.dialogVisible = false;
    },

    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该活动?", "提示", {
        type: "warning"
      })
        .then(() => {
          // 调用删除接口
          this.$message.success("删除成功");
          this.getList();
        })
        .catch(() => {});
    },

    // 新增/编辑成功回调
    handleSuccess() {
      this.dialogVisible = false;
      this.editForm = {};
      this.getList();
    },

    // 编辑弹窗关闭回调
    handleDialogClose() {
      this.editForm = {};
      this.dialogVisible = false;
    },

    // 查看弹窗关闭回调
    handleDetailClose() {
      this.detailForm = {};
      this.detailVisible = false;
    },

    // 查询
    handleQuery() {
      this.pageProps.currentPage = 1;
      this.getList();
    },

    // 重置
    handleReset() {
      this.searchForm = {
        title: "",
        activityTime: [],
        participant: ""
      };
      this.pageProps.currentPage = 1;
      this.getList();
    },

    // 数据筛选
    filterMethod(val) {
      console.log("filterMethod:", val);
      this.getList();
    },

    // 数据排序
    sortMethod(val) {
      console.log("sortMethod:", val);
      this.getList();
    }
  }
};
</script>

<style lang="scss" scoped>
::v-deep {
  .el-form-item {
    margin-bottom: 0;
  }
}
</style>
