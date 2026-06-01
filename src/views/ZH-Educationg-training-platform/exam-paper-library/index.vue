<template>
  <page-card :title="$route.meta.title" border class="exam-paper-library">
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
          v-model="searchForm.paperName"
          class="search-input"
          placeholder="试卷名称"
          @keyup.enter.native="handleSearch"
        >
          <em
            slot="suffix"
            class="el-input__icon el-icon-search"
            @click="handleSearch"
          ></em>
        </el-input>

        <el-select
          v-model="searchForm.paperType"
          placeholder="试卷类型"
          clearable
          style="width: 140px; margin-right: 10px;"
        >
          <el-option label="练习卷" value="练习卷" />
          <el-option label="考试卷" value="考试卷" />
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
          + 创建试卷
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

    <!-- 创建/编辑试卷弹窗 -->
    <space-dialog
      :visible.sync="formDialogVisible"
      :title="formDialogTitle"
      width="800px"
      @cancel="handleFormCancel"
    >
      <el-form
        ref="paperForm"
        :model="formData"
        :rules="formRules"
        label-width="120px"
        size="small"
      >
        <el-form-item label="试卷名称" prop="paperName">
          <el-input v-model="formData.paperName" placeholder="请输入试卷名称" />
        </el-form-item>
        <el-form-item label="试卷类型" prop="paperType">
          <el-select
            v-model="formData.paperType"
            placeholder="请选择"
            style="width: 100%"
          >
            <el-option label="练习卷" value="练习卷" />
            <el-option label="考试卷" value="考试卷" />
          </el-select>
        </el-form-item>
        <el-form-item label="适用岗位" prop="positionIds">
          <el-input
            v-model="formData.positionNames"
            placeholder="请选择适用岗位"
            readonly
            @click.native="showPositionSelect = true"
          >
            <el-button
              slot="append"
              icon="el-icon-search"
              @click.stop="showPositionSelect = true"
            >
              选择
            </el-button>
          </el-input>
        </el-form-item>
        <el-form-item label="考试时长" prop="examDuration">
          <el-input-number
            v-model="formData.examDuration"
            :min="1"
            :max="300"
            placeholder="分钟"
            style="width: 200px;"
          />
          <span style="margin-left: 8px;">分钟</span>
        </el-form-item>
        <el-form-item
          v-if="formData.paperType === '考试卷'"
          label="及格分数"
          prop="passScore"
        >
          <el-input-number
            v-model="formData.passScore"
            :min="0"
            :max="100"
            style="width: 200px;"
          />
        </el-form-item>
        <el-form-item label="题目配置">
          <el-button
            type="primary"
            size="small"
            @click="showExerciseSelect = true"
          >
            {{
              formData.exercises.length > 0
                ? `已选${formData.exercises.length}题`
                : "从习题库选择题目"
            }}
          </el-button>
          <div v-if="formData.exercises.length > 0" class="exercise-list">
            <el-tag
              v-for="(ex, idx) in formData.exercises"
              :key="idx"
              size="small"
              closable
              style="margin: 4px;"
              @close="removeExercise(idx)"
            >
              {{ ex.questionName }} ({{ ex.score }}分)
            </el-tag>
          </div>
        </el-form-item>
        <el-form-item label="总分">
          <span>{{ totalScore }}</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="handleFormCancel">取消</el-button>
        <el-button
          type="primary"
          :loading="submitLoading"
          @click="handleFormSubmit"
        >
          确定
        </el-button>
      </template>
    </space-dialog>

    <!-- 选择岗位弹窗 -->
    <space-dialog
      :visible.sync="showPositionSelect"
      title="选择适用岗位"
      width="500px"
      @cancel="showPositionSelect = false"
    >
      <el-tree
        ref="positionTree"
        :data="positionTreeData"
        :props="{ label: 'label', children: 'children' }"
        node-key="id"
        show-checkbox
      />
      <template #footer>
        <el-button @click="showPositionSelect = false">取消</el-button>
        <el-button type="primary" @click="confirmPositionSelect"
          >确定</el-button
        >
      </template>
    </space-dialog>

    <!-- 选择习题弹窗 -->
    <space-dialog
      :visible.sync="showExerciseSelect"
      title="从习题库选择题目"
      width="700px"
      @cancel="showExerciseSelect = false"
    >
      <el-table
        ref="exerciseTable"
        :data="exerciseList"
        row-key="id"
        @selection-change="handleExerciseSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="questionName" label="题目名称" min-width="180" />
        <el-table-column prop="questionType" label="题目类型" width="100" />
        <el-table-column prop="score" label="分值" width="80" />
      </el-table>
      <template #footer>
        <el-button @click="showExerciseSelect = false">取消</el-button>
        <el-button type="primary" @click="confirmExerciseSelect"
          >确定</el-button
        >
      </template>
    </space-dialog>

    <!-- 详情弹窗 -->
    <space-dialog
      :visible.sync="detailDialogVisible"
      title="试卷详情"
      width="700px"
      @cancel="detailDialogVisible = false"
    >
      <detail-table
        v-if="detailData"
        title="试卷信息"
        label-width="120px"
        :data="detailData"
        :props="detailProps"
      />
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
export default {
  name: "ExamPaperLibrary",
  data() {
    return {
      // 表格加载状态
      tableLoading: false,
      // 搜索表单
      searchForm: {
        paperName: "",
        paperType: "",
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
      selectedRows: [],
      // 创建/编辑弹窗
      formDialogVisible: false,
      formDialogTitle: "创建试卷",
      isEditMode: false,
      editId: null,
      submitLoading: false,
      formData: {
        paperName: "",
        paperType: "练习卷",
        positionIds: [],
        positionNames: "",
        examDuration: 60,
        passScore: 60,
        exercises: []
      },
      formRules: {
        paperName: [
          { required: true, message: "请输入试卷名称", trigger: "blur" }
        ],
        paperType: [
          { required: true, message: "请选择试卷类型", trigger: "change" }
        ],
        positionIds: [
          {
            validator: (rule, value, callback) => {
              if (!this.formData.positionNames) {
                callback(new Error("请选择适用岗位"));
              } else {
                callback();
              }
            },
            trigger: "change"
          }
        ],
        examDuration: [
          { required: true, message: "请输入考试时长", trigger: "blur" }
        ]
      },
      showPositionSelect: false,
      showExerciseSelect: false,
      positionTreeData: [],
      exerciseList: [],
      selectedExercises: [],
      detailDialogVisible: false,
      detailData: null,
      detailProps: [
        { label: "试卷名称", prop: "paperName", span: 12 },
        { label: "试卷类型", prop: "paperType", span: 12 },
        { label: "适用岗位", prop: "positionNames", span: 12 },
        { label: "考试时长", prop: "examDurationText", span: 12 },
        { label: "及格分数", prop: "passScore", span: 12 },
        { label: "题目数量", prop: "questionCount", span: 12 },
        { label: "总分", prop: "totalScore", span: 12 }
      ]
    };
  },
  computed: {
    // 表格列配置
    tableProps() {
      return [
        {
          prop: "paperName",
          label: "试卷名称",
          attrs: { minWidth: 150 }
        },
        {
          prop: "totalScore",
          label: "试卷总分",
          attrs: { minWidth: 100 }
        },
        {
          prop: "paperType",
          label: "试卷类型",
          attrs: { minWidth: 100 }
        },
        {
          prop: "questionCount",
          label: "题数",
          attrs: { minWidth: 80 }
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
          label: "最近更新时间",
          attrs: { minWidth: 160 }
        }
      ];
    },
    /**
     * 总分自动计算
     */
    totalScore() {
      return this.formData.exercises.reduce(
        (sum, ex) => sum + (ex.score || 0),
        0
      );
    }
  },
  watch: {
    showPositionSelect(val) {
      if (val && this.$refs.positionTree) {
        this.$nextTick(() => {
          this.$refs.positionTree.setCheckedKeys(
            this.formData.positionIds || []
          );
        });
      }
    },
    showExerciseSelect(val) {
      if (val && this.$refs.exerciseTable) {
        this.$nextTick(() => {
          this.$refs.exerciseTable.clearSelection();
          (this.formData.exercises || []).forEach(ex => {
            const row = this.exerciseList.find(r => r.id === ex.id);
            if (row) {
              this.$refs.exerciseTable.toggleRowSelection(row, true);
            }
          });
        });
      }
    }
  },
  created() {
    this.loadPositionTree();
    this.loadExerciseList();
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
     * 加载岗位树
     */
    loadPositionTree() {
      this.positionTreeData = [
        {
          id: "1",
          label: "技术质量部",
          children: [
            {
              id: "1-1",
              label: "生产班组",
              children: [
                { id: "1-1-1", label: "精制主操" },
                { id: "1-1-2", label: "精制副操" },
                { id: "1-1-3", label: "聚合主操" }
              ]
            }
          ]
        }
      ];
    },
    /**
     * 加载习题列表
     */
    loadExerciseList() {
      this.exerciseList = [
        {
          id: 1,
          questionName: "安全生产法律法规基础知识",
          questionType: "单选题",
          score: 5
        },
        {
          id: 2,
          questionName: "精制操作流程规范",
          questionType: "多选题",
          score: 10
        },
        {
          id: 3,
          questionName: "岗位技术拓展知识",
          questionType: "判断题",
          score: 5
        },
        {
          id: 4,
          questionName: "安全生产责任制",
          questionType: "简答题",
          score: 15
        }
      ];
    },
    /**
     * 搜索
     */
    handleSearch() {
      this.tableLoading = true;
      setTimeout(() => {
        let data = [
          {
            id: 1,
            paperName: "安全生产基础知识试卷",
            totalScore: 100,
            paperType: "练习卷",
            questionCount: 20,
            examDuration: 60,
            positionNames: "精制主操、精制副操",
            creator: "张三",
            createTime: "2024-01-15 10:30:00",
            updateTime: "2024-01-15 10:30:00"
          },
          {
            id: 2,
            paperName: "岗位技能测试试卷",
            totalScore: 100,
            paperType: "考试卷",
            questionCount: 25,
            examDuration: 90,
            positionNames: "精制主操",
            passScore: 60,
            creator: "李四",
            createTime: "2024-01-16 14:20:00",
            updateTime: "2024-01-16 15:30:00"
          }
        ];
        if (this.searchForm.paperName) {
          data = data.filter(item =>
            item.paperName.includes(this.searchForm.paperName)
          );
        }
        if (this.searchForm.paperType) {
          data = data.filter(
            item => item.paperType === this.searchForm.paperType
          );
        }
        this.tableData = data;
        this.pageProps.total = this.tableData.length;
        this.tableLoading = false;
      }, 300);
    },
    /**
     * 重置搜索
     */
    handleReset() {
      this.searchForm = {
        paperName: "",
        paperType: "",
        createDate: []
      };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 创建试卷
     */
    handleCreate() {
      this.formDialogTitle = "创建试卷";
      this.isEditMode = false;
      this.editId = null;
      this.resetFormData();
      this.formDialogVisible = true;
    },
    /**
     * 岗位选择确认
     */
    confirmPositionSelect() {
      const checkedKeys = this.$refs.positionTree
        ? this.$refs.positionTree.getCheckedKeys()
        : [];
      const names = [];
      const getNames = (nodes, ids) => {
        nodes.forEach(n => {
          if (ids.includes(n.id) && (!n.children || n.children.length === 0)) {
            names.push(n.label);
          }
          if (n.children && n.children.length) {
            getNames(n.children, ids);
          }
        });
      };
      getNames(this.positionTreeData, checkedKeys);
      this.formData.positionNames = names.join("、");
      this.formData.positionIds = checkedKeys;
      this.showPositionSelect = false;
    },
    /**
     * 习题选择变化
     */
    handleExerciseSelectionChange(selection) {
      this.selectedExercises = selection;
    },
    /**
     * 确认选择习题
     */
    confirmExerciseSelect() {
      this.formData.exercises = [...this.selectedExercises];
      this.showExerciseSelect = false;
    },
    /**
     * 移除习题
     */
    removeExercise(idx) {
      this.formData.exercises.splice(idx, 1);
    },
    /**
     * 表单提交
     */
    handleFormSubmit() {
      this.$refs.paperForm.validate(valid => {
        if (!valid) return;
        if (this.formData.exercises.length === 0) {
          this.$message.warning("请至少选择一道题目");
          return;
        }
        if (
          this.formData.paperType === "考试卷" &&
          (this.formData.passScore == null || this.formData.passScore === "")
        ) {
          this.$message.warning("考试卷必须设置及格分数");
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          this.submitLoading = false;
          this.$message.success(this.isEditMode ? "编辑成功" : "创建成功");
          this.formDialogVisible = false;
          this.handleSearch();
        }, 500);
      });
    },
    /**
     * 表单取消
     */
    handleFormCancel() {
      this.formDialogVisible = false;
      this.resetFormData();
    },
    /**
     * 重置表单
     */
    resetFormData() {
      this.formData = {
        paperName: "",
        paperType: "练习卷",
        positionIds: [],
        positionNames: "",
        examDuration: 60,
        passScore: 60,
        exercises: []
      };
      this.$refs.paperForm && this.$refs.paperForm.resetFields();
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      this.detailData = {
        ...row,
        examDurationText: row.examDuration ? `${row.examDuration}分钟` : "-",
        positionNames: row.positionNames || "-"
      };
      this.detailDialogVisible = true;
    },
    /**
     * 编辑
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      this.formDialogTitle = "编辑试卷";
      this.isEditMode = true;
      this.editId = row.id;
      this.formData = {
        paperName: row.paperName,
        paperType: row.paperType || "练习卷",
        positionNames: row.positionNames || "",
        positionIds: [],
        examDuration: row.examDuration || 60,
        passScore: row.passScore ?? 60,
        exercises: []
      };
      this.formDialogVisible = true;
    },
    /**
     * 删除
     * @param {Object} row - 行数据
     */
    handleDelete(row) {
      this.$confirm("确认删除该试卷吗？", "提示", {
        type: "warning"
      })
        .then(() => {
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
.exam-paper-library {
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

.exercise-list {
  margin-top: 8px;
  padding: 8px;
  background: #f5f7fa;
  border-radius: 4px;
  min-height: 40px;
}
</style>
