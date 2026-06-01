<template>
  <page-card
    :title="$route.meta.title"
    border
    :go-back="handleCancel"
    class="position-course-create"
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

          <el-form-item label="培训岗位" prop="positionId">
            <el-cascader
              v-model="courseInfoFormData.positionId"
              :options="positionTreeData"
              :props="cascaderProps"
              placeholder="请选择培训岗位"
              style="width: 100%"
              clearable
              filterable
              :show-all-levels="false"
              :filter-method="filterPosition"
              @change="handlePositionChange"
            />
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
  name: "PositionCourseCreate",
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
        positionId: [], // 改为数组，用于级联选择器
        positionName: "", // 岗位名称
        trainingType: "",
        courseCover: ""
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
      // 课程信息表单验证规则
      courseInfoRules: {
        courseName: [
          { required: true, message: "请输入课程名称", trigger: "blur" },
          { max: 100, message: "课程名称不能超过100个字符", trigger: "blur" }
        ],
        positionId: [
          { required: true, message: "请选择培训岗位", trigger: "change" },
          {
            type: "array",
            min: 1,
            message: "请选择培训岗位",
            trigger: "change"
          }
        ],
        trainingType: [
          { required: true, message: "请选择课程类型", trigger: "change" }
        ],
        courseCover: [
          { required: true, message: "请上传课程封面", trigger: "change" }
        ]
      },
      // 上传配置
      uploadAction: "/api/upload", // TODO: 替换为实际上传接口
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
     * 根据步骤1的岗位和课程类型过滤课件列表
     */
    filteredCoursewareList() {
      let list = [...this.allCoursewareList];

      // 根据岗位ID过滤
      if (
        this.courseInfoFormData.positionId &&
        this.courseInfoFormData.positionId.length > 0
      ) {
        const positionId = this.courseInfoFormData.positionId[
          this.courseInfoFormData.positionId.length - 1
        ];
        list = list.filter(item => item.positionId === positionId);
      }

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
  watch: {},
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
      // 可以从路由参数获取初始数据
      const positionId = this.$route.params.positionId;
      const positionName = this.$route.params.positionName;
      if (positionId) {
        // 查找岗位在树中的路径
        const path = this.findPositionPath(this.positionTreeData, positionId);
        if (path && path.length > 0) {
          this.courseInfoFormData.positionId = path;
          this.courseInfoFormData.positionName = positionName;
        }
      }
    },
    /**
     * 加载岗位架构树数据
     */
    async loadPositionTree() {
      // TODO: 调用API获取岗位架构数据
      // 使用与其他页面相同的Mock数据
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
     * 培训岗位选择变化
     * @param {Array} value - 选中的路径数组
     */
    handlePositionChange(value) {
      if (value && value.length > 0) {
        this.courseInfoFormData.positionName = this.getPositionNameByPath(
          this.positionTreeData,
          value
        );
      } else {
        this.courseInfoFormData.positionName = "";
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

      // 验证图片尺寸（可选，需要读取图片后才能验证）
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
      this.$refs.coverUpload.clearFiles();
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
      // 根据岗位和课程类型动态验证
      const validateFields = [
        "courseName",
        "positionId",
        "trainingType",
        "courseCover"
      ];

      this.$refs.courseInfoForm.validate(valid => {
        if (valid) {
          this.activeStep++;
        } else {
          // 滚动到第一个错误字段
          const firstErrorField = this.$refs.courseInfoForm.fields.find(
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
     * 创建课件
     */
    handleCreateCourseware() {
      this.$message.info("创建课件功能待实现");
      // TODO: 打开创建课件弹窗或跳转创建课件页面
      // 示例：添加一个mock数据
      // const newCourseware = {
      //     id: Date.now(),
      //     coursewareName: '新建课件',
      //     targetQuestionType: '应知类'
      // };
      // this.coursewareList.push(newCourseware);
    },
    /**
     * 选择课件
     */
    handleSelectCourseware() {
      // 验证步骤1是否完成
      if (!this.courseInfoFormData.trainingType) {
        this.$message.warning("请先在步骤1中选择课程类型");
        return;
      }
      if (
        !this.courseInfoFormData.positionId ||
        this.courseInfoFormData.positionId.length === 0
      ) {
        this.$message.warning("请先在步骤1中选择培训岗位");
        return;
      }

      // 加载课件库数据
      this.loadCoursewareList();
      // 重置搜索和选中状态
      this.coursewareSearchForm.coursewareName = "";
      this.selectedCoursewareList = [];
      // 打开弹窗
      this.selectCoursewareDialogVisible = true;
    },
    /**
     * 加载课件库数据
     */
    loadCoursewareList() {
      // TODO: 调用API获取课件库数据
      // 模拟API调用，根据岗位和课程类型返回数据
      // Mock数据 - 模拟不同岗位和课程类型的课件
      this.allCoursewareList = [
        {
          id: 1,
          coursewareName: "原理与目的",
          coursewareCategory: "安全培训",
          trainingType: "法律法规",
          positionId: "1-1-1-3", // 精制主操
          totalHours: 8,
          targetQuestionType: "应知类",
          creator: "张三",
          createTime: "2024-01-15 10:30:00"
        },
        {
          id: 2,
          coursewareName: "安全生产基础知识",
          coursewareCategory: "安全培训",
          trainingType: "法律法规",
          positionId: "1-1-1-3", // 精制主操
          totalHours: 8,
          targetQuestionType: "应知类",
          creator: "李四",
          createTime: "2024-01-16 09:15:00"
        },
        {
          id: 3,
          coursewareName: "岗位技能培训",
          coursewareCategory: "技能培训",
          trainingType: "岗位技术",
          positionId: "1-1-1-3", // 精制主操
          totalHours: 12,
          targetQuestionType: "应会类",
          creator: "王五",
          createTime: "2024-01-17 14:20:00"
        },
        {
          id: 4,
          coursewareName: "精制操作流程",
          coursewareCategory: "技能培训",
          trainingType: "岗位技术",
          positionId: "1-1-1-3", // 精制主操
          totalHours: 10,
          targetQuestionType: "应会类",
          creator: "赵六",
          createTime: "2024-01-18 11:00:00"
        },
        {
          id: 5,
          coursewareName: "法律法规基础",
          coursewareCategory: "安全培训",
          trainingType: "法律法规",
          positionId: "1-1-1-4", // 精制副操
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

      // 检查是否已存在相同的课件
      const existingIds = this.coursewareList.map(item => item.id);
      const newCoursewares = this.selectedCoursewareList.filter(
        item => !existingIds.includes(item.id)
      );

      if (newCoursewares.length === 0) {
        this.$message.warning("所选课件已存在，请选择其他课件");
        return;
      }

      // 添加到课件列表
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
      // 清空表格选中状态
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
      // 步骤2的验证
      if (this.coursewareList.length === 0) {
        this.$message.warning("请至少添加一个课件");
        return;
      }

      this.submitLoading = true;
      // TODO: 调用API保存数据
      // 获取选中的岗位ID和名称
      const positionIdArray = this.courseInfoFormData.positionId;
      const selectedPositionId =
        positionIdArray && positionIdArray.length > 0
          ? positionIdArray[positionIdArray.length - 1]
          : "";
      const submitData = {
        ...this.courseInfoFormData,
        positionId: selectedPositionId, // 提交时使用最后一个节点ID
        positionName: this.courseInfoFormData.positionName, // 提交时使用岗位名称
        coursewareList: this.coursewareList
      };
      console.log("提交数据:", submitData);

      // 模拟API调用
      setTimeout(() => {
        this.submitLoading = false;
        this.$message.success("创建成功");
        // 返回列表页
        this.$router.push({
          path: "/education-training/position-course"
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
            path: "/education-training/position-course"
          });
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.position-course-create {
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

.select-person-wrapper {
  margin-top: 10px;
  margin-left: 120px;

  .select-person-btn {
    padding: 0;
    color: var(--bisicColor);
    font-size: 12px;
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
