<template>
  <div class="system-portal">
    <!-- 背景装饰 -->
    <div class="background-decoration">
      <div class="particles"></div>
      <div class="geometric-pattern"></div>
      <div class="circular-design"></div>
    </div>

    <!-- 顶部导航栏 -->
    <header class="portal-header">
      <div class="header-left">
        <button class="app-system-btn" @click="handleAppSystem">
          <span>应用系统</span>
        </button>
      </div>
      <div class="header-center">
        <div class="title-capsule">
          <span class="main-title">智慧化工管理门户</span>
        </div>
      </div>
      <div class="header-right">
        <span class="date-text">{{ currentDate }}</span>
        <i
          class="el-icon-bell notification-icon"
          @click="handleNotification"
        ></i>
        <span class="user-name">孙既明</span>
        <i class="el-icon-switch-button logout-icon" @click="handleLogout"></i>
      </div>
    </header>

    <!-- 主内容区域 -->
    <main class="portal-main">
      <div class="app-cards-container">
        <!-- 左侧应用卡片 -->
        <div class="app-card" @click="handleTrainingPlatform">
          <div
            class="card-image"
            :style="{ backgroundImage: `url(${appCardBg})` }"
          ></div>
          <div class="card-label">众和智能安全培训平台</div>
        </div>

        <!-- 右侧应用卡片 -->
        <div class="app-card" @click="handleTrainingManagement">
          <div
            class="card-image"
            :style="{ backgroundImage: `url(${appCardBg})` }"
          ></div>
          <div class="card-label">众和智能安全培训管理</div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: "SystemLoginPage",
  data() {
    return {
      currentDate: "",
      appCardBg: require("@/assets/images/app-card-bg.png")
    };
  },
  created() {
    // 格式化当前日期
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    this.currentDate = `${year}-${month}-${day}`;
  },
  methods: {
    /**
     * 处理应用系统按钮点击
     */
    handleAppSystem() {
      this.$message.info("应用系统功能待开发");
    },
    /**
     * 处理通知点击
     */
    handleNotification() {
      this.$message.info("通知功能待开发");
    },
    /**
     * 处理退出登录
     */
    handleLogout() {
      this.$message.info("退出登录功能待开发");
    },
    /**
     * 处理培训平台点击
     */
    handleTrainingPlatform() {
      // 跳转到众和智慧安全培训平台-我的课程页面
      this.$router.push("/zhonghe-smart-education/student-platform/my-course");
    },
    /**
     * 处理培训管理点击
     */
    handleTrainingManagement() {
      // 跳转到后台管理菜单"培训考试管理"页面，默认选中"目标问题库"
      this.$router.push("/education-training/target-question-list");
    }
  }
};
</script>

<style lang="scss" scoped>
.system-portal {
  width: 100%;
  height: 100vh;
  position: relative;
  background: linear-gradient(135deg, #0a1929 0%, #1a2332 50%, #0f1419 100%);
  overflow: hidden;
}

// 背景装饰
.background-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  overflow: hidden;

  // 粒子效果
  .particles {
    position: absolute;
    width: 100%;
    height: 100%;
    background-image: radial-gradient(
        2px 2px at 20% 30%,
        rgba(64, 158, 255, 0.3),
        transparent
      ),
      radial-gradient(2px 2px at 60% 70%, rgba(64, 158, 255, 0.2), transparent),
      radial-gradient(1px 1px at 50% 50%, rgba(64, 158, 255, 0.4), transparent),
      radial-gradient(1px 1px at 80% 10%, rgba(64, 158, 255, 0.3), transparent),
      radial-gradient(2px 2px at 90% 60%, rgba(64, 158, 255, 0.2), transparent);
    background-size: 200% 200%;
    animation: particleMove 20s ease-in-out infinite;
  }

  // 几何线条图案
  .geometric-pattern {
    position: absolute;
    width: 100%;
    height: 100%;
    background-image: linear-gradient(
        45deg,
        transparent 48%,
        rgba(64, 158, 255, 0.1) 49%,
        rgba(64, 158, 255, 0.1) 51%,
        transparent 52%
      ),
      linear-gradient(
        -45deg,
        transparent 48%,
        rgba(64, 158, 255, 0.1) 49%,
        rgba(64, 158, 255, 0.1) 51%,
        transparent 52%
      );
    background-size: 100px 100px;
    opacity: 0.3;
  }

  // 圆形几何设计
  .circular-design {
    position: absolute;
    bottom: -200px;
    left: 50%;
    transform: translateX(-50%);
    width: 800px;
    height: 800px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(64, 158, 255, 0.15) 0%,
      rgba(64, 158, 255, 0.08) 30%,
      transparent 70%
    );
    filter: blur(60px);
    animation: pulse 8s ease-in-out infinite;
  }
}

@keyframes particleMove {
  0%,
  100% {
    background-position: 0% 0%;
  }
  50% {
    background-position: 100% 100%;
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.5;
    transform: translateX(-50%) scale(1);
  }
  50% {
    opacity: 0.8;
    transform: translateX(-50%) scale(1.1);
  }
}

// 顶部导航栏
.portal-header {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 40px;
  height: 80px;
  box-sizing: border-box;

  .header-left {
    flex: 1;
    display: flex;
    align-items: center;

    .app-system-btn {
      padding: 8px 24px;
      background: rgba(64, 158, 255, 0.1);
      border: 1px solid rgba(64, 158, 255, 0.3);
      border-radius: 20px;
      color: #fff;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.3s;
      box-shadow: 0 0 10px rgba(64, 158, 255, 0.2);

      &:hover {
        background: rgba(64, 158, 255, 0.2);
        border-color: rgba(64, 158, 255, 0.5);
        box-shadow: 0 0 20px rgba(64, 158, 255, 0.4);
      }

      span {
        display: block;
      }
    }
  }

  .header-center {
    flex: 1;
    display: flex;
    justify-content: center;

    .title-capsule {
      padding: 12px 48px;
      background: linear-gradient(
        135deg,
        rgba(64, 158, 255, 0.2) 0%,
        rgba(64, 158, 255, 0.1) 100%
      );
      border: 1px solid rgba(64, 158, 255, 0.3);
      border-radius: 30px;
      position: relative;
      box-shadow: 0 0 20px rgba(64, 158, 255, 0.3),
        inset 0 0 20px rgba(64, 158, 255, 0.1);

      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(
          90deg,
          transparent 0%,
          rgba(64, 158, 255, 0.3) 50%,
          transparent 100%
        );
        border-radius: 30px;
        animation: shine 3s ease-in-out infinite;
      }

      .main-title {
        position: relative;
        z-index: 1;
        font-size: 24px;
        font-weight: 600;
        color: #fff;
        text-shadow: 0 0 10px rgba(64, 158, 255, 0.5);
      }
    }
  }

  .header-right {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 20px;

    .date-text {
      color: #fff;
      font-size: 14px;
    }

    .notification-icon,
    .logout-icon {
      color: #fff;
      font-size: 20px;
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        color: #409eff;
        transform: scale(1.1);
      }
    }

    .user-name {
      color: #fff;
      font-size: 14px;
    }
  }
}

@keyframes shine {
  0%,
  100% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
}

// 主内容区域
.portal-main {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  height: calc(100vh - 80px);
  padding: 40px;
}

.app-cards-container {
  display: flex;
  gap: 60px;
  align-items: center;
}

// 应用卡片
.app-card {
  width: 320px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 40px rgba(64, 158, 255, 0.3);
    border-color: rgba(64, 158, 255, 0.5);
    background: rgba(255, 255, 255, 0.08);
  }

  .card-image {
    width: 100%;
    height: 240px;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    position: relative;
  }

  .card-label {
    padding: 20px;
    text-align: center;
    color: #fff;
    font-size: 16px;
    font-weight: 500;
    background: rgba(0, 0, 0, 0.2);
  }
}

// 响应式设计
@media (max-width: 768px) {
  .app-cards-container {
    flex-direction: column;
    gap: 40px;
  }

  .portal-header {
    flex-direction: column;
    height: auto;
    padding: 20px;

    .header-left,
    .header-center,
    .header-right {
      width: 100%;
      justify-content: center;
      margin-bottom: 10px;
    }
  }
}
</style>
