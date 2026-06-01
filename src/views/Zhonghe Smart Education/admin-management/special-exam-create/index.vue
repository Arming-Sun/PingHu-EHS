<template>
  <page-card
    :title="$route.meta.title"
    border
    :go-back="handleCancel"
    class="special-exam-create"
  >
    <div class="step-container">
      <el-steps
        :active="activeStep"
        :space="150"
        finish-status="success"
        align-center
      >
        <el-step title="基础信息"></el-step>
        <el-step title="考题设置"></el-step>
      </el-steps>
    </div>

    <!-- 步骤1：基础信息设置 -->
    <div v-show="activeStep === 0" class="step-content">
      <form-box title="基础信息">
        <el-form
          ref="basicForm"
          :model="basicFormData"
          :rules="basicFormRules"
          label-width="120px"
          size="small"
        >
          <el-form-item label="考试名称" prop="examName">
            <el-input
              v-model="basicFormData.examName"
              placeholder="请输入考试名称"
              maxlength="50"
              show-word-limit
            />
          </el-form-item>
          <el-form-item label="适用岗位" prop="positionIds">
            <el-input
              v-model="basicFormData.positionNames"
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
              v-model="basicFormData.trainingType"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="法律法规" value="法律法规" />
              <el-option label="岗位技术" value="岗位技术" />
            </el-select>
          </el-form-item>
          <el-form-item label="目标问题类型" prop="targetQuestionType">
            <el-select
              v-model="basicFormData.targetQuestionType"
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
              v-model="basicFormData.examType"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="线上答题" value="线上答题" />
              <el-option label="手指口述" value="手指口述" />
            </el-select>
          </el-form-item>
          <el-form-item label="是否允许重考" prop="allowRetry">
            <el-radio-group v-model="basicFormData.allowRetry">
              <el-radio :label="false">否</el-radio>
              <el-radio :label="true">是</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item
            v-if="basicFormData.allowRetry"
            label="允许重考次数"
            prop="retakeCount"
          >
            <el-input-number
              v-model="basicFormData.retakeCount"
              :min="1"
              :max="10"
              style="width: 200px;"
            />
          </el-form-item>
          <el-form-item label="考试有效期" prop="expiryTime">
            <el-date-picker
              v-model="basicFormData.expiryTime"
              type="datetime"
              placeholder="选择未来日期时间"
              value-format="yyyy-MM-dd HH:mm:ss"
              :picker-options="expiryPickerOptions"
              style="width: 100%;"
            />
          </el-form-item>
        </el-form>
      </form-box>
    </div>

    <!-- 步骤2A：线上答题 - 试卷配置 -->
    <div
      v-show="activeStep === 1 && basicFormData.examType === '线上答题'"
      class="step-content"
    >
      <form-box title="试卷配置">
        <div class="paper-config-header">
          <el-button
            type="primary"
            icon="el-icon-plus"
            @click="showExerciseSelect = true"
          >
            添加习题
          </el-button>
          <el-form-item
            label="及格分数"
            label-width="100px"
            style="display: inline-block; margin-left: 20px;"
          >
            <el-input-number
              v-model="passScore"
              :min="0"
              :max="totalScore || 100"
              style="width: 120px;"
            />
            <span style="margin-left: 8px;">分（默认总分的60%）</span>
          </el-form-item>
        </div>
        <el-table
          :data="exerciseList"
          border
          style="width: 100%; margin-top: 16px;"
        >
          <el-table-column
            type="index"
            label="序号"
            width="60"
            align="center"
          />
          <el-table-column
            prop="questionName"
            label="题目内容"
            min-width="200"
          />
          <el-table-column
            prop="questionType"
            label="题型"
            width="100"
            align="center"
          />
          <el-table-column label="分值" width="150" align="center">
            <template slot-scope="scope">
              <el-input-number
                v-model="scope.row.score"
                :min="1"
                :max="100"
                size="small"
                style="width: 100px;"
              />
            </template>
          </el-table-column>
          <el-table-column label="排序" width="150" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                :disabled="scope.$index === 0"
                @click="moveExercise(scope.$index, -1)"
              >
                上移
              </el-button>
              <span class="separator">|</span>
              <el-button
                type="text"
                :disabled="scope.$index === exerciseList.length - 1"
                @click="moveExercise(scope.$index, 1)"
              >
                下移
              </el-button>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="80" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                class="danger-text"
                @click="removeExercise(scope.$index)"
              >
                移除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="total-score-tip">
          试卷总分：<strong>{{ totalScore }}</strong> 分
        </div>
      </form-box>
    </div>

    <!-- 步骤2B：手指口述 - 标准操作视频配置 -->
    <div
      v-show="activeStep === 1 && basicFormData.examType === '手指口述'"
      class="step-content"
    >
      <form-box title="标准操作视频配置">
        <!-- 考题名称 -->
        <div class="question-name-section">
          <el-form
            ref="verbalForm"
            :model="verbalFormData"
            :rules="verbalFormRules"
            label-width="120px"
            size="small"
          >
            <el-form-item label="考题名称" prop="questionName">
              <el-input
                v-model="verbalFormData.questionName"
                type="textarea"
                :rows="4"
                placeholder="请输入考题名称"
                maxlength="200"
                show-word-limit
              />
            </el-form-item>
          </el-form>
        </div>
        <!-- 1. 上传视频 -->
        <div class="video-upload-section">
          <div class="section-title">1. 上传视频</div>
          <el-upload
            ref="videoUpload"
            class="video-uploader"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="handleVideoChange"
            accept=".mp4,.mov,.avi"
          >
            <div v-if="!videoFile" class="upload-dragger">
              <i class="el-icon-upload"></i>
              <div class="el-upload__text">
                将视频拖到此处，或<em>点击上传</em>
              </div>
              <div class="el-upload__tip">
                支持 mp4、mov、avi 格式，大小不超过 500MB
              </div>
            </div>
            <div v-else class="video-preview" @click.stop>
              <video
                v-if="videoPreviewUrl"
                :src="videoPreviewUrl"
                controls
                style="max-width: 100%; max-height: 300px;"
                @click.stop
              />
              <div class="video-info">
                <span>{{ videoFile.name }}</span>
                <el-button type="text" size="small" @click.stop="removeVideo"
                  >删除</el-button
                >
              </div>
            </div>
          </el-upload>
        </div>

        <!-- 2. 语音识别 -->
        <div class="speech-recognition-section">
          <div class="section-title">2. 语音识别</div>
          <el-button
            type="primary"
            :loading="recognizing"
            :disabled="!videoFile"
            @click="handleStartRecognize"
          >
            {{ recognizing ? "识别中..." : "开始识别" }}
          </el-button>
          <el-button
            v-if="!videoFile"
            style="margin-left: 12px;"
            @click="handleManualInput"
          >
            手动输入文本
          </el-button>
          <el-progress
            v-if="recognizing"
            :percentage="recognizeProgress"
            style="margin-top: 12px;"
          />
          <div v-if="recognizedText" class="recognized-text-wrapper">
            <div class="text-actions">
              <span class="tip"
                >识别文本（点击下方高亮考点可添加到关键考点列表）</span
              >
              <el-button type="text" size="small" @click="handleTextEdit"
                >编辑文本</el-button
              >
            </div>
            <div ref="recognizedTextDisplay" class="recognized-text-display">
              <template v-for="(seg, idx) in autoMarkedSegments">
                <span
                  :key="idx"
                  :class="[
                    'key-point-segment',
                    { 'is-added': isSegmentAdded(seg.text) }
                  ]"
                  @click="addKeyPointFromSegment(seg.text)"
                  >{{ seg.text }}</span
                >
              </template>
              <span v-if="!autoMarkedSegments.length" class="plain-text">{{
                recognizedText
              }}</span>
            </div>
          </div>
        </div>

        <!-- 3. 设置关键考点 -->
        <div class="key-points-section">
          <div class="section-title">3. 设置关键考点</div>
          <p class="key-point-tip">
            点击上方识别文本中的高亮考点可添加到列表，或手动添加考点
          </p>
          <el-button type="primary" size="small" @click="handleAddKeyPoint">
            手动添加考点
          </el-button>
          <el-table
            :data="keyPointsList"
            border
            style="width: 100%; margin-top: 16px;"
          >
            <el-table-column
              type="index"
              label="序号"
              width="60"
              align="center"
            />
            <el-table-column prop="content" label="考点内容" min-width="200" />
            <el-table-column
              prop="score"
              label="分值"
              width="100"
              align="center"
            />
            <el-table-column
              prop="matchType"
              label="匹配方式"
              width="120"
              align="center"
            >
              <template slot-scope="scope">
                {{ scope.row.matchType === "exact" ? "精确匹配" : "语义匹配" }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150" align="center">
              <template slot-scope="scope">
                <el-button
                  type="text"
                  size="small"
                  @click="editKeyPoint(scope.$index)"
                  >编辑</el-button
                >
                <el-button
                  type="text"
                  size="small"
                  class="danger-text"
                  @click="removeKeyPoint(scope.$index)"
                  >删除</el-button
                >
              </template>
            </el-table-column>
          </el-table>
          <div class="total-score-tip">
            考点总分：<strong>{{ keyPointsTotalScore }}</strong> 分
          </div>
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
        完成
      </el-button>
    </div>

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
        :data="exerciseBankList"
        row-key="id"
        @selection-change="handleExerciseSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="questionName" label="题目内容" min-width="180" />
        <el-table-column prop="questionType" label="题型" width="100" />
        <el-table-column prop="difficulty" label="难度" width="80" />
      </el-table>
      <template #footer>
        <el-button @click="showExerciseSelect = false">取消</el-button>
        <el-button type="primary" @click="confirmExerciseSelect"
          >确定</el-button
        >
      </template>
    </space-dialog>

    <!-- 标记考点弹窗 -->
    <space-dialog
      :visible.sync="showKeyPointDialog"
      title="设置考点"
      width="500px"
      @cancel="showKeyPointDialog = false"
    >
      <el-form
        ref="keyPointForm"
        :model="keyPointForm"
        :rules="keyPointRules"
        label-width="100px"
      >
        <el-form-item label="考点内容" prop="content">
          <el-input
            v-model="keyPointForm.content"
            type="textarea"
            :rows="3"
            placeholder="考点内容"
          />
        </el-form-item>
        <el-form-item label="分值" prop="score">
          <el-input-number
            v-model="keyPointForm.score"
            :min="1"
            :max="100"
            style="width: 200px;"
          />
        </el-form-item>
        <el-form-item label="匹配方式" prop="matchType">
          <el-radio-group v-model="keyPointForm.matchType">
            <el-radio label="exact">精确匹配</el-radio>
            <el-radio label="semantic">语义匹配</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showKeyPointDialog = false">取消</el-button>
        <el-button type="primary" @click="confirmKeyPoint">确定</el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
export default {
  name: "SpecialExamCreate",
  data() {
    return {
      activeStep: 0,
      submitLoading: false,
      basicFormData: {
        examName: "",
        positionIds: [],
        positionNames: "",
        trainingType: "",
        targetQuestionType: "",
        examType: "线上答题",
        allowRetry: false,
        retakeCount: 1,
        expiryTime: ""
      },
      basicFormRules: {
        examName: [
          { required: true, message: "请输入考试名称", trigger: "blur" },
          { max: 50, message: "考试名称不能超过50字符", trigger: "blur" }
        ],
        positionIds: [
          {
            validator: (rule, value, callback) => {
              if (!this.basicFormData.positionNames) {
                callback(new Error("请选择适用岗位"));
              } else {
                callback();
              }
            },
            trigger: "change"
          }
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
        retakeCount: [
          {
            validator: (rule, value, callback) => {
              if (this.basicFormData.allowRetry && (!value || value < 1)) {
                callback(new Error("请输入允许重考次数"));
              } else {
                callback();
              }
            },
            trigger: "blur"
          }
        ],
        expiryTime: [
          {
            validator: (rule, value, callback) => {
              if (!value) {
                callback();
                return;
              }
              if (new Date(value) <= new Date()) {
                callback(new Error("考试有效期必须大于当前时间"));
              } else {
                callback();
              }
            },
            trigger: "change"
          }
        ]
      },
      expiryPickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7;
        }
      },
      showPositionSelect: false,
      showExerciseSelect: false,
      positionTreeData: [],
      exerciseBankList: [],
      exerciseList: [],
      selectedExercises: [],
      passScore: 0,
      // 手指口述相关
      verbalFormData: {
        questionName: ""
      },
      verbalFormRules: {
        questionName: [
          { required: true, message: "请输入考题名称", trigger: "blur" },
          { max: 200, message: "考题名称不能超过200字符", trigger: "blur" }
        ]
      },
      videoFile: null,
      videoPreviewUrl: "",
      videoUrl: "",
      recognizing: false,
      recognizeProgress: 0,
      recognizedText: "",
      selectedText: "",
      autoMarkedSegments: [],
      keyPointsList: [],
      showKeyPointDialog: false,
      keyPointForm: {
        content: "",
        score: 5,
        matchType: "exact"
      },
      keyPointRules: {
        content: [
          { required: true, message: "请输入考点内容", trigger: "blur" }
        ],
        score: [{ required: true, message: "请输入分值", trigger: "blur" }]
      },
      editingKeyPointIndex: -1
    };
  },
  computed: {
    totalScore() {
      return this.exerciseList.reduce((sum, ex) => sum + (ex.score || 1), 0);
    },
    keyPointsTotalScore() {
      return this.keyPointsList.reduce((sum, kp) => sum + (kp.score || 0), 0);
    }
  },
  watch: {
    totalScore(val) {
      if (this.passScore === 0 && val > 0) {
        this.passScore = Math.round(val * 0.6);
      }
    },
    showPositionSelect(val) {
      if (val && this.$refs.positionTree) {
        this.$nextTick(() => {
          this.$refs.positionTree.setCheckedKeys(
            this.basicFormData.positionIds || []
          );
        });
      }
    },
    showExerciseSelect(val) {
      if (val && this.$refs.exerciseTable) {
        this.$nextTick(() => {
          this.$refs.exerciseTable.clearSelection();
        });
      }
    }
  },
  created() {
    this.loadPositionTree();
    this.loadExerciseBank();
  },
  methods: {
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
     * 加载习题库
     */
    loadExerciseBank() {
      this.exerciseBankList = [
        {
          id: 1,
          questionName: "安全生产法律法规基础知识",
          questionType: "单选题",
          difficulty: "简单"
        },
        {
          id: 2,
          questionName: "精制操作流程规范",
          questionType: "多选题",
          difficulty: "中等"
        },
        {
          id: 3,
          questionName: "岗位技术拓展知识",
          questionType: "判断题",
          difficulty: "简单"
        },
        {
          id: 4,
          questionName: "安全生产责任制",
          questionType: "简答题",
          difficulty: "困难"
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
      this.basicFormData.positionNames = names.join("、");
      this.basicFormData.positionIds = checkedKeys;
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
      this.selectedExercises.forEach(ex => {
        if (!this.exerciseList.find(e => e.id === ex.id)) {
          this.exerciseList.push({ ...ex, score: 1 });
        }
      });
      this.showExerciseSelect = false;
    },
    /**
     * 移动习题
     */
    moveExercise(index, direction) {
      const newIndex = index + direction;
      if (newIndex < 0 || newIndex >= this.exerciseList.length) return;
      const item = this.exerciseList.splice(index, 1)[0];
      this.exerciseList.splice(newIndex, 0, item);
    },
    /**
     * 移除习题
     */
    removeExercise(index) {
      this.exerciseList.splice(index, 1);
    },
    /**
     * 视频选择
     */
    handleVideoChange(file) {
      if (file.size > 500 * 1024 * 1024) {
        this.$message.error("视频大小不能超过500MB");
        return;
      }
      const acceptTypes = [".mp4", ".mov", ".avi"];
      const ext = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();
      if (!acceptTypes.includes(ext)) {
        this.$message.error("仅支持 mp4、mov、avi 格式");
        return;
      }
      this.videoFile = file.raw;
      this.videoPreviewUrl = URL.createObjectURL(file.raw);
    },
    /**
     * 删除视频
     */
    removeVideo() {
      this.videoFile = null;
      if (this.videoPreviewUrl) {
        URL.revokeObjectURL(this.videoPreviewUrl);
      }
      this.videoPreviewUrl = "";
      this.recognizedText = "";
      this.autoMarkedSegments = [];
      this.keyPointsList = [];
      this.$refs.videoUpload?.clearFiles();
    },
    /**
     * 开始语音识别（Mock）
     */
    handleStartRecognize() {
      this.recognizing = true;
      this.recognizeProgress = 0;
      const timer = setInterval(() => {
        this.recognizeProgress += 10;
        if (this.recognizeProgress >= 100) {
          clearInterval(timer);
          this.recognizing = false;
          this.recognizedText =
            this.recognizedText ||
            "第一步，检查设备运行状态。第二步，确认安全防护措施到位。第三步，按照操作规程执行。第四步，记录操作数据。";
          this.computeAutoMarkedSegments();
          this.$message.success("识别完成，已自动标记考点");
        }
      }, 300);
    },
    /**
     * 手动输入文本（识别失败时的备选方案）
     */
    handleManualInput() {
      this.$prompt("请输入或粘贴识别文本", "手动输入", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputType: "textarea",
        inputValue: this.recognizedText,
        inputPlaceholder: "请输入语音识别文本内容"
      })
        .then(({ value }) => {
          this.recognizedText = value || "";
          this.keyPointsList = [];
          this.computeAutoMarkedSegments();
          this.$message.success("已保存，已自动标记考点");
        })
        .catch(() => {});
    },
    /**
     * 文本选择 - 鼠标释放时捕获选中文本
     */
    handleTextSelect() {
      const textarea = this.$refs.recognizedTextarea?.$el?.querySelector(
        "textarea"
      );
      if (textarea) {
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        this.selectedText = textarea.value.substring(start, end).trim();
      }
    },
    /**
     * 编辑识别文本
     */
    handleTextEdit() {
      this.$prompt("请编辑识别文本", "编辑文本", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputType: "textarea",
        inputValue: this.recognizedText,
        inputPlaceholder: "请输入或编辑文本内容"
      })
        .then(({ value }) => {
          this.recognizedText = value || "";
          this.keyPointsList = [];
          this.computeAutoMarkedSegments();
          this.$message.success("已保存，已重新标记考点");
        })
        .catch(() => {});
    },
    /**
     * 自动标记考点：按句号/感叹号/问号分句，每句作为可点击考点
     */
    computeAutoMarkedSegments() {
      const text = (this.recognizedText || "").trim();
      if (!text) {
        this.autoMarkedSegments = [];
        return;
      }
      const matches = text.match(/[^。！？]+[。！？]?/g) || [];
      this.autoMarkedSegments = matches
        .map(s => s.trim())
        .filter(Boolean)
        .map((t, i) => ({ text: t, id: `seg_${i}` }));
    },
    /**
     * 判断考点是否已添加到列表
     */
    isSegmentAdded(segmentText) {
      return this.keyPointsList.some(kp => kp.content === segmentText);
    },
    /**
     * 点击考点片段，添加到关键考点列表
     */
    addKeyPointFromSegment(segmentText) {
      if (this.isSegmentAdded(segmentText)) {
        this.$message.info("该考点已添加");
        return;
      }
      this.keyPointsList.push({
        content: segmentText,
        score: 5,
        matchType: "exact"
      });
      this.$message.success("已添加到关键考点列表");
    },
    /**
     * 手动添加考点
     */
    handleAddKeyPoint() {
      this.keyPointForm = { content: "", score: 5, matchType: "exact" };
      this.editingKeyPointIndex = -1;
      this.showKeyPointDialog = true;
    },
    /**
     * 确认考点
     */
    confirmKeyPoint() {
      this.$refs.keyPointForm.validate(valid => {
        if (!valid) return;
        if (this.editingKeyPointIndex >= 0) {
          this.keyPointsList.splice(this.editingKeyPointIndex, 1, {
            ...this.keyPointForm
          });
        } else {
          this.keyPointsList.push({ ...this.keyPointForm });
        }
        this.showKeyPointDialog = false;
        this.selectedText = "";
      });
    },
    /**
     * 编辑考点
     */
    editKeyPoint(index) {
      this.keyPointForm = { ...this.keyPointsList[index] };
      this.editingKeyPointIndex = index;
      this.showKeyPointDialog = true;
    },
    /**
     * 删除考点
     */
    removeKeyPoint(index) {
      this.keyPointsList.splice(index, 1);
    },
    /**
     * 下一步
     */
    handleNext() {
      this.$refs.basicForm.validate(valid => {
        if (valid) {
          this.activeStep = 1;
        }
      });
    },
    /**
     * 上一步
     */
    handlePrev() {
      this.activeStep = 0;
    },
    /**
     * 提交
     */
    handleSubmit() {
      if (this.basicFormData.examType === "线上答题") {
        if (this.exerciseList.length === 0) {
          this.$message.warning("请至少添加一道习题");
          return;
        }
      } else {
        this.$refs.verbalForm.validate(valid => {
          if (!valid) return;
          if (!this.recognizedText) {
            this.$message.warning(
              "请先上传视频并完成语音识别，或使用手动输入文本"
            );
            return;
          }
          if (this.keyPointsList.length === 0) {
            this.$message.warning("请至少设置一个关键考点");
            return;
          }
          this.doSubmit();
        });
        return;
      }
      this.doSubmit();
    },
    /**
     * 执行提交
     */
    doSubmit() {
      this.submitLoading = true;
      setTimeout(() => {
        this.submitLoading = false;
        this.$message.success("创建成功");
        this.$router.push({ path: "/education-training/special-exam" });
      }, 500);
    },
    /**
     * 取消
     */
    handleCancel() {
      this.$confirm("确认取消吗？未保存的数据将丢失", "提示", {
        type: "warning"
      })
        .then(() => {
          this.$router.push({ path: "/education-training/special-exam" });
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.special-exam-create {
  ::v-deep .page-card__content {
    padding: 20px 24px 24px;
  }
}

.step-container {
  margin-bottom: 20px;
  padding: 12px 0 16px;
  border-bottom: 1px solid var(--border2Color, #ebeef5);

  ::v-deep .el-steps {
    max-width: 500px;
    margin: 0 auto;
  }

  ::v-deep .el-step__icon {
    width: 32px;
    height: 32px;
    font-size: 14px;
  }

  ::v-deep .el-step__title {
    font-size: 14px;
  }
}

.step-content {
  min-height: 360px;
  padding-top: 4px;

  ::v-deep .form-box .content {
    padding: 16px 20px;
  }
}

.paper-config-header {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

.separator {
  margin: 0 8px;
  color: #dcdfe6;
}

.total-score-tip {
  margin-top: 12px;
  font-size: 14px;
  color: var(--contentTextColor);

  strong {
    color: var(--bisicColor);
    font-size: 16px;
  }
}

.danger-text {
  color: #f56c6c;
}

/* 手指口述配置 */
.question-name-section {
  margin-bottom: 20px;
}

.video-upload-section,
.speech-recognition-section,
.key-points-section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--contentTextColor);
  margin-bottom: 12px;
}

.video-uploader {
  ::v-deep .el-upload {
    width: 100%;
  }
}

.upload-dragger {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  padding: 32px 24px;
  text-align: center;
  background: #fafafa;

  .el-icon-upload {
    font-size: 48px;
    color: #8c939d;
  }

  .el-upload__text {
    margin-top: 12px;
    font-size: 14px;
    color: #606266;

    em {
      color: var(--bisicColor);
      font-style: normal;
    }
  }

  .el-upload__tip {
    margin-top: 8px;
    font-size: 12px;
    color: #909399;
  }
}

.video-preview {
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  padding: 16px;
  background: #fafafa;

  .video-info {
    margin-top: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}

.recognized-text-wrapper {
  margin-top: 16px;

  .text-actions {
    margin-bottom: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .tip {
      font-size: 12px;
      color: #909399;
    }
  }
}

.recognized-text-display {
  min-height: 120px;
  padding: 12px 15px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background: #fff;
  font-size: 14px;
  line-height: 1.8;
  color: #606266;

  .plain-text {
    white-space: pre-wrap;
    word-break: break-all;
  }
}

.key-point-segment {
  display: inline;
  padding: 2px 6px;
  margin: 0 2px;
  border-radius: 4px;
  background: #ecf5ff;
  color: var(--bisicColor);
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #d9ecff;
    text-decoration: underline;
  }

  &.is-added {
    background: #e8f5e9;
    color: #4caf50;
    cursor: default;

    &:hover {
      background: #e8f5e9;
      text-decoration: none;
    }
  }
}

.key-point-tip {
  font-size: 12px;
  color: #909399;
  margin: 0 0 12px 0;
}

.footer-actions {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--border2Color);

  .el-button {
    margin-left: 10px;
  }
}
</style>
