<template>
  <page-card :title="$route.meta.title" border>
    <div class="emergency-duty">
      <!-- 搜索表单 -->
      <el-form
        ref="searchForm"
        :model="searchForm"
        :inline="true"
        class="search-form"
      >
        <el-form-item label="组长姓名">
          <el-input
            v-model="searchForm.leaderName"
            placeholder="请输入组长姓名"
            clearable
            @clear="handleSearch"
          >
          </el-input>
        </el-form-item>
        <el-form-item label="副组长姓名">
          <el-input
            v-model="searchForm.deputyLeaderName"
            placeholder="请输入副组长姓名"
            clearable
            @clear="handleSearch"
          >
          </el-input>
        </el-form-item>
        <el-form-item label="成员姓名">
          <el-input
            v-model="searchForm.memberName"
            placeholder="请输入成员姓名"
            clearable
            @clear="handleSearch"
          >
          </el-input>
        </el-form-item>
        <el-form-item label="职责关键词">
          <el-input
            v-model="searchForm.keyword"
            placeholder="请输入职责关键词"
            clearable
            @clear="handleSearch"
          >
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 表格 -->
      <space-table-page
        ref="tableRef"
        :columns="columns"
        :table-data="tableData"
        :loading="tableLoading"
        :action="loadData"
        :search-props="searchProps"
        :page-props="pagination"
        @filter-method="filterMethod"
        @sort-method="sortMethod"
      >
        <!-- 操作列 -->
        <template #columnAfter>
          <el-table-column label="操作" width="200" fixed="right">
            <template slot-scope="scope">
              <button-set
                :btn-data="getOperationButtons(scope.row)"
                :option="{
                  isHidden: true,
                  showNum: 4,
                  trigger: 'click',
                  placement: 'top'
                }"
              ></button-set>
            </template>
          </el-table-column>
        </template>
      </space-table-page>

      <!-- 新增/编辑弹窗 -->
      <el-dialog
        :title="dialogTitle"
        :visible.sync="dialogVisible"
        width="800px"
        :close-on-click-modal="false"
        @closed="handleDialogClosed"
      >
        <el-form ref="form" :model="form" :rules="rules" label-width="120px">
          <el-form-item label="组长" prop="leader">
            <space-select-person
              v-model="form.leader"
              :multiple="false"
              placeholder="请选择组长"
            >
            </space-select-person>
          </el-form-item>
          <el-form-item label="副组长" prop="deputyLeader">
            <space-select-person
              v-model="form.deputyLeader"
              :multiple="false"
              placeholder="请选择副组长"
            >
            </space-select-person>
          </el-form-item>
          <el-form-item label="成员" prop="members">
            <space-select-person
              v-model="form.members"
              :multiple="true"
              placeholder="请选择成员"
            >
            </space-select-person>
          </el-form-item>
          <el-form-item label="组长职责" prop="leaderDuties">
            <el-input
              v-model="form.leaderDuties"
              type="textarea"
              :rows="4"
              placeholder="请输入组长职责，每条职责占一行"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="成员职责" prop="memberDuties">
            <el-input
              v-model="form.memberDuties"
              type="textarea"
              :rows="4"
              placeholder="请输入成员职责，每条职责占一行"
            >
            </el-input>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">取 消</el-button>
          <el-button type="primary" @click="handleSubmit">确 定</el-button>
        </div>
      </el-dialog>
    </div>
  </page-card>
</template>

<script>
import ButtonSet from "@/components/buttonSet";
export default {
  name: "EmergencyDuty",
  components: {
    ButtonSet
  },
  data() {
    return {
      // 表格加载状态
      tableLoading: false,
      // 表格数据
      tableData: [],
      // 表格列配置
      columns: [
        { prop: "index", label: "序号", width: 60, type: "index" },
        {
          prop: "leader",
          label: "组长",
          minWidth: 120,
          sortable: true,
          sortProps: {
            prop: "leader.name"
          },
          formatter: row => row.leader?.name || "-"
        },
        {
          prop: "deputyLeader",
          label: "副组长",
          minWidth: 120,
          sortable: true,
          sortProps: {
            prop: "deputyLeader.name"
          },
          formatter: row => row.deputyLeader?.name || "-"
        },
        {
          prop: "members",
          label: "成员",
          minWidth: 200,
          formatter: row => {
            if (!row.members?.length) return "-";
            return row.members.map(m => m.name).join("、");
          }
        },
        {
          prop: "leaderDuties",
          label: "组长职责",
          minWidth: 250,
          formatter: row => {
            if (!row.leaderDuties) return "-";
            return row.leaderDuties
              .split("\n")
              .map((duty, index) => `${index + 1}. ${duty}`)
              .join("\n");
          }
        },
        {
          prop: "memberDuties",
          label: "成员职责",
          minWidth: 250,
          formatter: row => {
            if (!row.memberDuties) return "-";
            return row.memberDuties
              .split("\n")
              .map((duty, index) => `${index + 1}. ${duty}`)
              .join("\n");
          }
        }
      ],
      // 分页配置
      pagination: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      // 搜索栏配置
      searchProps: {
        resetBtn: false,
        resetText: "",
        queryBtn: false,
        queryText: "",
        addBtn: true,
        addText: "新增职责",
        filterBtn: true,
        handleReset: this.handleReset,
        handleAdd: this.handleAdd,
        handleQuery: this.handleSearch
      },
      // 弹窗显示状态
      dialogVisible: false,
      // 弹窗标题
      dialogTitle: "新增职责",
      // 表单数据
      form: {
        leader: null,
        deputyLeader: null,
        members: [],
        leaderDuties: "",
        memberDuties: ""
      },
      // 表单校验规则
      rules: {
        leader: [{ required: true, message: "请选择组长", trigger: "change" }],
        deputyLeader: [
          { required: true, message: "请选择副组长", trigger: "change" }
        ],
        members: [{ required: true, message: "请选择成员", trigger: "change" }],
        leaderDuties: [
          { required: true, message: "请输入组长职责", trigger: "blur" }
        ],
        memberDuties: [
          { required: true, message: "请输入成员职责", trigger: "blur" }
        ]
      },
      // 搜索表单数据
      searchForm: {
        leaderName: "",
        deputyLeaderName: "",
        memberName: "",
        keyword: ""
      }
    };
  },
  created() {
    this.loadData();
  },
  methods: {
    // 加载表格数据
    async loadData() {
      this.tableLoading = true;
      try {
        // 模拟数据
        const allData = [
          {
            id: 1,
            leader: { id: "1", name: "张三" },
            deputyLeader: { id: "2", name: "李四" },
            members: [
              { id: "3", name: "王五" },
              { id: "4", name: "赵六" },
              { id: "5", name: "孙七" }
            ],
            leaderDuties:
              "负责应急救援的组织和指挥工作\n组织制定应急救援预案\n组织应急救援演练\n确保应急救援物资的储备",
            memberDuties:
              "熟悉应急救援预案\n掌握应急救援技能\n参与应急救援演练\n做好应急救援的后勤保障"
          },
          {
            id: 2,
            leader: { id: "6", name: "周八" },
            deputyLeader: { id: "7", name: "吴九" },
            members: [
              { id: "8", name: "郑十" },
              { id: "9", name: "钱十一" }
            ],
            leaderDuties:
              "负责现场应急处置工作\n定期检查应急设备设施\n组织开展应急培训\n及时报告突发事件",
            memberDuties:
              "定期检查应急器材\n参加应急培训\n配合开展应急演练\n做好个人防护"
          },
          {
            id: 3,
            leader: { id: "10", name: "陈一" },
            deputyLeader: { id: "11", name: "杨二" },
            members: [
              { id: "12", name: "刘三" },
              { id: "13", name: "黄四" },
              { id: "14", name: "胡五" }
            ],
            leaderDuties:
              "负责消防应急救援指挥\n组织消防演练和培训\n检查消防设施完好性\n制定消防应急预案",
            memberDuties:
              "掌握消防器材使用方法\n参与消防演练\n定期检查消防设备\n及时报告火灾隐患"
          },
          {
            id: 4,
            leader: { id: "15", name: "林六" },
            deputyLeader: { id: "16", name: "朱七" },
            members: [
              { id: "17", name: "徐八" },
              { id: "18", name: "何九" },
              { id: "19", name: "高十" }
            ],
            leaderDuties:
              "负责医疗救护工作\n组织医疗救护培训\n管理医疗救护物资\n制定医疗救护预案",
            memberDuties:
              "掌握急救技能\n维护医疗设备\n参与救护演练\n做好卫生防疫工作"
          },
          {
            id: 5,
            leader: { id: "20", name: "马一" },
            deputyLeader: { id: "21", name: "谢二" },
            members: [
              { id: "22", name: "韩三" },
              { id: "23", name: "曾四" },
              { id: "24", name: "潘五" }
            ],
            leaderDuties:
              "负责疏散引导工作\n制定疏散预案\n组织疏散演练\n确保疏散通道畅通",
            memberDuties:
              "熟悉疏散路线\n维护指示标识\n协助人员疏散\n保持通道通畅"
          }
        ];

        // 根据搜索条件过滤数据
        let filteredData = allData.filter(item => {
          const leaderMatch =
            !this.searchForm.leaderName ||
            item.leader?.name.includes(this.searchForm.leaderName);

          const deputyLeaderMatch =
            !this.searchForm.deputyLeaderName ||
            item.deputyLeader?.name.includes(this.searchForm.deputyLeaderName);

          const memberMatch =
            !this.searchForm.memberName ||
            item.members?.some(m =>
              m.name.includes(this.searchForm.memberName)
            );

          const keywordMatch =
            !this.searchForm.keyword ||
            item.leaderDuties?.includes(this.searchForm.keyword) ||
            item.memberDuties?.includes(this.searchForm.keyword);

          return (
            leaderMatch && deputyLeaderMatch && memberMatch && keywordMatch
          );
        });

        // 更新表格数据和分页信息
        const start =
          (this.pagination.currentPage - 1) * this.pagination.pageSize;
        const end = start + this.pagination.pageSize;
        this.tableData = filteredData.slice(start, end);
        this.pagination.total = filteredData.length;
      } finally {
        this.tableLoading = false;
      }
    },
    // 搜索
    handleSearch() {
      this.pagination.currentPage = 1;
      this.loadData();
    },
    // 重置搜索
    handleReset() {
      this.searchForm = {
        leaderName: "",
        deputyLeaderName: "",
        memberName: "",
        keyword: ""
      };
      this.handleSearch();
    },
    // 新增
    handleAdd() {
      this.dialogTitle = "新增职责";
      this.form = {
        leader: null,
        deputyLeader: null,
        members: [],
        leaderDuties: "",
        memberDuties: ""
      };
      this.dialogVisible = true;
    },
    // 编辑
    handleEdit(row) {
      this.dialogTitle = "编辑职责";
      this.form = { ...row };
      this.dialogVisible = true;
    },
    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该职责记录吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          // 模拟删除
          const index = this.tableData.findIndex(item => item.id === row.id);
          if (index !== -1) {
            this.tableData.splice(index, 1);
            this.$message.success("删除成功");
          }
        })
        .catch(() => {});
    },
    // 提交表单
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          // 模拟提交
          if (this.form.id) {
            // 编辑
            const index = this.tableData.findIndex(
              item => item.id === this.form.id
            );
            if (index !== -1) {
              this.tableData.splice(index, 1, { ...this.form });
            }
          } else {
            // 新增
            this.tableData.push({
              id: Date.now(),
              ...this.form
            });
          }
          this.dialogVisible = false;
          this.$message.success("保存成功");
        }
      });
    },
    // 弹窗关闭回调
    handleDialogClosed() {
      this.$refs.form?.resetFields();
    },
    // 获取操作按钮
    getOperationButtons(row) {
      return [
        {
          name: "编辑",
          type: "text",
          icon: "el-icon-edit",
          handler: () => this.handleEdit(row)
        },
        {
          name: "删除",
          type: "text",
          icon: "el-icon-delete",
          style: "color: #F56C6C;",
          handler: () => this.handleDelete(row)
        }
      ];
    },
    // 表格筛选方法
    filterMethod(val) {
      console.log("filterMethod:", val);
      this.loadData();
    },
    // 表格排序方法
    sortMethod(val) {
      console.log("sortMethod:", val);
      this.loadData();
    }
  }
};
</script>

<style lang="scss" scoped>
.emergency-duty {
  .search-form {
    margin-bottom: 16px;

    .el-form-item {
      margin-bottom: 16px;
      margin-right: 16px;

      .el-input {
        width: 200px;
      }
    }
  }

  .operation-bar {
    margin-bottom: 16px;
    display: flex;
    justify-content: flex-start;
    gap: 10px;
  }

  ::v-deep {
    .el-table {
      .cell {
        white-space: pre-line;
      }

      .el-button {
        padding: 0;
      }
    }
  }
}
</style>
