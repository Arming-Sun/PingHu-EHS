<template>
  <page-card
    :title="$route.meta.title"
    border
    :go-back="handleCancel"
    class="special-course-create"
  >
    <div class="step-container">
      <el-steps :active="activeStep" finish-status="success">
        <el-step title="课程信息"></el-step>
        <el-step title="课件配置"></el-step>
      </el-steps>
    </div>

    <!-- 步骤1：课程信息 -->
    <div v-show="activeStep === 0" class="step-content">
      <form-box title="基础信息">
        <el-form
          ref="courseInfoForm"
          :model="courseInfoFormData"
          :rules="courseInfoRules"
          label-width="120px"
          size="small"
        >
          <el-form-item label="课程名称" prop="courseName">
            <el-input
              v-model="courseInfoFormData.courseName"
              placeholder="请输入"
              maxlength="100"
              show-word-limit
            />
          </el-form-item>

          <el-form-item label="培训对象" prop="trainingTarget">
            <el-radio-group
              v-model="courseInfoFormData.trainingTarget"
              class="training-target-tags"
            >
              <el-radio label="新员工">新员工</el-radio>
              <el-radio label="转岗">转岗</el-radio>
              <el-radio label="复岗">复岗</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="课程类型" prop="trainingType">
            <el-radio-group
              v-model="courseInfoFormData.trainingType"
              class="training-type-tags"
            >
              <el-radio label="法律法规">法律法规</el-radio>
              <el-radio label="岗位技术">岗位技术</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="课程封面" prop="courseCover">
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
                :class="{ 'cover-uploaded': courseInfoFormData.courseCover }"
              >
                <div
                  v-if="!courseInfoFormData.courseCover"
                  class="cover-upload-placeholder"
                >
                  <i class="el-icon-plus"></i>
                </div>
                <div v-else class="cover-preview">
                  <img :src="courseInfoFormData.courseCover" alt="课程封面" />
                </div>
              </el-upload>
              <el-button
                v-if="courseInfoFormData.courseCover"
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

    <!-- 步骤2：课件配置 -->
    <div v-show="activeStep === 1" class="step-content">
      <form-box title="课件配置">
        <div class="courseware-config-header">
          <el-button
            type="primary"
            icon="el-icon-plus"
            @click="handleCreateCourseware"
          >
            + 创建课件
          </el-button>
          <el-button
            type="primary"
            icon="el-icon-plus"
            @click="handleSelectCourseware"
          >
            + 选择课件
          </el-button>
        </div>

        <el-table
          :data="coursewareList"
          border
          style="width: 100%"
          class="courseware-table"
        >
          <el-table-column
            type="index"
            label="序号"
            width="80"
            align="center"
          />
          <el-table-column
            prop="coursewareName"
            label="课件名称"
            min-width="200"
          />
          <el-table-column
            prop="targetQuestionType"
            label="目标问题类型"
            width="150"
            align="center"
          />
          <el-table-column label="排序" width="150" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                :disabled="scope.$index === 0"
                @click="handleMoveUp(scope.$index)"
              >
                上移
              </el-button>
              <span class="separator">|</span>
              <el-button
                type="text"
                :disabled="scope.$index === coursewareList.length - 1"
                @click="handleMoveDown(scope.$index)"
              >
                下移
              </el-button>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="150" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                @click="handleSettings(scope.row, scope.$index)"
              >
                设置
              </el-button>
              <span class="separator">|</span>
              <el-button
                type="text"
                @click="handleDeleteCourseware(scope.$index)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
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

    <!-- 选择课件弹窗 -->
    <space-dialog
      :visible.sync="selectCoursewareDialogVisible"
      title="选择课件"
      width="80%"
      :no-footer="true"
      @cancel="handleCloseSelectCoursewareDialog"
    >
      <div class="select-courseware-dialog">
        <div class="dialog-search">
          <el-input
            v-model="coursewareSearchForm.coursewareName"
            placeholder="课件名称"
            class="search-input"
            @keyup.enter.native="handleCoursewareSearch"
          >
            <em
              slot="suffix"
              class="el-input__icon el-icon-search"
              @click="handleCoursewareSearch"
            />
          </el-input>
          <el-button @click="handleCoursewareReset">重置</el-button>
        </div>

        <el-table
          ref="coursewareSelectTable"
          :data="filteredCoursewareList"
          border
          style="width: 100%"
          @selection-change="handleCoursewareSelectionChange"
        >
          <el-table-column type="selection" width="55" align="center" />
          <el-table-column
            type="index"
            label="序号"
            width="80"
            align="center"
          />
          <el-table-column
            prop="coursewareName"
            label="课件名称"
            min-width="200"
          />
          <el-table-column
            prop="coursewareCategory"
            label="课件分类"
            width="150"
            align="center"
          />
          <el-table-column
            prop="totalHours"
            label="总课时"
            width="100"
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
          <el-button @click="selectCoursewareDialogVisible = false"
            >取消</el-button
          >
          <el-button
            type="primary"
            :disabled="selectedCoursewareList.length === 0"
            @click="handleConfirmSelectCourseware"
          >
            确定（已选择{{ selectedCoursewareList.length }}项）
          </el-button>
        </div>
      </div>
    </space-dialog>
  </page-card>
</template>

<script>
import FormBox from "@/components/FormBox/index.vue";

export default {
  name: "SpecialCourseCreate",
  components: {
    FormBox
  },
  data() {
    return {
      // 当前步骤
      activeStep: 0,
      // 提交加载状态
      submitLoading: false,
      // 课程信息表单数据
      courseInfoFormData: {
        courseName: "",
        trainingTarget: "",
        trainingType: "",
        courseCover: ""
      },
      // 课程信息表单验证规则
      courseInfoRules: {
        courseName: [
          { required: true, message: "请输入课程名称", trigger: "blur" },
          { max: 100, message: "课程名称不能超过100个字符", trigger: "blur" }
        ],
        trainingTarget: [
          { required: true, message: "请选择培训对象", trigger: "change" }
        ],
        trainingType: [
          { required: true, message: "请选择课程类型", trigger: "change" }
        ],
        courseCover: [
          { required: true, message: "请上传课程封面", trigger: "change" }
        ]
      },
      // 上传配置
      uploadAction: "/api/upload",
      // 封面文件列表
      coverFileList: [],
      // 课件列表
      coursewareList: [],
      // 选择课件弹窗
      selectCoursewareDialogVisible: false,
      // 课件库原始数据（Mock数据）
      allCoursewareList: [],
      // 课件搜索表单
      coursewareSearchForm: {
        coursewareName: ""
      },
      // 选中的课件列表（用于弹窗中的多选）
      selectedCoursewareList: []
    };
  },
  computed: {
    /**
     * 根据步骤1的课程类型过滤课件列表
     */
    filteredCoursewareList() {
      let list = [...this.allCoursewareList];

      // 根据课程类型过滤
      if (this.courseInfoFormData.trainingType) {
        list = list.filter(
          item => item.trainingType === this.courseInfoFormData.trainingType
        );
      }

      // 根据课件名称搜索过滤
      if (this.coursewareSearchForm.coursewareName) {
        const keyword = this.coursewareSearchForm.coursewareName.toLowerCase();
        list = list.filter(
          item =>
            item.coursewareName &&
            item.coursewareName.toLowerCase().includes(keyword)
        );
      }

      return list;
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
      // 可从路由参数获取编辑模式数据
      const id = this.$route.query.id;
      const mode = this.$route.query.mode;
      if (id && mode === "edit") {
        // TODO: 加载编辑数据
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
      const imageUrl =
        response.url || response.data?.fileUrl || URL.createObjectURL(file.raw);
      this.courseInfoFormData.courseCover = imageUrl;
      this.$refs.courseInfoForm.validateField("courseCover");
    },
    /**
     * 封面移除
     * @param {Object} file - 移除的文件
     * @param {Array} fileList - 文件列表
     */
    handleCoverRemove(file, fileList) {
      this.coverFileList = fileList;
      if (fileList.length === 0) {
        this.courseInfoFormData.courseCover = "";
      }
    },
    /**
     * 重新上传封面
     */
    handleReUpload() {
      this.courseInfoFormData.courseCover = "";
      this.coverFileList = [];
      if (this.$refs.coverUpload) {
        this.$refs.coverUpload.clearFiles();
      }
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
      const validateFields = [
        "courseName",
        "trainingTarget",
        "trainingType",
        "courseCover"
      ];

      this.$refs.courseInfoForm.validate(valid => {
        if (valid) {
          this.activeStep++;
        } else {
          const firstErrorField = this.$refs.courseInfoForm.fields?.find(
            field => field.validateState === "error"
          );
          if (firstErrorField && firstErrorField.$el) {
            firstErrorField.$el.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
          }
        }
      });
    },
    /**
     * 创建课件
     */
    handleCreateCourseware() {
      this.$message.info("创建课件功能待实现");
      // TODO: 打开创建课件弹窗或跳转创建课件页面
    },
    /**
     * 选择课件
     */
    handleSelectCourseware() {
      if (!this.courseInfoFormData.trainingType) {
        this.$message.warning("请先在步骤1中选择课程类型");
        return;
      }

      this.loadCoursewareList();
      this.coursewareSearchForm.coursewareName = "";
      this.selectedCoursewareList = [];
      this.selectCoursewareDialogVisible = true;
    },
    /**
     * 加载课件库数据
     */
    loadCoursewareList() {
      // TODO: 调用API获取课件库数据
      // Mock数据 - 专项课程可选各类课件，按课程类型过滤
      this.allCoursewareList = [
        {
          id: 1,
          coursewareName: "新员工安全基础知识",
          coursewareCategory: "安全培训",
          trainingType: "法律法规",
          totalHours: 8,
          targetQuestionType: "应知类",
          creator: "张三",
          createTime: "2024-01-15 10:30:00"
        },
        {
          id: 2,
          coursewareName: "安全生产法律法规入门",
          coursewareCategory: "安全培训",
          trainingType: "法律法规",
          totalHours: 8,
          targetQuestionType: "应知类",
          creator: "李四",
          createTime: "2024-01-16 09:15:00"
        },
        {
          id: 3,
          coursewareName: "转岗岗位技能培训",
          coursewareCategory: "技能培训",
          trainingType: "岗位技术",
          totalHours: 12,
          targetQuestionType: "应会类",
          creator: "王五",
          createTime: "2024-01-17 14:20:00"
        },
        {
          id: 4,
          coursewareName: "复岗操作规程复习",
          coursewareCategory: "技能培训",
          trainingType: "岗位技术",
          totalHours: 10,
          targetQuestionType: "应会类",
          creator: "赵六",
          createTime: "2024-01-18 11:00:00"
        },
        {
          id: 5,
          coursewareName: "通用安全法律法规",
          coursewareCategory: "安全培训",
          trainingType: "法律法规",
          totalHours: 6,
          targetQuestionType: "应知类",
          creator: "钱七",
          createTime: "2024-01-19 15:30:00"
        }
      ];
    },
    /**
     * 课件搜索
     */
    handleCoursewareSearch() {
      // 搜索逻辑在computed中处理
    },
    /**
     * 重置课件搜索
     */
    handleCoursewareReset() {
      this.coursewareSearchForm.coursewareName = "";
    },
    /**
     * 课件选择变化
     * @param {Array} selection - 选中的行数据
     */
    handleCoursewareSelectionChange(selection) {
      this.selectedCoursewareList = selection;
    },
    /**
     * 确认选择课件
     */
    handleConfirmSelectCourseware() {
      if (this.selectedCoursewareList.length === 0) {
        this.$message.warning("请至少选择一个课件");
        return;
      }

      const existingIds = this.coursewareList.map(item => item.id);
      const newCoursewares = this.selectedCoursewareList.filter(
        item => !existingIds.includes(item.id)
      );

      if (newCoursewares.length === 0) {
        this.$message.warning("所选课件已存在，请选择其他课件");
        return;
      }

      newCoursewares.forEach(courseware => {
        this.coursewareList.push({
          id: courseware.id,
          coursewareName: courseware.coursewareName,
          targetQuestionType: courseware.targetQuestionType || "应知类"
        });
      });

      this.$message.success(`成功添加${newCoursewares.length}个课件`);
      this.handleCloseSelectCoursewareDialog();
    },
    /**
     * 关闭选择课件弹窗
     */
    handleCloseSelectCoursewareDialog() {
      this.selectCoursewareDialogVisible = false;
      this.coursewareSearchForm.coursewareName = "";
      this.selectedCoursewareList = [];
      if (this.$refs.coursewareSelectTable) {
        this.$refs.coursewareSelectTable.clearSelection();
      }
    },
    /**
     * 上移
     * @param {Number} index - 当前索引
     */
    handleMoveUp(index) {
      if (index > 0) {
        const temp = this.coursewareList[index];
        this.$set(this.coursewareList, index, this.coursewareList[index - 1]);
        this.$set(this.coursewareList, index - 1, temp);
      }
    },
    /**
     * 下移
     * @param {Number} index - 当前索引
     */
    handleMoveDown(index) {
      if (index < this.coursewareList.length - 1) {
        const temp = this.coursewareList[index];
        this.$set(this.coursewareList, index, this.coursewareList[index + 1]);
        this.$set(this.coursewareList, index + 1, temp);
      }
    },
    /**
     * 设置
     * @param {Object} row - 行数据
     * @param {Number} index - 索引
     */
    handleSettings(row, index) {
      this.$message.info(`设置课件：${row.coursewareName}`);
      // TODO: 打开设置弹窗，编辑课件信息
    },
    /**
     * 删除课件
     * @param {Number} index - 索引
     */
    handleDeleteCourseware(index) {
      this.$confirm("确认删除该课件吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          this.coursewareList.splice(index, 1);
          this.$message.success("删除成功");
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    },
    /**
     * 提交
     */
    handleSubmit() {
      if (this.coursewareList.length === 0) {
        this.$message.warning("请至少添加一个课件");
        return;
      }

      this.submitLoading = true;
      const submitData = {
        ...this.courseInfoFormData,
        coursewareList: this.coursewareList
      };

      // TODO: 调用API保存数据
      setTimeout(() => {
        this.submitLoading = false;
        this.$message.success("创建成功");
        this.$router.push({
          path: "/education-training/special-course"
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
            path: "/education-training/special-course"
          });
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.special-course-create {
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

.courseware-config-header {
  margin-bottom: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.courseware-table {
  margin-top: 20px;

  .separator {
    margin: 0 8px;
    color: var(--border2Color);
  }

  ::v-deep .el-button--text {
    padding: 0;
    font-size: 12px;
  }
}

.select-courseware-dialog {
  .dialog-search {
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;

    .search-input {
      width: 300px;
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

.training-target-tags,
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

.footer-actions {
  margin-top: 30px;
  text-align: right;
  padding-top: 20px;
  border-top: 1px solid var(--border2Color);

  .el-button {
    margin-left: 10px;
  }
}
</style>
