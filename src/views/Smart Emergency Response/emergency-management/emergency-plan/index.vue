<template>
  <page-card :title="$route.meta.title" border class="emergency-plan-page">
    <template #header>
      <el-button type="primary" icon="el-icon-plus" @click="openCreate">
        创建预案
      </el-button>
    </template>

    <div class="plan-stat-cards">
      <el-card
        v-for="c in typeStatCards"
        :key="c.type"
        shadow="never"
        class="plan-stat-cards__item"
      >
        <div class="plan-stat-cards__label">{{ c.label }}</div>
        <div class="plan-stat-cards__num">{{ c.count }}</div>
      </el-card>
    </div>

    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :table-index="true"
      size="small"
    >
      <template #search>
        <el-input
          v-model="searchForm.planName"
          placeholder="预案名称"
          clearable
          class="search-item"
          style="width: 180px"
          @keyup.enter.native="handleSearch"
        />
        <el-input
          v-model="searchForm.planDesc"
          placeholder="预案描述"
          clearable
          class="search-item"
          style="width: 180px"
        />
        <el-select
          v-model="searchForm.planType"
          placeholder="预案类型"
          clearable
          class="search-item"
          style="width: 160px"
        >
          <el-option
            v-for="t in planTypeOptions"
            :key="t.value"
            :label="t.label"
            :value="t.value"
          />
        </el-select>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="260" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleDetail(scope.row)">
              详情
            </el-button>
            <el-button type="text" @click="toggleStatus(scope.row)">
              {{ scope.row.status === "启动" ? "禁用" : "启动" }}
            </el-button>
            <el-button
              type="text"
              :disabled="scope.row.status === '启动'"
              @click="openReview(scope.row)"
            >
              评审
            </el-button>
            <el-button type="text" @click="handleDelete(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <space-dialog
      :visible.sync="createVisible"
      :title="createDialogTitle"
      width="800px"
      @cancel="createVisible = false"
    >
      <el-tabs v-model="createTab">
        <el-tab-pane label="基本信息" name="base">
          <el-form
            ref="planForm"
            :model="planForm"
            :rules="planRules"
            label-width="110px"
            size="small"
          >
            <el-form-item label="预案编号">
              <el-input
                :value="planForm.planCode"
                disabled
                placeholder="保存后生成"
              />
            </el-form-item>
            <el-form-item label="预案名称" prop="planName">
              <el-input
                v-model="planForm.planName"
                maxlength="100"
                show-word-limit
              />
            </el-form-item>
            <el-form-item label="预案类型" prop="planType">
              <el-select
                v-model="planForm.planType"
                placeholder="请选择"
                style="width:100%"
              >
                <el-option
                  v-for="t in planTypeOptions"
                  :key="t.value"
                  :label="t.label"
                  :value="t.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="预案描述" prop="planDesc">
              <el-input
                v-model="planForm.planDesc"
                type="textarea"
                :rows="4"
                maxlength="500"
                show-word-limit
              />
            </el-form-item>
            <el-form-item label="预案责任人" prop="responsiblePerson">
              <el-select
                v-model="planForm.responsiblePerson"
                filterable
                placeholder="应急人员"
                style="width:100%"
              >
                <el-option
                  v-for="p in personOptions"
                  :key="p.id"
                  :label="`${p.personName} ${p.phone}`"
                  :value="p.personName"
                />
              </el-select>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="处置任务" name="tasks">
          <el-table :data="taskRows" border size="small" style="width:100%">
            <el-table-column label="顺序" type="index" width="50" />
            <el-table-column label="任务名称" min-width="120">
              <template slot-scope="scope">
                <el-input v-model="scope.row.taskName" placeholder="任务名称" />
              </template>
            </el-table-column>
            <el-table-column label="处理人" min-width="130">
              <template slot-scope="scope">
                <el-select
                  v-model="scope.row.handlerName"
                  filterable
                  placeholder="选择"
                  style="width:100%"
                >
                  <el-option
                    v-for="p in personOptions"
                    :key="p.id + '-' + scope.$index"
                    :label="p.personName"
                    :value="p.personName"
                  />
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="连线属性" width="120">
              <template slot-scope="scope">
                <el-select
                  v-model="scope.row.orderType"
                  placeholder="有序/无序"
                >
                  <el-option label="有序" value="ORDERED" />
                  <el-option label="无序" value="UNORDERED" />
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="任务描述" min-width="140">
              <template slot-scope="scope">
                <el-input
                  v-model="scope.row.taskDesc"
                  type="textarea"
                  :rows="2"
                />
              </template>
            </el-table-column>
            <el-table-column label="操作" width="70" fixed="right">
              <template slot-scope="scope">
                <el-button type="text" @click="removeTask(scope.$index)"
                  >删除</el-button
                >
              </template>
            </el-table-column>
          </el-table>
          <el-button
            type="text"
            icon="el-icon-plus"
            class="add-task-btn"
            @click="addTaskRow"
          >
            新增任务
          </el-button>
          <p class="task-hint">
            流程示意：开始 → 任务1 → 任务2 → … → 结束（演示配置）
          </p>
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submitPlan">
          保存
        </el-button>
      </template>
    </space-dialog>

    <space-dialog
      :visible.sync="reviewVisible"
      title="预案评审"
      width="720px"
      @cancel="reviewVisible = false"
    >
      <el-form
        ref="reviewForm"
        :model="reviewForm"
        :rules="reviewRules"
        label-width="100px"
        size="small"
      >
        <el-form-item label="评审人" prop="reviewers">
          <el-select
            v-model="reviewForm.reviewers"
            multiple
            placeholder="应急人员多选"
            style="width:100%"
          >
            <el-option
              v-for="p in personOptions"
              :key="'rv-' + p.id"
              :label="p.personName"
              :value="p.personName"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="评审时间" prop="reviewTime">
          <el-date-picker
            v-model="reviewForm.reviewTime"
            type="datetime"
            value-format="yyyy-MM-dd HH:mm:ss"
            style="width:100%"
          />
        </el-form-item>
        <el-form-item label="评审目的" prop="reviewPurpose">
          <el-input
            v-model="reviewForm.reviewPurpose"
            type="textarea"
            :rows="3"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="评审决议" prop="reviewDecision">
          <el-input
            v-model="reviewForm.reviewDecision"
            type="textarea"
            :rows="4"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="reviewVisible = false">取消</el-button>
        <el-button
          type="primary"
          :loading="reviewSubmitLoading"
          @click="submitReview"
        >
          提交评审
        </el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import {
  PLAN_TYPES,
  MOCK_PLANS,
  MOCK_PERSONS,
  genPlanCode
} from "../mock/emergency-mock";

export default {
  name: "EmergencyPlanList",
  data() {
    return {
      tableLoading: false,
      tableData: [],
      searchForm: {
        planName: "",
        planDesc: "",
        planType: ""
      },
      searchProps: {
        resetBtn: true,
        queryBtn: true,
        addBtn: false,
        filterBtn: true,
        handleReset: this.handleReset,
        handleQuery: this.handleSearch
      },
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      },
      planTypeOptions: PLAN_TYPES.map(t => ({
        label: t.label,
        value: t.label
      })),
      personOptions: MOCK_PERSONS,
      createVisible: false,
      createTab: "base",
      createDialogTitle: "创建预案",
      submitLoading: false,
      planForm: {
        planCode: "",
        planName: "",
        planType: "",
        planDesc: "",
        responsiblePerson: ""
      },
      planRules: {
        planName: [
          { required: true, message: "请输入预案名称", trigger: "blur" }
        ],
        planType: [
          { required: true, message: "请选择预案类型", trigger: "change" }
        ],
        planDesc: [
          { required: true, message: "请输入预案描述", trigger: "blur" }
        ],
        responsiblePerson: [
          { required: true, message: "请选择责任人", trigger: "change" }
        ]
      },
      taskRows: [],
      reviewVisible: false,
      reviewSubmitLoading: false,
      reviewTargetId: null,
      reviewForm: {
        reviewers: [],
        reviewTime: "",
        reviewPurpose: "",
        reviewDecision: ""
      },
      reviewRules: {
        reviewers: [
          { required: true, message: "请选择评审人", trigger: "change" }
        ],
        reviewTime: [
          { required: true, message: "请选择评审时间", trigger: "change" }
        ],
        reviewPurpose: [
          { required: true, message: "请输入评审目的", trigger: "blur" }
        ],
        reviewDecision: [
          { required: true, message: "请输入评审决议", trigger: "blur" }
        ]
      }
    };
  },
  computed: {
    typeStatCards() {
      const types = PLAN_TYPES.map(t => t.label);
      return types.map(label => ({
        label,
        type: label,
        count: MOCK_PLANS.filter(p => p.planType === label).length
      }));
    },
    tableProps() {
      return [
        { prop: "planCode", label: "预案编号", attrs: { minWidth: 140 } },
        { prop: "planName", label: "预案名称", attrs: { minWidth: 140 } },
        { prop: "planType", label: "预案类型", attrs: { minWidth: 120 } },
        { prop: "planDesc", label: "预案描述", attrs: { minWidth: 160 } },
        {
          prop: "responsiblePerson",
          label: "预案责任人",
          attrs: { minWidth: 100 }
        },
        { prop: "status", label: "状态", attrs: { minWidth: 80 } },
        { prop: "createTime", label: "创建时间", attrs: { minWidth: 155 } }
      ];
    }
  },
  mounted() {
    this.syncTable();
  },
  methods: {
    syncTable() {
      this.tableData = JSON.parse(JSON.stringify(MOCK_PLANS));
      this.pageProps.total = this.tableData.length;
    },
    handleSearch() {
      this.tableLoading = true;
      setTimeout(() => {
        let list = JSON.parse(JSON.stringify(MOCK_PLANS));
        if (this.searchForm.planName) {
          list = list.filter(p =>
            p.planName.includes(this.searchForm.planName.trim())
          );
        }
        if (this.searchForm.planDesc) {
          list = list.filter(p =>
            (p.planDesc || "").includes(this.searchForm.planDesc.trim())
          );
        }
        if (this.searchForm.planType) {
          list = list.filter(p => p.planType === this.searchForm.planType);
        }
        this.tableData = list;
        this.pageProps.total = list.length;
        this.tableLoading = false;
      }, 150);
    },
    handleReset() {
      this.searchForm = { planName: "", planDesc: "", planType: "" };
      this.handleSearch();
    },
    openCreate() {
      this.createDialogTitle = "创建预案";
      this.planForm = {
        planCode: "",
        planName: "",
        planType: "",
        planDesc: "",
        responsiblePerson: ""
      };
      this.taskRows = [
        {
          taskName: "",
          handlerName: "",
          orderType: "ORDERED",
          taskDesc: ""
        }
      ];
      this.createTab = "base";
      this.createVisible = true;
    },
    addTaskRow() {
      this.taskRows.push({
        taskName: "",
        handlerName: "",
        orderType: "ORDERED",
        taskDesc: ""
      });
    },
    removeTask(index) {
      this.taskRows.splice(index, 1);
    },
    submitPlan() {
      this.$refs.planForm.validate(valid => {
        if (!valid) return;
        const invalidTask = this.taskRows.some(
          r => !r.taskName || !r.handlerName
        );
        if (invalidTask) {
          this.$message.warning("请完善处置任务的任务名称与处理人");
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          MOCK_PLANS.unshift({
            id: Date.now(),
            planCode: genPlanCode(),
            planName: this.planForm.planName,
            planType: this.planForm.planType,
            planDesc: this.planForm.planDesc,
            responsiblePerson: this.planForm.responsiblePerson,
            status: "禁用",
            createTime: new Date()
              .toISOString()
              .slice(0, 19)
              .replace("T", " "),
            updateTime: new Date()
              .toISOString()
              .slice(0, 19)
              .replace("T", " "),
            tasks: JSON.parse(JSON.stringify(this.taskRows)),
            reviewRecords: []
          });
          this.syncTable();
          this.submitLoading = false;
          this.createVisible = false;
          this.$message.success("已保存预案（Mock）");
        }, 300);
      });
    },
    handleDetail(row) {
      const url = this.$router.resolve({
        name: "EmergencyPlanDetailStandalone",
        params: { id: String(row.id) }
      }).href;
      window.open(url, "_blank");
    },
    toggleStatus(row) {
      const item = MOCK_PLANS.find(p => p.id === row.id);
      if (!item) return;
      item.status = item.status === "启动" ? "禁用" : "启动";
      this.syncTable();
      this.$message.success("状态已更新（Mock）");
    },
    openReview(row) {
      if (row.status === "启动") {
        this.$message.warning("请先禁用预案后再评审");
        return;
      }
      this.reviewTargetId = row.id;
      this.reviewForm = {
        reviewers: [],
        reviewTime: "",
        reviewPurpose: "",
        reviewDecision: ""
      };
      this.reviewVisible = true;
    },
    submitReview() {
      this.$refs.reviewForm.validate(valid => {
        if (!valid) return;
        this.reviewSubmitLoading = true;
        setTimeout(() => {
          this.reviewSubmitLoading = false;
          this.reviewVisible = false;
          this.$message.success("评审记录已生成（Mock）");
        }, 300);
      });
    },
    handleDelete(row) {
      this.$confirm(`确认删除预案「${row.planName}」吗？`, "提示", {
        type: "warning"
      })
        .then(() => {
          const idx = MOCK_PLANS.findIndex(p => p.id === row.id);
          if (idx > -1) MOCK_PLANS.splice(idx, 1);
          this.syncTable();
          this.$message.success("已删除");
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.emergency-plan-page {
  ::v-deep .page-card__content {
    padding: 20px;
  }
}

.plan-stat-cards {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;

  &__item {
    flex: 1;
    min-width: 160px;
  }

  &__label {
    font-size: 13px;
    color: #909399;
  }

  &__num {
    font-size: 22px;
    font-weight: bold;
    color: #409eff;
    margin-top: 8px;
  }
}

.search-item {
  margin-right: 10px;
}

.add-task-btn {
  margin-top: 10px;
}

.task-hint {
  font-size: 12px;
  color: #909399;
  margin-top: 8px;
}
</style>
