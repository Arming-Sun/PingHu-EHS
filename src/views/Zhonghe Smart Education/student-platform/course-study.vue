<template>
  <div class="course-study-page">
    <div class="study-container">
      <!-- 左侧视频播放区域 -->
      <div class="video-section">
        <!-- 顶部：返回按钮、课节标题、标记按钮和主讲师 -->
        <div class="lesson-header">
          <span class="back-link" @click="goBack">
            <i class="el-icon-arrow-left"></i>
          </span>
          <div class="lesson-title">
            {{ currentLesson.lessonName || "简述溶剂精馏原理和目的" }}
          </div>
          <div class="mark-buttons">
            <button
              :class="[
                'mark-btn',
                'mark-important',
                { active: currentLesson.isImportant }
              ]"
              @click="handleMarkImportant"
            >
              <i class="el-icon-star-on"></i>
              <span>{{
                currentLesson.isImportant ? "已标记重点" : "重点问题"
              }}</span>
            </button>
            <button
              :class="[
                'mark-btn',
                'mark-difficult',
                { active: currentLesson.isDifficult }
              ]"
              @click="handleMarkDifficult"
            >
              <i class="el-icon-warning"></i>
              <span>{{
                currentLesson.isDifficult ? "已标记难点" : "难点问题"
              }}</span>
            </button>
          </div>
          <div class="instructor-info">
            主讲师: {{ currentLesson.instructor || "高思琪" }}
          </div>
        </div>

        <!-- 视频播放器 -->
        <div class="video-wrapper">
          <video
            ref="videoPlayer"
            :src="currentLesson.videoUrl"
            controls
            class="video-player"
            @play="handleVideoPlay"
            @pause="handleVideoPause"
            @timeupdate="handleTimeUpdate"
            @ended="handleVideoEnded"
          >
            您的浏览器不支持视频播放
          </video>
        </div>
      </div>

      <!-- 右侧课件信息和Tab区域 -->
      <div class="info-section">
        <!-- 顶部：课件信息 -->
        <div class="courseware-header">
          <div class="courseware-name">
            {{ coursewareInfo.coursewareName || "原理与目的的部分" }}
          </div>
          <div class="courseware-description">
            {{
              coursewareInfo.description ||
                "这里有一段课程介绍这里有一段课程介绍,这里有一段课程介绍这里有一段课程介绍"
            }}
          </div>
        </div>

        <!-- Tab页 -->
        <el-tabs v-model="activeTab" class="courseware-tabs">
          <!-- 章节Tab -->
          <el-tab-pane label="章节" name="chapters">
            <div class="chapters-content">
              <div
                v-for="chapter in chaptersList"
                :key="chapter.id"
                class="chapter-item"
              >
                <div class="chapter-header" @click="toggleChapter(chapter.id)">
                  <i
                    :class="
                      chapter.expanded
                        ? 'el-icon-arrow-down'
                        : 'el-icon-arrow-right'
                    "
                  ></i>
                  <span class="chapter-title">{{ chapter.title }}</span>
                </div>
                <div v-if="chapter.expanded" class="chapter-lessons">
                  <template v-for="lesson in chapter.lessons">
                    <!-- 只显示非测试类型的课节 -->
                    <div
                      v-if="lesson.learningMethod !== 'test'"
                      :key="lesson.id"
                      class="lesson-item-wrapper"
                    >
                      <div
                        class="lesson-item"
                        :class="{ active: lesson.id === currentLesson.id }"
                        @click="handleLessonClick(lesson)"
                      >
                        <div class="lesson-name" :title="lesson.lessonName">
                          {{ lesson.lessonName }}
                        </div>
                        <div class="lesson-status">
                          <el-tag
                            v-if="lesson.status === 'completed'"
                            type="success"
                            size="mini"
                          >
                            <i class="el-icon-check"></i> 已完成
                          </el-tag>
                          <el-progress
                            v-else-if="lesson.progress > 0"
                            :percentage="lesson.progress"
                            :show-text="false"
                            :stroke-width="4"
                            style="width: 60px;"
                          />
                        </div>
                        <div class="lesson-action">
                          <el-button
                            v-if="lesson.learningMethod === 'video'"
                            type="text"
                            size="small"
                          >
                            视频
                          </el-button>
                          <el-button
                            v-else-if="
                              lesson.learningMethod === 'digital-human'
                            "
                            type="text"
                            size="small"
                          >
                            数字人视频
                          </el-button>
                        </div>
                      </div>
                      <!-- 如果课节有配置随堂测试，在下方显示 -->
                      <div
                        v-if="lesson.hasTest"
                        class="lesson-test-item"
                        @click.stop="handleTestClick(lesson)"
                      >
                        <span class="test-label">随堂测试</span>
                        <el-tag
                          v-if="lesson.testStatus === 'completed'"
                          type="success"
                          size="mini"
                        >
                          <i class="el-icon-check"></i> 已完成
                        </el-tag>
                      </div>
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </el-tab-pane>

          <!-- 讲师答疑Tab -->
          <el-tab-pane label="讲师答疑" name="qa">
            <div class="qa-content">
              <!-- 问题提交区域 -->
              <div class="qa-input-area">
                <el-input
                  v-model="questionContent"
                  type="textarea"
                  :rows="3"
                  placeholder="请详细、具体的描述您的问题"
                  class="question-input"
                />
                <el-button
                  type="primary"
                  size="medium"
                  class="ask-button"
                  :loading="submittingQuestion"
                  @click="handleAskQuestion"
                >
                  提问
                </el-button>
              </div>

              <!-- 我的提问区域 -->
              <div class="my-questions-section">
                <div class="section-header">
                  <span class="section-title">我的提问</span>
                  <div class="filter-buttons">
                    <button
                      :class="[
                        'filter-btn',
                        { active: myQuestionFilter === 'lesson' }
                      ]"
                      @click="myQuestionFilter = 'lesson'"
                    >
                      本节答疑
                    </button>
                    <button
                      :class="[
                        'filter-btn',
                        { active: myQuestionFilter === 'course' }
                      ]"
                      @click="myQuestionFilter = 'course'"
                    >
                      本课程答疑
                    </button>
                  </div>
                </div>
                <div
                  v-if="filteredMyQuestions.length > 0"
                  class="my-questions-list"
                >
                  <div
                    v-for="qa in filteredMyQuestions"
                    :key="qa.id"
                    class="qa-item"
                  >
                    <!-- 问题部分 -->
                    <div class="qa-question">
                      <div class="question-icon">
                        <i class="el-icon-question"></i>
                      </div>
                      <div class="question-content">
                        <div class="question-text">{{ qa.question }}</div>
                        <div class="question-meta">
                          <span class="user-info">用户: {{ qa.userName }}</span>
                          <span class="time-info">{{ qa.createTime }}</span>
                          <span class="device-info"
                            >来自: {{ qa.device || "PC" }}</span
                          >
                        </div>
                      </div>
                    </div>
                    <!-- 回答部分 -->
                    <div
                      v-if="qa.answers && qa.answers.length > 0"
                      class="qa-answers"
                    >
                      <div
                        v-for="(answer, idx) in qa.answers"
                        :key="idx"
                        class="qa-answer"
                      >
                        <div
                          class="answer-icon"
                          :class="{ 'ai-answer': answer.answerType === 'ai' }"
                        >
                          <i class="el-icon-chat-line-round"></i>
                        </div>
                        <div class="answer-content">
                          <div class="answer-text">{{ answer.content }}</div>
                          <div class="answer-meta">
                            <span class="answer-type">{{
                              answer.answerType === "ai"
                                ? "AI助教"
                                : `讲师 ${answer.answererName}`
                            }}</span>
                            <span class="answer-time">{{
                              answer.answerTime
                            }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-else class="empty-placeholder">
                  <i class="el-icon-document"></i>
                  <p>暂无答疑数据</p>
                </div>
              </div>

              <!-- 大家的提问区域 -->
              <div class="all-questions-section">
                <div class="section-header">
                  <span class="section-title">大家的提问</span>
                </div>
                <div
                  v-if="allQuestionsList.length > 0"
                  class="all-questions-list"
                >
                  <div
                    v-for="qa in allQuestionsList"
                    :key="qa.id"
                    class="qa-item"
                  >
                    <!-- 问题部分 -->
                    <div class="qa-question">
                      <div class="question-icon">
                        <i class="el-icon-question"></i>
                      </div>
                      <div class="question-content">
                        <div class="question-text">{{ qa.question }}</div>
                        <div class="question-meta">
                          <span class="user-info">用户: {{ qa.userName }}</span>
                          <span class="time-info">{{ qa.createTime }}</span>
                          <span class="device-info"
                            >来自: {{ qa.device || "PC" }}</span
                          >
                        </div>
                      </div>
                    </div>
                    <!-- 回答部分 -->
                    <div
                      v-if="qa.answers && qa.answers.length > 0"
                      class="qa-answers"
                    >
                      <div
                        v-for="(answer, idx) in qa.answers"
                        :key="idx"
                        class="qa-answer"
                      >
                        <div
                          class="answer-icon"
                          :class="{ 'ai-answer': answer.answerType === 'ai' }"
                        >
                          <i class="el-icon-chat-line-round"></i>
                        </div>
                        <div class="answer-content">
                          <div class="answer-text">{{ answer.content }}</div>
                          <div class="answer-meta">
                            <span class="answer-type">{{
                              answer.answerType === "ai"
                                ? "AI助教"
                                : `讲师 ${answer.answererName}`
                            }}</span>
                            <span class="answer-time">{{
                              answer.answerTime
                            }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-else class="empty-placeholder">
                  <i class="el-icon-document"></i>
                  <p>暂无提问</p>
                </div>
              </div>
            </div>
          </el-tab-pane>

          <!-- 课时资料Tab -->
          <el-tab-pane label="课时资料" name="materials">
            <div class="materials-content">
              <div
                v-if="
                  coursewareInfo.materials &&
                    coursewareInfo.materials.length > 0
                "
                class="materials-list"
              >
                <div
                  v-for="(item, index) in coursewareInfo.materials"
                  :key="index"
                  class="material-item"
                  @click="handleDownloadMaterial(item)"
                >
                  <i class="el-icon-document"></i>
                  <span>{{ item.name }}</span>
                  <i class="el-icon-download"></i>
                </div>
              </div>
              <div v-else class="empty-materials">暂无课时资料</div>
            </div>
          </el-tab-pane>

          <!-- 评论Tab -->
          <el-tab-pane label="评论" name="comments">
            <div class="comments-content">
              <!-- 评论输入区域 -->
              <div class="comment-input-area">
                <el-input
                  v-model="commentContent"
                  type="textarea"
                  :rows="3"
                  placeholder="请输入评论内容..."
                  class="comment-textarea"
                />
                <el-button
                  type="primary"
                  size="medium"
                  class="submit-comment-btn"
                  :loading="submittingComment"
                  @click="handleSubmitComment"
                >
                  发表评论
                </el-button>
              </div>

              <!-- 评论筛选区域 -->
              <div class="comment-filter-section">
                <div class="filter-buttons">
                  <button
                    :class="[
                      'filter-btn',
                      { active: commentFilter === 'lesson' }
                    ]"
                    @click="commentFilter = 'lesson'"
                  >
                    本节评论
                  </button>
                  <button
                    :class="[
                      'filter-btn',
                      { active: commentFilter === 'courseware' }
                    ]"
                    @click="commentFilter = 'courseware'"
                  >
                    本课件评论
                  </button>
                </div>
              </div>

              <!-- 评论列表 -->
              <div v-if="filteredCommentsList.length > 0" class="comments-list">
                <div
                  v-for="comment in filteredCommentsList"
                  :key="comment.id"
                  class="comment-item"
                >
                  <div class="comment-avatar">
                    <img
                      v-if="comment.avatar"
                      :src="comment.avatar"
                      :alt="comment.userName"
                    />
                    <i v-else class="el-icon-user-solid"></i>
                  </div>
                  <div class="comment-content">
                    <div class="comment-header">
                      <span class="comment-user-name">{{
                        comment.userName
                      }}</span>
                      <span class="comment-source">{{
                        comment.device === "Mobile" ? "移动端" : "PC端"
                      }}</span>
                    </div>
                    <div class="comment-text">{{ comment.content }}</div>
                    <div class="comment-time">{{ comment.createTime }}</div>
                  </div>
                </div>
              </div>
              <div v-else class="empty-comments">
                <i class="el-icon-chat-dot-round"></i>
                <p>暂无评论</p>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>

    <!-- 身份验证对话框 -->
    <el-dialog
      title="身份验证"
      :visible.sync="authDialogVisible"
      width="400px"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :show-close="false"
    >
      <div class="auth-content">
        <div v-if="authType === 'dynamic'" class="auth-dynamic">
          <div class="auth-code">{{ dynamicCode }}</div>
          <el-input
            v-model="authInput"
            placeholder="请输入动态验证码"
            style="margin-top: 20px;"
            @keyup.enter.native="handleAuthSubmit"
          />
        </div>
        <div v-else-if="authType === 'qr'" class="auth-qr">
          <div class="qr-code">二维码验证（模拟）</div>
          <el-button
            type="primary"
            style="margin-top: 20px; width: 100%;"
            @click="handleAuthSubmit"
          >
            已扫描
          </el-button>
        </div>
        <div v-else class="auth-face">
          <div class="face-camera">人脸识别（模拟）</div>
          <el-button
            type="primary"
            style="margin-top: 20px; width: 100%;"
            @click="handleAuthSubmit"
          >
            开始识别
          </el-button>
        </div>
      </div>
      <div slot="footer">
        <el-button @click="handleAuthCancel">取消</el-button>
        <el-button type="primary" @click="handleAuthSubmit">验证</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "CourseStudy",
  data() {
    return {
      courseId: null,
      coursewareId: null,
      lessonId: null,
      currentLesson: {
        id: 3,
        lessonName: "简述溶剂精馏原理和目的",
        instructor: "高思琪",
        videoUrl: "",
        progress: 75,
        isImportant: true,
        isDifficult: false
      },
      coursewareInfo: {
        coursewareName: "原理与目的的部分",
        mainInstructor: "高思琪",
        description:
          "这里有一段课程介绍这里有一段课程介绍,这里有一段课程介绍这里有一段课程介绍",
        materials: []
      },
      activeTab: "chapters",
      chaptersList: [],
      qaList: [],
      questionContent: "",
      commentContent: "",
      myQuestionFilter: "lesson", // 我的提问筛选：lesson-本节答疑, course-本课程答疑
      submittingQuestion: false, // 提交问题loading状态
      myQuestionsList: [], // 我的提问列表
      allQuestionsList: [], // 大家的提问列表
      commentFilter: "lesson", // 评论筛选：lesson-本节评论, courseware-本课件评论
      submittingComment: false, // 提交评论loading状态
      commentsList: [], // 评论列表（包含本节和本课件的评论）
      authDialogVisible: false,
      authType: "dynamic",
      authInput: "",
      dynamicCode: "",
      studyStartTime: null,
      studyDuration: 0,
      lastAuthTime: null,
      authInterval: null,
      studyTimer: null
    };
  },
  computed: {
    /**
     * 过滤后的我的提问列表
     */
    filteredMyQuestions() {
      if (this.myQuestionFilter === "lesson") {
        // 本节答疑：只显示当前课节的提问
        return this.myQuestionsList.filter(q => q.lessonId === this.lessonId);
      } else {
        // 本课程答疑：显示整个课程的提问
        return this.myQuestionsList.filter(q => q.courseId === this.courseId);
      }
    },
    /**
     * 过滤后的评论列表
     */
    filteredCommentsList() {
      if (this.commentFilter === "lesson") {
        // 本节评论：只显示当前课节的评论
        return this.commentsList.filter(
          c => c.commentType === "lesson" && c.lessonId === this.lessonId
        );
      } else {
        // 本课件评论：显示整个课件的评论
        return this.commentsList.filter(
          c =>
            c.commentType === "courseware" &&
            c.coursewareId === this.coursewareId
        );
      }
    }
  },
  created() {
    this.courseId = this.$route.query.courseId;
    this.coursewareId = this.$route.query.coursewareId;
    this.lessonId = this.$route.query.lessonId
      ? Number(this.$route.query.lessonId)
      : null;
    this.loadCoursewareInfo();
    this.loadChapters();
    this.loadQA();
    this.loadMyQuestions();
    this.loadAllQuestions();
    this.loadComments();
    this.initAuth();
  },
  beforeDestroy() {
    this.clearTimers();
  },
  methods: {
    /**
     * 返回
     */
    goBack() {
      this.$router.push({
        path: "/zhonghe-smart-education/student-platform/course-detail",
        query: { id: this.courseId }
      });
    },
    /**
     * 加载课件信息
     */
    loadCoursewareInfo() {
      // TODO: 调用接口获取课件信息
      // Mock数据
      this.coursewareInfo = {
        coursewareName: "原理与目的的部分",
        mainInstructor: "高思琪",
        description:
          "这里有一段课程介绍这里有一段课程介绍,这里有一段课程介绍这里有一段课程介绍",
        materials: [
          { name: "原理与目的部分.pdf", url: "" },
          { name: "原理与目的部分.pptx", url: "" }
        ]
      };
    },
    /**
     * 加载章节列表
     */
    loadChapters() {
      // TODO: 调用接口获取章节列表
      // Mock数据
      this.chaptersList = [
        {
          id: 1,
          title: "原理与目的",
          expanded: true,
          lessons: [
            {
              id: 1,
              lessonName: "精制岗位的主要生产目的是什么?",
              instructor: "高思琪",
              status: "completed",
              learningMethod: "video",
              hasTest: true,
              testStatus: "completed"
            },
            {
              id: 3,
              lessonName: "简述溶剂精馏原理和目的",
              instructor: "高思琪",
              progress: 75,
              learningMethod: "digital-human",
              hasTest: true,
              isImportant: true,
              testStatus: "pending"
            },
            {
              id: 5,
              lessonName: "简述吸附干燥原理和目的",
              instructor: "高思琪",
              progress: 12,
              learningMethod: "digital-human",
              hasTest: true,
              testStatus: "pending"
            },
            {
              id: 7,
              lessonName: "简述吸附塔再生原理和目的",
              instructor: "高思琪",
              progress: 68,
              learningMethod: "digital-human",
              hasTest: true,
              testStatus: "pending"
            }
          ]
        },
        {
          id: 2,
          title: "特殊作业安全管理规定",
          expanded: false,
          lessons: []
        },
        {
          id: 3,
          title: "广东省安全生产条例",
          expanded: false,
          lessons: []
        },
        {
          id: 4,
          title: "中华人民共和国消防法",
          expanded: false,
          lessons: []
        },
        {
          id: 5,
          title: "生产安全事故应急救援条例",
          expanded: false,
          lessons: []
        },
        {
          id: 6,
          title: "职业病防治法",
          expanded: false,
          lessons: []
        }
      ];

      // 从复习库跳转时，根据 lessonId 自动选中对应课节
      if (this.lessonId) {
        this.$nextTick(() => {
          this.selectLessonById(this.lessonId);
        });
      }
    },
    /**
     * 根据课节ID选中课节（用于从复习库跳转时自动定位）
     */
    selectLessonById(targetLessonId) {
      for (const chapter of this.chaptersList) {
        if (chapter.lessons && chapter.lessons.length > 0) {
          const lesson = chapter.lessons.find(l => l.id === targetLessonId);
          if (lesson) {
            chapter.expanded = true;
            this.handleLessonClick(lesson);
            return;
          }
        }
      }
    },
    /**
     * 加载答疑列表（兼容旧代码）
     */
    loadQA() {
      // TODO: 调用接口获取答疑列表
      // Mock数据
      this.qaList = [];
    },
    /**
     * 加载我的提问列表
     */
    loadMyQuestions() {
      // TODO: 调用接口获取我的提问列表
      // Mock数据
      this.myQuestionsList = [
        {
          id: 1,
          question: "老师,课程没有每节练习题吗",
          userName: "lix****29",
          createTime: "2025-09-29 16:43",
          device: "PC",
          lessonId: this.lessonId,
          courseId: this.courseId,
          answers: [
            {
              answerType: "instructor",
              answererName: "高思琪",
              content:
                "有的哈,在咱们APP首页打开【考试中心】就能看到相应的练习题目啦",
              answerTime: "2025-09-29 17:20"
            }
          ]
        }
      ];
    },
    /**
     * 加载大家的提问列表
     */
    loadAllQuestions() {
      // TODO: 调用接口获取大家的提问列表
      // Mock数据
      this.allQuestionsList = [
        {
          id: 2,
          question: "老师,课程没有每节练习题吗",
          userName: "lix****29",
          createTime: "2025-09-29 16:43",
          device: "PC",
          lessonId: this.lessonId,
          courseId: this.courseId,
          answers: [
            {
              answerType: "instructor",
              answererName: "高思琪",
              content:
                "有的哈,在咱们APP首页打开【考试中心】就能看到相应的练习题目啦",
              answerTime: "2025-09-29 17:20"
            }
          ]
        },
        {
          id: 3,
          question: "这个知识点在实际工作中如何应用？",
          userName: "zhang****88",
          createTime: "2025-09-29 15:30",
          device: "Mobile",
          lessonId: this.lessonId,
          courseId: this.courseId,
          answers: [
            {
              answerType: "ai",
              answererName: "AI助教",
              content: "根据知识库内容，这个知识点在实际工作中主要应用于...",
              answerTime: "2025-09-29 15:32"
            },
            {
              answerType: "instructor",
              answererName: "高思琪",
              content: "AI助教回答得很全面，我再补充一点...",
              answerTime: "2025-09-29 16:10"
            }
          ]
        },
        {
          id: 4,
          question: "关于安全操作流程的具体步骤是什么？",
          userName: "wang****56",
          createTime: "2025-09-29 14:20",
          device: "PC",
          lessonId: this.lessonId,
          courseId: this.courseId,
          answers: [
            {
              answerType: "ai",
              answererName: "AI助教",
              content:
                "安全操作流程包括以下几个步骤：1. 准备工作检查；2. 设备状态确认；3. 执行操作；4. 操作后检查。详细内容请参考课程资料。",
              answerTime: "2025-09-29 14:22"
            }
          ]
        }
      ];
    },
    /**
     * 加载评论列表
     */
    loadComments() {
      // TODO: 调用接口获取评论列表
      // Mock数据
      this.commentsList = [
        {
          id: 1,
          userName: "张三",
          avatar: "",
          content: "这个知识点讲解得很清楚，受益匪浅！",
          createTime: "2025-09-29 16:30",
          device: "PC",
          lessonId: this.lessonId,
          coursewareId: this.coursewareId,
          commentType: "lesson" // lesson-本节评论, courseware-本课件评论
        },
        {
          id: 2,
          userName: "李四",
          avatar: "",
          content: "希望能有更多的实际案例来说明。",
          createTime: "2025-09-29 15:20",
          device: "Mobile",
          lessonId: this.lessonId,
          coursewareId: this.coursewareId,
          commentType: "lesson"
        },
        {
          id: 3,
          userName: "王五",
          avatar: "",
          content: "整个课件的结构很清晰，学习起来很方便。",
          createTime: "2025-09-29 14:10",
          device: "PC",
          lessonId: null,
          coursewareId: this.coursewareId,
          commentType: "courseware"
        },
        {
          id: 4,
          userName: "赵六",
          avatar: "",
          content: "这个课件的内容很全面，涵盖了所有重点。",
          createTime: "2025-09-29 13:00",
          device: "Mobile",
          lessonId: null,
          coursewareId: this.coursewareId,
          commentType: "courseware"
        }
      ];
    },
    /**
     * 切换章节展开/折叠
     */
    toggleChapter(chapterId) {
      const chapter = this.chaptersList.find(c => c.id === chapterId);
      if (chapter) {
        chapter.expanded = !chapter.expanded;
      }
    },
    /**
     * 处理课节点击
     */
    handleLessonClick(lesson) {
      // 保持当前的标记状态
      const currentImportant = this.currentLesson.isImportant;
      const currentDifficult = this.currentLesson.isDifficult;

      this.currentLesson = {
        ...lesson,
        instructor:
          lesson.instructor || this.coursewareInfo.mainInstructor || "高思琪",
        videoUrl: lesson.videoUrl || "",
        isImportant:
          lesson.isImportant !== undefined
            ? lesson.isImportant
            : currentImportant,
        isDifficult:
          lesson.isDifficult !== undefined
            ? lesson.isDifficult
            : currentDifficult
      };
      // TODO: 加载课节视频
    },
    /**
     * 处理测试点击
     */
    handleTestClick(lesson) {
      // 如果是随堂测试课节，使用父课节ID；否则使用当前课节ID
      const lessonId =
        lesson.parentLessonId || lesson.id || this.currentLesson.id;
      const courseId = this.courseId;
      const coursewareId = this.coursewareId;

      this.$router
        .push({
          path: "/zhonghe-smart-education/student-platform/exam-taking",
          query: {
            lessonId: lessonId,
            courseId: courseId,
            coursewareId: coursewareId,
            type: "lesson-test"
          }
        })
        .catch(err => {
          console.error("Router push error:", err);
          this.$message.error("跳转失败，请重试");
        });
    },
    /**
     * 初始化身份验证
     */
    initAuth() {
      // 学习前进行身份验证
      this.showAuthDialog();
    },
    /**
     * 显示身份验证对话框
     */
    showAuthDialog() {
      // 随机选择验证方式
      const authTypes = ["dynamic", "qr", "face"];
      this.authType = authTypes[Math.floor(Math.random() * authTypes.length)];

      if (this.authType === "dynamic") {
        // 生成6位动态验证码
        this.dynamicCode = Math.floor(
          100000 + Math.random() * 900000
        ).toString();
      }

      this.authInput = "";
      this.authDialogVisible = true;
    },
    /**
     * 处理身份验证提交
     */
    handleAuthSubmit() {
      if (this.authType === "dynamic") {
        if (this.authInput !== this.dynamicCode) {
          this.$message.error("验证码错误");
          return;
        }
      }

      this.authDialogVisible = false;
      this.$message.success("验证成功，开始学习");
      this.startStudy();
    },
    /**
     * 处理身份验证取消
     */
    handleAuthCancel() {
      this.$confirm("取消验证将退出学习，确定要取消吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "继续学习",
        type: "warning"
      })
        .then(() => {
          this.goBack();
        })
        .catch(() => {});
    },
    /**
     * 开始学习
     */
    startStudy() {
      this.studyStartTime = new Date();
      this.lastAuthTime = new Date();

      // 设置防挂机验证（每5分钟随机验证一次）
      this.authInterval = setInterval(() => {
        const now = new Date();
        const minutesSinceLastAuth = (now - this.lastAuthTime) / 1000 / 60;
        if (minutesSinceLastAuth >= 5) {
          this.showAuthDialog();
        }
      }, 60000);

      // 统计学习时长
      this.studyTimer = setInterval(() => {
        if (this.$refs.videoPlayer && !this.$refs.videoPlayer.paused) {
          this.studyDuration++;
          // TODO: 定期保存学习时长到服务器
        }
      }, 60000);
    },
    /**
     * 清除定时器
     */
    clearTimers() {
      if (this.authInterval) {
        clearInterval(this.authInterval);
      }
      if (this.studyTimer) {
        clearInterval(this.studyTimer);
      }
    },
    /**
     * 处理视频播放
     */
    handleVideoPlay() {
      if (!this.studyStartTime) {
        this.startStudy();
      }
    },
    /**
     * 处理视频暂停
     */
    handleVideoPause() {
      // 暂停时暂停统计学习时长
    },
    /**
     * 处理视频时间更新
     */
    handleTimeUpdate() {
      // TODO: 记录学习进度
      if (this.$refs.videoPlayer) {
        const currentTime = this.$refs.videoPlayer.currentTime;
        const duration = this.$refs.videoPlayer.duration;
        if (duration > 0) {
          const progress = Math.floor((currentTime / duration) * 100);
          this.currentLesson.progress = progress;
        }
      }
    },
    /**
     * 处理视频播放结束
     */
    handleVideoEnded() {
      // TODO: 标记学习完成，更新学习进度
      this.$message.success("学习完成！");
      this.currentLesson.progress = 100;
      this.clearTimers();
    },
    /**
     * 提问
     */
    handleAskQuestion() {
      if (!this.questionContent.trim()) {
        this.$message.warning("请输入问题内容");
        return;
      }
      // TODO: 调用AI接口获取答案，并推送问题给讲师
      this.$message.success("问题已提交，AI助教正在为您解答...");
      this.questionContent = "";
    },
    /**
     * 下载资料
     */
    handleDownloadMaterial(item) {
      // TODO: 调用接口下载资料
      this.$message.info(`开始下载：${item.name}`);
    },
    /**
     * 提交评论
     */
    handleSubmitComment() {
      if (!this.commentContent.trim()) {
        this.$message.warning("请输入评论内容");
        return;
      }

      this.submittingComment = true;

      // 构建评论数据
      const commentData = {
        content: this.commentContent.trim(),
        lessonId: this.commentFilter === "lesson" ? this.lessonId : null,
        coursewareId: this.coursewareId,
        courseId: this.courseId,
        device: this.getDeviceType(),
        commentType: this.commentFilter
      };

      // TODO: 调用接口提交评论
      // 模拟提交
      setTimeout(() => {
        const newComment = {
          id: Date.now(),
          userName: "当前用户", // TODO: 从用户信息获取
          avatar: "", // TODO: 从用户信息获取头像
          content: commentData.content,
          createTime: this.formatDateTime(new Date()),
          device: commentData.device,
          lessonId: commentData.lessonId,
          coursewareId: commentData.coursewareId,
          commentType: commentData.commentType
        };

        // 添加到评论列表
        this.commentsList.unshift(newComment);

        this.commentContent = "";
        this.submittingComment = false;
        this.$message.success("评论发表成功");
      }, 500);
    },
    /**
     * 标记重点问题
     */
    handleMarkImportant() {
      const isMarked = !this.currentLesson.isImportant;
      this.currentLesson.isImportant = isMarked;

      // 同步更新章节列表中的课节状态
      this.chaptersList.forEach(chapter => {
        chapter.lessons.forEach(lesson => {
          if (lesson.id === this.currentLesson.id) {
            lesson.isImportant = isMarked;
          }
        });
      });

      // TODO: 调用接口标记/取消标记重点问题
      if (isMarked) {
        // 推送到复习库的重点问题列表
        this.$message.success("已标记为重点问题，已推送到复习库");
        // TODO: 调用接口推送课节到复习库的重点问题列表
      } else {
        this.$message.info("已取消重点问题标记");
        // TODO: 调用接口从复习库的重点问题列表移除
      }
    },
    /**
     * 标记难点问题
     */
    handleMarkDifficult() {
      const isMarked = !this.currentLesson.isDifficult;
      this.currentLesson.isDifficult = isMarked;

      // 同步更新章节列表中的课节状态
      this.chaptersList.forEach(chapter => {
        chapter.lessons.forEach(lesson => {
          if (lesson.id === this.currentLesson.id) {
            lesson.isDifficult = isMarked;
          }
        });
      });

      // TODO: 调用接口标记/取消标记难点问题
      if (isMarked) {
        // 推送到复习库的难点问题列表
        this.$message.success("已标记为难点问题，已推送到复习库");
        // TODO: 调用接口推送课节到复习库的难点问题列表
      } else {
        this.$message.info("已取消难点问题标记");
        // TODO: 调用接口从复习库的难点问题列表移除
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.course-study-page {
  padding: 24px;
  background: #f5f7fa;
  min-height: calc(100vh - 60px);

  .study-container {
    display: flex;
    gap: 20px;
    align-items: flex-start;
  }

  // 左侧视频区域
  .video-section {
    flex: 1;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    .lesson-header {
      padding: 16px 20px;
      border-bottom: 1px solid #e4e7ed;
      display: flex;
      align-items: center;
      gap: 16px;

      .back-link {
        display: flex;
        align-items: center;
        cursor: pointer;
        color: #606266;
        font-size: 20px;
        transition: color 0.3s;
        flex-shrink: 0;

        &:hover {
          color: #409eff;
        }
      }

      .lesson-title {
        flex: 1;
        font-size: 20px;
        font-weight: 600;
        color: #303133;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .mark-buttons {
        display: flex;
        gap: 8px;
        flex-shrink: 0;

        .mark-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px 12px;
          border: 1px solid #dcdfe6;
          border-radius: 4px;
          background: #fff;
          color: #606266;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s;
          white-space: nowrap;

          i {
            font-size: 16px;
          }

          &:hover {
            border-color: #c0c4cc;
            background: #f5f7fa;
          }

          &.mark-important {
            &.active {
              border-color: #ffc107;
              background: #fff8e1;
              color: #ff9800;

              i {
                color: #ff9800;
              }
            }

            &:hover:not(.active) {
              border-color: #ffc107;
              color: #ff9800;

              i {
                color: #ff9800;
              }
            }
          }

          &.mark-difficult {
            &.active {
              border-color: #f56c6c;
              background: #fef0f0;
              color: #f56c6c;

              i {
                color: #f56c6c;
              }
            }

            &:hover:not(.active) {
              border-color: #f56c6c;
              color: #f56c6c;

              i {
                color: #f56c6c;
              }
            }
          }
        }
      }

      .instructor-info {
        font-size: 16px;
        color: #606266;
        flex-shrink: 0;
      }
    }

    .video-wrapper {
      position: relative;
      padding-top: 56.25%; // 16:9
      background: #000;

      .video-player {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
      }
    }
  }

  // 右侧信息区域
  .info-section {
    width: 400px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    max-height: calc(100vh - 120px);

    .courseware-header {
      padding: 16px 20px;
      border-bottom: 1px solid #e4e7ed;

      .courseware-name {
        font-size: 18px;
        font-weight: 600;
        color: #303133;
        margin-bottom: 8px;
      }

      .courseware-description {
        font-size: 16px;
        color: #909399;
        line-height: 1.6;
      }
    }

    .courseware-tabs {
      flex: 1;
      overflow: hidden;
      display: flex;
      flex-direction: column;

      ::v-deep .el-tabs__header {
        margin: 0;
        padding: 0 20px;
      }

      ::v-deep .el-tabs__nav-wrap {
        display: flex;
        justify-content: center;
      }

      ::v-deep .el-tabs__nav {
        float: none;
        display: inline-block;
      }

      ::v-deep .el-tabs__content {
        flex: 1;
        overflow-y: auto;
        padding: 16px 20px;
      }

      // 章节内容
      .chapters-content {
        .chapter-item {
          margin-bottom: 12px;

          .chapter-header {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            background: #f5f7fa;
            border-radius: 4px;
            cursor: pointer;
            transition: background-color 0.3s;

            &:hover {
              background: #ecf5ff;
            }

            i {
              color: #606266;
              font-size: 16px;
            }

            .chapter-title {
              flex: 1;
              font-size: 16px;
              font-weight: 600;
              color: #303133;
            }
          }

          .chapter-lessons {
            padding-left: 20px;
            margin-top: 8px;

            .lesson-item-wrapper {
              margin-bottom: 4px;

              .lesson-item {
                display: flex;
                align-items: center;
                padding: 12px;
                border-radius: 4px;
                cursor: pointer;
                transition: background-color 0.3s;

                &:hover {
                  background: #f5f7fa;
                }

                &.active {
                  background: #ecf5ff;
                  border-left: 3px solid #409eff;
                }

                .lesson-name {
                  flex: 1;
                  font-size: 16px;
                  color: #606266;
                  line-height: 1.5;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                  min-width: 0;
                  padding-right: 12px;
                }

                .lesson-status {
                  display: flex;
                  align-items: center;
                  flex-shrink: 0;
                  margin-left: auto;
                  padding-right: 8px;
                }

                .lesson-action {
                  display: flex;
                  gap: 4px;
                  flex-shrink: 0;
                }
              }

              .lesson-test-item {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 8px 12px 8px 32px;
                cursor: pointer;
                transition: background-color 0.3s;
                font-size: 15px;
                color: #606266;

                &:hover {
                  background: #f5f7fa;
                  color: #409eff;
                }

                .test-label {
                  flex: 1;
                }
              }
            }
          }
        }
      }

      // 答疑内容
      .qa-content {
        display: flex;
        flex-direction: column;
        gap: 24px;

        // 问题提交区域
        .qa-input-area {
          .question-input {
            margin-bottom: 12px;

            ::v-deep .el-textarea__inner {
              border-radius: 8px;
              border: 1px solid #e4e7ed;
              font-size: 16px;
              padding: 12px;
              transition: all 0.3s;

              &:focus {
                border-color: #ff9800;
                box-shadow: 0 0 0 2px rgba(255, 152, 0, 0.1);
              }
            }
          }

          .ask-button {
            width: 100%;
            padding: 12px;
            font-size: 16px;
            border-radius: 8px;
            background: linear-gradient(135deg, #ff9800 0%, #ff6b00 100%);
            border: none;
            box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);
            transition: all 0.3s;

            &:hover {
              box-shadow: 0 6px 16px rgba(255, 152, 0, 0.4);
              transform: translateY(-2px);
            }

            &:active {
              transform: translateY(0);
            }
          }
        }

        // 我的提问区域
        .my-questions-section,
        .all-questions-section {
          .section-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 16px;

            .section-title {
              font-size: 18px;
              font-weight: 600;
              color: #303133;
            }

            .filter-buttons {
              display: flex;
              gap: 8px;

              .filter-btn {
                padding: 6px 16px;
                border: 1px solid #e4e7ed;
                border-radius: 20px;
                background: #fff;
                color: #606266;
                font-size: 14px;
                cursor: pointer;
                transition: all 0.3s;

                &:hover {
                  border-color: #ff9800;
                  color: #ff9800;
                }

                &.active {
                  border-color: #ff9800;
                  background: #fff8e1;
                  color: #ff9800;
                  font-weight: 600;
                }
              }
            }
          }

          .my-questions-list,
          .all-questions-list {
            .qa-item {
              margin-bottom: 20px;
              padding-bottom: 20px;
              border-bottom: 1px solid #f0f0f0;

              &:last-child {
                border-bottom: none;
                margin-bottom: 0;
              }

              // 问题部分
              .qa-question {
                display: flex;
                gap: 12px;
                margin-bottom: 12px;

                .question-icon {
                  width: 32px;
                  height: 32px;
                  border-radius: 50%;
                  background: linear-gradient(135deg, #ff9800 0%, #ff6b00 100%);
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  box-shadow: 0 2px 8px rgba(255, 152, 0, 0.3);

                  i {
                    color: #fff;
                    font-size: 18px;
                    font-weight: 600;
                  }
                }

                .question-content {
                  flex: 1;

                  .question-text {
                    font-size: 16px;
                    color: #303133;
                    line-height: 1.6;
                    margin-bottom: 8px;
                  }

                  .question-meta {
                    display: flex;
                    gap: 16px;
                    font-size: 14px;
                    color: #909399;

                    .user-info,
                    .time-info,
                    .device-info {
                      display: flex;
                      align-items: center;
                    }
                  }
                }
              }

              // 回答部分
              .qa-answers {
                padding-left: 44px;

                .qa-answer {
                  display: flex;
                  gap: 12px;
                  margin-bottom: 12px;

                  &:last-child {
                    margin-bottom: 0;
                  }

                  .answer-icon {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background: linear-gradient(
                      135deg,
                      #409eff 0%,
                      #66b1ff 100%
                    );
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);

                    &.ai-answer {
                      background: linear-gradient(
                        135deg,
                        #67c23a 0%,
                        #85ce61 100%
                      );
                      box-shadow: 0 2px 8px rgba(103, 194, 58, 0.3);
                    }

                    i {
                      color: #fff;
                      font-size: 18px;
                      font-weight: 600;
                    }
                  }

                  .answer-content {
                    flex: 1;

                    .answer-text {
                      font-size: 16px;
                      color: #606266;
                      line-height: 1.6;
                      margin-bottom: 8px;
                    }

                    .answer-meta {
                      display: flex;
                      gap: 16px;
                      font-size: 14px;
                      color: #909399;

                      .answer-type {
                        font-weight: 600;
                        color: #409eff;
                      }

                      .answer-time {
                        color: #909399;
                      }
                    }
                  }
                }
              }
            }
          }

          .empty-placeholder {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 60px 20px;
            color: #c0c4cc;

            i {
              font-size: 64px;
              margin-bottom: 16px;
              opacity: 0.5;
            }

            p {
              font-size: 16px;
              color: #909399;
            }
          }
        }
      }

      // 课时资料内容
      .materials-content {
        .materials-list {
          .material-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px;
            border: 1px solid #e4e7ed;
            border-radius: 4px;
            margin-bottom: 8px;
            cursor: pointer;
            transition: all 0.3s;

            &:hover {
              background: #f5f7fa;
              border-color: #409eff;
            }

            i:first-child {
              color: #409eff;
              font-size: 20px;
            }

            span {
              flex: 1;
              font-size: 16px;
              color: #606266;
            }

            i:last-child {
              color: #909399;
            }
          }
        }

        .empty-materials {
          text-align: center;
          color: #909399;
          font-size: 16px;
          padding: 40px 0;
        }
      }

      // 评论内容
      .comments-content {
        display: flex;
        flex-direction: column;
        gap: 20px;

        // 评论输入区域
        .comment-input-area {
          .comment-textarea {
            margin-bottom: 12px;

            ::v-deep .el-textarea__inner {
              border-radius: 8px;
              border: 1px solid #e4e7ed;
              font-size: 16px;
              padding: 12px;
              transition: all 0.3s;

              &:focus {
                border-color: #409eff;
                box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.1);
              }
            }
          }

          .submit-comment-btn {
            width: 100%;
            padding: 12px;
            font-size: 16px;
            border-radius: 8px;
            background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
            border: none;
            box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
            transition: all 0.3s;

            &:hover {
              box-shadow: 0 6px 16px rgba(64, 158, 255, 0.4);
              transform: translateY(-2px);
            }

            &:active {
              transform: translateY(0);
            }
          }
        }

        // 评论筛选区域
        .comment-filter-section {
          .filter-buttons {
            display: flex;
            gap: 8px;

            .filter-btn {
              padding: 6px 16px;
              border: 1px solid #e4e7ed;
              border-radius: 20px;
              background: #fff;
              color: #606266;
              font-size: 14px;
              cursor: pointer;
              transition: all 0.3s;

              &:hover {
                border-color: #409eff;
                color: #409eff;
              }

              &.active {
                border-color: #409eff;
                background: #ecf5ff;
                color: #409eff;
                font-weight: 600;
              }
            }
          }
        }

        // 评论列表
        .comments-list {
          .comment-item {
            display: flex;
            gap: 12px;
            margin-bottom: 20px;
            padding-bottom: 20px;
            border-bottom: 1px solid #f0f0f0;

            &:last-child {
              border-bottom: none;
              margin-bottom: 0;
            }

            .comment-avatar {
              width: 40px;
              height: 40px;
              border-radius: 50%;
              background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
              overflow: hidden;
              box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);

              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }

              i {
                color: #fff;
                font-size: 20px;
              }
            }

            .comment-content {
              flex: 1;
              min-width: 0;

              .comment-header {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 8px;

                .comment-user-name {
                  font-size: 16px;
                  font-weight: 600;
                  color: #303133;
                }

                .comment-source {
                  font-size: 12px;
                  color: #909399;
                  padding: 2px 8px;
                  background: #f5f7fa;
                  border-radius: 4px;
                }
              }

              .comment-text {
                font-size: 16px;
                color: #606266;
                line-height: 1.6;
                margin-bottom: 8px;
                word-wrap: break-word;
              }

              .comment-time {
                font-size: 14px;
                color: #909399;
              }
            }
          }
        }

        // 空状态
        .empty-comments {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          color: #c0c4cc;

          i {
            font-size: 64px;
            margin-bottom: 16px;
            opacity: 0.5;
          }

          p {
            font-size: 16px;
            color: #909399;
          }
        }
      }
    }
  }

  // 身份验证对话框
  .auth-content {
    text-align: center;
    padding: 20px 0;

    .auth-code {
      font-size: 50px;
      font-weight: 600;
      color: #409eff;
      letter-spacing: 8px;
      padding: 20px;
      background: #f5f7fa;
      border-radius: 8px;
    }

    .qr-code,
    .face-camera {
      padding: 40px;
      background: #f5f7fa;
      border-radius: 8px;
      color: #909399;
    }
  }
}
</style>
