<template>
  <page-card
    :title="$route.meta.title"
    border
    :go-back="handleCancel"
    class="courseware-create"
  >
    <div class="step-container">
      <el-steps :active="activeStep" finish-status="success">
        <el-step title="课件信息"></el-step>
        <el-step title="课节配置"></el-step>
      </el-steps>
    </div>

    <!-- 步骤1：课件信息 -->
    <div v-show="activeStep === 0" class="step-content">
      <form-box title="基础信息">
        <el-form
          ref="coursewareInfoForm"
          :model="coursewareInfoFormData"
          :rules="coursewareInfoRules"
          label-width="120px"
          size="small"
        >
          <el-form-item label="课件名称" prop="coursewareName">
            <el-input
              v-model="coursewareInfoFormData.coursewareName"
              placeholder="请输入"
              maxlength="100"
              show-word-limit
            />
          </el-form-item>

          <el-form-item label="课程类型" prop="trainingType">
            <el-radio-group
              v-model="coursewareInfoFormData.trainingType"
              class="training-type-tags"
            >
              <el-radio label="法律法规">法律法规</el-radio>
              <el-radio label="岗位技术">岗位技术</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="目标问题类型" prop="targetQuestionType">
            <el-select
              v-model="coursewareInfoFormData.targetQuestionType"
              placeholder="请选择目标问题类型"
              style="width: 100%"
              :disabled="!coursewareInfoFormData.trainingType"
            >
              <el-option
                v-for="option in targetQuestionTypeOptions"
                :key="option.value"
                :label="option.label"
                :value="option.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item label="适用岗位" prop="positionId">
            <el-cascader
              v-model="coursewareInfoFormData.positionId"
              :options="positionTreeData"
              :props="cascaderProps"
              placeholder="请选择适用岗位"
              style="width: 100%"
              clearable
              filterable
              :show-all-levels="false"
              :filter-method="filterPosition"
              @change="handlePositionChange"
            />
          </el-form-item>

          <el-form-item label="课件封面" prop="coursewareCover">
            <div class="upload-tip">请上传一张200px*300px的图片</div>
            <div class="cover-upload-wrapper">
              <el-upload
                ref="coverUpload"
                :action="uploadAction"
                :before-upload="beforeCoverUpload"
                :on-success="handleCoverSuccess"
                :on-remove="handleCoverRemove"
                :file-list="coverFileList"
                :limit="1"
                accept="image/jpeg,image/jpg,image/png"
                list-type="picture-card"
                :class="{
                  'cover-uploaded': coursewareInfoFormData.coursewareCover
                }"
              >
                <div
                  v-if="!coursewareInfoFormData.coursewareCover"
                  class="cover-upload-placeholder"
                >
                  <i class="el-icon-plus"></i>
                </div>
                <div v-else class="cover-preview">
                  <img
                    :src="coursewareInfoFormData.coursewareCover"
                    alt="课件封面"
                  />
                </div>
              </el-upload>
              <el-button
                v-if="coursewareInfoFormData.coursewareCover"
                type="text"
                class="re-upload-btn"
                @click="handleReUpload"
              >
                重新上传
              </el-button>
            </div>
          </el-form-item>
        </el-form>
      </form-box>
    </div>

    <!-- 步骤2：课节配置 -->
    <div v-show="activeStep === 1" class="step-content">
      <form-box title="课节配置">
        <!-- 是否配置章节开关 -->
        <el-form
          :model="{ hasChapter: courseHourConfig.hasChapter }"
          label-width="120px"
          size="small"
          class="chapter-config-form"
        >
          <el-form-item label="是否配置章节">
            <el-switch
              v-model="courseHourConfig.hasChapter"
              active-text="是"
              inactive-text="否"
            />
          </el-form-item>
        </el-form>

        <!-- 章节列表 -->
        <div class="chapter-list">
          <div
            v-for="(chapter, chapterIndex) in chapterList"
            :key="chapter.id"
            class="chapter-item"
          >
            <!-- 章节表头 -->
            <div class="chapter-header">
              <div
                v-if="courseHourConfig.hasChapter"
                class="chapter-title-wrapper"
              >
                <el-input
                  v-model="chapter.title"
                  placeholder="请输入章节标题"
                  class="chapter-title-input"
                />
              </div>
              <div class="chapter-actions">
                <el-button
                  type="primary"
                  icon="el-icon-plus"
                  size="small"
                  @click="handleSelectCourseHour(chapterIndex)"
                >
                  选择课节
                </el-button>
                <el-button
                  v-if="courseHourConfig.hasChapter && chapterIndex > 0"
                  type="danger"
                  icon="el-icon-delete"
                  size="small"
                  @click="handleDeleteChapter(chapterIndex)"
                >
                  删除章节
                </el-button>
              </div>
            </div>

            <!-- 章节课时表格 -->
            <el-table
              :data="chapter.courseHours"
              border
              style="width: 100%"
              class="course-hour-table"
            >
              <el-table-column
                prop="courseHourName"
                label="课节名称"
                min-width="200"
              />
              <el-table-column
                prop="instructor"
                label="讲师"
                width="120"
                align="center"
              />
              <el-table-column label="课时资料" width="120" align="center">
                <template slot-scope="scope">
                  <el-button
                    v-if="scope.row.materials && scope.row.materials.length > 0"
                    type="text"
                    @click="handleViewMaterials(scope.row)"
                  >
                    查看
                  </el-button>
                  <span v-else>-</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="learningMethod"
                label="学习方式"
                width="120"
                align="center"
              />
              <el-table-column
                prop="totalMinutes"
                label="课时(min)"
                width="120"
                align="center"
              />
              <el-table-column label="排序" width="150" align="center">
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    :disabled="scope.$index === 0"
                    @click="handleMoveUp(chapterIndex, scope.$index)"
                  >
                    上移
                  </el-button>
                  <span class="separator">|</span>
                  <el-button
                    type="text"
                    :disabled="scope.$index === chapter.courseHours.length - 1"
                    @click="handleMoveDown(chapterIndex, scope.$index)"
                  >
                    下移
                  </el-button>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="200" align="center">
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    @click="
                      handleAddQuiz(chapterIndex, scope.row, scope.$index)
                    "
                  >
                    添加课时测评
                  </el-button>
                  <span class="separator">|</span>
                  <el-button
                    type="text"
                    @click="handleDeleteCourseHour(chapterIndex, scope.$index)"
                  >
                    删除
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>

        <!-- 添加章节按钮 -->
        <div v-if="courseHourConfig.hasChapter" class="add-chapter-wrapper">
          <el-button
            type="primary"
            icon="el-icon-plus"
            @click="handleAddChapter"
          >
            添加章节
          </el-button>
        </div>
      </form-box>
    </div>

    <!-- 底部按钮 -->
    <div class="footer-actions">
      <el-button @click="handleCancel">取消</el-button>
      <el-button v-if="activeStep > 0" @click="handlePrev">上一步</el-button>
      <el-button v-if="activeStep < 1" type="primary" @click="handleNext">
        下一步
      </el-button>
      <el-button
        v-if="activeStep === 1"
        type="primary"
        :loading="submitLoading"
        @click="handleSubmit"
      >
        确定
      </el-button>
    </div>

    <!-- 选择课节弹窗（显示目标问题清单） -->
    <space-dialog
      :visible.sync="selectCourseHourDialogVisible"
      title="选择课节"
      width="80%"
      :no-footer="true"
      @cancel="handleCloseSelectCourseHourDialog"
    >
      <div class="select-course-hour-dialog">
        <div class="dialog-filter-info">
          <el-alert :closable="false" type="info" show-icon>
            <template slot="title">
              <span>当前筛选条件：</span>
              <span
                v-if="
                  coursewareInfoFormData.positionId &&
                    coursewareInfoFormData.positionId.length > 0
                "
                class="filter-item"
              >
                岗位：{{
                  getPositionNameByPath(
                    positionTreeData,
                    coursewareInfoFormData.positionId
                  )
                }}
              </span>
              <span
                v-if="coursewareInfoFormData.trainingType"
                class="filter-item"
              >
                课程类型：{{ coursewareInfoFormData.trainingType }}
              </span>
              <span
                v-if="coursewareInfoFormData.targetQuestionType"
                class="filter-item"
              >
                目标问题类型：{{ coursewareInfoFormData.targetQuestionType }}
              </span>
            </template>
          </el-alert>
        </div>

        <el-table
          ref="targetQuestionSelectTable"
          v-loading="targetQuestionLoading"
          :data="filteredTargetQuestionList"
          border
          style="width: 100%; margin-top: 15px;"
          @selection-change="handleTargetQuestionSelectionChange"
        >
          <el-table-column type="selection" width="55" align="center" />
          <el-table-column
            type="index"
            label="序号"
            width="80"
            align="center"
          />
          <el-table-column
            prop="targetQuestion"
            label="目标问题"
            min-width="250"
          />
          <el-table-column
            prop="trainingType"
            label="课程类型"
            width="120"
            align="center"
          />
          <el-table-column
            prop="questionType"
            label="目标问题类型"
            width="140"
            align="center"
          />
          <el-table-column
            prop="creator"
            label="创建人"
            width="100"
            align="center"
          />
          <el-table-column
            prop="createTime"
            label="创建时间"
            width="160"
            align="center"
          />
        </el-table>

        <div class="dialog-footer">
          <el-button @click="selectCourseHourDialogVisible = false"
            >取消</el-button
          >
          <el-button
            type="primary"
            :disabled="selectedTargetQuestionList.length === 0"
            @click="handleConfirmSelectTargetQuestion"
          >
            确定（已选择{{ selectedTargetQuestionList.length }}项）
          </el-button>
        </div>
      </div>
    </space-dialog>

    <!-- 课时资料附件列表抽屉 -->
    <el-drawer
      :visible.sync="materialsDrawerVisible"
      title="课时资料"
      :direction="'rtl'"
      :size="'500px'"
      :append-to-body="true"
      :destroy-on-close="true"
    >
      <div class="materials-drawer-content">
        <el-table :data="currentMaterialsList" border style="width: 100%">
          <el-table-column
            type="index"
            label="序号"
            width="80"
            align="center"
          />
          <el-table-column prop="fileName" label="附件名称" min-width="200" />
          <el-table-column label="操作" width="150" align="center">
            <template slot-scope="scope">
              <el-button type="text" @click="handlePreviewMaterial(scope.row)">
                预览
              </el-button>
              <span class="separator">|</span>
              <el-button type="text" @click="handleDownloadMaterial(scope.row)">
                下载
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="materials-drawer-footer">
          <el-button @click="handleCloseMaterialsDrawer">关闭</el-button>
        </div>
      </div>
    </el-drawer>

    <!-- 配置课时测评弹窗 -->
    <space-dialog
      :visible.sync="quizConfigDialogVisible"
      title="配置课时测评"
      width="800px"
      @cancel="handleCloseQuizConfigDialog"
    >
      <div class="quiz-config-dialog">
        <el-form
          ref="quizConfigForm"
          :model="quizConfigFormData"
          :rules="quizConfigRules"
          label-width="140px"
          size="small"
        >
          <el-form-item label="测评类型" prop="evaluationType">
            <el-radio-group v-model="quizConfigFormData.evaluationType">
              <el-radio label="random">随机选题</el-radio>
              <el-radio label="fixed">固定选题</el-radio>
            </el-radio-group>
          </el-form-item>

          <!-- 题型配置列表 -->
          <div class="question-type-list">
            <div
              v-for="(questionType,
              typeIndex) in quizConfigFormData.questionTypes"
              :key="questionType.id"
              class="question-type-item"
            >
              <div class="question-type-header">
                <span class="question-type-title"
                  >题型{{ getQuestionTypeLabel(typeIndex + 1) }}</span
                >
                <el-button
                  v-if="quizConfigFormData.questionTypes.length > 1"
                  type="text"
                  icon="el-icon-delete"
                  size="small"
                  @click="handleDeleteQuestionType(typeIndex)"
                >
                  删除
                </el-button>
              </div>
              <el-form-item
                label="题型选择"
                :prop="`questionTypes.${typeIndex}.questionType`"
                :rules="quizConfigRules.questionType"
              >
                <el-select
                  v-model="questionType.questionType"
                  placeholder="请选择题型"
                  style="width: 100%"
                  @change="handleQuestionTypeChange(typeIndex)"
                >
                  <el-option label="单选题" value="single" />
                  <el-option label="多选题" value="multiple" />
                  <el-option label="判断题" value="judge" />
                  <el-option label="填空题" value="fill" />
                  <el-option label="简答题" value="essay" />
                </el-select>
              </el-form-item>
              <el-form-item
                label="目标问题习题库"
                :prop="`questionTypes.${typeIndex}.exerciseBank`"
                :rules="quizConfigRules.exerciseBank"
              >
                <el-input
                  v-model="questionType.exerciseBank"
                  placeholder="请输入或选择目标问题习题库"
                  readonly
                  @click.native="handleSelectExerciseBank(typeIndex)"
                >
                  <el-button
                    slot="append"
                    icon="el-icon-search"
                    @click.stop="handleSelectExerciseBank(typeIndex)"
                  >
                    选择
                  </el-button>
                </el-input>
              </el-form-item>
              <el-form-item label="总题数">
                <el-input
                  v-model="questionType.totalQuestions"
                  placeholder="0"
                  readonly
                />
              </el-form-item>
              <el-form-item
                label="抽取题数"
                :prop="`questionTypes.${typeIndex}.extractCount`"
                :rules="getExtractCountRules(typeIndex)"
              >
                <el-input-number
                  v-model="questionType.extractCount"
                  :min="0"
                  :max="questionType.totalQuestions"
                  placeholder="请输入抽取题数"
                  style="width: 100%"
                />
                <div class="form-item-tip">
                  （抽取题数不可大于总题数）
                </div>
              </el-form-item>
            </div>
          </div>

          <div class="add-question-type-wrapper">
            <el-button
              type="primary"
              icon="el-icon-plus"
              @click="handleAddQuestionType"
            >
              添加题型
            </el-button>
          </div>
        </el-form>
      </div>

      <template #footer>
        <el-button @click="handleCloseQuizConfigDialog">取消</el-button>
        <el-button
          type="primary"
          :loading="quizConfigSubmitting"
          @click="handleConfirmQuizConfig"
        >
          确定
        </el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import FormBox from "@/components/FormBox/index.vue";

export default {
  name: "CoursewareCreate",
  components: {
    FormBox
  },
  data() {
    return {
      // 当前步骤
      activeStep: 0,
      // 提交加载状态
      submitLoading: false,
      // 课件信息表单数据
      coursewareInfoFormData: {
        coursewareName: "",
        trainingType: "",
        targetQuestionType: "",
        coursewareCover: "",
        positionId: [], // 改为数组，用于级联选择器
        positionName: ""
      },
      // 岗位架构树数据
      positionTreeData: [],
      // 级联选择器配置
      cascaderProps: {
        value: "id",
        label: "label",
        children: "children",
        emitPath: true, // 返回路径数组
        checkStrictly: false // 只能选择叶子节点
      },
      // 课件信息表单验证规则
      coursewareInfoRules: {
        coursewareName: [
          { required: true, message: "请输入课件名称", trigger: "blur" },
          { max: 100, message: "课件名称不能超过100个字符", trigger: "blur" }
        ],
        trainingType: [
          { required: true, message: "请选择课程类型", trigger: "change" }
        ],
        targetQuestionType: [
          { required: true, message: "请选择目标问题类型", trigger: "change" }
        ],
        positionId: [
          { required: true, message: "请选择适用岗位", trigger: "change" },
          {
            type: "array",
            min: 1,
            message: "请选择适用岗位",
            trigger: "change"
          }
        ],
        coursewareCover: [
          { required: true, message: "请上传课件封面", trigger: "change" }
        ]
      },
      // 课时配置
      courseHourConfig: {
        hasChapter: false // 是否配置章节
      },
      // 章节列表（每个章节包含标题和课时列表）
      chapterList: [
        {
          id: 1,
          title: "",
          courseHours: [],
          isDefault: true // 标记原始章节
        }
      ],
      // 当前操作的章节索引（用于选择课节弹窗）
      currentChapterIndex: 0,
      // 上传配置
      uploadAction: "/api/upload", // TODO: 替换为实际上传接口
      // 封面文件列表
      coverFileList: [],
      // 选择课节弹窗
      selectCourseHourDialogVisible: false,
      // 目标问题清单原始数据（Mock数据）
      allTargetQuestionList: [],
      // 目标问题清单加载状态
      targetQuestionLoading: false,
      // 选中的目标问题列表（用于弹窗中的多选）
      selectedTargetQuestionList: [],
      // 配置课时测评弹窗
      quizConfigDialogVisible: false,
      // 当前操作的课时信息（用于配置测评）
      currentQuizCourseHour: null,
      currentQuizChapterIndex: null,
      currentQuizCourseHourIndex: null,
      // 配置课时测评表单数据
      quizConfigFormData: {
        evaluationType: "random", // 测评类型：random-随机选题，fixed-固定选题
        questionTypes: [
          {
            id: 1,
            questionType: "single", // 题型：single-单选题，multiple-多选题，judge-判断题，fill-填空题，essay-简答题
            exerciseBank: "", // 目标问题习题库
            exerciseBankId: "", // 目标问题习题库ID
            totalQuestions: 0, // 总题数
            extractCount: 0 // 抽取题数
          }
        ]
      },
      // 配置课时测评表单验证规则
      quizConfigRules: {
        evaluationType: [
          { required: true, message: "请选择测评类型", trigger: "change" }
        ],
        questionType: [
          { required: true, message: "请选择题型", trigger: "change" }
        ],
        exerciseBank: [
          { required: true, message: "请选择目标问题习题库", trigger: "change" }
        ]
      },
      // 配置课时测评提交状态
      quizConfigSubmitting: false,
      // 课时资料附件列表抽屉
      materialsDrawerVisible: false,
      // 当前查看的课时资料列表
      currentMaterialsList: []
    };
  },
  computed: {
    /**
     * 目标问题类型选项（根据课程类型动态变化）
     */
    targetQuestionTypeOptions() {
      if (!this.coursewareInfoFormData.trainingType) {
        return [];
      }
      if (this.coursewareInfoFormData.trainingType === "法律法规") {
        return [{ label: "应知类", value: "应知类" }];
      } else if (this.coursewareInfoFormData.trainingType === "岗位技术") {
        return [
          { label: "应知类", value: "应知类" },
          { label: "应会类", value: "应会类" },
          { label: "拓展类", value: "拓展类" }
        ];
      }
      return [];
    },
    /**
     * 根据步骤1的岗位、课程类型和目标问题类型过滤目标问题清单
     */
    filteredTargetQuestionList() {
      let list = [...this.allTargetQuestionList];

      // 根据岗位ID过滤（positionId现在是数组，取最后一个元素）
      if (
        this.coursewareInfoFormData.positionId &&
        this.coursewareInfoFormData.positionId.length > 0
      ) {
        const positionId = this.coursewareInfoFormData.positionId[
          this.coursewareInfoFormData.positionId.length - 1
        ];
        list = list.filter(item => item.positionId === positionId);
      }

      // 根据课程类型过滤
      if (this.coursewareInfoFormData.trainingType) {
        list = list.filter(
          item => item.trainingType === this.coursewareInfoFormData.trainingType
        );
      }

      // 根据目标问题类型过滤
      if (this.coursewareInfoFormData.targetQuestionType) {
        list = list.filter(
          item =>
            item.questionType === this.coursewareInfoFormData.targetQuestionType
        );
      }

      return list;
    }
  },
  watch: {
    // 监听课程类型变化
    "coursewareInfoFormData.trainingType"(newVal) {
      // 如果课程类型是法律法规，自动设置为应知类
      if (newVal === "法律法规") {
        this.$nextTick(() => {
          this.coursewareInfoFormData.targetQuestionType = "应知类";
        });
      } else if (
        newVal === "岗位技术" &&
        this.coursewareInfoFormData.targetQuestionType === "应知类"
      ) {
        // 如果从法律法规切换到岗位技术，清空目标问题类型
        this.coursewareInfoFormData.targetQuestionType = "";
      }
    },
    // 监听是否配置章节开关变化
    "courseHourConfig.hasChapter"(newVal) {
      if (!newVal) {
        // 关闭章节配置时，清空所有章节标题，并只保留第一个章节
        this.chapterList.forEach(chapter => {
          chapter.title = "";
        });
        // 如果有多于一个章节，删除多余的章节（保留第一个）
        if (this.chapterList.length > 1) {
          const firstChapter = this.chapterList[0];
          // 合并所有章节的课时到第一个章节
          for (let i = 1; i < this.chapterList.length; i++) {
            firstChapter.courseHours.push(...this.chapterList[i].courseHours);
          }
          // 只保留第一个章节
          this.chapterList = [firstChapter];
        }
      }
    }
  },
  created() {
    this.initData();
  },
  methods: {
    /**
     * 初始化数据
     */
    async initData() {
      // 加载岗位架构数据
      await this.loadPositionTree();
      // 从路由参数获取岗位信息
      const positionId = this.$route.params.positionId;
      const positionName = this.$route.params.positionName;
      if (positionId) {
        // 查找岗位在树中的路径
        const path = this.findPositionPath(this.positionTreeData, positionId);
        if (path && path.length > 0) {
          this.coursewareInfoFormData.positionId = path;
          this.coursewareInfoFormData.positionName = positionName;
        }
      }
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
     * 在树中查找节点的路径
     * @param {Array} treeData - 树数据
     * @param {String} targetId - 目标节点ID
     * @param {Array} path - 当前路径
     * @returns {Array} 节点路径数组
     */
    findPositionPath(treeData, targetId, path = []) {
      for (let node of treeData) {
        const currentPath = [...path, node.id];
        if (node.id === targetId) {
          return currentPath;
        }
        if (node.children && node.children.length > 0) {
          const found = this.findPositionPath(
            node.children,
            targetId,
            currentPath
          );
          if (found) {
            return found;
          }
        }
      }
      return null;
    },
    /**
     * 根据路径获取节点名称
     * @param {Array} treeData - 树数据
     * @param {Array} path - 路径数组
     * @returns {String} 节点名称
     */
    getPositionNameByPath(treeData, path) {
      if (!path || path.length === 0) return "";
      let current = treeData;
      let name = "";
      for (let i = 0; i < path.length; i++) {
        const node = current.find(item => item.id === path[i]);
        if (!node) return "";
        name = node.label;
        if (i < path.length - 1 && node.children) {
          current = node.children;
        }
      }
      return name;
    },
    /**
     * 级联选择器过滤方法
     * @param {Object} node - 节点对象
     * @param {String} keyword - 关键字
     */
    filterPosition(node, keyword) {
      return node.label.indexOf(keyword) !== -1;
    },
    /**
     * 适用岗位选择变化
     * @param {Array} value - 选中的路径数组
     */
    handlePositionChange(value) {
      if (value && value.length > 0) {
        this.coursewareInfoFormData.positionName = this.getPositionNameByPath(
          this.positionTreeData,
          value
        );
      } else {
        this.coursewareInfoFormData.positionName = "";
      }
    },
    /**
     * 封面上传前验证
     * @param {Object} file - 文件对象
     */
    beforeCoverUpload(file) {
      const isImage = file.type.startsWith("image/");
      const isLt2M = file.size / 1024 / 1024 < 2;

      if (!isImage) {
        this.$message.error("只能上传图片格式文件!");
        return false;
      }
      if (!isLt2M) {
        this.$message.error("图片大小不能超过2MB!");
        return false;
      }
      return true;
    },
    /**
     * 封面上传成功
     * @param {Object} response - 上传响应
     * @param {Object} file - 上传的文件对象
     */
    handleCoverSuccess(response, file) {
      // TODO: 处理上传成功，获取图片URL
      const imageUrl =
        response.url || response.data?.fileUrl || URL.createObjectURL(file.raw);
      this.coursewareInfoFormData.coursewareCover = imageUrl;
      this.$refs.coursewareInfoForm.validateField("coursewareCover");
    },
    /**
     * 封面移除
     * @param {Object} file - 移除的文件
     * @param {Array} fileList - 文件列表
     */
    handleCoverRemove(file, fileList) {
      this.coverFileList = fileList;
      if (fileList.length === 0) {
        this.coursewareInfoFormData.coursewareCover = "";
      }
    },
    /**
     * 重新上传封面
     */
    handleReUpload() {
      this.coursewareInfoFormData.coursewareCover = "";
      this.coverFileList = [];
      this.$refs.coverUpload.clearFiles();
    },
    /**
     * 创建课时
     * @param {Number} chapterIndex - 章节索引
     */
    handleCreateCourseHour(chapterIndex) {
      this.$message.info("创建课时功能待实现");
      // TODO: 打开创建课时弹窗或跳转创建课时页面
      // 示例：添加一个mock数据
      // const newCourseHour = {
      //     id: Date.now(),
      //     courseHourName: '新建课时',
      //     instructor: '',
      //     learningMethod: '视频',
      //     totalMinutes: 0,
      //     materials: []
      // };
      // this.chapterList[chapterIndex].courseHours.push(newCourseHour);
    },
    /**
     * 选择课节
     * @param {Number} chapterIndex - 章节索引
     */
    handleSelectCourseHour(chapterIndex) {
      // 验证步骤1是否完成
      if (!this.coursewareInfoFormData.trainingType) {
        this.$message.warning("请先在步骤1中选择课程类型");
        return;
      }
      if (!this.coursewareInfoFormData.targetQuestionType) {
        this.$message.warning("请先在步骤1中选择目标问题类型");
        return;
      }
      if (
        !this.coursewareInfoFormData.positionId ||
        this.coursewareInfoFormData.positionId.length === 0
      ) {
        this.$message.warning("请先在步骤1中选择适用岗位");
        return;
      }

      // 保存当前操作的章节索引
      this.currentChapterIndex = chapterIndex;
      // 加载目标问题清单数据
      this.loadTargetQuestionList();
      // 重置选中状态
      this.selectedTargetQuestionList = [];
      // 打开弹窗
      this.selectCourseHourDialogVisible = true;
    },
    /**
     * 加载目标问题清单数据
     */
    loadTargetQuestionList() {
      this.targetQuestionLoading = true;
      // TODO: 调用API获取目标问题清单数据
      // Mock数据 - 模拟不同岗位、课程类型和目标问题类型的数据
      setTimeout(() => {
        this.allTargetQuestionList = [
          {
            id: 1,
            targetQuestion: "精制岗位的主要生产目的是什么？",
            trainingType: "岗位技术",
            questionType: "应知类",
            positionId: "1-1-1-3", // 精制主操
            creator: "Alan",
            createTime: "2016-01-14 17:53:00",
            tags: []
          },
          {
            id: 2,
            targetQuestion: "溶剂精馏原理和目的",
            trainingType: "岗位技术",
            questionType: "应知类",
            positionId: "1-1-1-3", // 精制主操
            creator: "张三",
            createTime: "2024-01-15 10:30:00",
            tags: []
          },
          {
            id: 3,
            targetQuestion: "安全生产法律法规基础知识",
            trainingType: "法律法规",
            questionType: "应知类",
            positionId: "1-1-1-3", // 精制主操
            creator: "李四",
            createTime: "2024-01-16 09:15:00",
            tags: []
          },
          {
            id: 4,
            targetQuestion: "精制操作流程规范",
            trainingType: "岗位技术",
            questionType: "应会类",
            positionId: "1-1-1-3", // 精制主操
            creator: "王五",
            createTime: "2024-01-17 14:20:00",
            tags: []
          },
          {
            id: 5,
            targetQuestion: "岗位技术拓展知识",
            trainingType: "岗位技术",
            questionType: "拓展类",
            positionId: "1-1-1-3", // 精制主操
            creator: "赵六",
            createTime: "2024-01-18 11:00:00",
            tags: []
          }
        ];
        this.targetQuestionLoading = false;
      }, 300);
    },
    /**
     * 目标问题选择变化
     * @param {Array} selection - 选中的行数据
     */
    handleTargetQuestionSelectionChange(selection) {
      this.selectedTargetQuestionList = selection;
    },
    /**
     * 确认选择目标问题（转换为课时）
     */
    handleConfirmSelectTargetQuestion() {
      if (this.selectedTargetQuestionList.length === 0) {
        this.$message.warning("请至少选择一个目标问题");
        return;
      }

      const currentChapter = this.chapterList[this.currentChapterIndex];
      // 检查是否已存在相同的课时（基于目标问题ID）
      const existingIds = currentChapter.courseHours.map(
        item => item.targetQuestionId
      );
      const newTargetQuestions = this.selectedTargetQuestionList.filter(
        item => !existingIds.includes(item.id)
      );

      if (newTargetQuestions.length === 0) {
        this.$message.warning("所选目标问题已存在，请选择其他目标问题");
        return;
      }

      // 将目标问题转换为课时添加到当前章节的课时列表
      newTargetQuestions.forEach((targetQuestion, index) => {
        // 为部分课时添加mock附件数据用于测试
        const materials =
          index === 0
            ? [
                {
                  id: 1,
                  fileName: "精制操作流程规范.pdf",
                  fileUrl: "/mock/file1.pdf",
                  fileSize: "2.5MB"
                },
                {
                  id: 2,
                  fileName: "安全操作手册.docx",
                  fileUrl: "/mock/file2.docx",
                  fileSize: "1.8MB"
                }
              ]
            : [];

        currentChapter.courseHours.push({
          id: Date.now() + Math.random(), // 生成唯一ID
          targetQuestionId: targetQuestion.id, // 保存目标问题ID
          courseHourName: targetQuestion.targetQuestion, // 使用目标问题作为课节名称
          instructor: targetQuestion.creator || "张三", // 使用创建人作为讲师
          learningMethod: "视频", // 默认学习方式
          totalMinutes: 0, // 默认课时时长，后续可配置
          materials: materials // 课时资料附件列表
        });
      });

      this.$message.success(`成功添加${newTargetQuestions.length}个课节`);
      this.handleCloseSelectCourseHourDialog();
    },
    /**
     * 关闭选择课节弹窗
     */
    handleCloseSelectCourseHourDialog() {
      this.selectCourseHourDialogVisible = false;
      this.selectedTargetQuestionList = [];
      // 清空表格选中状态
      if (this.$refs.targetQuestionSelectTable) {
        this.$refs.targetQuestionSelectTable.clearSelection();
      }
    },
    /**
     * 添加章节
     */
    handleAddChapter() {
      // 只有在开启章节配置时才能添加章节
      if (!this.courseHourConfig.hasChapter) {
        this.$message.warning("请先开启章节配置");
        return;
      }
      const newChapter = {
        id: Date.now(),
        title: "",
        courseHours: [],
        isDefault: false // 标记为新添加的章节
      };
      this.chapterList.push(newChapter);
    },
    /**
     * 删除章节
     * @param {Number} chapterIndex - 章节索引
     */
    handleDeleteChapter(chapterIndex) {
      // 检查是否是原始章节
      if (chapterIndex === 0) {
        this.$message.warning("原始章节不能删除");
        return;
      }

      const chapter = this.chapterList[chapterIndex];
      // 如果章节中有课时，提示确认
      if (chapter.courseHours && chapter.courseHours.length > 0) {
        this.$confirm(
          `确认删除该章节吗？章节中的${chapter.courseHours.length}个课时也将被删除`,
          "提示",
          {
            type: "warning"
          }
        )
          .then(() => {
            this.chapterList.splice(chapterIndex, 1);
            this.$message.success("删除成功");
          })
          .catch(() => {
            this.$message.info("已取消删除");
          });
      } else {
        this.chapterList.splice(chapterIndex, 1);
        this.$message.success("删除成功");
      }
    },
    /**
     * 上移
     * @param {Number} chapterIndex - 章节索引
     * @param {Number} index - 课时在当前章节中的索引
     */
    handleMoveUp(chapterIndex, index) {
      const courseHours = this.chapterList[chapterIndex].courseHours;
      if (index > 0) {
        const temp = courseHours[index];
        this.$set(courseHours, index, courseHours[index - 1]);
        this.$set(courseHours, index - 1, temp);
      }
    },
    /**
     * 下移
     * @param {Number} chapterIndex - 章节索引
     * @param {Number} index - 课时在当前章节中的索引
     */
    handleMoveDown(chapterIndex, index) {
      const courseHours = this.chapterList[chapterIndex].courseHours;
      if (index < courseHours.length - 1) {
        const temp = courseHours[index];
        this.$set(courseHours, index, courseHours[index + 1]);
        this.$set(courseHours, index + 1, temp);
      }
    },
    /**
     * 查看课时资料
     * @param {Object} row - 行数据
     */
    handleViewMaterials(row) {
      // 设置当前附件列表
      this.currentMaterialsList = row.materials || [];
      // 打开抽屉
      this.materialsDrawerVisible = true;
    },
    /**
     * 预览附件
     * @param {Object} material - 附件对象
     */
    handlePreviewMaterial(material) {
      // TODO: 实现附件预览功能
      this.$message.info(`预览附件：${material.fileName}`);
    },
    /**
     * 下载附件
     * @param {Object} material - 附件对象
     */
    handleDownloadMaterial(material) {
      // TODO: 实现附件下载功能
      this.$message.info(`下载附件：${material.fileName}`);
    },
    /**
     * 关闭课时资料抽屉
     */
    handleCloseMaterialsDrawer() {
      this.materialsDrawerVisible = false;
      this.currentMaterialsList = [];
    },
    /**
     * 添加课时测评
     * @param {Number} chapterIndex - 章节索引
     * @param {Object} row - 行数据
     * @param {Number} index - 索引
     */
    handleAddQuiz(chapterIndex, row, index) {
      // 保存当前操作的课时信息
      this.currentQuizChapterIndex = chapterIndex;
      this.currentQuizCourseHourIndex = index;
      this.currentQuizCourseHour = { ...row };

      // 如果课时已有测评配置，则加载现有配置
      if (row.quizConfig) {
        this.quizConfigFormData = JSON.parse(JSON.stringify(row.quizConfig));
      } else {
        // 重置为默认配置
        this.quizConfigFormData = {
          evaluationType: "random",
          questionTypes: [
            {
              id: Date.now(),
              questionType: "single",
              exerciseBank: "",
              exerciseBankId: "",
              totalQuestions: 0,
              extractCount: 0
            }
          ]
        };
      }

      // 打开弹窗
      this.quizConfigDialogVisible = true;
    },
    /**
     * 获取题型标签（题型一、题型二...）
     * @param {Number} index - 索引
     * @returns {String} 题型标签
     */
    getQuestionTypeLabel(index) {
      const labels = [
        "一",
        "二",
        "三",
        "四",
        "五",
        "六",
        "七",
        "八",
        "九",
        "十"
      ];
      if (index <= labels.length) {
        return labels[index - 1];
      }
      return index;
    },
    /**
     * 添加题型
     */
    handleAddQuestionType() {
      const newQuestionType = {
        id: Date.now(),
        questionType: "single",
        exerciseBank: "",
        exerciseBankId: "",
        totalQuestions: 0,
        extractCount: 0
      };
      this.quizConfigFormData.questionTypes.push(newQuestionType);
    },
    /**
     * 删除题型
     * @param {Number} index - 题型索引
     */
    handleDeleteQuestionType(index) {
      if (this.quizConfigFormData.questionTypes.length <= 1) {
        this.$message.warning("至少需要保留一个题型");
        return;
      }
      this.quizConfigFormData.questionTypes.splice(index, 1);
    },
    /**
     * 题型选择变化
     * @param {Number} index - 题型索引
     */
    handleQuestionTypeChange(index) {
      // 题型变化时，可以重置相关数据或加载对应题型的习题库
      const questionType = this.quizConfigFormData.questionTypes[index];
      // TODO: 根据题型加载对应的习题库数据
    },
    /**
     * 选择目标问题习题库
     * @param {Number} index - 题型索引
     */
    handleSelectExerciseBank(index) {
      // TODO: 打开选择目标问题习题库弹窗
      // 这里先使用Mock数据
      const mockExerciseBank = "精制副操";
      const mockTotalQuestions = 50;

      this.quizConfigFormData.questionTypes[
        index
      ].exerciseBank = mockExerciseBank;
      this.quizConfigFormData.questionTypes[index].exerciseBankId =
        "mock-exercise-bank-id";
      this.quizConfigFormData.questionTypes[
        index
      ].totalQuestions = mockTotalQuestions;

      this.$message.info("请选择目标问题习题库（功能待实现）");
    },
    /**
     * 获取抽取题数验证规则
     * @param {Number} index - 题型索引
     * @returns {Array} 验证规则数组
     */
    getExtractCountRules(index) {
      return [
        { required: true, message: "请输入抽取题数", trigger: "blur" },
        {
          validator: (rule, value, callback) => {
            const questionType = this.quizConfigFormData.questionTypes[index];
            if (value > questionType.totalQuestions) {
              callback(new Error("抽取题数不可大于总题数"));
            } else if (value < 0) {
              callback(new Error("抽取题数不能小于0"));
            } else {
              callback();
            }
          },
          trigger: "blur"
        }
      ];
    },
    /**
     * 确认配置课时测评
     */
    handleConfirmQuizConfig() {
      this.$refs.quizConfigForm.validate(valid => {
        if (!valid) {
          return false;
        }

        // 验证每个题型的抽取题数
        let hasError = false;
        this.quizConfigFormData.questionTypes.forEach((questionType, index) => {
          if (questionType.extractCount > questionType.totalQuestions) {
            this.$message.error(
              `题型${this.getQuestionTypeLabel(
                index + 1
              )}的抽取题数不能大于总题数`
            );
            hasError = true;
          }
          if (questionType.extractCount <= 0) {
            this.$message.error(
              `题型${this.getQuestionTypeLabel(index + 1)}的抽取题数必须大于0`
            );
            hasError = true;
          }
        });

        if (hasError) {
          return false;
        }

        this.quizConfigSubmitting = true;

        // 保存测评配置到课时数据中
        const chapter = this.chapterList[this.currentQuizChapterIndex];
        const courseHour = chapter.courseHours[this.currentQuizCourseHourIndex];

        // 保存测评配置
        courseHour.quizConfig = JSON.parse(
          JSON.stringify(this.quizConfigFormData)
        );

        // 模拟API调用
        setTimeout(() => {
          this.quizConfigSubmitting = false;
          this.$message.success("课时测评配置成功");
          this.handleCloseQuizConfigDialog();
        }, 500);
      });
    },
    /**
     * 关闭配置课时测评弹窗
     */
    handleCloseQuizConfigDialog() {
      this.quizConfigDialogVisible = false;
      // 重置表单
      this.$nextTick(() => {
        if (this.$refs.quizConfigForm) {
          this.$refs.quizConfigForm.resetFields();
        }
        this.quizConfigFormData = {
          evaluationType: "random",
          questionTypes: [
            {
              id: Date.now(),
              questionType: "single",
              exerciseBank: "",
              exerciseBankId: "",
              totalQuestions: 0,
              extractCount: 0
            }
          ]
        };
        this.currentQuizCourseHour = null;
        this.currentQuizChapterIndex = null;
        this.currentQuizCourseHourIndex = null;
      });
    },
    /**
     * 删除课时
     * @param {Number} chapterIndex - 章节索引
     * @param {Number} index - 课时在当前章节中的索引
     */
    handleDeleteCourseHour(chapterIndex, index) {
      this.$confirm("确认删除该课时吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          this.chapterList[chapterIndex].courseHours.splice(index, 1);
          this.$message.success("删除成功");
        })
        .catch(() => {
          this.$message.info("已取消删除");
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
      this.$refs.coursewareInfoForm.validate(valid => {
        if (valid) {
          this.activeStep++;
        } else {
          // 滚动到第一个错误字段
          const firstErrorField = this.$refs.coursewareInfoForm.fields.find(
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
     * 提交
     */
    handleSubmit() {
      // 步骤2的验证：检查是否至少有一个课时
      const hasCourseHours = this.chapterList.some(
        chapter => chapter.courseHours.length > 0
      );
      if (!hasCourseHours) {
        this.$message.warning("请至少添加一个课节");
        return;
      }

      // 获取选中的岗位ID和名称
      const positionIdArray = this.coursewareInfoFormData.positionId;
      const selectedPositionId =
        positionIdArray && positionIdArray.length > 0
          ? positionIdArray[positionIdArray.length - 1]
          : "";
      const selectedPositionName = this.getPositionNameByPath(
        this.positionTreeData,
        positionIdArray
      );

      this.submitLoading = true;
      // TODO: 调用API保存数据
      const submitData = {
        ...this.coursewareInfoFormData,
        positionId: selectedPositionId, // 提交时使用最后一个节点ID
        positionName: selectedPositionName, // 提交时使用岗位名称
        chapterList: this.chapterList.map(chapter => ({
          title: chapter.title,
          courseHours: chapter.courseHours
        }))
      };
      console.log("提交数据:", submitData);

      // 模拟API调用
      setTimeout(() => {
        this.submitLoading = false;
        this.$message.success("创建成功");
        // 返回列表页
        this.$router.push({
          path: "/education-training/courseware-library"
        });
      }, 1000);
    },
    /**
     * 取消
     */
    handleCancel() {
      this.$confirm("确认取消吗？未保存的数据将丢失", "提示", {
        type: "warning"
      })
        .then(() => {
          this.$router.push({
            path: "/education-training/courseware-library"
          });
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.courseware-create {
  height: 100%;
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }
  }
}

.step-container {
  margin-bottom: 30px;
  padding: 20px 0;
}

.step-content {
  min-height: 400px;
}

.training-type-tags {
  ::v-deep .el-radio {
    margin-right: 20px;
    margin-bottom: 0;

    .el-radio__label {
      padding-left: 8px;
      font-size: 14px;
    }

    .el-radio__input {
      .el-radio__inner {
        width: 16px;
        height: 16px;

        &::after {
          width: 6px;
          height: 6px;
        }
      }
    }

    &.is-checked {
      .el-radio__label {
        color: var(--bisicColor);
        font-weight: 500;
      }
    }
  }
}

.upload-tip {
  font-size: 12px;
  color: var(--minorTextColor);
  margin-bottom: 10px;
}

.cover-upload-wrapper {
  display: flex;
  align-items: flex-start;
  gap: 20px;

  ::v-deep .el-upload {
    width: 200px;
    height: 300px;
    border: 1px dashed #d9d9d9;
    border-radius: 4px;
    cursor: pointer;
    position: relative;
    overflow: hidden;

    &:hover {
      border-color: var(--bisicColor);
    }
  }

  .cover-upload-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fafafa;

    .el-icon-plus {
      font-size: 28px;
      color: #8c939d;
    }
  }

  .cover-preview {
    width: 100%;
    height: 100%;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .cover-uploaded {
    ::v-deep .el-upload-list {
      display: none;
    }
  }

  .re-upload-btn {
    margin-top: 10px;
    padding: 0;
    color: var(--bisicColor);
    font-size: 12px;
  }
}

.chapter-list {
  .chapter-item {
    margin-bottom: 24px;
    padding: 20px;
    background: #fafafa;
    border: 1px solid var(--border2Color);
    border-radius: 4px;
    transition: all 0.3s;

    &:hover {
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    &:last-child {
      margin-bottom: 0;
    }
  }

  .chapter-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--border2Color);

    .chapter-title-wrapper {
      display: flex;
      align-items: center;
      flex: 1;
      margin-right: 20px;

      .chapter-title-input {
        flex: 1;
        max-width: 400px;
      }
    }

    .chapter-actions {
      display: flex;
      gap: 10px;
      flex-shrink: 0;
    }
  }

  .course-hour-table {
    background: #fff;
    border-radius: 4px;

    .separator {
      margin: 0 8px;
      color: var(--border2Color);
    }

    ::v-deep .el-button--text {
      padding: 0;
      font-size: 12px;
    }

    ::v-deep .el-table__header-wrapper {
      background: #f5f7fa;
    }
  }
}

.chapter-config-form {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border2Color);
}

.add-chapter-wrapper {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 2px dashed var(--border2Color);
  text-align: left;
}

.select-course-hour-dialog {
  .dialog-filter-info {
    margin-bottom: 15px;

    .filter-item {
      margin-left: 15px;
      color: var(--bisicColor);
      font-weight: 500;
    }
  }

  .dialog-footer {
    margin-top: 20px;
    text-align: right;
    padding-top: 20px;
    border-top: 1px solid var(--border2Color);

    .el-button {
      margin-left: 10px;
    }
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

.materials-drawer-content {
  padding: 0;
  height: 100%;
  display: flex;
  flex-direction: column;

  .materials-drawer-footer {
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid var(--border2Color);
    text-align: right;
  }

  .separator {
    margin: 0 8px;
    color: var(--border2Color);
  }

  ::v-deep .el-button--text {
    padding: 0;
    font-size: 12px;
  }
}

.quiz-config-dialog {
  padding: 20px 0;

  .question-type-list {
    margin-top: 20px;
  }

  .question-type-item {
    background: #f5f7fa;
    padding: 20px;
    margin-bottom: 20px;
    border-radius: 4px;
    border: 1px solid var(--border2Color);

    &:last-child {
      margin-bottom: 0;
    }

    .question-type-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 1px solid var(--border2Color);

      .question-type-title {
        font-size: 14px;
        font-weight: 500;
        color: var(--contentTextColor);
      }
    }

    .form-item-tip {
      font-size: 12px;
      color: var(--minorTextColor);
      margin-top: 5px;
      line-height: 1.5;
    }
  }

  .add-question-type-wrapper {
    margin-top: 20px;
    text-align: left;
  }

  ::v-deep {
    .el-form-item {
      margin-bottom: 20px;

      .el-form-item__label {
        font-size: 14px;
        color: var(--contentTextColor);
      }

      .el-input-number {
        width: 100%;

        .el-input__inner {
          text-align: left;
        }
      }
    }

    .el-radio-group {
      .el-radio {
        margin-right: 30px;
        margin-bottom: 0;

        .el-radio__label {
          padding-left: 8px;
          font-size: 14px;
        }
      }
    }
  }
}
</style>
