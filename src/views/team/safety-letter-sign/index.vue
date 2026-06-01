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
        <el-form-item label="责任书编号">
          <el-input
            v-model="searchForm.code"
            placeholder="请输入责任书编号"
            clearable
          />
        </el-form-item>
        <el-form-item label="姓名">
          <el-input
            v-model="searchForm.name"
            placeholder="请输入姓名"
            clearable
          />
        </el-form-item>
        <el-form-item label="部门">
          <el-input
            v-model="searchForm.department"
            placeholder="请输入部门"
            clearable
          />
        </el-form-item>
        <el-form-item label="岗位">
          <el-input
            v-model="searchForm.position"
            placeholder="请输入岗位"
            clearable
          />
        </el-form-item>
        <el-form-item label="签署时间">
          <el-date-picker
            v-model="searchForm.signTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="searchForm.status"
            placeholder="请选择状态"
            clearable
          >
            <el-option label="已签署" value="signed" />
            <el-option label="未签署" value="unsigned" />
          </el-select>
        </el-form-item>
      </template>

      <!-- 工具栏 -->
      <template #toolbar>
        <el-button type="primary" @click="handleAdd">新增签名</el-button>
      </template>

      <!-- 状态列 -->
      <template #status="{ row }">
        <el-tag :type="row.status === 'signed' ? 'success' : 'warning'">
          {{ row.status === "signed" ? "已签署" : "未签署" }}
        </el-tag>
      </template>

      <!-- 操作列 -->
      <template #columnAfter>
        <el-table-column label="操作" width="180" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleView(scope.row)">
              查看
            </el-button>
            <el-button
              v-if="scope.row.status === 'unsigned'"
              type="text"
              size="small"
              @click="handleSign(scope.row)"
            >
              签名
            </el-button>
            <el-button
              type="text"
              size="small"
              @click="handleDelete(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <!-- 查看弹窗 -->
    <space-dialog
      title="查看安全责任书"
      :visible.sync="viewDialogVisible"
      width="800px"
      :show-footer="false"
      custom-class="safety-letter-detail-dialog"
    >
      <el-table
        :data="[
          {
            label: '责任书编号',
            value: viewData.code
          },
          {
            label: '姓名',
            value: viewData.name
          },
          {
            label: '部门名称',
            value: viewData.departmentName
          },
          {
            label: '部门领导',
            value: viewData.departmentLeader
          },
          {
            label: '岗位名称',
            value: viewData.positionName
          },
          {
            label: '岗位序号',
            value: viewData.positionNo
          },
          {
            label: '责任人',
            value: viewData.responsible
          },
          {
            label: '签署时间',
            value: viewData.signDate
          },
          {
            label: '状态',
            value: viewData.status,
            type: 'status'
          }
        ]"
        border
        size="small"
        class="detail-table"
        :show-header="false"
      >
        <el-table-column prop="label" width="120">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">{{ scope.row.label }}：</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="value">
          <template slot-scope="scope">
            <template v-if="scope.row.type === 'status'">
              <el-tag
                :type="scope.row.value === 'signed' ? 'success' : 'warning'"
              >
                {{ scope.row.value === "signed" ? "已签署" : "未签署" }}
              </el-tag>
            </template>
            <template v-else>
              {{ scope.row.value || "--" }}
            </template>
          </template>
        </el-table-column>
      </el-table>

      <div class="content-section">
        <div class="section-title">责任内容</div>
        <div class="content-wrapper">
          <pre class="content">{{ viewData.content }}</pre>
        </div>
      </div>

      <div class="content-section">
        <div class="section-title">工作要求</div>
        <div class="content-wrapper">
          <pre class="content">{{ viewData.requirements }}</pre>
        </div>
      </div>
    </space-dialog>
  </page-card>
</template>

<script>
export default {
  name: "SafetyLetterSign",
  components: {
    ButtonSet: () => import("@/components/buttonSet")
  },
  data() {
    return {
      loading: false,
      // 表格数据
      tableData: [],
      // 搜索表单
      searchForm: {
        code: "",
        name: "",
        department: "",
        position: "",
        signTime: "",
        status: ""
      },
      // 搜索配置
      searchProps: {
        labelWidth: "80px",
        resetBtn: true,
        resetText: "重置",
        queryBtn: true,
        queryText: "查询",
        addBtn: true,
        addText: "新增签名",
        filterBtn: true,
        handleReset: this.handleReset,
        handleAdd: this.handleAdd,
        handleQuery: this.handleQuery
      },
      // 分页配置
      pageProps: {
        pageSize: 10,
        pageSizes: [10, 20, 50],
        currentPage: 1,
        total: 0,
        layout: "total, sizes, prev, pager, next, jumper"
      },
      // 查看弹窗数据
      viewData: {
        code: "",
        name: "",
        departmentName: "",
        departmentLeader: "",
        positionName: "",
        positionNo: "",
        responsible: "",
        signDate: "",
        status: "",
        content: "",
        requirements: ""
      },
      viewDialogVisible: false,
      // 表格列配置
      columns: [
        {
          prop: "code",
          label: "责任书编号",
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
          label: "姓名",
          filtertable: true,
          dict: [
            { label: "张三", value: "1" },
            { label: "李四", value: "2" },
            { label: "王五", value: "3" },
            { label: "赵六", value: "4" }
          ],
          attrs: {
            minWidth: 100
          }
        },
        {
          prop: "departmentName",
          label: "部门名称",
          filtertable: true,
          dict: [
            { label: "生产部", value: "1" },
            { label: "安全部", value: "2" },
            { label: "质检部", value: "3" },
            { label: "维修部", value: "4" }
          ],
          attrs: {
            minWidth: 120
          }
        },
        {
          prop: "departmentLeader",
          label: "部门领导",
          attrs: {
            minWidth: 100
          }
        },
        {
          prop: "positionName",
          label: "岗位名称",
          filtertable: true,
          dict: [
            { label: "操作工", value: "1" },
            { label: "安全员", value: "2" },
            { label: "质检员", value: "3" },
            { label: "维修工", value: "4" }
          ],
          attrs: {
            minWidth: 120
          }
        },
        {
          prop: "positionNo",
          label: "岗位序号",
          attrs: {
            minWidth: 100
          }
        },
        {
          prop: "responsible",
          label: "责任人",
          attrs: {
            minWidth: 100
          }
        },
        {
          prop: "signDate",
          label: "签署时间",
          sortable: true,
          sortProps: {
            prop: "signDate"
          },
          attrs: {
            minWidth: 120,
            align: "center"
          }
        },
        {
          prop: "status",
          label: "状态",
          type: "enum",
          filtertable: true,
          dict: [
            { label: "已签署", value: "signed" },
            { label: "未签署", value: "unsigned" }
          ],
          slot: true,
          attrs: {
            minWidth: 100,
            align: "center"
          }
        }
      ]
    };
  },
  mounted() {
    // 初始化数据
    this.getList();
  },
  methods: {
    // 获取表格数据
    async getList() {
      this.loading = true;
      try {
        // 模拟获取数据
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockData = {
          total: 8,
          records: [
            {
              id: 1,
              code: "AQZRS202401001",
              name: "张三",
              departmentName: "生产部",
              departmentLeader: "李主任",
              positionName: "操作工",
              positionNo: "CZG001",
              responsible: "王组长",
              signDate: "2024-03-20",
              status: "signed",
              content: `一、安全生产基本责任\n1. 严格遵守国家安全生产法律法规和公司安全管理制度\n2. 认真执行岗位安全操作规程，规范操作，不违章作业`,
              requirements: `一、日常安全管理要求\n1. 每日进行岗位安全检查，认真填写安全检查记录\n2. 定期参加安全培训和考核，确保培训合格率100%`
            },
            {
              id: 2,
              code: "AQZRS202401002",
              name: "李四",
              departmentName: "安全部",
              departmentLeader: "张经理",
              positionName: "安全员",
              positionNo: "AQY001",
              responsible: "赵科长",
              signDate: "2024-03-21",
              status: "signed",
              content: `一、安全管理专项责任\n1. 组织开展安全检查，排查安全隐患，建立隐患台账\n2. 督促整改安全隐患，跟踪整改结果，确保闭环管理`,
              requirements: `一、工作要求\n1. 每周组织一次安全检查，每月进行安全工作总结\n2. 每月组织一次安全培训，每季度组织应急演练`
            },
            {
              id: 3,
              code: "AQZRS202401003",
              name: "王五",
              departmentName: "质检部",
              departmentLeader: "刘经理",
              positionName: "质检员",
              positionNo: "ZJY001",
              responsible: "孙主管",
              signDate: "2024-03-22",
              status: "unsigned",
              content: `一、质量检验责任\n1. 严格执行质量检验标准和规程\n2. 认真做好质量检验记录和统计分析`,
              requirements: `一、工作要求\n1. 每日完成质量检验任务，确保检验准确率\n2. 定期参加技能培训，提高检验水平`
            },
            {
              id: 4,
              code: "AQZRS202401004",
              name: "赵六",
              departmentName: "维修部",
              departmentLeader: "钱经理",
              positionName: "维修工",
              positionNo: "WXG001",
              responsible: "周组长",
              signDate: "2024-03-23",
              status: "signed",
              content: `一、设备维修责任\n1. 按时完成设备维修保养任务\n2. 做好维修记录和技术档案管理`,
              requirements: `一、工作要求\n1. 定期巡检设备，及时发现和处理故障\n2. 做好维修工具和备件管理`
            },
            {
              id: 5,
              code: "AQZRS202401005",
              name: "钱七",
              departmentName: "生产部",
              departmentLeader: "李主任",
              positionName: "操作工",
              positionNo: "CZG002",
              responsible: "王组长",
              signDate: "2024-03-24",
              status: "unsigned",
              content: `一、生产操作责任\n1. 严格执行生产工艺和操作规程\n2. 保持工作场所整洁有序`,
              requirements: `一、工作要求\n1. 做好生产记录，确保产品质量\n2. 定期参加岗位培训和考核`
            },
            {
              id: 6,
              code: "AQZRS202401006",
              name: "孙八",
              departmentName: "安全部",
              departmentLeader: "张经理",
              positionName: "安全员",
              positionNo: "AQY002",
              responsible: "赵科长",
              signDate: "2024-03-25",
              status: "signed",
              content: `一、安全监督责任\n1. 开展安全检查和隐患排查\n2. 督促落实安全整改措施`,
              requirements: `一、工作要求\n1. 每日巡查安全状况，记录隐患\n2. 组织安全培训和演练活动`
            },
            {
              id: 7,
              code: "AQZRS202401007",
              name: "周九",
              departmentName: "质检部",
              departmentLeader: "刘经理",
              positionName: "质检员",
              positionNo: "ZJY002",
              responsible: "孙主管",
              signDate: "2024-03-26",
              status: "signed",
              content: `一、质量控制责任\n1. 执行质量检验标准\n2. 做好质量数据分析`,
              requirements: `一、工作要求\n1. 严格把控产品质量\n2. 及时反馈质量问题`
            },
            {
              id: 8,
              code: "AQZRS202401008",
              name: "吴十",
              departmentName: "维修部",
              departmentLeader: "钱经理",
              positionName: "维修工",
              positionNo: "WXG002",
              responsible: "周组长",
              signDate: "2024-03-27",
              status: "unsigned",
              content: `一、设备维护责任\n1. 执行设备维护保养计划\n2. 处理设备故障和报修`,
              requirements: `一、工作要求\n1. 保证设备正常运行\n2. 做好维修保养记录`
            }
          ]
        };
        this.formatterResdata(mockData);
      } catch (error) {
        console.error(error);
        this.$message.error("获取数据失败");
      } finally {
        this.loading = false;
      }
    },
    // 筛选方法
    filterMethod(filters) {
      this.pageProps.currentPage = 1;
      this.getList();
    },
    // 排序方法
    sortMethod(sort) {
      this.pageProps.currentPage = 1;
      this.getList();
    },
    // 新增签名
    handleAdd() {
      this.$router.push({
        name: "SafetyLetterSign"
      });
    },
    // 重置搜索
    handleReset() {
      this.searchForm = {
        code: "",
        name: "",
        department: "",
        position: "",
        signTime: "",
        status: ""
      };
      this.handleQuery();
    },
    // 搜索
    handleQuery() {
      this.pageProps.currentPage = 1;
      this.getList();
    },
    // 查看详情
    handleView(row) {
      this.viewData = { ...row };
      this.viewDialogVisible = true;
    },
    // 签名
    handleSign(row) {
      this.$router.push({
        name: "SafetyLetterSign",
        query: { id: row.id }
      });
    },
    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该安全责任书？", "提示", {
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
    // 格式化响应数据
    formatterResdata(res) {
      const { records, total } = res;
      this.tableData = records;
      this.pageProps.total = total;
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

.safety-letter-detail-dialog {
  .detail-table {
    margin-bottom: 20px;
    ::v-deep {
      .el-table__header-wrapper {
        display: none;
      }
      .el-table__body {
        width: 100% !important;
      }
      .el-table__row {
        background-color: #fff;
      }
      .el-table__cell {
        padding: 12px;
        &:first-child {
          background-color: #f5f7fa;
          color: #606266;
          font-weight: normal;
        }
      }
    }
  }

  .content-section {
    margin-top: 20px;
    .section-title {
      font-size: 16px;
      font-weight: 500;
      color: #303133;
      margin-bottom: 16px;
      padding-left: 10px;
      border-left: 4px solid #409eff;
    }
  }

  .content-wrapper {
    padding: 16px;
    background: #f5f7fa;
    border-radius: 4px;

    .content {
      line-height: 1.8;
      margin: 0;
      white-space: pre-wrap;
      word-wrap: break-word;
      font-family: inherit;
      color: #606266;
    }
  }
}
</style>
