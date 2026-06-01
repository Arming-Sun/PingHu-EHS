<template>
  <div class="m-course-card" @click="handleCardClick">
    <div
      class="m-course-card__cover"
      :class="`is-${course.coverTheme || 'default'}`"
    >
      <span class="m-course-card__cover-title">{{ course.courseName }}</span>
      <div class="m-course-card__badges">
        <span v-if="course.required" class="u-badge u-badge--required"
          >必修</span
        >
        <span v-else class="u-badge u-badge--optional">选修</span>
        <span class="u-badge" :style="publishStatusStyle">{{
          course.publishStatus
        }}</span>
      </div>
      <el-dropdown
        trigger="click"
        class="m-course-card__more"
        @command="handleCommand"
        @click.native.stop
      >
        <span class="m-course-card__more-btn"><i class="el-icon-more"/></span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item
            v-if="course.publishStatus === '已发布'"
            command="learn"
            >开始学习</el-dropdown-item
          >
          <el-dropdown-item command="detail">课程详情</el-dropdown-item>
          <el-dropdown-item v-if="isAdmin" command="edit" divided
            >编辑课程</el-dropdown-item
          >
          <el-dropdown-item
            v-if="isAdmin && course.publishStatus === '草稿'"
            command="publish"
          >
            发布课程
          </el-dropdown-item>
          <el-dropdown-item
            v-if="isAdmin && course.publishStatus === '已发布'"
            command="offline"
          >
            下架课程
          </el-dropdown-item>
          <el-dropdown-item
            v-if="isAdmin && course.publishStatus === '已下架'"
            command="online"
          >
            重新发布
          </el-dropdown-item>
          <el-dropdown-item
            v-if="
              isAdmin &&
                (course.publishStatus === '已发布' ||
                  course.publishStatus === '已下架')
            "
            command="draft"
          >
            转为草稿
          </el-dropdown-item>
          <el-dropdown-item
            v-if="isAdmin && course.publishStatus === '草稿'"
            command="delete"
            divided
          >
            删除课程
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
    <div class="m-course-card__body">
      <div class="m-course-card__publisher">
        <span class="u-type-tag">{{ course.typeTag }}</span>
        <span class="u-sub-tag">{{ course.categoryLabel }}</span>
      </div>
      <h3 class="m-course-card__title" :title="course.courseName">
        {{ course.courseName }}
      </h3>
      <div class="m-course-card__meta">
        <span><i class="el-icon-time" /> {{ course.duration }}</span>
        <span><i class="el-icon-user" /> {{ course.instructor }}</span>
      </div>
      <div v-if="showApplicablePost" class="m-course-card__post">
        适用岗位：{{ course.applicablePost }}
      </div>
      <div class="m-course-card__stats">
        <span class="u-learn-status" :style="learnStatusStyle">{{
          course.learnStatus
        }}</span>
        <span class="u-rating"
          ><i class="el-icon-star-on" /> {{ course.rating }}</span
        >
        <span>{{ course.learnerCount }} 人学习</span>
      </div>
      <div class="m-course-card__footer">
        <span>共 {{ course.lessonCount }} 课时</span>
        <span>|</span>
        <span>{{ course.passCount }} 人已通过</span>
        <span class="m-course-card__footer-icons">
          <i class="el-icon-document" />
          <i class="el-icon-view" /> {{ course.viewCount }}
          <i
            v-if="course.hasExam"
            class="el-icon-edit-outline"
            title="关联考试"
          />
        </span>
      </div>
      <div class="m-course-card__time">创建时间：{{ course.createTime }}</div>
    </div>
  </div>
</template>

<script>
import {
  PUBLISH_STATUS_STYLE,
  LEARN_STATUS_STYLE
} from "../mock/course-center-mock";

export default {
  name: "CourseCard",
  props: {
    /** 课程数据 */
    course: {
      type: Object,
      required: true
    },
    /** 是否管理员视角 */
    isAdmin: {
      type: Boolean,
      default: true
    },
    /** 是否显示适用岗位 */
    showApplicablePost: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    publishStatusStyle() {
      const s = PUBLISH_STATUS_STYLE[this.course.publishStatus];
      return s ? { color: s.color, backgroundColor: s.bg } : {};
    },
    learnStatusStyle() {
      const s = LEARN_STATUS_STYLE[this.course.learnStatus];
      return s ? { color: s.color, backgroundColor: s.bg } : {};
    }
  },
  methods: {
    /**
     * 卡片点击
     */
    handleCardClick() {
      this.$emit("click", this.course);
    },
    /**
     * 下拉菜单操作
     * @param {string} command - 命令
     */
    handleCommand(command) {
      this.$emit("command", { command, course: this.course });
    }
  }
};
</script>

<style lang="scss" scoped>
.m-course-card {
  background: #fff;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: box-shadow 0.2s, transform 0.2s;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }

  &__cover {
    position: relative;
    height: 120px;
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;

    &.is-party-red {
      background: linear-gradient(135deg, #c45656 0%, #8b2a2a 100%);
    }
    &.is-party-blue {
      background: linear-gradient(135deg, #409eff 0%, #1a5fb4 100%);
    }
    &.is-party-gold {
      background: linear-gradient(135deg, #d4a017 0%, #8b6914 100%);
    }
    &.is-safety-blue {
      background: linear-gradient(135deg, #36a3f7 0%, #1a6bb4 100%);
    }
    &.is-safety-purple {
      background: linear-gradient(135deg, #7b68ee 0%, #4a3f8f 100%);
    }
    &.is-safety-orange {
      background: linear-gradient(135deg, #e6a23c 0%, #b87a1a 100%);
    }
    &.is-safety-dark {
      background: linear-gradient(135deg, #303133 0%, #1a1a1a 100%);
    }
    &.is-safety-green {
      background: linear-gradient(135deg, #67c23a 0%, #3d7a22 100%);
    }
    &.is-logistics-blue {
      background: linear-gradient(135deg, #409eff 0%, #2c6fad 100%);
    }
    &.is-logistics-teal {
      background: linear-gradient(135deg, #20b2aa 0%, #147a74 100%);
    }
    &.is-logistics-orange {
      background: linear-gradient(135deg, #f0a020 0%, #c47d10 100%);
    }
    &.is-logistics-gray {
      background: linear-gradient(135deg, #909399 0%, #606266 100%);
    }
    &.is-default {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
  }

  &__cover-title {
    font-size: 14px;
    font-weight: 600;
    color: #fff;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }

  &__badges {
    position: absolute;
    top: 8px;
    left: 8px;
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
  }

  &__more {
    position: absolute;
    top: 8px;
    right: 8px;
  }

  &__more-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 4px;
    background: rgba(0, 0, 0, 0.25);
    color: #fff;
    cursor: pointer;

    &:hover {
      background: rgba(0, 0, 0, 0.4);
    }
  }

  &__body {
    padding: 12px 14px 14px;
  }

  &__publisher {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 6px;
  }

  &__title {
    margin: 0 0 8px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__meta {
    display: flex;
    gap: 12px;
    margin-bottom: 6px;
    font-size: 12px;
    color: #909399;

    i {
      margin-right: 2px;
    }
  }

  &__post {
    margin-bottom: 6px;
    font-size: 12px;
    color: #606266;
  }

  &__stats {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
    font-size: 12px;
    color: #606266;
  }

  &__footer {
    display: flex;
    align-items: center;
    gap: 6px;
    padding-top: 8px;
    border-top: 1px solid #f0f2f5;
    font-size: 12px;
    color: #909399;
  }

  &__footer-icons {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 8px;

    i {
      font-size: 14px;
    }
  }

  &__time {
    margin-top: 6px;
    font-size: 11px;
    color: #c0c4cc;
    text-align: right;
  }

  .u-type-tag {
    padding: 1px 6px;
    font-size: 11px;
    color: #409eff;
    background: #ecf5ff;
    border-radius: 2px;
  }

  .u-sub-tag {
    font-size: 11px;
    color: #909399;
  }

  .u-badge {
    padding: 1px 6px;
    font-size: 11px;
    border-radius: 2px;

    &--required {
      color: #f56c6c;
      background: rgba(245, 108, 108, 0.9);
      color: #fff;
    }

    &--optional {
      color: #fff;
      background: rgba(103, 194, 58, 0.85);
    }
  }

  .u-learn-status {
    padding: 1px 6px;
    border-radius: 2px;
    font-size: 11px;
  }

  .u-rating {
    color: #e6a23c;

    i {
      margin-right: 2px;
    }
  }
}
</style>
