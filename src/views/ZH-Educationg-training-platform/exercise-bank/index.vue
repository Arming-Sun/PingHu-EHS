<template>
  <page-card :title="$route.meta.title" border class="exercise-bank">
    <!-- 列表页面 -->
    <template v-if="!isEditMode" #sider>
      <div class="tree-container">
        <div class="tree-header">
          <span>岗位架构</span>
          <el-button type="text" @click="handleCollapse">
            {{ isCollapsed ? "展开" : "收起" }}
          </el-button>
        </div>
        <div class="tree-search">
          <el-input
            v-model="filterText"
            placeholder="岗位名称"
            prefix-icon="el-icon-search"
            clearable
          />
        </div>
        <el-tree
          v-if="!isCollapsed"
          ref="positionTree"
          :data="treeData"
          :props="treeProps"
          :default-expanded-keys="defaultExpandedKeys"
          node-key="id"
          highlight-current
          :filter-node-method="filterNode"
          @node-click="handleNodeClick"
        />
      </div>
    </template>

    <space-table-page
      v-if="!isEditMode"
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-props="searchProps"
      :page-props="pageProps"
    >
      <template #search>
        <el-input
          v-model="searchForm.questionName"
          class="search-input"
          placeholder="题目名称"
          @keyup.enter.native="handleSearch"
        >
          <em
            slot="suffix"
            class="el-input__icon el-icon-search"
            @click="handleSearch"
          />
        </el-input>

        <el-select
          v-model="searchForm.targetQuestion"
          placeholder="目标问题"
          clearable
          style="width: 200px; margin-right: 10px;"
        >
          <el-option
            v-for="item in targetQuestionOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>

        <el-select
          v-model="searchForm.selectTargetQuestion"
          placeholder="选择目标问题"
          clearable
          style="width: 200px; margin-right: 10px;"
        >
          <el-option
            v-for="item in selectTargetQuestionOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>

        <el-button @click="handleReset">重置</el-button>
      </template>

      <template #searchBtns>
        <el-button type="primary" @click="handleQuickCreate">
          + 快速组卷
        </el-button>
        <el-button type="primary" @click="handleAIGenerate">
          AI生成习题
        </el-button>
        <el-button type="primary" icon="el-icon-plus" @click="handleCreate">
          + 创建习题
        </el-button>
      </template>

      <template #trainingType="{ row }">
        <span>{{ row.trainingType || "-" }}</span>
      </template>

      <template #targetQuestionType="{ row }">
        <span>{{ row.targetQuestionType || "-" }}</span>
      </template>

      <template #exerciseTag="{ row }">
        <el-tag
          v-for="(tag, index) in row.exerciseTags"
          :key="index"
          size="small"
          style="margin-right: 5px;"
        >
          {{ tag }}
        </el-tag>
        <span v-if="!row.exerciseTags || row.exerciseTags.length === 0">-</span>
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

    <!-- 编辑页面 -->
    <div v-if="isEditMode" class="edit-container">
      <div class="step-container">
        <el-steps :active="activeStep" finish-status="success">
          <el-step title="基础信息"></el-step>
          <el-step title="考题内容"></el-step>
        </el-steps>
      </div>

      <!-- 步骤1：基础信息 -->
      <div v-show="activeStep === 0" class="step-content">
        <form-box title="基础信息">
          <el-form
            ref="basicInfoForm"
            :model="basicInfoFormData"
            :rules="basicInfoRules"
            label-width="120px"
            size="small"
          >
            <el-form-item label="所属岗位" prop="positionId">
              <el-input
                v-model="basicInfoFormData.positionName"
                placeholder="请选择所属岗位"
                readonly
                @click.native="handleSelectPosition"
              >
                <el-button
                  slot="append"
                  icon="el-icon-search"
                  @click.stop="handleSelectPosition"
                >
                  选择
                </el-button>
              </el-input>
            </el-form-item>

            <el-form-item label="课程类型" prop="trainingType">
              <el-select
                v-model="basicInfoFormData.trainingType"
                placeholder="请选择课程类型"
                style="width: 100%"
              >
                <el-option label="法律法规" value="法律法规" />
                <el-option label="岗位技术" value="岗位技术" />
              </el-select>
            </el-form-item>

            <el-form-item label="目标问题类型" prop="targetQuestionType">
              <el-select
                v-model="basicInfoFormData.targetQuestionType"
                placeholder="请选择目标问题类型"
                style="width: 100%"
                :disabled="!basicInfoFormData.trainingType"
              >
                <el-option
                  v-for="option in computedTargetQuestionTypeOptions"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </el-select>
            </el-form-item>

            <el-form-item label="习题标签" prop="exerciseTags">
              <div class="exercise-tags-wrapper">
                <el-button
                  type="primary"
                  icon="el-icon-plus"
                  size="small"
                  @click="handleAddTag"
                >
                  + 添加标签
                </el-button>
                <div
                  v-if="basicInfoFormData.exerciseTags.length > 0"
                  class="tags-list"
                >
                  <el-tag
                    v-for="(tag, index) in basicInfoFormData.exerciseTags"
                    :key="index"
                    closable
                    style="margin-right: 10px; margin-top: 10px;"
                    @close="handleRemoveTag(index)"
                  >
                    {{ tag }}
                  </el-tag>
                </div>
                <el-select
                  v-if="showTagSelect"
                  v-model="selectedTag"
                  placeholder="选择标签"
                  style="width: 200px; margin-top: 10px;"
                  @change="handleTagSelectChange"
                >
                  <el-option
                    v-for="tag in availableTags"
                    :key="tag.value"
                    :label="tag.label"
                    :value="tag.value"
                  />
                </el-select>
              </div>
            </el-form-item>
          </el-form>
        </form-box>
      </div>

      <!-- 步骤2：考题内容 -->
      <div v-show="activeStep === 1" class="step-content">
        <form-box title="考题内容">
          <el-form
            ref="questionContentForm"
            :model="questionContentFormData"
            :rules="questionContentRules"
            label-width="120px"
            size="small"
          >
            <el-form-item label="考题类型" prop="questionType">
              <el-select
                v-model="questionContentFormData.questionType"
                placeholder="请选择题型"
                style="width: 100%"
              >
                <el-option label="单选题" value="single" />
                <el-option label="多选题" value="multiple" />
                <el-option label="判断题" value="judge" />
                <el-option label="填空题" value="fill" />
                <el-option label="简答题" value="essay" />
              </el-select>
            </el-form-item>

            <el-form-item label="题目名称" prop="questionName">
              <el-input
                v-model="questionContentFormData.questionName"
                placeholder="请输入题目名称"
                maxlength="200"
                show-word-limit
              />
            </el-form-item>

            <el-form-item label="题目内容" prop="questionContent">
              <el-input
                v-model="questionContentFormData.questionContent"
                type="textarea"
                :rows="6"
                placeholder="请输入题目内容"
                maxlength="1000"
                show-word-limit
              />
            </el-form-item>

            <!-- 选项配置（单选题、多选题） -->
            <template
              v-if="
                questionContentFormData.questionType === 'single' ||
                  questionContentFormData.questionType === 'multiple'
              "
            >
              <div class="option-config-section">
                <div class="option-config-title">选项配置</div>
                <el-form-item
                  v-for="(option, index) in questionContentFormData.options"
                  :key="index"
                  :label="`选项${String.fromCharCode(65 + index)}`"
                  :prop="`options.${index}.content`"
                  :rules="optionRules"
                  label-width="120px"
                >
                  <div class="option-item">
                    <el-radio
                      v-if="questionContentFormData.questionType === 'single'"
                      v-model="selectedOptionIndex"
                      :label="index"
                      @change="handleSingleChoiceChange(index)"
                    />
                    <el-checkbox v-else v-model="option.isCorrect" />
                    <el-input
                      v-model="option.content"
                      :placeholder="
                        `请输入选项${String.fromCharCode(65 + index)}内容`
                      "
                      class="option-input"
                    />
                    <el-button
                      v-if="questionContentFormData.options.length > 2"
                      type="text"
                      icon="el-icon-delete"
                      class="delete-option-btn"
                      @click="handleRemoveOption(index)"
                    >
                      删除
                    </el-button>
                  </div>
                </el-form-item>
                <el-form-item label-width="120px">
                  <el-button
                    type="primary"
                    icon="el-icon-plus"
                    size="small"
                    @click="handleAddOption"
                  >
                    + 添加选项
                  </el-button>
                </el-form-item>
              </div>
            </template>

            <!-- 判断题配置 -->
            <template v-if="questionContentFormData.questionType === 'judge'">
              <el-form-item label="正确答案" prop="correctAnswer">
                <el-radio-group v-model="questionContentFormData.correctAnswer">
                  <el-radio label="true">正确</el-radio>
                  <el-radio label="false">错误</el-radio>
                </el-radio-group>
              </el-form-item>
            </template>

            <!-- 填空题配置 -->
            <template v-if="questionContentFormData.questionType === 'fill'">
              <el-form-item label="正确答案" prop="correctAnswer">
                <el-input
                  v-model="questionContentFormData.correctAnswer"
                  placeholder="请输入正确答案"
                />
              </el-form-item>
            </template>

            <!-- 简答题配置 -->
            <template v-if="questionContentFormData.questionType === 'essay'">
              <el-form-item label="参考答案" prop="referenceAnswer">
                <el-input
                  v-model="questionContentFormData.referenceAnswer"
                  type="textarea"
                  :rows="6"
                  placeholder="请输入参考答案"
                  maxlength="1000"
                  show-word-limit
                />
              </el-form-item>
            </template>

            <el-form-item label="分值" prop="score">
              <div class="score-input-wrapper">
                <el-input-number
                  v-model="questionContentFormData.score"
                  :min="0"
                  :max="100"
                  placeholder="请输入分值"
                  style="width: 200px;"
                />
                <span class="score-unit">分</span>
              </div>
            </el-form-item>

            <el-form-item label="难度等级" prop="difficulty">
              <el-select
                v-model="questionContentFormData.difficulty"
                placeholder="请选择难度等级"
                style="width: 100%"
              >
                <el-option label="简单" value="easy" />
                <el-option label="中等" value="medium" />
                <el-option label="困难" value="hard" />
              </el-select>
            </el-form-item>
          </el-form>
        </form-box>
      </div>

      <!-- 底部按钮 -->
      <div class="footer-actions">
        <el-button @click="handleCancelEdit">取消</el-button>
        <el-button v-if="activeStep > 0" @click="handlePrev">上一步</el-button>
        <el-button v-if="activeStep < 1" type="primary" @click="handleNext">
          下一步
        </el-button>
        <el-button
          v-if="activeStep === 1"
          type="primary"
          :loading="submitLoading"
          @click="handleUpdateSubmit"
        >
          确定
        </el-button>
      </div>

      <!-- 选择岗位弹窗 -->
      <space-dialog
        :visible.sync="selectPositionDialogVisible"
        title="选择岗位"
        width="600px"
        @cancel="selectPositionDialogVisible = false"
      >
        <div class="select-position-dialog">
          <el-input
            v-model="positionFilterText"
            placeholder="搜索岗位名称"
            prefix-icon="el-icon-search"
            clearable
            style="margin-bottom: 15px;"
          />
          <el-tree
            ref="positionSelectTree"
            :data="positionTreeData"
            :props="treeProps"
            :filter-node-method="filterPositionNode"
            node-key="id"
            highlight-current
            @node-click="handlePositionNodeClick"
          />
        </div>
        <template #footer>
          <el-button @click="selectPositionDialogVisible = false"
            >取消</el-button
          >
          <el-button
            type="primary"
            :disabled="!selectedPositionId"
            @click="handleConfirmPosition"
          >
            确定
          </el-button>
        </template>
      </space-dialog>
    </div>

    <!-- 详情弹窗 -->
    <space-dialog
      :visible.sync="detailDialogVisible"
      title="习题详情"
      width="800px"
      @cancel="detailDialogVisible = false"
    >
      <div class="detail-content">
        <detail-table
          title="基础信息"
          label-width="120px"
          :data="detailBasicInfo"
          :props="detailBasicProps"
        >
          <template #exerciseTags="{ data }">
            <el-tag
              v-for="(tag, index) in data.exerciseTags"
              :key="index"
              size="small"
              style="margin-right: 5px;"
            >
              {{ tag }}
            </el-tag>
            <span v-if="!data.exerciseTags || data.exerciseTags.length === 0"
              >-</span
            >
          </template>
        </detail-table>
        <detail-table
          title="考题内容"
          label-width="120px"
          :data="detailQuestionInfo"
          :props="detailQuestionProps"
          style="margin-top: 20px;"
        >
          <template #correctAnswerDisplay="{ data }">
            <div
              v-if="data.options && data.options.length > 0"
              class="options-display"
            >
              <div
                v-for="(option, index) in data.options"
                :key="index"
                class="option-item"
              >
                <span class="option-label"
                  >{{ String.fromCharCode(65 + index) }}.</span
                >
                <span class="option-content">{{ option.content }}</span>
                <el-tag
                  v-if="option.isCorrect"
                  type="success"
                  size="mini"
                  style="margin-left: 10px;"
                >
                  正确答案
                </el-tag>
              </div>
            </div>
            <span v-else>{{ data.correctAnswerDisplay }}</span>
          </template>
        </detail-table>
      </div>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import FormBox from "@/components/FormBox/index.vue";

export default {
  name: "ExerciseBank",
  components: {
    FormBox
  },
  data() {
    return {
      // 编辑模式标识
      isEditMode: false,
      // 当前编辑的习题ID
      currentEditId: null,
      // 树形控件相关
      filterText: "",
      isCollapsed: false,
      treeData: [],
      treeProps: {
        children: "children",
        label: "label"
      },
      defaultExpandedKeys: ["1-1-1"],
      selectedPositionId: null,
      // 表格加载状态
      tableLoading: false,
      // 搜索表单
      searchForm: {
        questionName: "",
        targetQuestion: "",
        selectTargetQuestion: ""
      },
      // 目标问题选项（Mock数据）
      targetQuestionOptions: [
        { label: "精制岗位的主要生产目的是什么？", value: "1" },
        { label: "安全生产的基本要求", value: "2" },
        { label: "溶剂精馏原理和目的", value: "3" }
      ],
      // 选择目标问题选项（Mock数据）
      selectTargetQuestionOptions: [
        { label: "应知类", value: "knowledge" },
        { label: "应会类", value: "skill" },
        { label: "拓展类", value: "expand" }
      ],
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
      // 详情弹窗
      detailDialogVisible: false,
      detailBasicInfo: {},
      detailBasicProps: [
        { label: "所属岗位", prop: "positionName", span: 12 },
        { label: "课程类型", prop: "trainingType", span: 12 },
        { label: "目标问题类型", prop: "targetQuestionType", span: 12 },
        { label: "习题标签", prop: "exerciseTags", span: 12, slot: true }
      ],
      detailQuestionInfo: {},
      detailQuestionProps: [
        { label: "题目名称", prop: "questionName", span: 24 },
        { label: "题目内容", prop: "questionContent", span: 24 },
        { label: "考题类型", prop: "questionTypeLabel", span: 12 },
        { label: "分值", prop: "score", span: 12 },
        { label: "难度等级", prop: "difficultyLabel", span: 12 },
        {
          label: "正确答案",
          prop: "correctAnswerDisplay",
          span: 24,
          slot: true
        }
      ],
      // 编辑表单相关
      activeStep: 0,
      submitLoading: false,
      // 步骤1：基础信息表单数据
      basicInfoFormData: {
        positionId: "",
        positionName: "",
        trainingType: "",
        targetQuestionType: "",
        exerciseTags: []
      },
      // 步骤1：基础信息表单验证规则
      basicInfoRules: {
        positionId: [
          { required: true, message: "请选择所属岗位", trigger: "change" }
        ],
        trainingType: [
          { required: true, message: "请选择课程类型", trigger: "change" }
        ],
        targetQuestionType: [
          { required: true, message: "请选择目标问题类型", trigger: "change" }
        ],
        exerciseTags: [
          {
            validator: (rule, value, callback) => {
              if (!value || value.length === 0) {
                callback(new Error("请至少添加一个习题标签"));
              } else {
                callback();
              }
            },
            trigger: "change"
          }
        ]
      },
      // 步骤2：考题内容表单数据
      questionContentFormData: {
        questionName: "",
        questionType: "",
        questionContent: "",
        options: [
          { content: "", isCorrect: false },
          { content: "", isCorrect: false }
        ],
        correctAnswer: "",
        referenceAnswer: "",
        score: 5,
        difficulty: "easy"
      },
      // 单选题选中的选项索引
      selectedOptionIndex: null,
      // 步骤2：考题内容表单验证规则
      questionContentRules: {
        questionName: [
          { required: true, message: "请输入题目名称", trigger: "blur" },
          { max: 200, message: "题目名称不能超过200个字符", trigger: "blur" }
        ],
        questionType: [
          { required: true, message: "请选择考题类型", trigger: "change" }
        ],
        questionContent: [
          { required: true, message: "请输入题目内容", trigger: "blur" },
          { max: 1000, message: "题目内容不能超过1000个字符", trigger: "blur" }
        ],
        correctAnswer: [
          {
            validator: (rule, value, callback) => {
              if (
                this.questionContentFormData.questionType === "judge" ||
                this.questionContentFormData.questionType === "fill"
              ) {
                if (!value) {
                  callback(new Error("请输入正确答案"));
                } else {
                  callback();
                }
              } else {
                callback();
              }
            },
            trigger: "blur"
          }
        ],
        score: [
          { required: true, message: "请输入分值", trigger: "blur" },
          {
            type: "number",
            min: 0,
            max: 100,
            message: "分值必须在0-100之间",
            trigger: "blur"
          }
        ],
        difficulty: [
          { required: true, message: "请选择难度等级", trigger: "change" }
        ]
      },
      // 选项验证规则
      optionRules: [
        { required: true, message: "请输入选项内容", trigger: "blur" }
      ],
      // 习题标签相关
      showTagSelect: false,
      selectedTag: "",
      availableTags: [
        { label: "安全", value: "安全" },
        { label: "基础", value: "基础" },
        { label: "操作", value: "操作" },
        { label: "技能", value: "技能" },
        { label: "技术", value: "技术" },
        { label: "拓展", value: "拓展" }
      ],
      // 岗位选择相关
      selectPositionDialogVisible: false,
      positionFilterText: "",
      positionTreeData: [],
      selectedPositionIdForEdit: null,
      selectedPositionNameForEdit: ""
    };
  },
  computed: {
    /**
     * 目标问题类型选项（根据课程类型动态变化）
     */
    computedTargetQuestionTypeOptions() {
      if (!this.basicInfoFormData.trainingType) {
        return [];
      }
      if (this.basicInfoFormData.trainingType === "法律法规") {
        return [{ label: "应知类", value: "应知类" }];
      } else if (this.basicInfoFormData.trainingType === "岗位技术") {
        return [
          { label: "应知类", value: "应知类" },
          { label: "应会类", value: "应会类" },
          { label: "拓展类", value: "拓展类" }
        ];
      }
      return [];
    },
    // 表格列配置
    tableProps() {
      return [
        {
          type: "selection",
          attrs: { width: 55, align: "center" }
        },
        {
          type: "index",
          label: "序号",
          attrs: { width: 80, align: "center" }
        },
        {
          prop: "trainingType",
          label: "课程类型",
          slot: true,
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "targetQuestionType",
          label: "目标问题类型",
          slot: true,
          attrs: { minWidth: 140, align: "center" }
        },
        {
          prop: "exerciseTag",
          label: "习题标签",
          slot: true,
          attrs: { minWidth: 120 }
        },
        {
          prop: "questionName",
          label: "题目名称",
          attrs: { minWidth: 200 }
        },
        {
          prop: "questionType",
          label: "试题类型",
          attrs: { minWidth: 120, align: "center" }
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
    }
  },
  watch: {
    // 监听树形过滤文本变化
    filterText(val) {
      if (this.$refs.positionTree) {
        this.$refs.positionTree.filter(val);
      }
    },
    // 监听课程类型变化
    "basicInfoFormData.trainingType"(newVal) {
      // 如果课程类型是法律法规，自动设置为应知类
      if (newVal === "法律法规") {
        this.$nextTick(() => {
          this.basicInfoFormData.targetQuestionType = "应知类";
        });
      } else if (
        newVal === "岗位技术" &&
        this.basicInfoFormData.targetQuestionType === "应知类"
      ) {
        // 如果从法律法规切换到岗位技术，清空目标问题类型
        this.basicInfoFormData.targetQuestionType = "";
      }
    },
    // 监听岗位过滤文本
    positionFilterText(val) {
      if (this.$refs.positionSelectTree) {
        this.$refs.positionSelectTree.filter(val);
      }
    },
    // 监听题型变化，重置选项状态
    "questionContentFormData.questionType"(newVal) {
      // 重置单选题选中状态
      this.selectedOptionIndex = null;
      // 重置所有选项的正确答案状态
      this.questionContentFormData.options.forEach(option => {
        option.isCorrect = false;
      });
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
      this.initTreeData();
      this.handleSearch();
    },
    /**
     * 初始化树形数据
     */
    initTreeData() {
      // Mock数据 - 岗位架构树
      this.treeData = [
        {
          id: "1",
          label: "产品研发中心",
          children: [
            {
              id: "1-1",
              label: "技术质量部",
              children: [
                {
                  id: "1-1-1",
                  label: "生产班组安全生产",
                  children: [
                    { id: "1-1-1-1", label: "生产班组班长" },
                    { id: "1-1-1-2", label: "生产班组副班长" },
                    { id: "1-1-1-3", label: "精制主操" },
                    { id: "1-1-1-4", label: "精制副操" },
                    { id: "1-1-1-5", label: "聚合主操" },
                    { id: "1-1-1-6", label: "聚合副操" },
                    { id: "1-1-1-7", label: "脱挥主操" },
                    { id: "1-1-1-8", label: "脱挥副操" },
                    { id: "1-1-1-9", label: "凝聚后处理主操" },
                    { id: "1-1-1-10", label: "凝聚后处理副操" }
                  ]
                },
                {
                  id: "1-1-2",
                  label: "化验班组安全生产",
                  children: []
                }
              ]
            }
          ]
        }
      ];
    },
    /**
     * 树节点过滤方法
     * @param {String} value - 过滤值
     * @param {Object} data - 节点数据
     */
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    /**
     * 树节点点击事件
     * @param {Object} data - 节点数据
     */
    handleNodeClick(data) {
      this.selectedPositionId = data.id;
      this.handleSearch();
    },
    /**
     * 收起/展开树
     */
    handleCollapse() {
      this.isCollapsed = !this.isCollapsed;
    },
    /**
     * 搜索
     */
    handleSearch() {
      this.tableLoading = true;
      // TODO: 调用API获取数据
      // 模拟API调用
      setTimeout(() => {
        // Mock数据 - 所有习题数据
        const allExerciseData = [
          {
            id: 1,
            trainingType: "法律法规",
            targetQuestionType: "应知类",
            exerciseTags: [],
            questionName: "",
            questionType: "单选题",
            creator: "",
            createTime: "",
            updateTime: ""
          },
          {
            id: 2,
            trainingType: "岗位技术",
            targetQuestionType: "应会类",
            exerciseTags: [],
            questionName: "",
            questionType: "多选题",
            creator: "",
            createTime: "",
            updateTime: ""
          },
          {
            id: 3,
            trainingType: "法律法规",
            targetQuestionType: "应知类",
            exerciseTags: ["安全", "基础"],
            questionName: "安全生产法律法规基础知识",
            questionType: "单选题",
            creator: "张三",
            createTime: "2024-01-15 10:30:00",
            updateTime: "2024-01-20 14:20:00"
          },
          {
            id: 4,
            trainingType: "岗位技术",
            targetQuestionType: "应会类",
            exerciseTags: ["操作", "技能"],
            questionName: "精制操作流程规范",
            questionType: "多选题",
            creator: "李四",
            createTime: "2024-01-16 09:15:00",
            updateTime: "2024-01-18 16:45:00"
          },
          {
            id: 5,
            trainingType: "岗位技术",
            targetQuestionType: "拓展类",
            exerciseTags: ["技术", "拓展"],
            questionName: "岗位技术拓展知识",
            questionType: "判断题",
            creator: "王五",
            createTime: "2024-01-17 11:20:00",
            updateTime: "2024-01-19 09:30:00"
          }
        ];

        // 根据选中的岗位ID过滤数据
        let filteredData = allExerciseData;
        if (this.selectedPositionId) {
          // TODO: 根据岗位ID过滤习题数据
          // 这里暂时不过滤，实际应该根据岗位关联的目标问题来过滤
        }

        // 根据题目名称过滤
        if (this.searchForm.questionName) {
          filteredData = filteredData.filter(
            item =>
              item.questionName &&
              item.questionName.indexOf(this.searchForm.questionName) !== -1
          );
        }

        // 根据目标问题过滤
        if (this.searchForm.targetQuestion) {
          // TODO: 根据目标问题过滤
        }

        // 根据选择目标问题类型过滤
        if (this.searchForm.selectTargetQuestion) {
          filteredData = filteredData.filter(item => {
            if (this.searchForm.selectTargetQuestion === "knowledge") {
              return item.targetQuestionType === "应知类";
            } else if (this.searchForm.selectTargetQuestion === "skill") {
              return item.targetQuestionType === "应会类";
            } else if (this.searchForm.selectTargetQuestion === "expand") {
              return item.targetQuestionType === "拓展类";
            }
            return true;
          });
        }

        this.tableData = filteredData;
        this.pageProps.total = filteredData.length;
        this.tableLoading = false;
      }, 300);
    },
    /**
     * 重置搜索
     */
    handleReset() {
      this.searchForm = {
        questionName: "",
        targetQuestion: "",
        selectTargetQuestion: ""
      };
      this.selectedPositionId = null;
      this.filterText = "";
      if (this.$refs.positionTree) {
        this.$refs.positionTree.setCurrentKey(null);
      }
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 快速组卷
     */
    handleQuickCreate() {
      this.$message.info("快速组卷功能待实现");
      // TODO: 打开快速组卷弹窗或跳转页面
    },
    /**
     * AI生成习题
     */
    handleAIGenerate() {
      this.$message.info("AI生成习题功能待实现");
      // TODO: 打开AI生成习题弹窗或跳转页面
    },
    /**
     * 创建习题
     */
    handleCreate() {
      // 获取当前选中的岗位信息（如果有）
      let positionId = null;
      let positionName = "";

      if (this.selectedPositionId) {
        // 获取选中的岗位名称
        const selectedNode = this.findNodeById(
          this.treeData,
          this.selectedPositionId
        );
        positionName = selectedNode ? selectedNode.label : "";
        positionId = this.selectedPositionId;
      }

      // 跳转到创建习题页面，传递岗位信息（如果有选中的岗位）
      const routeParams = {};
      if (positionId) {
        routeParams.positionId = positionId;
        routeParams.positionName = positionName;
      }

      this.$router.push({
        path: "/education-training/exercise-bank/create",
        params: routeParams
      });
    },
    /**
     * 在树数据中查找节点
     * @param {Array} treeData - 树数据
     * @param {String} id - 节点ID
     */
    findNodeById(treeData, id) {
      for (let node of treeData) {
        if (node.id === id) {
          return node;
        }
        if (node.children && node.children.length > 0) {
          const found = this.findNodeById(node.children, id);
          if (found) {
            return found;
          }
        }
      }
      return null;
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      // TODO: 调用API获取完整的习题详情数据
      // 这里使用Mock数据，实际应该根据row.id调用API获取完整数据
      const mockDetailData = this.getMockDetailData(row);

      // 设置基础信息
      this.detailBasicInfo = {
        positionName: mockDetailData.positionName || "-",
        trainingType: row.trainingType || "-",
        targetQuestionType: row.targetQuestionType || "-",
        exerciseTags: row.exerciseTags || []
      };

      // 设置考题内容信息
      const questionTypeMap = {
        single: "单选题",
        multiple: "多选题",
        judge: "判断题",
        fill: "填空题",
        essay: "简答题"
      };
      const difficultyMap = {
        easy: "简单",
        medium: "中等",
        hard: "困难"
      };

      let correctAnswerDisplay = "-";
      if (
        mockDetailData.questionType === "single" ||
        mockDetailData.questionType === "multiple"
      ) {
        const correctOptions = mockDetailData.options
          ? mockDetailData.options
              .map((opt, index) =>
                opt.isCorrect ? String.fromCharCode(65 + index) : null
              )
              .filter(Boolean)
          : [];
        correctAnswerDisplay =
          correctOptions.length > 0 ? correctOptions.join("、") : "-";
      } else if (mockDetailData.questionType === "judge") {
        correctAnswerDisplay =
          mockDetailData.correctAnswer === "true" ? "正确" : "错误";
      } else if (mockDetailData.questionType === "fill") {
        correctAnswerDisplay = mockDetailData.correctAnswer || "-";
      } else if (mockDetailData.questionType === "essay") {
        correctAnswerDisplay = mockDetailData.referenceAnswer || "-";
      }

      this.detailQuestionInfo = {
        questionName: mockDetailData.questionName || row.questionName || "-",
        questionContent: mockDetailData.questionContent || "-",
        questionTypeLabel:
          questionTypeMap[mockDetailData.questionType] ||
          row.questionType ||
          "-",
        score: mockDetailData.score || "-",
        difficultyLabel: difficultyMap[mockDetailData.difficulty] || "-",
        correctAnswerDisplay: correctAnswerDisplay,
        options: mockDetailData.options || []
      };

      this.detailDialogVisible = true;
    },
    /**
     * 获取Mock详情数据
     * @param {Object} row - 行数据
     */
    getMockDetailData(row) {
      // Mock数据 - 根据row.id返回对应的完整数据
      const mockDataMap = {
        3: {
          positionName: "精制主操",
          questionName: "安全生产法律法规基础知识",
          questionContent: "安全生产法律法规的基本要求是什么？",
          questionType: "single",
          options: [
            { content: "遵守法律法规", isCorrect: true },
            { content: "提高生产效率", isCorrect: false },
            { content: "降低成本", isCorrect: false },
            { content: "增加产量", isCorrect: false }
          ],
          score: 10,
          difficulty: "easy"
        },
        4: {
          positionName: "精制主操",
          questionName: "精制操作流程规范",
          questionContent: "精制操作流程包括哪些步骤？",
          questionType: "multiple",
          options: [
            { content: "准备工作", isCorrect: true },
            { content: "设备检查", isCorrect: true },
            { content: "开始操作", isCorrect: true },
            { content: "记录数据", isCorrect: false }
          ],
          score: 15,
          difficulty: "medium"
        },
        5: {
          positionName: "精制主操",
          questionName: "岗位技术拓展知识",
          questionContent: "精制岗位的技术要求是否正确？",
          questionType: "judge",
          correctAnswer: "true",
          score: 5,
          difficulty: "easy"
        }
      };
      return (
        mockDataMap[row.id] || {
          positionName: "-",
          questionName: row.questionName || "-",
          questionContent: "-",
          questionType: "single",
          options: [],
          score: 5,
          difficulty: "easy"
        }
      );
    },
    /**
     * 编辑
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      this.currentEditId = row.id;
      // TODO: 调用API获取完整的习题数据
      // 这里使用Mock数据，实际应该根据row.id调用API获取完整数据
      const mockEditData = this.getMockDetailData(row);

      // 设置基础信息表单数据
      this.basicInfoFormData = {
        positionId: mockEditData.positionId || "1-1-1-3",
        positionName: mockEditData.positionName || "精制主操",
        trainingType: row.trainingType || "",
        targetQuestionType: row.targetQuestionType || "",
        exerciseTags: row.exerciseTags || []
      };

      // 设置考题内容表单数据
      const questionTypeMap = {
        单选题: "single",
        多选题: "multiple",
        判断题: "judge",
        填空题: "fill",
        简答题: "essay"
      };

      this.questionContentFormData = {
        questionName: mockEditData.questionName || row.questionName || "",
        questionType:
          questionTypeMap[row.questionType] ||
          mockEditData.questionType ||
          "single",
        questionContent: mockEditData.questionContent || "",
        options:
          mockEditData.options && mockEditData.options.length > 0
            ? mockEditData.options
            : [
                { content: "", isCorrect: false },
                { content: "", isCorrect: false }
              ],
        correctAnswer: mockEditData.correctAnswer || "",
        referenceAnswer: mockEditData.referenceAnswer || "",
        score: mockEditData.score || 5,
        difficulty: mockEditData.difficulty || "easy"
      };

      // 设置单选题选中状态
      if (this.questionContentFormData.questionType === "single") {
        const correctIndex = this.questionContentFormData.options.findIndex(
          opt => opt.isCorrect
        );
        this.selectedOptionIndex = correctIndex !== -1 ? correctIndex : null;
      }

      // 切换到编辑模式
      this.isEditMode = true;
      this.activeStep = 0;

      // 加载岗位树数据
      this.loadPositionTree();
    },
    /**
     * 删除
     * @param {Object} row - 行数据
     */
    handleDelete(row) {
      this.$confirm("确认删除该习题吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          // TODO: 调用删除API
          // 模拟API调用
          setTimeout(() => {
            const index = this.tableData.findIndex(item => item.id === row.id);
            if (index > -1) {
              this.tableData.splice(index, 1);
              this.pageProps.total = this.tableData.length;
            }
            this.$message.success("删除成功");
            // 刷新列表数据
            this.handleSearch();
          }, 300);
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    },
    /**
     * 加载岗位架构树数据
     */
    async loadPositionTree() {
      // TODO: 调用API获取岗位架构数据
      // 使用与列表页相同的Mock数据
      this.positionTreeData = [
        {
          id: "1",
          label: "产品研发中心",
          children: [
            {
              id: "1-1",
              label: "技术质量部",
              children: [
                {
                  id: "1-1-1",
                  label: "生产班组安全生产",
                  children: [
                    { id: "1-1-1-1", label: "生产班组班长" },
                    { id: "1-1-1-2", label: "生产班组副班长" },
                    { id: "1-1-1-3", label: "精制主操" },
                    { id: "1-1-1-4", label: "精制副操" },
                    { id: "1-1-1-5", label: "聚合主操" },
                    { id: "1-1-1-6", label: "聚合副操" },
                    { id: "1-1-1-7", label: "脱挥主操" },
                    { id: "1-1-1-8", label: "脱挥副操" },
                    { id: "1-1-1-9", label: "凝聚后处理主操" },
                    { id: "1-1-1-10", label: "凝聚后处理副操" }
                  ]
                },
                {
                  id: "1-1-2",
                  label: "化验班组安全生产",
                  children: []
                }
              ]
            }
          ]
        }
      ];
    },
    /**
     * 选择岗位
     */
    handleSelectPosition() {
      this.selectPositionDialogVisible = true;
      this.positionFilterText = "";
      this.selectedPositionIdForEdit = null;
      this.selectedPositionNameForEdit = "";
    },
    /**
     * 岗位节点过滤
     */
    filterPositionNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    /**
     * 岗位节点点击
     */
    handlePositionNodeClick(data) {
      this.selectedPositionIdForEdit = data.id;
      this.selectedPositionNameForEdit = data.label;
    },
    /**
     * 确认选择岗位
     */
    handleConfirmPosition() {
      if (!this.selectedPositionIdForEdit) {
        this.$message.warning("请选择岗位");
        return;
      }
      this.basicInfoFormData.positionId = this.selectedPositionIdForEdit;
      this.basicInfoFormData.positionName = this.selectedPositionNameForEdit;
      this.selectPositionDialogVisible = false;
      this.$refs.basicInfoForm.validateField("positionId");
    },
    /**
     * 添加标签
     */
    handleAddTag() {
      this.showTagSelect = true;
    },
    /**
     * 标签选择变化
     */
    handleTagSelectChange(value) {
      if (value && !this.basicInfoFormData.exerciseTags.includes(value)) {
        this.basicInfoFormData.exerciseTags.push(value);
        this.$refs.basicInfoForm.validateField("exerciseTags");
      }
      this.selectedTag = "";
      this.showTagSelect = false;
    },
    /**
     * 删除标签
     */
    handleRemoveTag(index) {
      this.basicInfoFormData.exerciseTags.splice(index, 1);
      this.$refs.basicInfoForm.validateField("exerciseTags");
    },
    /**
     * 添加选项
     */
    handleAddOption() {
      if (this.questionContentFormData.options.length >= 6) {
        this.$message.warning("最多只能添加6个选项");
        return;
      }
      this.questionContentFormData.options.push({
        content: "",
        isCorrect: false
      });
    },
    /**
     * 删除选项
     */
    handleRemoveOption(index) {
      if (this.questionContentFormData.options.length <= 2) {
        this.$message.warning("至少需要保留2个选项");
        return;
      }
      this.questionContentFormData.options.splice(index, 1);
    },
    /**
     * 单选题答案变化（只能选择一个正确答案）
     */
    handleSingleChoiceChange(index) {
      this.selectedOptionIndex = index;
      this.questionContentFormData.options.forEach((option, i) => {
        option.isCorrect = i === index;
      });
    },
    /**
     * 上一步
     */
    handlePrev() {
      if (this.activeStep > 0) {
        this.activeStep--;
      }
    },
    /**
     * 下一步
     */
    handleNext() {
      this.$refs.basicInfoForm.validate(valid => {
        if (valid) {
          this.activeStep++;
        } else {
          // 滚动到第一个错误字段
          const firstErrorField = this.$refs.basicInfoForm.fields.find(
            field => field.validateState === "error"
          );
          if (firstErrorField) {
            firstErrorField.$el.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
          }
        }
      });
    },
    /**
     * 更新提交
     */
    handleUpdateSubmit() {
      // 验证步骤2的表单
      this.$refs.questionContentForm.validate(valid => {
        if (!valid) {
          // 滚动到第一个错误字段
          const firstErrorField = this.$refs.questionContentForm.fields.find(
            field => field.validateState === "error"
          );
          if (firstErrorField) {
            firstErrorField.$el.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
          }
          return false;
        }

        // 验证选项（单选题、多选题）
        if (
          this.questionContentFormData.questionType === "single" ||
          this.questionContentFormData.questionType === "multiple"
        ) {
          const hasCorrectAnswer = this.questionContentFormData.options.some(
            option => option.isCorrect
          );
          if (!hasCorrectAnswer) {
            this.$message.warning("请至少设置一个正确答案");
            return false;
          }
          const hasEmptyOption = this.questionContentFormData.options.some(
            option => !option.content
          );
          if (hasEmptyOption) {
            this.$message.warning("请填写所有选项内容");
            return false;
          }
        }

        // 初始化单选题选中状态
        if (this.questionContentFormData.questionType === "single") {
          const correctIndex = this.questionContentFormData.options.findIndex(
            option => option.isCorrect
          );
          if (correctIndex !== -1) {
            this.selectedOptionIndex = correctIndex;
          }
        }

        this.submitLoading = true;
        // TODO: 调用API更新数据
        const updateData = {
          id: this.currentEditId,
          ...this.basicInfoFormData,
          ...this.questionContentFormData
        };
        console.log("更新数据:", updateData);

        // 模拟API调用
        setTimeout(() => {
          this.submitLoading = false;
          this.$message.success("更新成功");
          // 退出编辑模式，返回列表
          this.isEditMode = false;
          this.currentEditId = null;
          this.activeStep = 0;
          // 刷新列表数据
          this.handleSearch();
        }, 1000);
      });
    },
    /**
     * 取消编辑
     */
    handleCancelEdit() {
      this.$confirm("确认取消吗？未保存的数据将丢失", "提示", {
        type: "warning"
      })
        .then(() => {
          this.isEditMode = false;
          this.currentEditId = null;
          this.activeStep = 0;
          // 重置表单数据
          this.resetFormData();
        })
        .catch(() => {});
    },
    /**
     * 重置表单数据
     */
    resetFormData() {
      this.basicInfoFormData = {
        positionId: "",
        positionName: "",
        trainingType: "",
        targetQuestionType: "",
        exerciseTags: []
      };
      this.questionContentFormData = {
        questionName: "",
        questionType: "",
        questionContent: "",
        options: [
          { content: "", isCorrect: false },
          { content: "", isCorrect: false }
        ],
        correctAnswer: "",
        referenceAnswer: "",
        score: 5,
        difficulty: "easy"
      };
      this.selectedOptionIndex = null;
      this.showTagSelect = false;
      this.selectedTag = "";
    }
  }
};
</script>

<style lang="scss" scoped>
.exercise-bank {
  height: 100%;
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }
    .page-card-sider__content {
      width: 300px;
    }
  }
}

.tree-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;

  .tree-header {
    height: 44px;
    line-height: 44px;
    padding: 0 20px;
    background: #f5f5f5;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: var(--contentTextColor);
    font-weight: bold;
    border-bottom: 1px solid var(--border2Color);

    .el-button {
      padding: 0;
      font-size: 12px;
    }
  }

  .tree-search {
    padding: 20px;
    padding-bottom: 12px;
  }
}

.search-input {
  width: 200px;
  margin-right: 10px;
}

// 编辑页面样式
.edit-container {
  height: 100%;
  padding: 20px;
}

.step-container {
  margin-bottom: 30px;
  padding: 20px 0;
}

.step-content {
  min-height: 400px;
}

.exercise-tags-wrapper {
  .tags-list {
    margin-top: 10px;
  }
}

.option-config-section {
  margin-bottom: 20px;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 4px;
  border: 1px solid var(--border2Color);

  .option-config-title {
    font-size: 14px;
    font-weight: 500;
    color: var(--contentTextColor);
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--border2Color);
  }

  .option-item {
    display: flex;
    align-items: center;
    width: 100%;
    gap: 10px;

    .option-input {
      flex: 1;
    }

    .delete-option-btn {
      color: #f56c6c;
      padding: 0;
      margin-left: 10px;

      &:hover {
        color: #f78989;
      }
    }

    ::v-deep {
      .el-radio {
        margin-right: 0;
      }

      .el-checkbox {
        margin-right: 0;
      }
    }
  }
}

.select-position-dialog {
  min-height: 300px;
  max-height: 500px;
  overflow-y: auto;
}

.score-input-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;

  .score-unit {
    color: var(--contentTextColor);
    font-size: 14px;
  }
}

.footer-actions {
  margin-top: 30px;
  text-align: right;
  padding-top: 20px;
  border-top: 1px solid var(--border2Color);

  .el-button {
    margin-left: 10px;
  }
}

// 详情弹窗样式
.detail-content {
  .options-display {
    .option-item {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
      padding: 8px;
      background: #f5f7fa;
      border-radius: 4px;

      .option-label {
        font-weight: 500;
        margin-right: 8px;
        min-width: 24px;
      }

      .option-content {
        flex: 1;
      }
    }
  }
}
</style>
