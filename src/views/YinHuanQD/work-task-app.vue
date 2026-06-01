<template>
  <div class="work-task-app-page">
    <!-- 移动端头部 -->
    <div class="app-header">
      <div class="header-left" @click="handleGoBack">
        <i class="el-icon-arrow-left"></i>
      </div>
      <div class="header-title">基本信息</div>
      <div class="header-right"></div>
    </div>

    <!-- 警告提示条 -->
    <div class="warning-banner">
      <i class="el-icon-warning warning-icon"></i>
      <span class="warning-text">请及时处理该任务</span>
    </div>

    <!-- 取消信息 -->
    <div class="info-section cancel-info-section">
      <div class="section-title">取消信息</div>
      <div class="info-list">
        <div class="info-item">
          <div class="info-label">取消原因</div>
          <div class="info-value">{{ formData.cancelReason || "-" }}</div>
        </div>
        <div class="info-item">
          <div class="info-label">备注</div>
          <div class="info-value">{{ formData.remarks || "-" }}</div>
        </div>
      </div>
    </div>

    <!-- 基本信息 -->
    <div class="info-section basic-info-section">
      <div class="section-title">基本信息</div>
      <div class="info-list">
        <div class="info-item">
          <div class="info-label">作业类型</div>
          <div class="info-value">{{ formData.workType }}</div>
        </div>
        <div class="info-item">
          <div class="info-label">作业证编号</div>
          <div class="info-value">{{ formData.workPermitNumber }}</div>
        </div>
        <div class="info-item">
          <div class="info-label">作业证模板</div>
          <div class="info-value">{{ formData.workPermitTemplate }}</div>
        </div>
        <div class="info-item">
          <div class="info-label">申请时间</div>
          <div class="info-value">{{ formData.applicationTime }}</div>
        </div>
        <div class="info-item">
          <div class="info-label">申请单位</div>
          <div class="info-value">{{ formData.applicationUnit }}</div>
        </div>
        <div class="info-item">
          <div class="info-label">申请人</div>
          <div class="info-value person-link">{{ formData.applicant }}</div>
        </div>
        <div class="info-item">
          <div class="info-label">作业单位</div>
          <div class="info-value">{{ formData.workUnit }}</div>
        </div>
        <div class="info-item">
          <div class="info-label">作业负责人</div>
          <div class="info-value person-link">
            {{ formData.workSupervisor }}
          </div>
        </div>
        <div class="info-item">
          <div class="info-label">计划开始时间</div>
          <div class="info-value">{{ formData.plannedStartTime }}</div>
        </div>
      </div>
    </div>

    <!-- 底部操作按钮 -->
    <div class="app-footer">
      <el-button class="footer-btn reject-btn" @click="handleReject"
        >驳回</el-button
      >
      <el-button
        class="footer-btn approve-btn"
        type="primary"
        @click="handleApprove"
        >通过</el-button
      >
    </div>
  </div>
</template>

<script>
export default {
  name: "WorkTaskApp",
  data() {
    return {
      // 表单数据
      formData: {
        cancelReason: "作业内容变更",
        remarks: "",
        workType: "动火作业/一级",
        workPermitNumber: "SBYXMDHZY1-20260211001",
        workPermitTemplate: "特级动火作业模板—产品测试版",
        applicationTime: "2026-02-11 17:16:26",
        applicationUnit: "深圳市思倍云科技有限公司/开发部/开发二部/EHS组",
        applicant: "孙既明",
        workUnit: "内部单位/深圳市思倍云科技有限公司/开发部/开发二部/EHS组",
        workSupervisor: "孙既明",
        plannedStartTime: "2026-02-11 17:21:09"
      }
    };
  },
  methods: {
    /**
     * 返回
     */
    handleGoBack() {
      this.$router.go(-1);
    },
    /**
     * 驳回
     */
    handleReject() {
      this.$prompt("请输入驳回原因", "驳回", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputType: "textarea",
        inputPlaceholder: "请输入驳回原因"
      })
        .then(({ value }) => {
          // TODO: 调用驳回API
          this.$message.success("驳回成功");
          this.handleGoBack();
        })
        .catch(() => {
          this.$message.info("已取消驳回");
        });
    },
    /**
     * 通过
     */
    handleApprove() {
      this.$confirm("确认通过该作业任务吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          // TODO: 调用通过API
          this.$message.success("通过成功");
          this.handleGoBack();
        })
        .catch(() => {
          this.$message.info("已取消操作");
        });
    }
  }
};
</script>

<style lang="scss" scoped>
.work-task-app-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
}

.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 44px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border-bottom: 1px solid #e5e5e5;
  z-index: 1000;

  .header-left {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    .el-icon-arrow-left {
      font-size: 20px;
      color: #303133;
    }
  }

  .header-title {
    flex: 1;
    text-align: center;
    font-size: 17px;
    font-weight: 500;
    color: #303133;
  }

  .header-right {
    width: 40px;
  }
}

.warning-banner {
  margin-top: 44px;
  padding: 12px 16px;
  background: #fff8e1;
  display: flex;
  align-items: center;
  gap: 8px;

  .warning-icon {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #ffc107;
    color: #fff;
    font-size: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .warning-text {
    font-size: 14px;
    color: #303133;
  }
}

.info-section {
  margin-top: 12px;
  background: #fff;

  .section-title {
    padding: 16px;
    font-size: 16px;
    font-weight: 500;
    color: #303133;
    border-bottom: 1px solid #f0f0f0;
  }

  .info-list {
    .info-item {
      display: flex;
      padding: 16px;
      border-bottom: 1px solid #f0f0f0;

      &:last-child {
        border-bottom: none;
      }

      .info-label {
        width: 100px;
        font-size: 14px;
        color: #909399;
        flex-shrink: 0;
      }

      .info-value {
        flex: 1;
        font-size: 14px;
        color: #303133;
        word-break: break-all;
        text-align: right;

        &.person-link {
          color: #409eff;
        }
      }
    }
  }
}

.cancel-info-section {
  margin-top: 0;
}

.app-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background: #fff;
  border-top: 1px solid #e5e5e5;
  display: flex;
  gap: 12px;
  z-index: 1000;

  .footer-btn {
    flex: 1;
    height: 44px;
    border-radius: 4px;
    font-size: 16px;

    &.reject-btn {
      background: #f5f5f5;
      color: #303133;
      border: 1px solid #e5e5e5;
    }

    &.approve-btn {
      background: #409eff;
      color: #fff;
      border: none;
    }
  }
}

// 移动端适配
@media (max-width: 768px) {
  .work-task-app-page {
    padding-bottom: 80px;
  }
}

// PC端适配（如果需要）
@media (min-width: 769px) {
  .work-task-app-page {
    max-width: 414px;
    margin: 0 auto;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  }
}
</style>
