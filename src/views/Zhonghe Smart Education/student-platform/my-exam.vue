<template>
  <div class="my-exam-page">
    <!-- 页面标题 -->
    <div class="page-title">我的考试</div>

    <!-- 主要标签页 -->
    <div class="main-tabs">
      <div
        :class="['tab-item', { active: activeTab === 'specialized' }]"
        @click="activeTab = 'specialized'"
      >
        专项考试
      </div>
      <div
        :class="['tab-item', { active: activeTab === 'assessment' }]"
        @click="activeTab = 'assessment'"
      >
        随堂测评
      </div>
      <div
        :class="['tab-item', { active: activeTab === 'record' }]"
        @click="activeTab = 'record'"
      >
        考试记录
      </div>
    </div>

    <!-- 专项考试内容 -->
    <div v-if="activeTab === 'specialized'" class="tab-content">
      <!-- 状态筛选和筛选栏合并在一行 -->
      <div class="filter-container">
        <!-- 状态筛选按钮 -->
        <div class="status-filters">
          <div
            :class="['status-btn', { active: statusFilter === 'all' }]"
            @click="statusFilter = 'all'"
          >
            全部
          </div>
          <div
            :class="['status-btn', { active: statusFilter === 'incomplete' }]"
            @click="statusFilter = 'incomplete'"
          >
            未完成
          </div>
          <div
            :class="['status-btn', { active: statusFilter === 'completed' }]"
            @click="statusFilter = 'completed'"
          >
            已完成
          </div>
          <div
            :class="['status-btn', { active: statusFilter === 'notStarted' }]"
            @click="statusFilter = 'notStarted'"
          >
            未开始
          </div>
        </div>

        <!-- 筛选和搜索栏 -->
        <div class="filter-bar">
          <div class="filter-item">
            <span class="filter-label">培训类型:</span>
            <el-select
              v-model="searchForm.trainingType"
              placeholder="全部"
              clearable
              style="width: 120px;"
            >
              <el-option label="全部" value="" />
              <el-option label="法律法规" value="法律法规" />
              <el-option label="岗位技术" value="岗位技术" />
            </el-select>
          </div>
          <div class="filter-item">
            <span class="filter-label">目标问题类型:</span>
            <el-select
              v-model="searchForm.targetQuestionType"
              placeholder="全部"
              clearable
              style="width: 120px;"
            >
              <el-option label="全部" value="" />
              <el-option label="应知类" value="应知类" />
              <el-option label="应会类" value="应会类" />
              <el-option label="拓展类" value="拓展类" />
            </el-select>
          </div>
          <div class="search-input-wrapper">
            <el-input
              v-model="searchForm.examName"
              placeholder="输入考试名称查找"
              clearable
              style="width: 200px;"
              @keyup.enter.native="handleSearch"
            >
              <i
                slot="suffix"
                class="el-input__icon el-icon-search"
                @click="handleSearch"
              />
            </el-input>
          </div>
        </div>
      </div>

      <!-- 考试列表 -->
      <div class="exam-list">
        <div v-for="exam in filteredExamList" :key="exam.id" class="exam-item">
          <div class="exam-info">
            <div class="exam-header">
              <div class="exam-name">{{ exam.examName }}</div>
              <div
                :class="[
                  'exam-type-tag',
                  exam.examType === '线上答题' ? 'type-online' : 'type-finger'
                ]"
              >
                {{ exam.examType }}
              </div>
            </div>
            <div class="exam-description">
              {{ exam.trainingType }}/{{ exam.targetQuestionType }}/{{
                exam.targetQuestion
              }}
            </div>
            <div
              :class="[
                'exam-status',
                exam.status === '已完成'
                  ? 'status-completed'
                  : exam.status === '未完成'
                  ? 'status-incomplete'
                  : 'status-not-started'
              ]"
            >
              {{ exam.status }}
            </div>
          </div>
          <div class="exam-action">
            <el-button
              v-if="exam.status === '未开始' || exam.status === '未完成'"
              type="primary"
              size="small"
              @click="handleStartExam(exam)"
            >
              {{ exam.status === "未完成" ? "继续考试" : "开始考试" }}
            </el-button>
            <el-button
              v-else-if="exam.status === '已完成'"
              type="primary"
              size="small"
              @click="handleViewResult(exam)"
            >
              查看结果
            </el-button>
          </div>
        </div>
      </div>

      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          :current-page="pageProps.pageNum"
          :page-size="pageProps.pageSize"
          :total="pageProps.total"
          layout="prev, pager, next"
          @current-change="handlePageChange"
        />
      </div>
    </div>

    <!-- 随堂测评内容 -->
    <div v-if="activeTab === 'assessment'" class="tab-content">
      <!-- 状态筛选和搜索栏合并在一行 -->
      <div class="filter-container">
        <!-- 状态筛选按钮 -->
        <div class="status-filters">
          <div
            :class="[
              'status-btn',
              { active: assessmentStatusFilter === 'all' }
            ]"
            @click="assessmentStatusFilter = 'all'"
          >
            全部
          </div>
          <div
            :class="[
              'status-btn',
              { active: assessmentStatusFilter === 'incomplete' }
            ]"
            @click="assessmentStatusFilter = 'incomplete'"
          >
            未完成
          </div>
          <div
            :class="[
              'status-btn',
              { active: assessmentStatusFilter === 'completed' }
            ]"
            @click="assessmentStatusFilter = 'completed'"
          >
            已完成
          </div>
        </div>

        <!-- 搜索栏 -->
        <div class="filter-bar assessment-filter-bar">
          <div class="search-input-wrapper">
            <el-input
              v-model="assessmentSearchForm.lessonName"
              placeholder="输入课节名称查找"
              clearable
              style="width: 200px;"
              @keyup.enter.native="handleAssessmentSearch"
            >
              <i
                slot="suffix"
                class="el-input__icon el-icon-search"
                @click="handleAssessmentSearch"
              />
            </el-input>
          </div>
        </div>
      </div>

      <!-- 随堂测评列表 -->
      <div class="exam-list">
        <div
          v-for="assessment in filteredAssessmentList"
          :key="assessment.id"
          class="exam-item"
        >
          <div class="exam-info">
            <div class="exam-header">
              <div class="exam-name">{{ assessment.title || "随堂测评" }}</div>
            </div>
            <div class="assessment-source">
              <span class="source-label">来自课节:</span>
              <span class="lesson-name">{{ assessment.lessonName }}</span>
              <el-link
                type="primary"
                :underline="false"
                class="go-study-link"
                @click="handleGoToStudy(assessment)"
              >
                前往学习
              </el-link>
            </div>
          </div>
          <div class="exam-action-wrapper">
            <div
              :class="[
                'exam-status',
                assessment.status === '已完成'
                  ? 'status-completed'
                  : 'status-incomplete'
              ]"
            >
              {{ assessment.status }}
            </div>
            <el-button
              type="primary"
              size="small"
              @click="handleStartAssessment(assessment)"
            >
              {{ assessment.status === "已完成" ? "继续考试" : "开始考试" }}
            </el-button>
          </div>
        </div>
      </div>

      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          :current-page="assessmentPageProps.pageNum"
          :page-size="assessmentPageProps.pageSize"
          :total="assessmentPageProps.total"
          layout="prev, pager, next"
          @current-change="handleAssessmentPageChange"
        />
      </div>
    </div>

    <!-- 考试记录内容 -->
    <div v-if="activeTab === 'record'" class="tab-content">
      <!-- 子标签页 -->
      <div class="sub-tabs">
        <div
          :class="['sub-tab-item', { active: recordSubTab === 'specialized' }]"
          @click="recordSubTab = 'specialized'"
        >
          专项考试
        </div>
        <div
          :class="['sub-tab-item', { active: recordSubTab === 'assessment' }]"
          @click="recordSubTab = 'assessment'"
        >
          随堂测评
        </div>
      </div>

      <!-- 考试记录表格 -->
      <div class="record-table-wrapper">
        <el-table
          :data="filteredRecordList"
          style="width: 100%"
          :header-cell-style="{
            background: '#f5f7fa',
            color: '#606266',
            fontWeight: '600'
          }"
          stripe
        >
          <el-table-column
            type="index"
            label="序号"
            width="60"
            align="center"
          />
          <!-- 专项考试显示考试名称，随堂测评显示来自课节 -->
          <el-table-column
            v-if="recordSubTab === 'specialized'"
            prop="examName"
            label="考试名称"
            min-width="200"
          />
          <el-table-column
            v-else
            prop="lessonName"
            label="来自课节"
            min-width="200"
          />
          <el-table-column
            prop="examType"
            label="考试类型"
            width="120"
            align="center"
          >
            <template slot-scope="scope">
              <span
                :class="[
                  'exam-type-badge',
                  scope.row.examType === '线上答题'
                    ? 'type-online'
                    : 'type-finger'
                ]"
              >
                {{ scope.row.examType }}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="trainingType"
            label="培训类型"
            width="120"
            align="center"
          />
          <el-table-column
            prop="targetQuestionType"
            label="目标问题类型"
            width="120"
            align="center"
          />
          <el-table-column
            prop="targetQuestion"
            label="目标问题"
            min-width="250"
            show-overflow-tooltip
          />
          <!-- 专项考试显示得分，随堂测评显示正确率 -->
          <el-table-column
            v-if="recordSubTab === 'specialized'"
            prop="score"
            label="考试得分"
            width="100"
            align="center"
          >
            <template slot-scope="scope">
              <span
                :class="getScoreClass(scope.row.score, scope.row.totalScore)"
              >
                {{ scope.row.score }}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            v-else
            prop="correctRate"
            label="正确率"
            width="100"
            align="center"
          >
            <template slot-scope="scope">
              <span :class="getCorrectRateClass(scope.row.correctRate)">
                {{ scope.row.correctRate }}%
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="result"
            label="考试结果"
            width="100"
            align="center"
          >
            <template slot-scope="scope">
              <span :class="getResultClass(scope.row.result)">
                {{ scope.row.result }}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            label="操作"
            width="120"
            align="center"
            fixed="right"
          >
            <template slot-scope="scope">
              <el-link
                type="primary"
                :underline="false"
                @click="handleViewRecordDetail(scope.row)"
              >
                查看详情
              </el-link>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          :current-page="recordPageProps.pageNum"
          :page-size="recordPageProps.pageSize"
          :total="recordPageProps.total"
          layout="prev, pager, next"
          @current-change="handleRecordPageChange"
        />
      </div>
    </div>

    <!-- 考试记录详情弹窗 -->
    <el-dialog
      title="考试记录详情"
      :visible.sync="recordDetailDialogVisible"
      width="900px"
      :close-on-click-modal="false"
      class="record-detail-dialog"
    >
      <div v-if="currentRecordDetail" class="record-detail-content">
        <!-- 考试基本信息 -->
        <div class="detail-section">
          <div class="section-title">考试基本信息</div>
          <div class="info-grid">
            <!-- 专项考试字段 -->
            <template v-if="currentRecordDetail.recordType === '专项考试'">
              <div class="info-item">
                <span class="info-label">考试名称:</span>
                <span class="info-value">{{
                  currentRecordDetail.examName
                }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">考试类型:</span>
                <span class="info-value">{{
                  currentRecordDetail.examType
                }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">培训类型:</span>
                <span class="info-value">{{
                  currentRecordDetail.trainingType
                }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">目标问题类型:</span>
                <span class="info-value">{{
                  currentRecordDetail.targetQuestionType
                }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">考试得分:</span>
                <span
                  :class="[
                    'info-value',
                    getScoreClass(
                      currentRecordDetail.score,
                      currentRecordDetail.totalScore
                    )
                  ]"
                >
                  {{ currentRecordDetail.score }} /
                  {{ currentRecordDetail.totalScore }}
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">考试结果:</span>
                <span
                  :class="[
                    'info-value',
                    getResultClass(currentRecordDetail.result)
                  ]"
                >
                  {{ currentRecordDetail.result }}
                </span>
              </div>
            </template>
            <!-- 随堂测评字段 -->
            <template v-else>
              <div class="info-item">
                <span class="info-label">来自课节:</span>
                <span class="info-value">{{
                  currentRecordDetail.lessonName
                }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">培训类型:</span>
                <span class="info-value">{{
                  currentRecordDetail.trainingType
                }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">目标问题类型:</span>
                <span class="info-value">{{
                  currentRecordDetail.targetQuestionType
                }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">目标问题:</span>
                <span class="info-value">{{
                  currentRecordDetail.targetQuestion
                }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">正确率:</span>
                <span
                  :class="[
                    'info-value',
                    getCorrectRateClass(currentRecordDetail.correctRate)
                  ]"
                >
                  {{ currentRecordDetail.correctRate }}%
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">考试结果:</span>
                <span
                  :class="[
                    'info-value',
                    getResultClass(currentRecordDetail.result)
                  ]"
                >
                  {{ currentRecordDetail.result }}
                </span>
              </div>
            </template>
          </div>
        </div>

        <!-- 考试明细列表 -->
        <div class="detail-section">
          <div class="section-title">考试明细</div>
          <!-- 专项考试明细表格 -->
          <el-table
            v-if="currentRecordDetail.recordType === '专项考试'"
            :data="currentRecordDetail.submissionRecords"
            style="width: 100%"
            :header-cell-style="{
              background: '#f5f7fa',
              color: '#606266',
              fontWeight: '600'
            }"
            stripe
          >
            <el-table-column
              type="index"
              label="序号"
              width="60"
              align="center"
            />
            <el-table-column prop="examName" label="考试名称" min-width="150" />
            <el-table-column
              prop="totalQuestions"
              label="总题数"
              width="80"
              align="center"
            />
            <el-table-column
              prop="correctQuestions"
              label="正确题数"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span style="color: #67c23a; font-weight: 600;">{{
                  scope.row.correctQuestions
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="wrongQuestions"
              label="错题数"
              width="80"
              align="center"
            >
              <template slot-scope="scope">
                <span style="color: #f56c6c; font-weight: 600;">{{
                  scope.row.wrongQuestions
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="correctRate"
              label="正确率"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span :class="getCorrectRateClass(scope.row.correctRate)">
                  {{ scope.row.correctRate }}%
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="score"
              label="考试得分"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span
                  :class="getScoreClass(scope.row.score, scope.row.totalScore)"
                >
                  {{ scope.row.score }}
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="result"
              label="考试结果"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span :class="getResultClass(scope.row.result)">
                  {{ scope.row.result }}
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="examTime" label="考试时间" width="160" />
            <el-table-column prop="submitTime" label="交卷时间" width="160" />
            <el-table-column
              prop="duration"
              label="考试用时"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                {{ scope.row.duration }}分钟
              </template>
            </el-table-column>
          </el-table>
          <!-- 随堂测评明细表格 -->
          <el-table
            v-else
            :data="currentRecordDetail.submissionRecords"
            style="width: 100%"
            :header-cell-style="{
              background: '#f5f7fa',
              color: '#606266',
              fontWeight: '600'
            }"
            stripe
          >
            <el-table-column
              type="index"
              label="序号"
              width="60"
              align="center"
            />
            <el-table-column
              prop="lessonName"
              label="课节名称"
              min-width="180"
            />
            <el-table-column prop="examName" label="考试名称" min-width="150">
              <template slot-scope="scope">
                {{ scope.row.examName || "随堂测试" }}
              </template>
            </el-table-column>
            <el-table-column
              prop="totalQuestions"
              label="总题数"
              width="80"
              align="center"
            />
            <el-table-column
              prop="correctQuestions"
              label="正确题数"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span style="color: #67c23a; font-weight: 600;">{{
                  scope.row.correctQuestions
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="wrongQuestions"
              label="错题数"
              width="80"
              align="center"
            >
              <template slot-scope="scope">
                <span style="color: #f56c6c; font-weight: 600;">{{
                  scope.row.wrongQuestions
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="correctRate"
              label="正确率"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span :class="getCorrectRateClass(scope.row.correctRate)">
                  {{ scope.row.correctRate }}%
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="score"
              label="考试得分"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span
                  :class="getScoreClass(scope.row.score, scope.row.totalScore)"
                >
                  {{ scope.row.score }}
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="result"
              label="考试结果"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                <span :class="getResultClass(scope.row.result)">
                  {{ scope.row.result }}
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="examTime" label="考试时间" width="160" />
            <el-table-column prop="submitTime" label="交卷时间" width="160" />
            <el-table-column
              prop="duration"
              label="考试用时"
              width="100"
              align="center"
            >
              <template slot-scope="scope">
                {{ scope.row.duration }}分钟
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="recordDetailDialogVisible = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "MyExam",
  data() {
    return {
      activeTab: "specialized", // 当前激活的标签页
      statusFilter: "all", // 状态筛选：all, incomplete, completed, notStarted
      searchForm: {
        examName: "",
        trainingType: "",
        targetQuestionType: ""
      },
      examList: [],
      pageProps: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      // 随堂测评相关数据
      assessmentStatusFilter: "all", // 随堂测评状态筛选：all, incomplete, completed
      assessmentSearchForm: {
        lessonName: ""
      },
      assessmentList: [],
      assessmentPageProps: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      // 考试记录相关数据
      recordSubTab: "specialized", // 记录子标签：specialized, assessment
      recordList: [],
      recordPageProps: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      recordDetailDialogVisible: false, // 记录详情弹窗显示状态
      currentRecordDetail: null // 当前查看的记录详情
    };
  },
  computed: {
    /**
     * 过滤后的考试列表
     */
    filteredExamList() {
      let list = [...this.examList];

      // 状态筛选
      if (this.statusFilter !== "all") {
        const statusMap = {
          incomplete: "未完成",
          completed: "已完成",
          notStarted: "未开始"
        };
        list = list.filter(
          item => item.status === statusMap[this.statusFilter]
        );
      }

      // 培训类型筛选
      if (this.searchForm.trainingType) {
        list = list.filter(
          item => item.trainingType === this.searchForm.trainingType
        );
      }

      // 目标问题类型筛选
      if (this.searchForm.targetQuestionType) {
        list = list.filter(
          item => item.targetQuestionType === this.searchForm.targetQuestionType
        );
      }

      // 考试名称搜索
      if (this.searchForm.examName) {
        const keyword = this.searchForm.examName.toLowerCase();
        list = list.filter(item =>
          item.examName.toLowerCase().includes(keyword)
        );
      }

      return list;
    },
    /**
     * 过滤后的随堂测评列表
     */
    filteredAssessmentList() {
      let list = [...this.assessmentList];

      // 状态筛选
      if (this.assessmentStatusFilter !== "all") {
        const statusMap = {
          incomplete: "未完成",
          completed: "已完成"
        };
        list = list.filter(
          item => item.status === statusMap[this.assessmentStatusFilter]
        );
      }

      // 课节名称搜索
      if (this.assessmentSearchForm.lessonName) {
        const keyword = this.assessmentSearchForm.lessonName.toLowerCase();
        list = list.filter(item =>
          item.lessonName.toLowerCase().includes(keyword)
        );
      }

      return list;
    },
    /**
     * 过滤后的考试记录列表
     */
    filteredRecordList() {
      let list = [...this.recordList];

      // 根据子标签筛选
      if (this.recordSubTab === "specialized") {
        list = list.filter(item => item.recordType === "专项考试");
      } else {
        list = list.filter(item => item.recordType === "随堂测评");
      }

      return list;
    }
  },
  watch: {
    recordSubTab() {
      this.recordPageProps.pageNum = 1;
      // 切换子标签时重新加载数据
    }
  },
  created() {
    this.loadExamList();
    this.loadAssessmentList();
    this.loadRecordList();
  },
  methods: {
    /**
     * 加载考试列表
     */
    loadExamList() {
      // TODO: 调用接口获取考试列表
      // Mock数据
      this.examList = [
        {
          id: 1,
          examName: "精制岗公用工程系统考试",
          position: "精制主操",
          examType: "线上答题",
          trainingType: "岗位技术",
          targetQuestionType: "应知类",
          targetQuestion: "精制岗公用工程系统包括哪些内容",
          totalScore: 100,
          passScore: 60,
          examTime: 60,
          status: "未完成",
          createTime: "2026-02-01 10:00:00"
        },
        {
          id: 2,
          examName: "精制岗公用工程系统考试",
          position: "精制主操",
          examType: "手指口述",
          trainingType: "岗位技术",
          targetQuestionType: "应知类",
          targetQuestion: "精制岗公用工程系统包括哪些内容",
          totalScore: 100,
          passScore: 80,
          examTime: 30,
          status: "已完成",
          createTime: "2026-02-02 09:00:00"
        },
        {
          id: 3,
          examName: "精制岗公用工程系统考试",
          position: "精制主操",
          examType: "手指口述",
          trainingType: "岗位技术",
          targetQuestionType: "应知类",
          targetQuestion: "精制岗公用工程系统包括哪些内容",
          totalScore: 100,
          passScore: 80,
          examTime: 30,
          status: "未开始",
          createTime: "2026-02-03 09:00:00"
        },
        {
          id: 4,
          examName: "苯乙烯、丁二烯、异戊二烯收料卸车操作考核",
          position: "精制主操",
          examType: "手指口述",
          trainingType: "岗位技术",
          targetQuestionType: "应会类",
          targetQuestion: "苯乙烯、丁二烯、异戊二烯的收料、卸车如何操作？",
          totalScore: 100,
          passScore: 80,
          examTime: 30,
          status: "未完成",
          createTime: "2026-02-25 10:00:00"
        }
      ];
      this.pageProps.total = this.examList.length;
    },
    /**
     * 处理搜索
     */
    handleSearch() {
      this.pageProps.pageNum = 1;
      // 搜索逻辑已在computed中处理
    },
    /**
     * 处理分页变化
     */
    handlePageChange(page) {
      this.pageProps.pageNum = page;
      // TODO: 重新加载数据
    },
    /**
     * 处理开始考试
     */
    handleStartExam(row) {
      const isVerbal = row.examType === "手指口述";
      const path = isVerbal
        ? "/zhonghe-smart-education/student-platform/verbal-exam-taking"
        : "/zhonghe-smart-education/student-platform/exam-taking";
      this.$router
        .push({
          path,
          query: {
            examId: row.id,
            examType: "专项考试",
            examName: row.examName,
            ...(isVerbal && { questionContent: row.targetQuestion })
          }
        })
        .catch(err => {
          console.error("Router push error:", err);
          this.$message.error("跳转失败，请重试");
        });
    },
    /**
     * 处理查看结果
     */
    handleViewResult(row) {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/exam-result",
        query: {
          examId: row.id,
          ...(row.examType === "手指口述" && { examSubType: "手指口述" })
        }
      });
    },
    /**
     * 加载随堂测评列表
     */
    loadAssessmentList() {
      // TODO: 调用接口获取随堂测评列表
      // Mock数据
      this.assessmentList = [
        {
          id: 1,
          title: "随堂测评",
          lessonName: "精制岗公用工程系统考试",
          lessonId: 101,
          coursewareId: 201,
          courseId: 301,
          status: "已完成",
          createTime: "2026-02-01 10:00:00"
        },
        {
          id: 2,
          title: "随堂测评",
          lessonName: "精制岗公用工程系统考试",
          lessonId: 102,
          coursewareId: 201,
          courseId: 301,
          status: "已完成",
          createTime: "2026-02-02 09:00:00"
        },
        {
          id: 3,
          title: "精制岗公用工程系统考试",
          lessonName: "精制岗公用工程系统考试",
          lessonId: 103,
          coursewareId: 201,
          courseId: 301,
          status: "未完成",
          createTime: "2026-02-03 14:00:00"
        }
      ];
      this.assessmentPageProps.total = this.assessmentList.length;
    },
    /**
     * 处理随堂测评搜索
     */
    handleAssessmentSearch() {
      this.assessmentPageProps.pageNum = 1;
      // 搜索逻辑已在computed中处理
    },
    /**
     * 处理随堂测评分页变化
     */
    handleAssessmentPageChange(page) {
      this.assessmentPageProps.pageNum = page;
      // TODO: 重新加载数据
    },
    /**
     * 处理前往学习
     */
    handleGoToStudy(assessment) {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/course-study",
        query: {
          lessonId: assessment.lessonId,
          coursewareId: assessment.coursewareId,
          courseId: assessment.courseId
        }
      });
    },
    /**
     * 处理开始随堂测评
     */
    handleStartAssessment(assessment) {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/exam-taking",
        query: {
          lessonId: assessment.lessonId,
          coursewareId: assessment.coursewareId,
          courseId: assessment.courseId,
          examType: "随堂测评"
        }
      });
    },
    /**
     * 加载考试记录列表
     */
    loadRecordList() {
      // TODO: 调用接口获取考试记录列表
      // Mock数据
      this.recordList = [
        {
          id: 1,
          recordType: "专项考试",
          examName: "精制岗公用工程系统考试",
          examType: "线上答题",
          trainingType: "岗位技术",
          targetQuestionType: "应知类",
          targetQuestion: "精制岗公用工程系统包括哪些内容",
          score: 90,
          totalScore: 100,
          result: "通过",
          examId: 1
        },
        {
          id: 2,
          recordType: "专项考试",
          examName: "吸附干燥原理考试",
          examType: "手指口述",
          trainingType: "岗位技术",
          targetQuestionType: "应会类",
          targetQuestion: "手指口述吸附干燥原理",
          score: 30,
          totalScore: 100,
          result: "不合格",
          examId: 2
        },
        {
          id: 3,
          recordType: "随堂测评",
          examName: "精制岗公用工程系统考试",
          examType: "线上答题",
          trainingType: "岗位技术",
          targetQuestionType: "应知类",
          targetQuestion: "精制岗公用工程系统包括哪些内容",
          lessonName: "精制岗公用工程系统考试",
          correctRate: 100,
          result: "通过",
          examId: 3
        },
        {
          id: 4,
          recordType: "随堂测评",
          examName: "吸附干燥原理考试",
          examType: "线上答题",
          trainingType: "岗位技术",
          targetQuestionType: "应会类",
          targetQuestion: "手指口述吸附干燥原理",
          lessonName: "吸附干燥原理考试",
          correctRate: 85,
          result: "不合格",
          examId: 4
        }
      ];
      this.recordPageProps.total = this.recordList.length;
    },
    /**
     * 处理考试记录分页变化
     */
    handleRecordPageChange(page) {
      this.recordPageProps.pageNum = page;
      // TODO: 重新加载数据
    },
    /**
     * 处理查看记录详情
     */
    handleViewRecordDetail(row) {
      // TODO: 调用接口获取该考试的所有提交记录
      // Mock数据
      if (row.recordType === "专项考试") {
        // 专项考试详情
        this.currentRecordDetail = {
          recordType: "专项考试",
          examName: row.examName,
          examType: row.examType,
          trainingType: row.trainingType,
          targetQuestionType: row.targetQuestionType,
          score: row.score,
          totalScore: row.totalScore,
          result: row.result,
          submissionRecords: [
            {
              examName: row.examName,
              totalQuestions: 20,
              correctQuestions: 18,
              wrongQuestions: 2,
              correctRate: 90,
              score: 90,
              totalScore: 100,
              result: "通过",
              examTime: "2026-02-01 10:00:00",
              submitTime: "2026-02-01 10:45:00",
              duration: 45
            },
            {
              examName: row.examName,
              totalQuestions: 20,
              correctQuestions: 15,
              wrongQuestions: 5,
              correctRate: 75,
              score: 75,
              totalScore: 100,
              result: "通过",
              examTime: "2026-01-28 14:00:00",
              submitTime: "2026-01-28 14:50:00",
              duration: 50
            },
            {
              examName: row.examName,
              totalQuestions: 20,
              correctQuestions: 12,
              wrongQuestions: 8,
              correctRate: 60,
              score: 60,
              totalScore: 100,
              result: "通过",
              examTime: "2026-01-25 09:00:00",
              submitTime: "2026-01-25 09:55:00",
              duration: 55
            }
          ]
        };
      } else {
        // 随堂测评详情
        this.currentRecordDetail = {
          recordType: "随堂测评",
          lessonName: row.lessonName || row.examName,
          trainingType: row.trainingType,
          targetQuestionType: row.targetQuestionType,
          targetQuestion: row.targetQuestion,
          correctRate: row.correctRate,
          result: row.result,
          submissionRecords: [
            {
              lessonName: row.lessonName || row.examName,
              examName: "随堂测试", // 默认显示"随堂测试"，如果有试卷配置则显示试卷名称
              totalQuestions: 20,
              correctQuestions: 20,
              wrongQuestions: 0,
              correctRate: 100,
              score: 100,
              totalScore: 100,
              result: this.calculateAssessmentResult(100),
              examTime: "2026-02-01 10:00:00",
              submitTime: "2026-02-01 10:25:00",
              duration: 25
            },
            {
              lessonName: row.lessonName || row.examName,
              examName: "精制岗公用工程系统试卷", // 示例：配置了试卷的情况
              totalQuestions: 20,
              correctQuestions: 19,
              wrongQuestions: 1,
              correctRate: 95,
              score: 95,
              totalScore: 100,
              result: this.calculateAssessmentResult(95),
              examTime: "2026-01-28 14:00:00",
              submitTime: "2026-01-28 14:30:00",
              duration: 30
            },
            {
              lessonName: row.lessonName || row.examName,
              examName: "随堂测试", // 默认显示"随堂测试"
              totalQuestions: 20,
              correctQuestions: 17,
              wrongQuestions: 3,
              correctRate: 85,
              score: 85,
              totalScore: 100,
              result: this.calculateAssessmentResult(85),
              examTime: "2026-01-25 09:00:00",
              submitTime: "2026-01-25 09:35:00",
              duration: 35
            }
          ]
        };
      }
      this.recordDetailDialogVisible = true;
    },
    /**
     * 计算随堂测评考试结果
     * 正确率100%为通过，否则为不合格
     */
    calculateAssessmentResult(correctRate) {
      return correctRate === 100 ? "通过" : "不合格";
    },
    /**
     * 获取得分样式类
     */
    getScoreClass(score, totalScore) {
      const rate = (score / totalScore) * 100;
      if (rate >= 90) {
        return "score-excellent";
      } else if (rate >= 60) {
        return "score-pass";
      } else {
        return "score-fail";
      }
    },
    /**
     * 获取结果样式类
     */
    getResultClass(result) {
      if (result === "通过" || result === "合格" || result === "优秀") {
        return "result-pass";
      } else {
        return "result-fail";
      }
    },
    /**
     * 获取正确率样式类
     */
    getCorrectRateClass(rate) {
      if (rate >= 90) {
        return "rate-excellent";
      } else if (rate >= 60) {
        return "rate-pass";
      } else {
        return "rate-fail";
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.my-exam-page {
  padding: 24px 32px;
  background: linear-gradient(180deg, #f5f7fa 0%, #fafbfc 100%);
  min-height: calc(100vh - 120px);

  .page-title {
    font-size: 24px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 24px;
    letter-spacing: 0.5px;
  }

  // 主要标签页
  .main-tabs {
    display: flex;
    gap: 0;
    border-bottom: 2px solid #e4e7ed;
    margin-bottom: 24px;
    background: #fff;
    border-radius: 8px 8px 0 0;
    padding: 0 4px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

    .tab-item {
      padding: 14px 28px;
      font-size: 16px;
      color: #606266;
      cursor: pointer;
      position: relative;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      border-radius: 6px 6px 0 0;
      margin: 4px 4px 0 4px;

      &:hover {
        color: #409eff;
        background: rgba(64, 158, 255, 0.06);
      }

      &.active {
        color: #409eff;
        font-weight: 600;
        background: rgba(64, 158, 255, 0.08);

        &::after {
          content: "";
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #409eff 0%, #66b1ff 100%);
          border-radius: 2px 2px 0 0;
          box-shadow: 0 -2px 8px rgba(64, 158, 255, 0.3);
        }
      }
    }
  }

  .tab-content {
    // 筛选容器（状态筛选和筛选栏合并）
    .filter-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 24px;
      padding: 16px 20px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
      flex-wrap: wrap;

      @media (max-width: 1200px) {
        flex-direction: column;
        align-items: flex-start;
      }
    }

    // 状态筛选按钮
    .status-filters {
      display: flex;
      gap: 12px;
      padding: 4px;
      background: transparent;
      border-radius: 8px;
      display: inline-flex;

      .status-btn {
        padding: 10px 24px;
        border-radius: 6px;
        font-size: 14px;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        background: transparent;
        color: #409eff;
        border: none;
        font-weight: 500;
        position: relative;

        &:hover {
          background: rgba(64, 158, 255, 0.08);
          transform: translateY(-1px);
        }

        &.active {
          background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
          color: #fff;
          box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
          transform: translateY(-1px);

          &::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            border-radius: 6px;
            background: linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.2) 0%,
              transparent 100%
            );
            pointer-events: none;
          }
        }
      }
    }

    // 筛选和搜索栏
    .filter-bar {
      display: flex;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
      flex: 1;
      justify-content: flex-end;

      .filter-item {
        display: flex;
        align-items: center;
        gap: 10px;

        .filter-label {
          font-size: 14px;
          color: #606266;
          white-space: nowrap;
          font-weight: 500;
        }

        ::v-deep .el-select {
          .el-input__inner {
            border-radius: 6px;
            transition: all 0.3s;

            &:hover {
              border-color: #c0c4cc;
            }

            &:focus {
              border-color: #409eff;
              box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.1);
            }
          }
        }
      }

      .search-input-wrapper {
        ::v-deep .el-input {
          .el-input__inner {
            border-radius: 20px;
            padding-right: 40px;
            transition: all 0.3s;

            &:hover {
              border-color: #c0c4cc;
            }

            &:focus {
              border-color: #409eff;
              box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.1);
            }
          }

          .el-input__icon {
            cursor: pointer;
            transition: all 0.3s;
            right: 12px;

            &:hover {
              color: #409eff;
              transform: scale(1.1);
            }
          }
        }
      }

      // 随堂测评专用筛选栏样式
      &.assessment-filter-bar {
        justify-content: flex-end;
      }
    }

    // 考试列表
    .exam-list {
      background: #fff;
      border-radius: 12px;
      padding: 8px;
      margin-bottom: 24px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);

      .exam-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 24px;
        border-radius: 8px;
        margin-bottom: 8px;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        border: 1px solid transparent;
        position: relative;
        overflow: hidden;

        &::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 4px;
          background: linear-gradient(180deg, #409eff 0%, #66b1ff 100%);
          opacity: 0;
          transition: opacity 0.3s;
        }

        &:last-child {
          margin-bottom: 0;
        }

        &:hover {
          background: linear-gradient(90deg, #f8fbff 0%, #fff 100%);
          border-color: rgba(64, 158, 255, 0.2);
          box-shadow: 0 4px 16px rgba(64, 158, 255, 0.12);
          transform: translateY(-2px);

          &::before {
            opacity: 1;
          }

          .exam-action {
            ::v-deep .el-button {
              transform: scale(1.05);
              box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
            }
          }
        }

        .exam-info {
          flex: 1;
          min-width: 0;
          padding-left: 12px;

          .exam-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 12px;
            flex-wrap: wrap;

            .exam-name {
              font-size: 17px;
              font-weight: 600;
              color: #303133;
              letter-spacing: 0.3px;
              line-height: 1.5;
            }

            .exam-type-tag {
              padding: 4px 14px;
              border-radius: 12px;
              font-size: 12px;
              font-weight: 500;
              white-space: nowrap;
              transition: all 0.3s;
              letter-spacing: 0.5px;

              &.type-online {
                background: linear-gradient(135deg, #ecf5ff 0%, #d9ecff 100%);
                color: #409eff;
                border: 1px solid rgba(64, 158, 255, 0.3);
                box-shadow: 0 2px 6px rgba(64, 158, 255, 0.15);
              }

              &.type-finger {
                background: linear-gradient(135deg, #f0f9ff 0%, #e8f5e9 100%);
                color: #67c23a;
                border: 1px solid rgba(103, 194, 58, 0.3);
                box-shadow: 0 2px 6px rgba(103, 194, 58, 0.15);
              }
            }
          }

          .exam-description {
            font-size: 14px;
            color: #909399;
            margin-bottom: 10px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            line-height: 1.6;
            padding-left: 2px;
          }

          .exam-status {
            font-size: 14px;
            font-weight: 500;
            display: inline-flex;
            align-items: center;
            padding-left: 2px;

            &::before {
              content: "";
              width: 6px;
              height: 6px;
              border-radius: 50%;
              margin-right: 6px;
              display: inline-block;
            }

            &.status-completed {
              color: #67c23a;

              &::before {
                background: #67c23a;
                box-shadow: 0 0 6px rgba(103, 194, 58, 0.5);
              }
            }

            &.status-incomplete {
              color: #409eff;

              &::before {
                background: #409eff;
                box-shadow: 0 0 6px rgba(64, 158, 255, 0.5);
              }
            }

            &.status-not-started {
              color: #909399;

              &::before {
                background: #c0c4cc;
              }
            }
          }

          // 随堂测评专用样式
          .assessment-source {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 8px;
            font-size: 14px;
            color: #606266;

            .source-label {
              color: #909399;
            }

            .lesson-name {
              color: #303133;
            }

            .go-study-link {
              margin-left: 4px;
              font-size: 14px;
              transition: all 0.3s;

              &:hover {
                opacity: 0.8;
                transform: translateX(2px);
              }
            }
          }
        }

        .exam-action-wrapper {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
          flex-shrink: 0;
          margin-left: 24px;

          .exam-status {
            font-size: 14px;
            font-weight: 500;
            display: inline-flex;
            align-items: center;
            padding-left: 2px;

            &::before {
              content: "";
              width: 6px;
              height: 6px;
              border-radius: 50%;
              margin-right: 6px;
              display: inline-block;
            }

            &.status-completed {
              color: #67c23a;

              &::before {
                background: #67c23a;
                box-shadow: 0 0 6px rgba(103, 194, 58, 0.5);
              }
            }

            &.status-incomplete {
              color: #909399;

              &::before {
                background: #c0c4cc;
              }
            }
          }
        }

        .exam-action {
          flex-shrink: 0;
          margin-left: 24px;

          ::v-deep .el-button {
            border-radius: 6px;
            padding: 10px 24px;
            font-weight: 500;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 2px 8px rgba(64, 158, 255, 0.2);

            &:hover {
              box-shadow: 0 4px 16px rgba(64, 158, 255, 0.4);
            }

            &.el-button--primary {
              background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
              border: none;

              &:hover {
                background: linear-gradient(135deg, #66b1ff 0%, #409eff 100%);
              }
            }
          }
        }
      }
    }

    // 分页
    .pagination-wrapper {
      display: flex;
      justify-content: center;
      padding: 24px 0;

      ::v-deep .el-pagination {
        .btn-prev,
        .btn-next {
          border-radius: 6px;
          transition: all 0.3s;

          &:hover {
            background: #f5f7fa;
            transform: scale(1.1);
          }
        }

        .el-pager {
          li {
            border-radius: 6px;
            transition: all 0.3s;
            margin: 0 4px;

            &:hover {
              background: #f5f7fa;
              transform: scale(1.1);
            }

            &.active {
              background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
              color: #fff;
              box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
            }
          }
        }
      }
    }

    // 子标签页（考试记录）
    .sub-tabs {
      display: inline-flex;
      gap: 12px;
      margin-bottom: 24px;
      padding: 4px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

      .sub-tab-item {
        padding: 10px 24px;
        border-radius: 6px;
        font-size: 14px;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        background: transparent;
        color: #606266;
        border: none;
        font-weight: 500;
        position: relative;

        &:hover {
          background: rgba(64, 158, 255, 0.08);
          transform: translateY(-1px);
        }

        &.active {
          background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
          color: #fff;
          box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
          transform: translateY(-1px);

          &::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            border-radius: 6px;
            background: linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.2) 0%,
              transparent 100%
            );
            pointer-events: none;
          }
        }
      }
    }

    // 考试记录表格
    .record-table-wrapper {
      background: #fff;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 24px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);

      ::v-deep .el-table {
        .exam-type-badge {
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
          display: inline-block;

          &.type-online {
            background: linear-gradient(135deg, #ecf5ff 0%, #d9ecff 100%);
            color: #409eff;
            border: 1px solid rgba(64, 158, 255, 0.3);
          }

          &.type-finger {
            background: linear-gradient(135deg, #f0f9ff 0%, #e8f5e9 100%);
            color: #67c23a;
            border: 1px solid rgba(103, 194, 58, 0.3);
          }
        }

        .score-excellent {
          color: #67c23a;
          font-weight: 600;
        }

        .score-pass {
          color: #409eff;
          font-weight: 600;
        }

        .score-fail {
          color: #f56c6c;
          font-weight: 600;
        }

        .result-pass {
          color: #67c23a;
          font-weight: 600;
        }

        .result-fail {
          color: #f56c6c;
          font-weight: 600;
        }

        .rate-excellent {
          color: #67c23a;
          font-weight: 600;
        }

        .rate-pass {
          color: #409eff;
          font-weight: 600;
        }

        .rate-fail {
          color: #f56c6c;
          font-weight: 600;
        }
      }
    }
  }
}

// 考试记录详情弹窗样式
::v-deep .record-detail-dialog {
  .el-dialog {
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);

    .el-dialog__header {
      padding: 20px 24px;
      border-bottom: 1px solid #e4e7ed;
      background: linear-gradient(135deg, #f8fbff 0%, #fff 100%);
      border-radius: 12px 12px 0 0;

      .el-dialog__title {
        font-size: 18px;
        font-weight: 600;
        color: #303133;
      }
    }

    .el-dialog__body {
      padding: 24px;
    }

    .el-dialog__footer {
      padding: 16px 24px;
      border-top: 1px solid #e4e7ed;
    }
  }

  .record-detail-content {
    .detail-section {
      margin-bottom: 24px;

      &:last-child {
        margin-bottom: 0;
      }

      .section-title {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
        margin-bottom: 16px;
        padding-bottom: 8px;
        border-bottom: 2px solid #409eff;
        display: inline-block;
      }

      .info-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px 24px;

        .info-item {
          display: flex;
          align-items: center;
          padding: 12px;
          background: #f8fbff;
          border-radius: 6px;
          transition: all 0.3s;

          &:hover {
            background: #ecf5ff;
            transform: translateX(4px);
          }

          .info-label {
            font-size: 14px;
            color: #909399;
            margin-right: 8px;
            white-space: nowrap;
          }

          .info-value {
            font-size: 14px;
            color: #303133;
            font-weight: 500;
            flex: 1;
          }
        }
      }
    }
  }
}
</style>
