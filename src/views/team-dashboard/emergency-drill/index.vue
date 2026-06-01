<template>
  <page-card :title="$route.meta.title" border>
    <space-table-page
      ref="tableRef"
      :columns="columns"
      :table-data="tableData"
      :loading="loading"
      :action="loadData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pagination"
      @filter-method="filterMethod"
      @sort-method="sortMethod"
    >
      <!-- 搜索栏 -->
      <template #search>
        <el-form-item label="演练编号">
          <el-input
            v-model="searchForm.drillNo"
            placeholder="请输入演练编号"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="演练部门">
          <el-select
            v-model="searchForm.teamId"
            placeholder="请选择部门"
            clearable
          >
            <el-option
              v-for="item in teamOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="演练时间">
          <el-date-picker
            v-model="searchForm.drillTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          >
          </el-date-picker>
        </el-form-item>
      </template>

      <!-- 操作列 -->
      <template #columnAfter>
        <el-table-column label="操作" width="280" fixed="right">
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
    <emergency-drill-dialog
      v-if="dialogVisible"
      :visible.sync="dialogVisible"
      :row-data="currentRow"
      @success="handleSuccess"
    />

    <!-- 查看详情弹窗 -->
    <emergency-drill-detail
      v-if="detailVisible"
      :visible.sync="detailVisible"
      :row-data="currentRow"
    />
  </page-card>
</template>

<script>
import ButtonSet from "@/components/buttonSet";
export default {
  name: "EmergencyDrill",
  components: {
    EmergencyDrillDialog: () => import("./components/EmergencyDrillDialog.vue"),
    EmergencyDrillDetail: () => import("./components/EmergencyDrillDetail.vue"),
    ButtonSet
  },
  data() {
    return {
      // 搜索表单
      searchForm: {
        drillNo: "",
        teamId: "",
        drillTime: []
      },
      // 表格加载状态
      loading: false,
      // 表格数据
      tableData: [],
      // 表格列配置
      columns: [
        {
          prop: "drillNo",
          label: "演练编号",
          minWidth: 120,
          sortable: true,
          sortProps: {
            prop: "drillNo"
          }
        },
        {
          prop: "teamName",
          label: "演练部门",
          minWidth: 120,
          filtertable: true,
          dict: [
            { label: "生产一班", value: "1" },
            { label: "生产二班", value: "2" },
            { label: "生产三班", value: "3" },
            { label: "生产四班", value: "4" },
            { label: "维修班", value: "5" },
            { label: "安全班", value: "6" }
          ]
        },
        {
          prop: "drillTime",
          label: "演练时间",
          minWidth: 120,
          sortable: true,
          sortProps: {
            prop: "drillTime"
          }
        },
        { prop: "location", label: "地点", minWidth: 120 },
        { prop: "drillName", label: "演练名称", minWidth: 180 },
        {
          prop: "participants",
          label: "参加人员",
          minWidth: 150,
          formatter: row => row.participants?.join("、") || "-"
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
        resetBtn: true,
        resetText: "重置",
        queryBtn: true,
        queryText: "查询",
        addBtn: true,
        addText: "新增演练",
        filterBtn: true,
        handleReset: this.handleReset,
        handleAdd: this.handleAdd,
        handleQuery: this.handleSearch
      },
      // 班组选项
      teamOptions: [
        { value: "1", label: "生产一班" },
        { value: "2", label: "生产二班" },
        { value: "3", label: "生产三班" },
        { value: "4", label: "生产四班" },
        { value: "5", label: "维修班" },
        { value: "6", label: "安全班" }
      ],
      // 弹窗显示状态
      dialogVisible: false,
      detailVisible: false,
      // 当前操作行数据
      currentRow: null
    };
  },
  methods: {
    // 加载表格数据
    async loadData() {
      this.loading = true;
      try {
        // 模拟数据
        this.tableData = [
          {
            id: 1,
            drillNo: "YJ202401001",
            teamId: "1",
            teamName: "生产一班",
            drillTime: "2024-01-15",
            location: "生产车间A区",
            drillName: "火灾应急演练",
            drillContent: "模拟火灾发生时的应急处置流程演练",
            participants: ["张三", "李四", "王五", "赵六"],
            drillSituation:
              "演练按预定流程顺利完成，参与人员反应迅速，配合默契",
            evaluation: "总体完成情况良好，达到预期目标",
            planReview: "应急预案流程清晰，可操作性强",
            reviewer: "王安全",
            remarks: "建议每季度组织一次类似演练"
          },
          {
            id: 2,
            drillNo: "YJ202401002",
            teamId: "2",
            teamName: "生产二班",
            drillTime: "2024-01-20",
            location: "化学品仓库",
            drillName: "化学品泄漏应急演练",
            drillContent: "模拟化学品泄漏的应急处置和人员疏散",
            participants: ["陈一", "杨二", "刘三", "黄四"],
            drillSituation: "演练过程规范，处置及时，疏散有序",
            evaluation: "应急响应及时，处置得当",
            planReview: "预案可行，建议细化个别环节",
            reviewer: "李安全",
            remarks: "需要加强个人防护装备的使用培训"
          }
        ];
        this.pagination.total = this.tableData.length;
      } finally {
        this.loading = false;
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
        drillNo: "",
        teamId: "",
        drillTime: []
      };
      this.handleSearch();
    },
    // 新增
    handleAdd() {
      this.currentRow = null;
      this.dialogVisible = true;
    },
    // 编辑
    handleEdit(row) {
      this.currentRow = { ...row };
      this.dialogVisible = true;
    },
    // 查看详情
    handleView(row) {
      this.currentRow = { ...row };
      this.detailVisible = true;
    },
    // 删除
    handleDelete(row) {
      this.$confirm("确认删除该演练记录吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          // 模拟删除
          const index = this.tableData.findIndex(item => item.id === row.id);
          if (index !== -1) {
            this.tableData.splice(index, 1);
            this.pagination.total = this.tableData.length;
            this.$message.success("删除成功");
          }
        })
        .catch(() => {});
    },
    // 新增/编辑成功回调
    handleSuccess(data) {
      if (this.currentRow) {
        // 编辑
        const index = this.tableData.findIndex(item => item.id === data.id);
        if (index > -1) {
          this.tableData.splice(index, 1, {
            ...data,
            teamName:
              this.teamOptions.find(t => t.value === data.teamId)?.label || "-"
          });
        }
      } else {
        // 新增
        this.tableData.unshift({
          ...data,
          teamName:
            this.teamOptions.find(t => t.value === data.teamId)?.label || "-"
        });
        this.pagination.total = this.tableData.length;
      }
      this.dialogVisible = false;
      this.$message.success(this.currentRow ? "编辑成功" : "新增成功");
    },
    // 获取操作按钮
    getOperationButtons(row) {
      return [
        {
          name: "查看",
          type: "text",
          icon: "el-icon-view",
          handler: () => this.handleView(row)
        },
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
.emergency-drill {
  ::v-deep .el-form-item {
    margin-bottom: 0;
  }
}
</style>
