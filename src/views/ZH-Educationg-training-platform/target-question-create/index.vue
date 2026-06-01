<template>
  <page-card
    :title="$route.meta.title"
    border
    :go-back="handleCancel"
    class="target-question-create"
  >
    <!-- 基础信息 -->
    <form-box title="基础信息">
      <el-form
        ref="form"
        :model="formData"
        :rules="formRules"
        label-width="120px"
        size="small"
      >
        <el-form-item label="目标问题编号">
          <el-input
            v-model="formData.questionCode"
            placeholder="系统自动生成"
            readonly
            disabled
          />
        </el-form-item>
        <el-form-item label="目标问题" prop="targetQuestion">
          <el-input
            v-model="formData.targetQuestion"
            placeholder="请输入目标问题"
            maxlength="50"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="课程类型" prop="trainingType">
          <el-select
            v-model="formData.trainingType"
            placeholder="请选择课程类型"
            style="width: 100%"
            @change="handleTrainingTypeChange"
          >
            <el-option label="法律法规" value="法律法规" />
            <el-option label="岗位技术" value="岗位技术" />
          </el-select>
        </el-form-item>
        <el-form-item label="目标问题类型" prop="questionType">
          <el-select
            v-model="formData.questionType"
            placeholder="请选择目标问题类型"
            style="width: 100%"
            :disabled="!formData.trainingType"
          >
            <el-option
              v-for="option in questionTypeOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </el-form-item>
      </el-form>
    </form-box>

    <!-- 培训内容配置 -->
    <form-box title="培训内容配置">
      <el-form
        ref="form"
        :model="formData"
        :rules="formRules"
        label-width="120px"
        size="small"
      >
        <el-form-item label="课节名称" prop="courseHourName">
          <el-input v-model="formData.courseHourName" placeholder="请输入" />
        </el-form-item>
        <el-form-item label="讲师" prop="instructor">
          <div class="instructor-wrapper">
            <el-input
              v-model="formData.instructorName"
              placeholder="请选择人员(单选)"
              readonly
              style="flex: 1;"
            />
            <el-button
              type="text"
              class="select-person-btn"
              @click="handleSelectInstructor"
            >
              + 选择人员
            </el-button>
          </div>
        </el-form-item>
        <el-form-item label="学习方式" prop="learningMethod">
          <el-select
            v-model="formData.learningMethod"
            placeholder="请选择学习方式"
            style="width: 100%"
          >
            <el-option label="视频" value="视频" />
            <el-option label="数字人" value="数字人" />
          </el-select>
        </el-form-item>
        <el-form-item label="总课时(min)" prop="totalMinutes">
          <el-input
            v-model="formData.totalMinutes"
            placeholder="请输入(上传视频后,自动获取视频时长,不可修改)"
            :disabled="formData.videoUploaded"
          />
        </el-form-item>
        <el-form-item label="培训视频" prop="courseContent">
          <div class="upload-tip">
            支持格式: .rmvb/.mp4/.mov/.avi, 文件大小不能超过5GB
          </div>
          <div class="upload-wrapper">
            <el-upload
              ref="courseContentUpload"
              action=""
              :before-upload="beforeCourseContentUpload"
              :http-request="customVideoUpload"
              :on-success="handleCourseContentSuccess"
              :on-error="handleCourseContentError"
              :on-progress="handleCourseContentProgress"
              :on-remove="handleCourseContentRemove"
              :file-list="courseContentFileList"
              :limit="1"
              accept=".rmvb,.mp4,.mov,.avi"
            >
              <el-button size="small" type="primary">
                {{ courseContentFileList.length > 0 ? "重新上传" : "选择文件" }}
              </el-button>
            </el-upload>
          </div>
        </el-form-item>
        <el-form-item label="培训课件">
          <div class="upload-tip">
            请上传与培训视频相符的pdf/ppt/word培训课件,以供学员预览和下载学习,可上传多个,文件大小不能超过1GB
          </div>
          <space-comm-uploadfile
            :file-list="materialsFileList"
            :multiple="true"
            accept-types=".pdf,.ppt,.pptx,.doc,.docx"
            :max-size="1024"
            :on-success="handleMaterialsSuccess"
            :on-remove="handleMaterialsRemove"
          >
            <el-button size="small" type="primary">上传文件</el-button>
          </space-comm-uploadfile>
        </el-form-item>
      </el-form>
    </form-box>

    <!-- 底部按钮 -->
    <div class="footer-actions">
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
        确定
      </el-button>
    </div>

    <!-- 选择人员组件 -->
    <space-select-person
      ref="selectPerson"
      :category-hide="['position', 'role', 'device']"
      @get-data="handleGetInstructor"
    />
  </page-card>
</template>

<script>
import {
  saveFileToCache,
  getFileFromCache,
  removeFileFromCache,
  generateFilePath
} from "@/utils/fileCache";
import { saveTargetQuestionToCache } from "@/utils/targetQuestionCache";

export default {
  name: "TargetQuestionCreate",
  data() {
    return {
      // 提交加载状态
      submitLoading: false,
      // 临时目标问题ID（用于缓存，如果还没有保存到服务器）
      tempTargetQuestionId: `temp_${Date.now()}`,
      // 表单数据
      formData: {
        questionCode: "", // 目标问题编号，系统自动生成
        targetQuestion: "",
        trainingType: "",
        questionType: "",
        positionId: "", // 岗位ID
        positionName: "", // 岗位名称
        courseHourName: "",
        instructor: "",
        instructorName: "",
        learningMethod: "视频",
        totalMinutes: "",
        courseContent: "",
        courseContentUrl: "",
        videoUploaded: false,
        materials: []
      },
      // 表单验证规则
      formRules: {
        targetQuestion: [
          { required: true, message: "请输入目标问题", trigger: "blur" },
          { max: 50, message: "目标问题不能超过50个字符", trigger: "blur" }
        ],
        trainingType: [
          { required: true, message: "请选择课程类型", trigger: "change" }
        ],
        questionType: [
          { required: true, message: "请选择目标问题类型", trigger: "change" }
        ],
        courseHourName: [
          { required: true, message: "请输入课节名称", trigger: "blur" }
        ],
        instructor: [
          { required: true, message: "请选择讲师", trigger: "change" }
        ],
        learningMethod: [
          { required: true, message: "请选择学习方式", trigger: "change" }
        ],
        totalMinutes: [
          { required: true, message: "请输入总课时", trigger: "blur" }
        ],
        courseContent: [
          { required: true, message: "请上传培训视频", trigger: "change" }
        ]
      },
      // 培训视频文件列表
      courseContentFileList: [],
      // 培训课件文件列表
      materialsFileList: []
    };
  },
  computed: {
    /**
     * 目标问题类型选项（根据课程类型动态变化）
     */
    questionTypeOptions() {
      if (!this.formData.trainingType) {
        return [];
      }
      if (this.formData.trainingType === "法律法规") {
        return [{ label: "应知类", value: "应知类" }];
      } else if (this.formData.trainingType === "岗位技术") {
        return [
          { label: "应知类", value: "应知类" },
          { label: "应会类", value: "应会类" },
          { label: "拓展类", value: "拓展类" }
        ];
      }
      return [];
    }
  },
  watch: {
    // 监听目标问题变化，自动填充课节名称
    "formData.targetQuestion"(newVal) {
      if (newVal && !this.formData.courseHourName) {
        this.formData.courseHourName = newVal;
      }
    },
    // 监听目标问题类型变化，重新生成编号
    "formData.questionType"(newVal) {
      if (newVal && this.formData.positionName) {
        this.generateQuestionCode();
      }
    },
    // 监听岗位名称变化，重新生成编号
    "formData.positionName"(newVal) {
      if (newVal && this.formData.questionType) {
        this.generateQuestionCode();
      }
    }
  },
  created() {
    this.initData();
    // 从缓存加载文件（用于回显）
    this.loadFilesFromCache();
  },
  methods: {
    /**
     * 初始化数据
     */
    initData() {
      // 从路由参数获取岗位信息
      const positionId = this.$route.params.positionId;
      const positionName = this.$route.params.positionName;
      if (positionId) {
        this.formData.positionId = positionId;
        this.formData.positionName = positionName;
      }

      // 从路由参数获取目标问题ID（编辑模式）
      const targetQuestionId = this.$route.params.id || this.$route.query.id;
      if (targetQuestionId) {
        this.formData.questionCode = targetQuestionId;
        // 编辑模式下，使用实际ID而不是临时ID
        this.tempTargetQuestionId = targetQuestionId;
      }

      // 生成目标问题编号
      this.generateQuestionCode();
    },
    /**
     * 生成目标问题编号
     * 规则：岗位名称拼音首字母 + 目标类型拼音首字母 + 4位随机自然数
     */
    async generateQuestionCode() {
      try {
        // 获取岗位名称和目标问题类型
        const positionName =
          this.formData.positionName || this.$route.params.positionName || "";
        const questionType = this.formData.questionType || "";

        // 如果岗位名称或目标问题类型为空，不生成编号
        if (!positionName || !questionType) {
          this.formData.questionCode = "";
          return;
        }

        // 转换为拼音首字母
        const positionCode = this.getPinyinInitials(positionName);
        const typeCode = this.getPinyinInitials(questionType);

        // 如果转换后为空，使用默认值
        if (!positionCode || !typeCode) {
          // 如果拼音转换失败，使用简化的编码
          const posCode = positionCode || "POS";
          const typCode = typeCode || "TYP";
          const randomNum = Math.floor(Math.random() * 9999) + 1;
          const randomCode = String(randomNum).padStart(4, "0");
          this.formData.questionCode = posCode + typCode + randomCode;
          return;
        }

        // 生成4位随机自然数（0001-9999）
        const randomNum = Math.floor(Math.random() * 9999) + 1;
        const randomCode = String(randomNum).padStart(4, "0");

        // 组合编号：岗位拼音首字母 + 类型拼音首字母 + 4位随机数
        // 总长度应该是：岗位拼音 + 类型拼音 + 4位随机数
        // 如果超过12位，需要调整：保留4位随机数，前面部分最多8位
        let prefix = positionCode + typeCode;

        // 如果前缀超过8位，截取前8位
        if (prefix.length > 8) {
          prefix = prefix.substring(0, 8);
        }

        // 组合最终编号（最多12位：8位前缀 + 4位随机数）
        const code = prefix + randomCode;

        this.formData.questionCode = code;
      } catch (error) {
        // 如果生成失败，使用默认编号
        console.error("生成编号失败:", error);
        const randomNum = Math.floor(Math.random() * 9999) + 1;
        const randomCode = String(randomNum).padStart(4, "0");
        this.formData.questionCode = "DEFAULT" + randomCode;
      }
    },
    /**
     * 获取中文拼音首字母
     * @param {String} text - 中文文本
     * @returns {String} 拼音首字母（大写）
     */
    getPinyinInitials(text) {
      if (!text) return "";

      // 常见中文字符的拼音首字母映射表（扩展版）
      const pinyinMap = {
        // 岗位相关
        精: "J",
        制: "Z",
        主: "Z",
        操: "C",
        副: "F",
        聚: "J",
        合: "H",
        脱: "T",
        挥: "H",
        凝: "N",
        后: "H",
        处: "C",
        理: "L",
        生: "S",
        产: "C",
        班: "B",
        组: "Z",
        安: "A",
        全: "Q",
        化: "H",
        验: "Y",
        品: "P",
        研: "Y",
        发: "F",
        中: "Z",
        心: "X",
        质: "Z",
        量: "L",
        部: "B",
        技: "J",
        术: "S",
        岗: "G",
        位: "W",
        // 目标问题类型相关
        应: "Y",
        知: "Z",
        类: "L",
        会: "H",
        拓: "T",
        展: "Z",
        法: "F",
        律: "L",
        规: "G",
        // 数字
        一: "Y",
        二: "E",
        三: "S",
        四: "S",
        五: "W",
        六: "L",
        七: "Q",
        八: "B",
        九: "J",
        十: "S"
      };

      let initials = "";
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        // 如果是中文字符，查找映射表
        if (/[\u4e00-\u9fa5]/.test(char)) {
          // 优先使用映射表
          if (pinyinMap[char]) {
            initials += pinyinMap[char];
          } else {
            // 如果没有映射，尝试调用API获取（实际项目中）
            // 这里暂时返回字符的简化编码
            // TODO: 实际应该调用后端API获取拼音首字母
            initials += this.getCharInitialFallback(char);
          }
        } else if (/[a-zA-Z0-9]/.test(char)) {
          // 如果是英文字母或数字，直接使用（转大写）
          initials += char.toUpperCase();
        }
        // 其他字符（如空格、标点）跳过
      }

      return initials;
    },
    /**
     * 获取单个字符的拼音首字母（备用方案）
     * @param {String} char - 单个中文字符
     * @returns {String} 拼音首字母
     */
    getCharInitialFallback(char) {
      // 这是一个简化的备用方案
      // 实际项目中应该调用后端API或使用完整的拼音库
      // 暂时返回一个占位符，实际应该由后端API提供准确的拼音首字母
      // TODO: 调用后端API获取拼音首字母
      // const response = await this.$api.getPinyinInitial(char);
      // return response.data.initial;

      // 临时方案：返回字符的Unicode编码的简化映射
      // 注意：这个映射不准确，仅作示例
      return "X"; // 默认返回X，实际应该由API提供
    },
    /**
     * 课程类型变化处理
     */
    handleTrainingTypeChange() {
      const currentQuestionType = this.formData.questionType;
      const availableOptions = this.questionTypeOptions.map(opt => opt.value);

      if (
        !availableOptions.includes(currentQuestionType) ||
        this.formData.trainingType === "法律法规"
      ) {
        this.formData.questionType = "";
        if (this.formData.trainingType === "法律法规") {
          this.$nextTick(() => {
            this.formData.questionType = "应知类";
          });
        }
      }
    },
    /**
     * 选择讲师
     */
    handleSelectInstructor() {
      this.$refs.selectPerson.openDialog(
        this.formData.instructor
          ? [
              {
                type: 0,
                code: this.formData.instructor,
                name: this.formData.instructorName
              }
            ]
          : []
      );
    },
    /**
     * 获取选择的讲师
     * @param {Array} users - 选择的人员数组
     */
    handleGetInstructor(users) {
      if (users && users.length > 0) {
        const user = users[0]; // 单选，取第一个
        this.formData.instructor = user.code;
        this.formData.instructorName = user.name;
        this.$refs.form.validateField("instructor");
      }
    },
    /**
     * 培训视频上传前验证
     * @param {Object} file - 文件对象
     */
    beforeCourseContentUpload(file) {
      const validTypes = [".rmvb", ".mp4", ".mov", ".avi"];
      const fileExt =
        "." +
        file.name
          .split(".")
          .pop()
          .toLowerCase();
      const isValidType = validTypes.includes(fileExt);
      // 5GB = 5 * 1024 * 1024 * 1024 字节 = 5368709120 字节
      const maxSize = 5 * 1024 * 1024 * 1024; // 5GB
      const isLt5G = file.size < maxSize;

      if (!isValidType) {
        this.$message.error("只能上传 .rmvb/.mp4/.mov/.avi 格式的文件!");
        return false;
      }
      if (!isLt5G) {
        this.$message.error("文件大小不能超过5GB!");
        return false;
      }
      return true;
    },
    /**
     * 自定义视频上传处理
     * @param {Object} params - 上传参数对象
     * @param {Object} params.file - 文件对象
     */
    customVideoUpload(params) {
      const { file } = params;

      // 创建文件URL（使用blob URL）
      const fileUrl = URL.createObjectURL(file);

      // 模拟上传过程（显示进度）
      let progress = 0;
      const progressInterval = setInterval(() => {
        progress += 10;
        if (progress <= 90) {
          // 更新文件列表中的进度
          const fileList = [...this.courseContentFileList];
          const fileIndex = fileList.findIndex(f => f.uid === file.uid);
          if (fileIndex >= 0) {
            fileList[fileIndex] = {
              ...fileList[fileIndex],
              status: "uploading",
              percentage: progress
            };
            this.courseContentFileList = fileList;
          }
        }
      }, 200);

      // 模拟上传完成
      setTimeout(() => {
        clearInterval(progressInterval);

        // 构建响应数据
        const response = {
          code: 200,
          url: fileUrl,
          data: {
            fileUrl: fileUrl,
            fileName: file.name
          },
          message: "上传成功"
        };

        // 创建上传文件对象
        const uploadFile = {
          name: file.name,
          url: fileUrl,
          status: "success",
          percentage: 100,
          uid: file.uid,
          raw: file,
          response: response.data
        };

        // 更新文件列表
        const fileList = [...this.courseContentFileList];
        const fileIndex = fileList.findIndex(f => f.uid === file.uid);
        if (fileIndex >= 0) {
          fileList[fileIndex] = uploadFile;
        } else {
          fileList.push(uploadFile);
        }
        this.courseContentFileList = fileList;

        // 调用成功回调
        this.handleCourseContentSuccess(response, uploadFile, fileList);
      }, 2000); // 模拟2秒上传时间
    },
    /**
     * 培训视频上传进度
     * @param {Object} event - 上传进度事件
     * @param {Object} file - 上传的文件对象
     * @param {Array} fileList - 文件列表
     */
    handleCourseContentProgress(event, file, fileList) {
      // 更新文件列表以显示上传进度
      this.courseContentFileList = fileList;
    },
    /**
     * 培训视频上传成功
     * @param {Object} response - 上传响应
     * @param {Object} file - 上传的文件对象
     * @param {Array} fileList - 文件列表（可选，如果未提供则使用当前文件列表）
     */
    handleCourseContentSuccess(response, file, fileList) {
      try {
        // TODO: 处理上传成功，获取视频时长
        const fileUrl =
          response?.url ||
          response?.data?.fileUrl ||
          file?.url ||
          file?.response?.fileUrl;

        if (!fileUrl) {
          console.error("上传响应中未找到文件URL:", response, file);
          this.$message.error("上传成功但无法获取文件URL");
          return;
        }

        // 生成文件路径（用于课件学习时调用）
        const fileName = file?.name || file?.raw?.name || "video.mp4";
        const filePath = generateFilePath(fileName);

        // 保存文件到缓存
        const targetQuestionId =
          this.formData.questionCode || this.tempTargetQuestionId;
        const cacheData = saveFileToCache(targetQuestionId, "video", {
          name: fileName,
          url: fileUrl,
          path: filePath,
          size: file?.size || file?.raw?.size || 0,
          type: file?.raw?.type || file?.type || "video/mp4"
        });

        // 更新表单数据（使用缓存路径）
        this.formData.courseContentUrl = cacheData ? cacheData.path : filePath;
        this.formData.courseContent = cacheData ? cacheData.path : filePath;
        this.formData.videoUploaded = true;

        // 更新文件列表（如果提供了fileList则使用，否则保持当前列表）
        if (fileList && Array.isArray(fileList)) {
          this.courseContentFileList = fileList.map(f => {
            if (f.uid === file.uid) {
              return {
                ...f,
                status: "success",
                percentage: 100,
                url: cacheData ? cacheData.path : f.url,
                response: {
                  ...(f.response || {}),
                  fileUrl: cacheData ? cacheData.path : fileUrl,
                  filePath: cacheData ? cacheData.path : filePath
                }
              };
            }
            return f;
          });
        } else {
          // 如果没有提供fileList，更新当前列表中的对应文件
          this.courseContentFileList = this.courseContentFileList.map(f => {
            if (f.uid === file.uid) {
              return {
                ...f,
                status: "success",
                percentage: 100,
                url: cacheData ? cacheData.path : f.url,
                response: {
                  ...(f.response || {}),
                  fileUrl: cacheData ? cacheData.path : fileUrl,
                  filePath: cacheData ? cacheData.path : filePath
                }
              };
            }
            return f;
          });
        }

        // 模拟获取视频时长（实际应该从接口返回或通过视频元数据获取）
        // 这里可以尝试从视频文件获取实际时长
        this.getVideoDuration(fileUrl)
          .then(duration => {
            if (duration && duration > 0) {
              this.formData.totalMinutes = Math.round(duration / 60).toString();
            } else {
              this.formData.totalMinutes = "45"; // 默认值
            }
            this.$refs.form.validateField("totalMinutes");
          })
          .catch(() => {
            this.formData.totalMinutes = "45"; // 默认值
            this.$refs.form.validateField("totalMinutes");
          });

        this.$refs.form.validateField("courseContent");
        this.$message.success("视频上传成功");
      } catch (error) {
        console.error("处理上传成功时出错:", error);
        this.$message.error("处理上传结果时出错");
      }
    },
    /**
     * 获取视频时长
     * @param {String} videoUrl - 视频URL
     * @returns {Promise<Number>} 视频时长（秒）
     */
    getVideoDuration(videoUrl) {
      return new Promise((resolve, reject) => {
        try {
          const video = document.createElement("video");
          video.preload = "metadata";
          video.onloadedmetadata = () => {
            window.URL.revokeObjectURL(video.src);
            resolve(video.duration);
          };
          video.onerror = () => {
            window.URL.revokeObjectURL(video.src);
            reject(new Error("无法加载视频元数据"));
          };
          video.src = videoUrl;
        } catch (error) {
          reject(error);
        }
      });
    },
    /**
     * 培训视频上传失败
     * @param {Object} err - 错误对象
     * @param {Object} file - 上传的文件对象
     * @param {Array} fileList - 文件列表
     */
    handleCourseContentError(err, file, fileList) {
      // 更新文件列表
      this.courseContentFileList = fileList;
      this.$message.error("视频上传失败，请重试");
    },
    /**
     * 培训视频移除
     * @param {Object} file - 移除的文件
     * @param {Array} fileList - 文件列表
     */
    handleCourseContentRemove(file, fileList) {
      // 从缓存删除文件
      const targetQuestionId =
        this.formData.questionCode || this.tempTargetQuestionId;
      removeFileFromCache(targetQuestionId, "video");

      this.courseContentFileList = fileList;
      if (fileList.length === 0) {
        this.formData.courseContentUrl = "";
        this.formData.courseContent = "";
        this.formData.videoUploaded = false;
        this.formData.totalMinutes = "";
      }
    },
    /**
     * 培训课件上传成功
     * @param {Object} response - 上传响应
     * @param {Object} uploadFile - 上传的文件对象
     * @param {Array} fileList - 文件列表
     */
    handleMaterialsSuccess(response, uploadFile, fileList) {
      const fileUrl = uploadFile.response?.fileUrl || uploadFile.url;
      const fileName = uploadFile.name;

      // 生成文件路径（用于课件学习时调用）
      const filePath = generateFilePath(fileName);

      // 保存文件到缓存
      const targetQuestionId =
        this.formData.questionCode || this.tempTargetQuestionId;
      const cacheData = saveFileToCache(targetQuestionId, "material", {
        name: fileName,
        url: fileUrl,
        path: filePath,
        size: uploadFile.size,
        type: uploadFile.raw?.type || uploadFile.type || "application/pdf"
      });

      // 更新文件列表
      this.materialsFileList = fileList.map(f => {
        if (f.uid === uploadFile.uid) {
          return {
            ...f,
            url: cacheData ? cacheData.path : f.url,
            response: {
              ...(f.response || {}),
              fileUrl: cacheData ? cacheData.path : fileUrl,
              filePath: cacheData ? cacheData.path : filePath
            }
          };
        }
        return f;
      });

      // 更新表单数据（使用缓存路径）
      const materials = this.materialsFileList.map(file => ({
        name: file.name,
        url: file.response?.filePath || file.response?.fileUrl || file.url,
        path: file.response?.filePath || generateFilePath(file.name)
      }));
      this.formData.materials = materials;
    },
    /**
     * 培训课件移除
     * @param {Object} file - 移除的文件
     * @param {Array} fileList - 文件列表
     */
    handleMaterialsRemove(file, fileList) {
      // 从缓存删除文件
      const targetQuestionId =
        this.formData.questionCode || this.tempTargetQuestionId;
      removeFileFromCache(targetQuestionId, "material", file.name);

      this.materialsFileList = fileList;
      const materials = fileList.map(f => ({
        name: f.name,
        url: f.response?.filePath || f.response?.fileUrl || f.url,
        path: f.response?.filePath || generateFilePath(f.name)
      }));
      this.formData.materials = materials;
    },
    /**
     * 从缓存加载文件（用于回显）
     */
    loadFilesFromCache() {
      try {
        const targetQuestionId =
          this.formData.questionCode || this.tempTargetQuestionId;

        // 加载视频文件
        const videoCache = getFileFromCache(targetQuestionId, "video");
        if (videoCache && !this.formData.courseContentUrl) {
          this.formData.courseContentUrl = videoCache.path;
          this.formData.courseContent = videoCache.path;
          this.formData.videoUploaded = true;

          // 更新文件列表用于回显
          this.courseContentFileList = [
            {
              name: videoCache.name,
              url: videoCache.path,
              status: "success",
              response: {
                fileUrl: videoCache.path,
                filePath: videoCache.path
              }
            }
          ];
        }

        // 加载课件文件
        const materialCache = getFileFromCache(targetQuestionId, "material");
        if (materialCache) {
          const materialList = Array.isArray(materialCache)
            ? materialCache
            : [materialCache];
          if (materialList.length > 0 && this.materialsFileList.length === 0) {
            this.materialsFileList = materialList.map(m => ({
              name: m.name,
              url: m.path,
              status: "success",
              response: {
                fileUrl: m.path,
                filePath: m.path
              }
            }));

            this.formData.materials = materialList.map(m => ({
              name: m.name,
              url: m.path,
              path: m.path
            }));
          }
        }
      } catch (error) {
        console.error("从缓存加载文件失败:", error);
      }
    },
    /**
     * 提交
     */
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          // 确保编号已生成（如果还没有生成）
          if (!this.formData.questionCode) {
            this.generateQuestionCode();
            // 等待编号生成完成
            this.$nextTick(() => {
              this.doSubmit();
            });
          } else {
            this.doSubmit();
          }
        }
      });
    },
    /**
     * 执行提交
     */
    doSubmit() {
      this.submitLoading = true;

      // 确保使用正确的目标问题ID（如果有编号则使用编号，否则使用临时ID）
      const targetQuestionId =
        this.formData.questionCode || this.tempTargetQuestionId;

      // 如果编号已生成，更新缓存键（从临时ID迁移到实际ID）
      if (
        this.formData.questionCode &&
        this.formData.questionCode !== this.tempTargetQuestionId
      ) {
        // 迁移视频缓存
        const tempVideoCache = getFileFromCache(
          this.tempTargetQuestionId,
          "video"
        );
        if (tempVideoCache) {
          saveFileToCache(this.formData.questionCode, "video", tempVideoCache);
          removeFileFromCache(this.tempTargetQuestionId, "video");
        }

        // 迁移课件缓存
        const tempMaterialCache = getFileFromCache(
          this.tempTargetQuestionId,
          "material"
        );
        if (tempMaterialCache) {
          const materialList = Array.isArray(tempMaterialCache)
            ? tempMaterialCache
            : [tempMaterialCache];
          materialList.forEach(material => {
            saveFileToCache(this.formData.questionCode, "material", material);
          });
          removeFileFromCache(this.tempTargetQuestionId, "material");
        }
      }

      // TODO: 调用API保存数据
      const submitData = {
        ...this.formData,
        // 确保文件路径正确
        courseContent:
          this.formData.courseContentUrl || this.formData.courseContent,
        courseContentUrl:
          this.formData.courseContentUrl || this.formData.courseContent,
        materials: this.formData.materials.map(m => ({
          name: m.name,
          url: m.path || m.url,
          path: m.path || generateFilePath(m.name)
        }))
      };

      console.log("提交数据:", submitData);

      // 模拟API调用
      setTimeout(() => {
        // 生成创建时间
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const hour = String(now.getHours()).padStart(2, "0");
        const minute = String(now.getMinutes()).padStart(2, "0");
        const second = String(now.getSeconds()).padStart(2, "0");
        const createTime = `${year}-${month}-${day} ${hour}:${minute}:${second}`;

        // 构建目标问题数据对象
        const targetQuestionData = {
          id: Date.now(), // 临时ID
          questionCode: this.formData.questionCode || `TEMP_${Date.now()}`,
          targetQuestion: this.formData.targetQuestion,
          trainingType: this.formData.trainingType,
          questionType: this.formData.questionType,
          positionId: this.formData.positionId,
          positionName: this.formData.positionName,
          creator: "当前用户", // TODO: 从用户信息获取
          createTime: createTime,
          tags: [],
          // 课时信息
          courseHour: {
            courseHourName: this.formData.courseHourName,
            instructor: this.formData.instructor,
            instructorName: this.formData.instructorName,
            learningMethod: this.formData.learningMethod,
            totalMinutes: this.formData.totalMinutes,
            courseContent:
              this.formData.courseContentUrl || this.formData.courseContent,
            courseContentUrl:
              this.formData.courseContentUrl || this.formData.courseContent,
            courseMaterials: this.formData.materials || []
          }
        };

        // 保存到缓存
        if (this.formData.positionId) {
          saveTargetQuestionToCache(
            this.formData.positionId,
            targetQuestionData
          );
        }

        this.submitLoading = false;
        this.$message.success("创建成功");
        // 返回列表页，传递岗位ID以便刷新列表
        this.$router.push({
          path: "/education-training/target-question-list",
          query: {
            positionId: this.formData.positionId,
            refresh: "true" // 标记需要刷新
          }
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
            path: "/education-training/target-question-list"
          });
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.target-question-create {
  height: 100%;
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }
  }
}

.instructor-wrapper {
  display: flex;
  align-items: center;
  width: 100%;

  .el-input {
    flex: 1;
  }

  .select-person-btn {
    margin-left: 10px;
    padding: 0;
    color: var(--bisicColor);
  }
}

.upload-tip {
  font-size: 12px;
  color: var(--minorTextColor);
  margin-bottom: 10px;
}

.upload-wrapper {
  width: 100%;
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
