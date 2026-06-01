<template>
  <page-card
    :title="cpPageTitle"
    border
    :go-back="handleGoBack"
    class="course-form-page"
  >
    <el-form
      ref="courseForm"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      size="small"
      class="m-course-form"
    >
      <div class="m-form-section">
        <div class="m-form-section__title">基本信息</div>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="课程名称" prop="courseName">
              <el-input
                v-model="formData.courseName"
                placeholder="请输入课程名称"
                maxlength="100"
                show-word-limit
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="课程分类" prop="subCategory">
              <el-select
                v-model="formData.mainType"
                style="width: 45%; margin-right: 8px"
                @change="handleMainTypeChange"
              >
                <el-option
                  v-for="item in mainTypeOptions"
                  :key="item.key"
                  :label="item.label"
                  :value="item.key"
                />
              </el-select>
              <el-select
                v-model="formData.subCategory"
                placeholder="二级分类"
                style="width: calc(55% - 8px)"
              >
                <el-option
                  v-for="item in subCategoryOptions"
                  :key="item.key"
                  :label="item.label"
                  :value="item.key"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="适用岗位" prop="applicablePost">
              <el-select
                v-model="formData.applicablePost"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in applicablePostOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否必修" prop="required">
              <el-radio-group v-model="formData.required">
                <el-radio :label="true">必修</el-radio>
                <el-radio :label="false">选修</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="课程封面">
              <div class="m-cover-upload">
                <div
                  class="m-cover-preview"
                  :class="`is-${formData.coverTheme}`"
                >
                  <span>{{ formData.courseName || "课程封面预览" }}</span>
                </div>
                <el-select
                  v-model="formData.coverTheme"
                  placeholder="封面主题色"
                  style="width: 200px; margin-top: 8px"
                >
                  <el-option label="党建红" value="party-red" />
                  <el-option label="安全蓝" value="safety-blue" />
                  <el-option label="物流青" value="logistics-teal" />
                  <el-option label="通用紫" value="default" />
                </el-select>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">
          课程内容
          <el-button
            type="text"
            icon="el-icon-plus"
            @click="handleOpenCoursewareDialog"
            >从课件库添加</el-button
          >
        </div>
        <el-table :data="formData.lessonList" border size="small" stripe>
          <el-table-column
            type="index"
            label="序号"
            width="55"
            align="center"
          />
          <el-table-column prop="title" label="课时名称" min-width="180" />
          <el-table-column
            prop="format"
            label="格式"
            width="70"
            align="center"
          />
          <el-table-column
            prop="duration"
            label="时长"
            width="90"
            align="center"
          />
          <el-table-column label="排序" width="100" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                icon="el-icon-top"
                :disabled="scope.$index === 0"
                @click="moveLesson(scope.$index, -1)"
              />
              <el-button
                type="text"
                icon="el-icon-bottom"
                :disabled="scope.$index === formData.lessonList.length - 1"
                @click="moveLesson(scope.$index, 1)"
              />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="70" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                class="u-danger-text"
                @click="removeLesson(scope.$index)"
                >移除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
        <el-empty
          v-if="!formData.lessonList.length"
          description="请从课件库选择课件"
          :image-size="60"
        />
      </div>

      <div class="m-form-section">
        <div class="m-form-section__title">考试配置</div>
        <el-form-item label="是否考试">
          <el-switch v-model="formData.examConfig.enabled" />
        </el-form-item>
        <template v-if="formData.examConfig.enabled">
          <el-form-item label="关联试卷" prop="examConfig.paperId">
            <el-select
              v-model="formData.examConfig.paperId"
              placeholder="从试题库选择试卷"
              filterable
              style="width: 100%"
              @change="handlePaperChange"
            >
              <el-option
                v-for="item in paperOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="考试时长">
                <el-input-number
                  v-model="formData.examConfig.duration"
                  :min="10"
                  :max="180"
                />
                分钟
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="最多考试次数">
                <el-input-number
                  v-model="formData.examConfig.maxAttempts"
                  :min="1"
                  :max="10"
                />
                次
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="评估方法">
                <el-select
                  v-model="formData.examConfig.evaluateMethod"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in evaluateMethodOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </template>
      </div>
    </el-form>

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button :loading="submitLoading" @click="handleSave('草稿')"
        >保存为草稿</el-button
      >
      <el-button
        type="primary"
        :loading="submitLoading"
        @click="handleSave('已发布')"
        >直接发布</el-button
      >
    </div>

    <el-dialog
      title="从课件库选择"
      :visible.sync="coursewareDialogVisible"
      width="640px"
      append-to-body
    >
      <el-input
        v-model="coursewareKeyword"
        placeholder="搜索课件"
        prefix-icon="el-icon-search"
        size="small"
        clearable
        class="m-cw-search"
      />
      <el-table
        :data="cpFilteredCourseware"
        border
        size="small"
        max-height="360"
        @selection-change="handleCwSelection"
      >
        <el-table-column type="selection" width="45" />
        <el-table-column
          prop="coursewareName"
          label="课件名称"
          min-width="200"
          show-overflow-tooltip
        />
        <el-table-column prop="format" label="格式" width="70" align="center" />
        <el-table-column prop="learnDuration" label="时长" width="100" />
      </el-table>
      <span slot="footer">
        <el-button @click="coursewareDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmCourseware"
          >确定添加</el-button
        >
      </span>
    </el-dialog>
  </page-card>
</template>

<script>
import {
  APPLICABLE_POST_OPTIONS,
  COURSE_SUB_CATEGORY_MAP
} from "./mock/course-center-mock";
import { loadCoursewareList } from "../courseware-library/mock/courseware-library-mock";
import {
  loadCourseList,
  saveCourseList,
  getCourseById,
  getMainTypeOptions,
  getSubCategoryOptions,
  getPaperOptions,
  formatNowDate,
  EVALUATE_METHOD_OPTIONS
} from "./mock/course-detail-mock";

const defaultExamConfig = () => ({
  enabled: true,
  paperId: "",
  paperName: "",
  duration: 60,
  maxAttempts: 3,
  evaluateMethod: "最高分"
});

export default {
  name: "PhEhsPtCourseForm",
  data() {
    return {
      editId: "",
      submitLoading: false,
      mainTypeOptions: getMainTypeOptions(),
      applicablePostOptions: APPLICABLE_POST_OPTIONS.filter(o => o.value),
      evaluateMethodOptions: EVALUATE_METHOD_OPTIONS,
      paperOptions: getPaperOptions(),
      subCategoryOptions: [],
      coursewareDialogVisible: false,
      coursewareKeyword: "",
      allCourseware: [],
      selectedCourseware: [],
      formData: {
        courseName: "",
        mainType: "safety",
        subCategory: "law",
        applicablePost: "全员",
        required: true,
        coverTheme: "safety-blue",
        lessonList: [],
        examConfig: defaultExamConfig()
      },
      formRules: {
        courseName: [
          { required: true, message: "请输入课程名称", trigger: "blur" }
        ],
        subCategory: [
          { required: true, message: "请选择课程分类", trigger: "change" }
        ],
        applicablePost: [
          { required: true, message: "请选择适用岗位", trigger: "change" }
        ]
      }
    };
  },
  computed: {
    cpPageTitle() {
      return this.editId ? "编辑课程" : "创建课程";
    },
    cpFilteredCourseware() {
      const kw = (this.coursewareKeyword || "").trim().toLowerCase();
      return this.allCourseware.filter(
        c => !kw || c.coursewareName.toLowerCase().includes(kw)
      );
    }
  },
  mounted() {
    this.editId = this.$route.params.id || "";
    this.subCategoryOptions = getSubCategoryOptions(this.formData.mainType);
    this.allCourseware = loadCoursewareList();
    if (this.editId) {
      this.loadEditData();
    }
  },
  methods: {
    handleMainTypeChange(val) {
      this.subCategoryOptions = getSubCategoryOptions(val);
      const first = this.subCategoryOptions[0];
      this.formData.subCategory = first ? first.key : "";
    },
    loadEditData() {
      const course = getCourseById(this.editId);
      if (!course) {
        this.$message.warning("未找到课程");
        return;
      }
      const lessons = [];
      (course.chapters || []).forEach(ch => {
        (ch.lessons || []).forEach(ls =>
          lessons.push({
            ...ls,
            title: ls.title,
            format: ls.format,
            duration: ls.duration
          })
        );
      });
      this.formData = {
        courseName: course.courseName,
        mainType: course.mainType,
        subCategory: course.subCategory,
        applicablePost: course.applicablePost,
        required: course.required,
        coverTheme: course.coverTheme || "default",
        lessonList: lessons,
        examConfig: { ...defaultExamConfig(), ...(course.examConfig || {}) }
      };
      this.subCategoryOptions = getSubCategoryOptions(course.mainType);
    },
    handlePaperChange(paperId) {
      const p = this.paperOptions.find(o => o.value === paperId);
      this.formData.examConfig.paperName = p ? p.label : "";
    },
    handleOpenCoursewareDialog() {
      this.coursewareDialogVisible = true;
      this.selectedCourseware = [];
    },
    handleCwSelection(rows) {
      this.selectedCourseware = rows;
    },
    confirmCourseware() {
      this.selectedCourseware.forEach(cw => {
        const exists = this.formData.lessonList.some(
          l => l.coursewareId === cw.id
        );
        if (!exists) {
          this.formData.lessonList.push({
            id: `ls-${Date.now()}-${cw.id}`,
            coursewareId: cw.id,
            title: cw.coursewareName,
            type: cw.format === "MP4" ? "video" : "pdf",
            format: cw.format,
            duration: cw.learnDuration,
            coursewareName: cw.coursewareName
          });
        }
      });
      this.coursewareDialogVisible = false;
    },
    moveLesson(index, dir) {
      const target = index + dir;
      if (target < 0 || target >= this.formData.lessonList.length) return;
      const list = [...this.formData.lessonList];
      const temp = list[index];
      list[index] = list[target];
      list[target] = temp;
      this.formData.lessonList = list;
    },
    removeLesson(index) {
      this.formData.lessonList.splice(index, 1);
    },
    buildChaptersFromLessons() {
      const exam = this.formData.examConfig.enabled
        ? {
            id: "exam-final",
            paperId: this.formData.examConfig.paperId,
            paperName: this.formData.examConfig.paperName,
            duration: this.formData.examConfig.duration,
            maxAttempts: this.formData.examConfig.maxAttempts,
            evaluateMethod: this.formData.examConfig.evaluateMethod
          }
        : null;
      return [
        {
          id: "ch-1",
          title: "课程章节",
          lessons: this.formData.lessonList.map(l => ({ ...l })),
          exam: null
        },
        ...(exam
          ? [
              {
                id: "ch-exam",
                title: "课程考试",
                lessons: [],
                exam
              }
            ]
          : [])
      ];
    },
    buildCourseRecord(publishStatus) {
      const sub = this.subCategoryOptions.find(
        s => s.key === this.formData.subCategory
      );
      const main = this.mainTypeOptions.find(
        m => m.key === this.formData.mainType
      );
      const chapters = this.buildChaptersFromLessons();
      const lessonCount =
        this.formData.lessonList.length +
        (this.formData.examConfig.enabled ? 1 : 0);
      return {
        id: this.editId || `c-${Date.now()}`,
        mainType: this.formData.mainType,
        subCategory: this.formData.subCategory,
        courseName: this.formData.courseName,
        categoryLabel: sub ? sub.label : "",
        typeTag: main ? main.label : "",
        duration: `${Math.max(1, Math.ceil(lessonCount * 0.5))}小时`,
        instructor: "系统讲师",
        learnerCount: 0,
        rating: 5,
        publishStatus,
        learnStatus: "未开始",
        lessonCount,
        passCount: 0,
        viewCount: 0,
        required: this.formData.required,
        applicablePost: this.formData.applicablePost,
        hasExam: this.formData.examConfig.enabled,
        createTime: this.editId
          ? getCourseById(this.editId)?.createTime
          : formatNowDate(),
        coverTheme: this.formData.coverTheme,
        chapters,
        examConfig: { ...this.formData.examConfig }
      };
    },
    handleSave(publishStatus) {
      this.$refs.courseForm.validate(valid => {
        if (!valid) return;
        if (!this.formData.lessonList.length) {
          this.$message.warning("请至少添加一个课件课时");
          return;
        }
        if (
          this.formData.examConfig.enabled &&
          !this.formData.examConfig.paperId
        ) {
          this.$message.warning("请选择关联试卷");
          return;
        }
        this.submitLoading = true;
        const list = loadCourseList();
        const record = this.buildCourseRecord(publishStatus);
        if (this.editId) {
          const idx = list.findIndex(c => c.id === this.editId);
          if (idx > -1) list.splice(idx, 1, { ...list[idx], ...record });
        } else {
          list.unshift(record);
        }
        saveCourseList(list);
        setTimeout(() => {
          this.submitLoading = false;
          this.$message.success(
            publishStatus === "已发布" ? "课程已发布" : "已保存为草稿"
          );
          this.handleGoBack();
        }, 400);
      });
    },
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsPtCourseCenter" });
    }
  }
};
</script>

<style lang="scss" scoped>
.course-form-page {
  .m-course-form {
    max-width: 960px;
    margin: 0 auto;
  }
  .m-form-section {
    margin-bottom: 20px;
    padding: 16px 20px 4px;
    background: #fafbfc;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    &__title {
      margin-bottom: 16px;
      padding-left: 10px;
      font-size: 15px;
      font-weight: 600;
      border-left: 3px solid #409eff;
    }
  }
  .m-cover-preview {
    width: 200px;
    height: 112px;
    padding: 12px;
    display: flex;
    align-items: flex-end;
    border-radius: 4px;
    color: #fff;
    font-size: 13px;
    &.is-party-red {
      background: linear-gradient(135deg, #c45656, #8b2a2a);
    }
    &.is-safety-blue {
      background: linear-gradient(135deg, #36a3f7, #1a6bb4);
    }
    &.is-logistics-teal {
      background: linear-gradient(135deg, #20b2aa, #147a74);
    }
    &.is-default {
      background: linear-gradient(135deg, #667eea, #764ba2);
    }
  }
  .m-form-footer {
    margin-top: 24px;
    text-align: center;
    padding-top: 16px;
    border-top: 1px solid #ebeef5;
  }
  .m-cw-search {
    margin-bottom: 12px;
  }
  .u-danger-text {
    color: #f56c6c !important;
  }
}
</style>
