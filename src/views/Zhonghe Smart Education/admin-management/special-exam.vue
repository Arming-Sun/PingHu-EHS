<template>
  <page-card :title="$route.meta.title" border>
    <div class="special-exam-page">
      <space-table-page
        v-loading="tableLoading"
        :action="handleSearch"
        :columns="tableColumns"
        :table-data="tableData"
        :search-form="searchForm"
        :search-props="searchProps"
        :page-props="pageProps"
      >
        <template #search>
          <el-input
            v-model="searchForm.examName"
            class="search-input"
            placeholder="考试名称"
            clearable
            @keyup.enter.native="handleSearch"
          />
          <el-select
            v-model="searchForm.trainingType"
            placeholder="培训类型"
            clearable
            style="width: 140px; margin-right: 10px;"
          >
            <el-option label="法律法规" value="法律法规" />
            <el-option label="岗位技术" value="岗位技术" />
          </el-select>
          <el-select
            v-model="searchForm.examType"
            placeholder="考试类型"
            clearable
            style="width: 140px; margin-right: 10px;"
          >
            <el-option label="线上答题" value="线上答题" />
            <el-option label="手指口述" value="手指口述" />
          </el-select>
          <el-button @click="handleReset">重置</el-button>
        </template>

        <template #searchBtns>
          <el-button type="primary" icon="el-icon-plus" @click="handleAdd">
            新增
          </el-button>
        </template>

        <template #publishStatus="{ row }">
          <el-tag
            :type="row.publishStatus === '已发布' ? 'success' : 'info'"
            size="small"
          >
            {{ row.publishStatus }}
          </el-tag>
        </template>

        <template #columnAfter>
          <el-table-column label="操作" width="260" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" @click="handleDetail(scope.row)">
                详情
              </el-button>
              <el-button type="text" @click="handleEdit(scope.row)">
                编辑
              </el-button>
              <el-button
                v-if="scope.row.publishStatus === '已发布'"
                type="text"
                @click="handlePublish(scope.row, false)"
              >
                取消发布
              </el-button>
              <el-button
                v-else
                type="text"
                @click="handlePublish(scope.row, true)"
              >
                发布
              </el-button>
              <el-button
                type="text"
                class="danger-text"
                @click="handleDelete(scope.row)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </template>
      </space-table-page>

      <!-- 新增/编辑弹窗 -->
      <space-dialog
        :visible.sync="formDialogVisible"
        :title="formDialogTitle"
        width="800px"
        @cancel="handleFormCancel"
      >
        <el-form
          ref="examForm"
          :model="formData"
          :rules="formRules"
          label-width="120px"
          size="small"
        >
          <el-form-item label="考试名称" prop="examName">
            <el-input
              v-model="formData.examName"
              placeholder="请输入考试名称"
            />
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
          <el-form-item label="培训类型" prop="trainingType">
            <el-select
              v-model="formData.trainingType"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="法律法规" value="法律法规" />
              <el-option label="岗位技术" value="岗位技术" />
            </el-select>
          </el-form-item>
          <el-form-item label="目标问题类型" prop="targetQuestionType">
            <el-select
              v-model="formData.targetQuestionType"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="应知类" value="应知类" />
              <el-option label="应会类" value="应会类" />
              <el-option label="拓展类" value="拓展类" />
            </el-select>
          </el-form-item>
          <el-form-item label="考试类型" prop="examType">
            <el-select
              v-model="formData.examType"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="线上答题" value="线上答题" />
              <el-option label="手指口述" value="手指口述" />
            </el-select>
          </el-form-item>
          <el-form-item label="考试时间" prop="examDuration">
            <el-input-number
              v-model="formData.examDuration"
              :min="1"
              :max="300"
              placeholder="分钟"
              style="width: 200px;"
            />
            <span style="margin-left: 8px;">分钟</span>
          </el-form-item>
          <el-form-item label="合格分" prop="passScore">
            <el-input-number
              v-model="formData.passScore"
              :min="0"
              :max="100"
              style="width: 200px;"
            />
          </el-form-item>
          <el-form-item label="优秀分" prop="excellentScore">
            <el-input-number
              v-model="formData.excellentScore"
              :min="0"
              :max="100"
              style="width: 200px;"
            />
          </el-form-item>
          <el-form-item label="是否允许重考" prop="allowRetry">
            <el-radio-group v-model="formData.allowRetry">
              <el-radio :label="true">是</el-radio>
              <el-radio :label="false">否</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item
            v-if="formData.allowRetry"
            label="允许重考次数"
            prop="retryCount"
          >
            <el-input-number
              v-model="formData.retryCount"
              :min="1"
              :max="10"
              style="width: 200px;"
            />
          </el-form-item>
          <el-form-item label="有效期" prop="validDate">
            <el-date-picker
              v-model="formData.validDate"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              value-format="yyyy-MM-dd HH:mm:ss"
              style="width: 100%;"
            />
          </el-form-item>
          <el-form-item label="关联习题">
            <el-button
              type="primary"
              size="small"
              @click="showExerciseSelect = true"
            >
              {{
                formData.exercises.length > 0
                  ? `已选${formData.exercises.length}题`
                  : "选择习题"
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
        title="选择习题"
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
          <el-table-column
            prop="questionName"
            label="题目名称"
            min-width="180"
          />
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
        title="考试详情"
        width="700px"
        @cancel="detailDialogVisible = false"
      >
        <detail-table
          v-if="detailData"
          title="基础信息"
          label-width="120px"
          :data="detailData"
          :props="detailProps"
        />
        <detail-table
          v-if="detailData && detailData.exercises"
          title="考题内容"
          label-width="120px"
          :data="{
            exerciseCount: detailData.exercises.length,
            totalScore: detailData.totalScore
          }"
          :props="[
            { label: '题目数量', prop: 'exerciseCount', span: 12 },
            { label: '总分', prop: 'totalScore', span: 12 }
          ]"
          style="margin-top: 20px;"
        />
        <template #footer>
          <el-button @click="detailDialogVisible = false">关闭</el-button>
        </template>
      </space-dialog>
    </div>
  </page-card>
</template>

<script>
export default {
  name: "SpecialExam",
  data() {
    return {
      tableLoading: false,
      searchForm: {
        examName: "",
        trainingType: "",
        examType: ""
      },
      tableData: [],
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      },
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      formDialogVisible: false,
      formDialogTitle: "新增考试",
      isEditMode: false,
      editId: null,
      submitLoading: false,
      formData: {
        examName: "",
        positionIds: [],
        positionNames: "",
        trainingType: "",
        targetQuestionType: "",
        examType: "线上答题",
        examDuration: 60,
        passScore: 60,
        excellentScore: 90,
        allowRetry: true,
        retryCount: 3,
        validDate: [],
        exercises: []
      },
      formRules: {
        examName: [
          { required: true, message: "请输入考试名称", trigger: "blur" }
        ],
        trainingType: [
          { required: true, message: "请选择培训类型", trigger: "change" }
        ],
        targetQuestionType: [
          { required: true, message: "请选择目标问题类型", trigger: "change" }
        ],
        examType: [
          { required: true, message: "请选择考试类型", trigger: "change" }
        ],
        examDuration: [
          { required: true, message: "请输入考试时间", trigger: "blur" }
        ],
        passScore: [
          { required: true, message: "请输入合格分", trigger: "blur" }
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
        { label: "考试名称", prop: "examName", span: 12 },
        { label: "适用岗位", prop: "positionNames", span: 12 },
        { label: "培训类型", prop: "trainingType", span: 12 },
        { label: "目标问题类型", prop: "targetQuestionType", span: 12 },
        { label: "考试类型", prop: "examType", span: 12 },
        { label: "考试时间", prop: "examDurationText", span: 12 },
        { label: "合格分", prop: "passScore", span: 12 },
        { label: "优秀分", prop: "excellentScore", span: 12 },
        { label: "是否允许重考", prop: "allowRetryText", span: 12 },
        { label: "有效期", prop: "validDateText", span: 24 }
      ]
    };
  },
  computed: {
    tableColumns() {
      return [
        { type: "index", label: "序号", attrs: { width: 60 } },
        { prop: "examName", label: "考试名称", attrs: { minWidth: 150 } },
        { prop: "positionNames", label: "适用岗位", attrs: { minWidth: 120 } },
        { prop: "trainingType", label: "培训类型", attrs: { width: 100 } },
        {
          prop: "targetQuestionType",
          label: "目标问题类型",
          attrs: { width: 120 }
        },
        { prop: "examType", label: "考试类型", attrs: { width: 100 } },
        {
          prop: "examDuration",
          label: "考试时间(分钟)",
          attrs: { width: 120 }
        },
        { prop: "totalScore", label: "总分", attrs: { width: 80 } },
        { prop: "passScore", label: "合格分", attrs: { width: 80 } },
        { prop: "excellentScore", label: "优秀分", attrs: { width: 80 } },
        { prop: "validDateText", label: "有效期", attrs: { minWidth: 180 } },
        {
          prop: "publishStatus",
          label: "发布状态",
          slot: true,
          attrs: { width: 100 }
        }
      ];
    },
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
    this.handleSearch();
  },
  methods: {
    /**
     * 加载考试列表
     */
    handleSearch() {
      this.tableLoading = true;
      // TODO: 调用API获取数据，使用Mock
      setTimeout(() => {
        this.tableData = [
          {
            id: 1,
            examName: "安全生产法律法规考试",
            positionNames: "精制主操、精制副操",
            trainingType: "法律法规",
            targetQuestionType: "应知类",
            examType: "线上答题",
            examDuration: 60,
            totalScore: 100,
            passScore: 60,
            excellentScore: 90,
            validDateText: "2024-01-01 至 2024-12-31",
            publishStatus: "已发布"
          },
          {
            id: 2,
            examName: "岗位技能测试",
            positionNames: "精制主操",
            trainingType: "岗位技术",
            targetQuestionType: "应会类",
            examType: "线上答题",
            examDuration: 90,
            totalScore: 100,
            passScore: 60,
            excellentScore: 85,
            validDateText: "2024-02-01 至 2024-06-30",
            publishStatus: "未发布"
          }
        ];
        if (this.searchForm.examName) {
          this.tableData = this.tableData.filter(item =>
            item.examName.includes(this.searchForm.examName)
          );
        }
        if (this.searchForm.trainingType) {
          this.tableData = this.tableData.filter(
            item => item.trainingType === this.searchForm.trainingType
          );
        }
        if (this.searchForm.examType) {
          this.tableData = this.tableData.filter(
            item => item.examType === this.searchForm.examType
          );
        }
        this.pageProps.total = this.tableData.length;
        this.tableLoading = false;
      }, 300);
    },
    /**
     * 重置搜索
     */
    handleReset() {
      this.searchForm = { examName: "", trainingType: "", examType: "" };
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 新增 - 跳转至创建向导页
     */
    handleAdd() {
      this.$router.push({ path: "/education-training/special-exam/create" });
    },
    /**
     * 编辑
     */
    handleEdit(row) {
      this.formDialogTitle = "编辑考试";
      this.isEditMode = true;
      this.editId = row.id;
      this.formData = {
        examName: row.examName,
        positionNames: row.positionNames,
        positionIds: [],
        trainingType: row.trainingType,
        targetQuestionType: row.targetQuestionType,
        examType: row.examType,
        examDuration: row.examDuration,
        passScore: row.passScore,
        excellentScore: row.excellentScore,
        allowRetry: true,
        retryCount: 3,
        validDate: row.validDateText ? row.validDateText.split(" 至 ") : [],
        exercises: []
      };
      this.formDialogVisible = true;
    },
    /**
     * 详情
     */
    handleDetail(row) {
      this.detailData = { ...row };
      this.detailData.allowRetryText = "是";
      this.detailData.examDurationText = `${row.examDuration}分钟`;
      this.detailData.validDateText = row.validDateText;
      this.detailData.exercises = [];
      this.detailData.totalScore = row.totalScore;
      this.detailDialogVisible = true;
    },
    /**
     * 发布/取消发布
     */
    handlePublish(row, publish) {
      const action = publish ? "发布" : "取消发布";
      this.$confirm(`确认${action}该考试吗？`, "提示", { type: "warning" })
        .then(() => {
          row.publishStatus = publish ? "已发布" : "未发布";
          this.$message.success(`${action}成功`);
        })
        .catch(() => {});
    },
    /**
     * 删除
     */
    handleDelete(row) {
      this.$confirm("确认删除该考试吗？", "提示", { type: "warning" })
        .then(() => {
          const idx = this.tableData.findIndex(item => item.id === row.id);
          if (idx > -1) {
            this.tableData.splice(idx, 1);
            this.pageProps.total = this.tableData.length;
          }
          this.$message.success("删除成功");
        })
        .catch(() => {});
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
      this.$refs.examForm.validate(valid => {
        if (!valid) return;
        if (this.formData.exercises.length === 0) {
          this.$message.warning("请至少选择一道习题");
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          this.submitLoading = false;
          this.$message.success(this.isEditMode ? "编辑成功" : "新增成功");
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
        examName: "",
        positionIds: [],
        positionNames: "",
        trainingType: "",
        targetQuestionType: "",
        examType: "线上答题",
        examDuration: 60,
        passScore: 60,
        excellentScore: 90,
        allowRetry: true,
        retryCount: 3,
        validDate: [],
        exercises: []
      };
      this.$refs.examForm && this.$refs.examForm.resetFields();
    }
  }
};
</script>

<style lang="scss" scoped>
.special-exam-page {
  ::v-deep .page-card__content {
    padding: 20px;
  }
}

.search-input {
  width: 200px;
  margin-right: 10px;
}

.danger-text {
  color: #f56c6c;
}

.exercise-list {
  margin-top: 8px;
  padding: 8px;
  background: #f5f7fa;
  border-radius: 4px;
  min-height: 40px;
}
</style>
