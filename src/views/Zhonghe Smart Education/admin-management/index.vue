<template>
  <page-card :title="$route.meta.title" border>
    <div class="admin-management-page">
      <!-- 功能模块卡片 -->
      <div class="module-grid">
        <div
          v-for="module in modules"
          :key="module.path"
          class="module-card"
          @click="handleModuleClick(module)"
        >
          <div class="module-icon" :style="{ background: module.color }">
            <i :class="module.icon"></i>
          </div>
          <div class="module-info">
            <div class="module-title">{{ module.title }}</div>
            <div class="module-desc">{{ module.desc }}</div>
          </div>
          <div class="module-arrow">
            <i class="el-icon-arrow-right"></i>
          </div>
        </div>
      </div>
    </div>
  </page-card>
</template>

<script>
export default {
  name: "AdminManagement",
  data() {
    return {
      modules: [
        {
          title: "目标问题库",
          desc: "管理岗位目标问题",
          icon: "el-icon-document",
          color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          path: "/zhonghe-smart-education/admin-management/target-question"
        },
        {
          title: "岗位课程",
          desc: "管理岗位培训课程",
          icon: "el-icon-reading",
          color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
          path: "/zhonghe-smart-education/admin-management/position-course"
        },
        {
          title: "直播课程",
          desc: "管理直播课程计划",
          icon: "el-icon-video-camera",
          color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
          path: "/zhonghe-smart-education/admin-management/live-course"
        },
        {
          title: "专项课程",
          desc: "管理新员工、转岗、复岗培训",
          icon: "el-icon-trophy",
          color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
          path: "/zhonghe-smart-education/admin-management/special-course"
        },
        {
          title: "课件库",
          desc: "管理与维护课件",
          icon: "el-icon-folder",
          color: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
          path: "/zhonghe-smart-education/admin-management/courseware-library"
        },
        {
          title: "专项考试",
          desc: "管理专项考试",
          icon: "el-icon-edit-outline",
          color: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
          path: "/zhonghe-smart-education/admin-management/special-exam"
        },
        {
          title: "试卷库",
          desc: "管理预置试卷",
          icon: "el-icon-folder-opened",
          color: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
          path: "/zhonghe-smart-education/admin-management/exam-paper-library"
        },
        {
          title: "题库管理",
          desc: "管理题库配置和习题",
          icon: "el-icon-document-copy",
          color: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
          path: "/zhonghe-smart-education/admin-management/question-bank"
        },
        {
          title: "知识库管理",
          desc: "管理知识文档",
          icon: "el-icon-collection",
          color: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
          path: "/zhonghe-smart-education/admin-management/knowledge-base"
        },
        {
          title: "安全文化管理",
          desc: "管理正能量教育和专题活动",
          icon: "el-icon-star-on",
          color: "linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)",
          path: "/zhonghe-smart-education/admin-management/safety-culture"
        },
        {
          title: "积分管理",
          desc: "管理积分规则和商城",
          icon: "el-icon-coin",
          color: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
          path: "/zhonghe-smart-education/admin-management/points-management"
        },
        {
          title: "数据报表",
          desc: "查看学习统计和考试统计",
          icon: "el-icon-data-line",
          color: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
          path: "/zhonghe-smart-education/admin-management/data-report"
        }
      ]
    };
  },
  methods: {
    /**
     * 处理模块点击
     */
    handleModuleClick(module) {
      this.$router.push(module.path);
    }
  }
};
</script>

<style lang="scss" scoped>
.admin-management-page {
  .module-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;

    .module-card {
      background: #fff;
      border-radius: 8px;
      padding: 24px;
      cursor: pointer;
      transition: all 0.3s;
      border: 1px solid #e4e7ed;
      display: flex;
      align-items: center;
      gap: 16px;

      &:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        transform: translateY(-2px);
      }

      .module-icon {
        width: 56px;
        height: 56px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-size: 28px;
        flex-shrink: 0;
      }

      .module-info {
        flex: 1;

        .module-title {
          font-size: 18px;
          font-weight: 600;
          color: #303133;
          margin-bottom: 8px;
        }

        .module-desc {
          font-size: 14px;
          color: #909399;
        }
      }

      .module-arrow {
        color: #c0c4cc;
        font-size: 20px;
        flex-shrink: 0;
      }
    }
  }
}
</style>
