<template>
  <page-card
    title="我的课程"
    border
    :go-back="handleGoBack"
    class="my-courses-page"
  >
    <div class="m-learner-bar">
      <span class="u-label">当前学员：</span>
      <strong>{{ currentLearner.name }}</strong>
      <span class="u-meta"
        >{{ currentLearner.dept }} · {{ currentLearner.post }}</span
      >
    </div>

    <el-tabs v-model="activeTab" class="m-record-tabs">
      <el-tab-pane label="课程记录" name="course">
        <space-table-page
          v-loading="courseLoading"
          :action="handleCourseSearch"
          :columns="courseColumns"
          :table-data="courseTableData"
          :search-form="courseSearchForm"
          :search-props="searchProps"
          :page-props="coursePageProps"
          :table-index="true"
          index-lable="序号"
          size="small"
        >
          <template #search>
            <span class="u-search-label">课程名称</span>
            <el-input
              v-model="courseSearchForm.keyword"
              placeholder="请输入课程名称"
              clearable
              class="f-search-input"
              @keyup.enter.native="handleCourseSearch"
            />
            <span class="u-search-label">学习状态</span>
            <el-select
              v-model="courseSearchForm.learnStatus"
              placeholder="全部"
              clearable
              class="f-select"
            >
              <el-option
                v-for="item in learnStatusOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <el-button type="primary" size="small" @click="handleCourseSearch"
              >搜索</el-button
            >
            <el-button size="small" @click="handleCourseReset">重置</el-button>
          </template>

          <template #learnProgress="{ row }">
            <el-progress
              :percentage="row.learnProgress || 0"
              :stroke-width="6"
            />
          </template>

          <template #learnStatus="{ row }">
            <span
              class="u-status-tag"
              :style="cpLearnStatusStyle(row.learnStatus)"
              >{{ row.learnStatus }}</span
            >
          </template>

          <template #columnAfter>
            <el-table-column
              label="操作"
              width="160"
              fixed="right"
              align="center"
            >
              <template slot-scope="scope">
                <el-button
                  type="text"
                  size="small"
                  @click="handleContinueLearn(scope.row)"
                >
                  {{ scope.row.learnStatus === "已完成" ? "复习" : "继续学习" }}
                </el-button>
              </template>
            </el-table-column>
          </template>
        </space-table-page>
      </el-tab-pane>

      <el-tab-pane label="考试记录" name="exam">
        <space-table-page
          v-loading="examLoading"
          :action="handleExamSearch"
          :columns="examColumns"
          :table-data="examTableData"
          :search-form="examSearchForm"
          :search-props="searchProps"
          :page-props="examPageProps"
          :table-index="true"
          index-lable="序号"
          size="small"
        >
          <template #search>
            <span class="u-search-label">课程/试卷</span>
            <el-input
              v-model="examSearchForm.keyword"
              placeholder="课程名称或试卷名称"
              clearable
              class="f-search-input"
              @keyup.enter.native="handleExamSearch"
            />
            <span class="u-search-label">考试结果</span>
            <el-select
              v-model="examSearchForm.result"
              placeholder="全部"
              clearable
              class="f-select"
            >
              <el-option label="通过" value="通过" />
              <el-option label="未及格" value="未及格" />
            </el-select>
            <el-button type="primary" size="small" @click="handleExamSearch"
              >搜索</el-button
            >
            <el-button size="small" @click="handleExamReset">重置</el-button>
          </template>

          <template #resultText="{ row }">
            <span
              class="u-status-tag"
              :style="cpExamResultStyle(row.resultText)"
              >{{ row.resultText }}</span
            >
          </template>

          <template #score="{ row }">
            <span
              :class="{
                'u-pass-score': row.passed,
                'u-fail-score': !row.passed
              }"
            >
              {{ row.score }} / {{ row.totalScore }}
            </span>
          </template>

          <template #columnAfter>
            <el-table-column
              label="操作"
              width="120"
              fixed="right"
              align="center"
            >
              <template slot-scope="scope">
                <el-button
                  type="text"
                  size="small"
                  @click="handleExamDetail(scope.row)"
                  >查看详情</el-button
                >
              </template>
            </el-table-column>
          </template>
        </space-table-page>
      </el-tab-pane>
    </el-tabs>
  </page-card>
</template>

<script>
import {
  LEARN_STATUS_OPTIONS,
  LEARN_STATUS_STYLE
} from "./mock/course-center-mock";
import {
  CURRENT_LEARNER,
  loadLearnRecords,
  loadExamRecords,
  EXAM_RESULT_STYLE
} from "./mock/my-course-mock";
import { getCourseById } from "./mock/course-detail-mock";

export default {
  name: "PhEhsPtMyCourses",
  data() {
    return {
      activeTab: "course",
      currentLearner: { ...CURRENT_LEARNER },
      learnStatusOptions: LEARN_STATUS_OPTIONS.filter(o => o.value),
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      courseLoading: false,
      courseAllData: [],
      courseTableData: [],
      courseSearchForm: { keyword: "", learnStatus: "" },
      coursePageProps: { total: 0, currentPage: 1, pageSize: 10 },
      examLoading: false,
      examAllData: [],
      examTableData: [],
      examSearchForm: { keyword: "", result: "" },
      examPageProps: { total: 0, currentPage: 1, pageSize: 10 }
    };
  },
  computed: {
    courseColumns() {
      return [
        {
          prop: "courseName",
          label: "课程名称",
          attrs: { minWidth: 200, showOverflowTooltip: true }
        },
        {
          prop: "typeTag",
          label: "课程类型",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "categoryLabel",
          label: "课程分类",
          attrs: { minWidth: 120, showOverflowTooltip: true }
        },
        {
          prop: "requiredText",
          label: "是否必修",
          attrs: { minWidth: 90, align: "center" }
        },
        {
          prop: "learnStatus",
          label: "学习状态",
          slot: true,
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "learnProgress",
          label: "学习进度",
          slot: true,
          attrs: { minWidth: 140 }
        },
        {
          prop: "learnDuration",
          label: "累计学习时长",
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "lastLearnTime",
          label: "最近学习时间",
          attrs: { minWidth: 150 }
        }
      ];
    },
    examColumns() {
      return [
        {
          prop: "courseName",
          label: "所属课程",
          attrs: { minWidth: 180, showOverflowTooltip: true }
        },
        {
          prop: "paperName",
          label: "试卷名称",
          attrs: { minWidth: 200, showOverflowTooltip: true }
        },
        { prop: "submitTime", label: "考试时间", attrs: { minWidth: 150 } },
        {
          prop: "usedDuration",
          label: "用时(分钟)",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "score",
          label: "得分",
          slot: true,
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "resultText",
          label: "考试结果",
          slot: true,
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "attemptNo",
          label: "第几次",
          attrs: { minWidth: 80, align: "center" }
        }
      ];
    }
  },
  mounted() {
    if (this.$route.query.tab === "exam") {
      this.activeTab = "exam";
    }
    this.loadCourseRecords();
    this.loadExamRecordList();
  },
  activated() {
    this.loadCourseRecords();
    this.loadExamRecordList();
  },
  methods: {
    cpLearnStatusStyle(status) {
      const s = LEARN_STATUS_STYLE[status];
      return s
        ? {
            color: s.color,
            backgroundColor: s.bg,
            padding: "2px 8px",
            borderRadius: "2px"
          }
        : {};
    },
    cpExamResultStyle(result) {
      const s = EXAM_RESULT_STYLE[result];
      return s
        ? {
            color: s.color,
            backgroundColor: s.bg,
            padding: "2px 8px",
            borderRadius: "2px"
          }
        : {};
    },
    loadCourseRecords() {
      this.courseAllData = loadLearnRecords().map(row => ({
        ...row,
        requiredText: row.required ? "必修" : "选修"
      }));
      this.handleCourseSearch();
    },
    loadExamRecordList() {
      this.examAllData = loadExamRecords();
      this.handleExamSearch();
    },
    /**
     * 课程记录筛选
     */
    handleCourseSearch() {
      this.courseLoading = true;
      const kw = (this.courseSearchForm.keyword || "").trim().toLowerCase();
      const status = this.courseSearchForm.learnStatus;
      let list = this.courseAllData.filter(row => {
        const matchKw =
          !kw ||
          String(row.courseName || "")
            .toLowerCase()
            .includes(kw);
        const matchStatus = !status || row.learnStatus === status;
        return matchKw && matchStatus;
      });
      this.coursePageProps.total = list.length;
      const start =
        (this.coursePageProps.currentPage - 1) * this.coursePageProps.pageSize;
      this.courseTableData = list.slice(
        start,
        start + this.coursePageProps.pageSize
      );
      this.$nextTick(() => {
        this.courseLoading = false;
      });
    },
    handleCourseReset() {
      this.courseSearchForm = { keyword: "", learnStatus: "" };
      this.coursePageProps.currentPage = 1;
      this.handleCourseSearch();
    },
    /**
     * 考试记录筛选
     */
    handleExamSearch() {
      this.examLoading = true;
      const kw = (this.examSearchForm.keyword || "").trim().toLowerCase();
      const result = this.examSearchForm.result;
      let list = this.examAllData.filter(row => {
        const matchKw =
          !kw ||
          String(row.courseName || "")
            .toLowerCase()
            .includes(kw) ||
          String(row.paperName || "")
            .toLowerCase()
            .includes(kw);
        const matchResult = !result || row.resultText === result;
        return matchKw && matchResult;
      });
      this.examPageProps.total = list.length;
      const start =
        (this.examPageProps.currentPage - 1) * this.examPageProps.pageSize;
      this.examTableData = list.slice(
        start,
        start + this.examPageProps.pageSize
      );
      this.$nextTick(() => {
        this.examLoading = false;
      });
    },
    handleExamReset() {
      this.examSearchForm = { keyword: "", result: "" };
      this.examPageProps.currentPage = 1;
      this.handleExamSearch();
    },
    /**
     * 继续学习
     */
    handleContinueLearn(row) {
      const course = getCourseById(row.courseId);
      if (!course || course.publishStatus !== "已发布") {
        this.$message.warning("该课程暂不可学习");
        return;
      }
      this.$router.push({
        name: "PingHuEhsPtCourseLearn",
        params: { id: row.courseId }
      });
    },
    /**
     * 查看考试记录详情
     */
    handleExamDetail(row) {
      this.$router.push({
        name: "PingHuEhsPtExamRecordDetail",
        params: { id: row.id }
      });
    },
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsPtCourseCenter" });
    }
  }
};
</script>

<style lang="scss" scoped>
.my-courses-page {
  .m-learner-bar {
    margin-bottom: 16px;
    padding: 12px 16px;
    background: #f5f7fa;
    border-radius: 4px;
    font-size: 14px;
    .u-label {
      color: #909399;
    }
    strong {
      margin-right: 12px;
      color: #303133;
    }
    .u-meta {
      font-size: 13px;
      color: #606266;
    }
  }
  .m-record-tabs {
    ::v-deep .el-tabs__header {
      margin-bottom: 16px;
    }
  }
  .u-search-label {
    font-size: 13px;
    color: #606266;
    margin-right: 4px;
  }
  .f-search-input {
    width: 200px;
  }
  .f-select {
    width: 130px;
  }
  .u-pass-score {
    color: #67c23a;
    font-weight: 600;
  }
  .u-fail-score {
    color: #f56c6c;
    font-weight: 600;
  }
}
</style>
