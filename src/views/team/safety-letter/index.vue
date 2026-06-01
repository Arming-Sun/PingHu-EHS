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
      @filter-method="filterMethod"
      @sort-method="sortMethod"
    >
      <!-- 搜索栏 -->
      <template #search>
        <el-form-item label="模板编号">
          <el-input
            v-model="searchForm.code"
            placeholder="请输入模板编号"
            clearable
          />
        </el-form-item>
        <el-form-item label="模板名称">
          <el-input
            v-model="searchForm.name"
            placeholder="请输入模板名称"
            clearable
          />
        </el-form-item>
        <el-form-item label="创建时间">
          <el-date-picker
            v-model="searchForm.createTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          />
        </el-form-item>
      </template>

      <!-- 状态列 -->
      <template #status="{ row }">
        <el-tag :type="row.status === 1 ? 'success' : 'info'">
          {{ row.status === 1 ? "启用" : "停用" }}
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

    <!-- 新增/编辑模板弹窗 -->
    <template-edit-dialog
      v-if="editDialogVisible"
      :visible.sync="editDialogVisible"
      :template-data="currentTemplate"
      @success="handleSuccess"
    />

    <!-- 查看详情弹窗 -->
    <view-dialog
      v-if="viewDialogVisible"
      :visible.sync="viewDialogVisible"
      :template-data="currentTemplate"
    />
  </page-card>
</template>

<script>
export default {
  name: "SafetyLetter",
  components: {
    TemplateEditDialog: () => import("./components/TemplateEditDialog.vue"),
    ViewDialog: () => import("./components/ViewDialog.vue")
  },
  data() {
    return {
      loading: false,
      editDialogVisible: false,
      viewDialogVisible: false,
      currentTemplate: null,
      // 查询表单
      searchForm: {
        code: "",
        name: "",
        createTime: []
      },
      // 表格数据
      tableData: [],
      // 搜索栏配置
      searchProps: {
        resetBtn: true,
        resetText: "重置",
        queryBtn: true,
        queryText: "查询",
        addBtn: true,
        addText: "新增模板",
        filterBtn: true,
        handleReset: this.handleReset,
        handleAdd: this.handleAdd,
        handleQuery: this.handleQuery
      },
      // 分页配置
      pageProps: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      }
    };
  },
  computed: {
    columns() {
      return [
        {
          prop: "code",
          label: "模板编号",
          sortable: true,
          sortProps: {
            prop: "code"
          },
          attrs: {
            minWidth: 120
          }
        },
        {
          prop: "name",
          label: "模板名称",
          sortable: true,
          sortProps: {
            prop: "name"
          },
          attrs: {
            minWidth: 180
          }
        },
        {
          prop: "status",
          label: "状态",
          type: "enum",
          filtertable: true,
          dict: [
            { label: "启用", value: 1 },
            { label: "停用", value: 0 }
          ],
          slot: true,
          attrs: {
            minWidth: 100,
            align: "center"
          }
        },
        {
          prop: "createTime",
          label: "创建时间",
          sortable: true,
          sortProps: {
            prop: "createTime"
          },
          attrs: {
            minWidth: 160,
            align: "center"
          }
        },
        {
          prop: "updateTime",
          label: "更新时间",
          sortable: true,
          sortProps: {
            prop: "updateTime"
          },
          attrs: {
            minWidth: 160,
            align: "center"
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

    // 获取表格数据
    async getList() {
      this.loading = true;
      try {
        // 模拟数据，实际项目中需要替换为真实的API调用
        const res = {
          data: {
            total: 5,
            records: [
              {
                id: 1,
                code: "AQ202401001",
                name: "一般岗位安全责任书",
                status: 1,
                content: `一、岗位安全职责
1. 严格遵守公司各项安全管理制度和操作规程。
2. 正确佩戴和使用劳动防护用品。
3. 及时发现和报告安全隐患。

二、安全承诺
1. 遵守安全生产法律法规。
2. 服从安全生产管理。
3. 不违章指挥、不违章作业。

三、安全保证
本人已经认真阅读并理解以上内容，承诺严格遵守执行。`,
                createTime: "2024-03-20 10:00:00",
                updateTime: "2024-03-20 10:00:00"
              },
              {
                id: 2,
                code: "AQ202401002",
                name: "特殊岗位安全责任书",
                status: 1,
                content: `一、特殊岗位安全要求
1. 必须持证上岗，严格执行操作规程。
2. 定期参加安全培训和技能考核。
3. 做好岗位交接和设备巡检工作。

二、事故预防措施
1. 定期检查设备安全状况。
2. 发现异常及时报告和处理。
3. 做好安全防护和应急准备。

三、责任追究
违反以上规定造成事故的，将依据相关规定追究责任。`,
                createTime: "2024-03-20 11:00:00",
                updateTime: "2024-03-20 11:00:00"
              },
              {
                id: 3,
                code: "AQ202401003",
                name: "安全生产管理人员责任书",
                status: 1,
                content: `一、管理职责
1. 组织制定部门安全管理制度。
2. 开展安全检查和隐患排查。
3. 组织安全教育培训。

二、工作要求
1. 建立健全安全管理台账。
2. 定期组织安全活动。
3. 及时处理安全问题。`,
                createTime: "2024-03-21 09:00:00",
                updateTime: "2024-03-21 09:00:00"
              },
              {
                id: 4,
                code: "AQ202401004",
                name: "临时工作安全责任书",
                status: 0,
                content: `一、临时工作要求
1. 必须经过安全教育培训。
2. 严格遵守现场安全规定。
3. 正确使用安全防护设施。

二、安全措施
1. 做好个人防护。
2. 遵守操作规程。
3. 及时报告异常情况。`,
                createTime: "2024-03-21 14:00:00",
                updateTime: "2024-03-21 14:00:00"
              },
              {
                id: 5,
                code: "AQ202401005",
                name: "承包商安全责任书",
                status: 1,
                content: `一、安全管理要求
1. 配备专职安全管理人员。
2. 建立健全安全管理制度。
3. 做好施工现场安全防护。

二、安全保证措施
1. 施工人员持证上岗。
2. 定期开展安全检查。
3. 及时整改安全隐患。

三、违约责任
违反安全规定造成事故的，承担相应的经济和法律责任。`,
                createTime: "2024-03-22 10:00:00",
                updateTime: "2024-03-22 10:00:00"
              }
            ]
          }
        };
        this.formatterResdata(res);
      } catch (error) {
        console.error(error);
        this.$message.error("获取数据失败");
        this.tableData = [];
      }
      this.loading = false;
    },

    // 格式化响应数据
    formatterResdata(res) {
      this.pageProps.total = res.data.total;
      this.tableData = res.data.records;
    },

    // 格式化请求参数
    formatterReqdata() {
      const { code, name, createTime } = this.searchForm;
      const data = { code, name };

      if (createTime && createTime.length === 2) {
        data.startTime = createTime[0];
        data.endTime = createTime[1];
      }

      return data;
    },

    // 搜索
    handleQuery() {
      this.pageProps.currentPage = 1;
      this.getList();
    },

    // 重置
    handleReset() {
      this.searchForm = {
        code: "",
        name: "",
        createTime: []
      };
      this.pageProps.currentPage = 1;
      this.getList();
    },

    // 新增
    handleAdd() {
      this.currentTemplate = null;
      this.editDialogVisible = true;
    },

    // 编辑
    handleEdit(row) {
      this.currentTemplate = { ...row };
      this.editDialogVisible = true;
    },

    // 查看
    handleView(row) {
      this.currentTemplate = { ...row };
      this.viewDialogVisible = true;
    },

    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该模板？删除后将无法恢复，是否继续？", "提示", {
        type: "warning"
      })
        .then(async () => {
          try {
            // 模拟删除操作
            await new Promise(resolve => setTimeout(resolve, 500));
            this.$message.success("删除成功");
            this.getList();
          } catch (error) {
            console.error(error);
            this.$message.error("删除失败");
          }
        })
        .catch(() => {});
    },

    // 新增/编辑成功回调
    handleSuccess() {
      this.editDialogVisible = false;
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
::v-deep .el-button + .el-button {
  margin-left: 8px;
}

::v-deep .el-form-item {
  margin-bottom: 0;
}
</style>
