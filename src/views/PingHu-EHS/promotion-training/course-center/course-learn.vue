<template>
  <page-card
    v-if="courseReady"
    :title="cpPageTitle"
    border
    :go-back="handleGoBack"
    class="course-learn-page"
  >
    <div class="m-learn-layout">
      <div class="m-catalog-panel">
        <div class="m-catalog-panel__head">课程目录</div>
        <el-tree
          :data="catalogTree"
          :props="treeProps"
          node-key="nodeKey"
          highlight-current
          :current-node-key="activeNodeKey"
          default-expand-all
          @node-click="handleNodeClick"
        >
          <span slot-scope="{ node, data }" class="m-tree-node">
            <i :class="cpNodeIcon(data)" />
            <span class="m-tree-node__label">{{ node.label }}</span>
            <el-tag
              v-if="data.nodeType === 'exam'"
              size="mini"
              type="warning"
              effect="plain"
              >考试</el-tag
            >
            <i v-if="data.completed" class="el-icon-success u-done-icon" />
          </span>
        </el-tree>
      </div>

      <div class="m-content-panel">
        <template v-if="activeNode && activeNode.nodeType === 'lesson'">
          <div class="m-lesson-head">
            <h3>{{ activeNode.title }}</h3>
            <span class="u-meta"
              >{{ activeNode.format }} · {{ activeNode.duration }}</span
            >
          </div>
          <div class="m-media-viewer">
            <div v-if="activeNode.type === 'video'" class="m-video-box">
              <div class="m-video-placeholder" @click="simulateVideoPlay">
                <i class="el-icon-video-play" />
                <p>{{ activeNode.coursewareName || activeNode.title }}</p>
                <p class="u-tip">点击播放（演示环境模拟学习）</p>
              </div>
              <el-progress
                v-if="videoProgress > 0"
                :percentage="videoProgress"
                :stroke-width="8"
              />
            </div>
            <div v-else class="m-doc-box">
              <i class="el-icon-document" />
              <p>{{ activeNode.coursewareName || activeNode.title }}</p>
              <p class="u-tip">文档/图文课件浏览区域（mock 演示）</p>
              <el-button type="primary" size="small" @click="markLessonComplete"
                >标记本节已学完</el-button
              >
            </div>
          </div>
          <div class="m-lesson-actions">
            <el-button size="small" @click="handleDownloadMaterial"
              >课时资料下载</el-button
            >
            <el-button size="small" @click="handleCourseEvaluate"
              >课程评价</el-button
            >
          </div>
        </template>

        <template v-else-if="activeNode && activeNode.nodeType === 'exam'">
          <div class="m-exam-intro">
            <i class="el-icon-edit-outline" />
            <h3>{{ activeNode.paperName || "课程考试" }}</h3>
            <p>
              考试时长 {{ activeNode.duration }} 分钟 · 最多
              {{ activeNode.maxAttempts }} 次 · {{ activeNode.evaluateMethod }}
            </p>
            <el-button type="primary" @click="handleGoExam"
              >进入在线考试</el-button
            >
          </div>
        </template>

        <el-empty
          v-else
          description="请从左侧目录选择课时或考试"
          :image-size="100"
        />
      </div>
    </div>
  </page-card>
</template>

<script>
import {
  getCourseById,
  loadCourseList,
  saveCourseList
} from "./mock/course-detail-mock";
import { upsertLearnRecord } from "./mock/my-course-mock";

export default {
  name: "PhEhsPtCourseLearn",
  data() {
    return {
      courseReady: false,
      courseData: null,
      catalogTree: [],
      treeProps: { label: "label", children: "children" },
      activeNodeKey: "",
      activeNode: null,
      completedKeys: [],
      videoProgress: 0,
      learnProgress: 0,
      playTimer: null
    };
  },
  computed: {
    cpPageTitle() {
      if (!this.courseData) return "课程学习";
      return `${this.courseData.courseName}（进度 ${this.learnProgress}%）`;
    }
  },
  watch: {
    "$route.params.id"() {
      this.initPage();
    }
  },
  beforeDestroy() {
    if (this.playTimer) clearInterval(this.playTimer);
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化学习页
     */
    initPage() {
      const id = this.$route.params.id;
      const course = getCourseById(id);
      if (!course) {
        this.$message.error("未找到课程");
        this.handleGoBack();
        return;
      }
      if (course.publishStatus !== "已发布") {
        this.$message.warning("该课程尚未发布，暂不可学习");
        this.handleGoBack();
        return;
      }
      this.courseData = course;
      this.catalogTree = this.buildCatalogTree(course);
      this.completedKeys = [];
      this.learnProgress =
        course.learnStatus === "已完成" ? 100 : course.learnProgress || 0;
      const initStatus =
        course.learnStatus === "未开始"
          ? "学习中"
          : course.learnStatus === "已完成"
          ? "已完成"
          : course.learnStatus;
      this.syncLearnRecord(initStatus, this.learnProgress);
      this.courseReady = true;
      const first = this.findFirstSelectableNode(this.catalogTree);
      if (first) this.handleNodeClick(first);
    },
    buildCatalogTree(course) {
      return (course.chapters || []).map(ch => ({
        nodeKey: ch.id,
        label: ch.title,
        nodeType: "chapter",
        children: [
          ...(ch.lessons || []).map(ls => ({
            nodeKey: ls.id,
            label: ls.title,
            nodeType: "lesson",
            completed: false,
            ...ls
          })),
          ...(ch.exam
            ? [
                {
                  nodeKey: ch.exam.id,
                  label: `考试：${ch.exam.paperName}`,
                  nodeType: "exam",
                  completed: false,
                  ...ch.exam
                }
              ]
            : [])
        ]
      }));
    },
    findFirstSelectableNode(tree) {
      for (const ch of tree) {
        if (!ch.children) continue;
        const node = ch.children.find(
          c => c.nodeType === "lesson" || c.nodeType === "exam"
        );
        if (node) return node;
      }
      return null;
    },
    cpNodeIcon(data) {
      if (data.nodeType === "exam") return "el-icon-edit-outline";
      if (data.nodeType === "chapter") return "el-icon-folder";
      return data.type === "video"
        ? "el-icon-video-camera"
        : "el-icon-document";
    },
    /**
     * 目录节点点击
     */
    handleNodeClick(data) {
      if (data.nodeType === "chapter") return;
      if (data.nodeType === "exam") {
        this.handleGoExam(data);
        return;
      }
      this.activeNodeKey = data.nodeKey;
      this.activeNode = data;
      this.videoProgress = 0;
    },
    simulateVideoPlay() {
      if (this.playTimer) clearInterval(this.playTimer);
      this.videoProgress = 0;
      this.playTimer = setInterval(() => {
        this.videoProgress += 5;
        if (this.videoProgress >= 100) {
          clearInterval(this.playTimer);
          this.playTimer = null;
          this.markLessonComplete();
        }
      }, 200);
    },
    /**
     * 标记课时完成并记录进度
     */
    markLessonComplete() {
      if (!this.activeNode || this.activeNode.nodeType !== "lesson") return;
      if (!this.completedKeys.includes(this.activeNodeKey)) {
        this.completedKeys.push(this.activeNodeKey);
      }
      this.activeNode.completed = true;
      this.calcProgress();
      this.$message.success("本节学习已完成，进度与时长已记录");
    },
    calcProgress() {
      let total = 0;
      let done = 0;
      const walk = nodes => {
        (nodes || []).forEach(n => {
          if (n.nodeType === "lesson" || n.nodeType === "exam") {
            total += 1;
            if (this.completedKeys.includes(n.nodeKey) || n.completed)
              done += 1;
          }
          if (n.children) walk(n.children);
        });
      };
      walk(this.catalogTree);
      this.learnProgress = total ? Math.round((done / total) * 100) : 0;
      const status =
        this.learnProgress >= 100
          ? "已完成"
          : this.learnProgress > 0
          ? "学习中"
          : "未开始";
      this.persistLearnStatus(status);
    },
    persistLearnStatus(learnStatus) {
      const list = loadCourseList();
      const idx = list.findIndex(c => c.id === this.courseData.id);
      if (idx > -1) {
        list[idx] = {
          ...list[idx],
          learnStatus,
          learnProgress: this.learnProgress,
          viewCount: (list[idx].viewCount || 0) + 1
        };
        saveCourseList(list);
        this.courseData.learnStatus = learnStatus;
      }
      this.syncLearnRecord(learnStatus, this.learnProgress);
    },
    /**
     * 同步至「我的课程」学习记录
     */
    syncLearnRecord(learnStatus, learnProgress) {
      const minutes = Math.round((learnProgress / 100) * 120);
      const learnDuration =
        minutes >= 60
          ? `${Math.floor(minutes / 60)}小时${minutes % 60}分`
          : `${minutes}分钟`;
      upsertLearnRecord({
        courseId: this.courseData.id,
        courseName: this.courseData.courseName,
        typeTag: this.courseData.typeTag,
        categoryLabel: this.courseData.categoryLabel,
        required: this.courseData.required,
        learnStatus,
        learnProgress,
        learnDuration: learnProgress > 0 ? learnDuration : "0分钟"
      });
    },
    /**
     * 跳转在线考试
     */
    handleGoExam(node) {
      const exam = node || this.activeNode;
      if (!exam || !exam.paperId) {
        this.$message.warning("未配置关联试卷");
        return;
      }
      this.$router.push({
        name: "PingHuEhsPtOnlineExam",
        params: {
          courseId: this.courseData.id,
          examId: exam.id || "exam-final"
        },
        query: {
          paperId: exam.paperId,
          paperName: exam.paperName,
          duration: exam.duration,
          maxAttempts: exam.maxAttempts,
          evaluateMethod: exam.evaluateMethod,
          courseName: this.courseData.courseName
        }
      });
    },
    handleDownloadMaterial() {
      this.$message.success("课时资料下载成功（mock）");
    },
    handleCourseEvaluate() {
      this.$message.info("课程评价功能待扩展");
    },
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsPtCourseCenter" });
    }
  }
};
</script>

<style lang="scss" scoped>
.course-learn-page {
  .m-learn-layout {
    display: flex;
    gap: 16px;
    min-height: 520px;
  }
  .m-catalog-panel {
    width: 280px;
    flex-shrink: 0;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background: #fafbfc;
    &__head {
      padding: 12px 16px;
      font-weight: 600;
      border-bottom: 1px solid #ebeef5;
    }
    ::v-deep .el-tree {
      padding: 8px;
      background: transparent;
    }
  }
  .m-tree-node {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    flex: 1;
    &__label {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .u-done-icon {
      color: #67c23a;
    }
  }
  .m-content-panel {
    flex: 1;
    padding: 20px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background: #fff;
  }
  .m-lesson-head {
    margin-bottom: 16px;
    h3 {
      margin: 0 0 6px;
      font-size: 16px;
    }
    .u-meta {
      font-size: 13px;
      color: #909399;
    }
  }
  .m-video-placeholder,
  .m-doc-box {
    min-height: 280px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #f5f7fa;
    border-radius: 4px;
    cursor: pointer;
    i {
      font-size: 48px;
      color: #409eff;
      margin-bottom: 12px;
    }
    .u-tip {
      font-size: 12px;
      color: #c0c4cc;
    }
  }
  .m-doc-box {
    cursor: default;
  }
  .m-lesson-actions {
    margin-top: 16px;
  }
  .m-exam-intro {
    text-align: center;
    padding: 60px 20px;
    i {
      font-size: 56px;
      color: #e6a23c;
    }
    h3 {
      margin: 16px 0 8px;
    }
    p {
      color: #909399;
      margin-bottom: 24px;
    }
  }
}
</style>
