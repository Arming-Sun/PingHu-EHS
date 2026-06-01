<template>
  <page-card :title="$route.meta.title" border :go-back="goBack">
    <!-- 申请信息 -->
    <form-box title="申请信息">
      <detail-table
        :data="applicationData"
        :props="applicationProps"
        label-width="120px"
      >
        <template #photoUrl="{ data }">
          <img
            v-if="data.photoUrl"
            :src="data.photoUrl"
            class="applicant-photo"
            alt="申请人照片"
          />
          <span v-else class="no-photo">未上传照片</span>
        </template>
      </detail-table>
    </form-box>

    <!-- 审批动态 -->
    <form-box title="审批动态">
      <el-timeline>
        <el-timeline-item
          v-for="(item, index) in approvalList"
          :key="index"
          :timestamp="item.timestamp"
          :type="item.type"
          :icon="item.icon"
          placement="top"
        >
          <div class="approval-item">
            <div class="approval-header">
              <span class="approval-role">{{ item.role }}</span>
              <span class="approval-status" :class="item.statusClass">
                {{ item.status }}
              </span>
            </div>
            <div v-if="item.comment" class="approval-content">
              <p class="approval-comment">{{ item.comment }}</p>
            </div>
          </div>
        </el-timeline-item>
      </el-timeline>

      <div v-if="approvalList.length === 0" class="empty-approval">
        <p>暂无审批记录</p>
      </div>
    </form-box>
  </page-card>
</template>

<script>
export default {
  name: "WchatAddFriendsDetail",
  data() {
    return {
      applicationId: "",
      applicationData: {},
      applicationProps: [
        { label: "申请人", prop: "applicant", span: 12 },
        { label: "申请人照片", prop: "photoUrl", span: 12 },
        { label: "申请加好友对象", prop: "targetUser", span: 12 },
        { label: "加好友事由", prop: "reason", span: 24 },
        { label: "申请时间", prop: "createTime", span: 12 },
        { label: "申请状态", prop: "status", span: 12 }
      ],
      approvalList: []
    };
  },
  created() {
    this.applicationId = this.$route.params.id;
    this.loadApplicationData();
    // 确保在数据加载完成后再加载审批列表
    this.$nextTick(() => {
      this.loadApprovalList();
    });
  },
  methods: {
    /**
     * 加载申请数据
     */
    loadApplicationData() {
      // 从路由参数获取数据（实际应该从API获取）
      const query = this.$route.query;
      const now = new Date();
      const createTime =
        now.getFullYear() +
        "-" +
        String(now.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(now.getDate()).padStart(2, "0") +
        " " +
        String(now.getHours()).padStart(2, "0") +
        ":" +
        String(now.getMinutes()).padStart(2, "0");

      this.applicationData = {
        applicant: query.applicant || "MingM",
        photoUrl: query.photoUrl || "",
        targetUser: query.targetUser || "",
        reason: query.reason || "无",
        createTime: createTime,
        status: "待审批"
      };
    },

    /**
     * 加载审批动态列表
     */
    loadApprovalList() {
      // 模拟审批数据（实际应该从API获取）
      const now = new Date();
      const submitTime =
        now.getFullYear() +
        "-" +
        String(now.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(now.getDate()).padStart(2, "0") +
        " " +
        String(now.getHours()).padStart(2, "0") +
        ":" +
        String(now.getMinutes()).padStart(2, "0");

      const targetUser = this.applicationData.targetUser || "被申请好友对象";

      // 审批顺序：1.被申请好友对象 2.群主 3.群管理员
      this.approvalList = [
        {
          role: "申请人",
          status: "已提交",
          statusClass: "status-submitted",
          timestamp: submitTime,
          type: "primary",
          icon: "el-icon-check",
          comment: "申请已提交，等待审批"
        },
        {
          role: "被申请好友对象",
          status: "待审批",
          statusClass: "status-pending",
          timestamp: "-",
          type: "warning",
          icon: "el-icon-time",
          comment: `等待${targetUser}审批`
        },
        {
          role: "群主",
          status: "待审批",
          statusClass: "status-pending",
          timestamp: "-",
          type: "warning",
          icon: "el-icon-time",
          comment: "等待群主审批"
        },
        {
          role: "群管理员",
          status: "待审批",
          statusClass: "status-pending",
          timestamp: "-",
          type: "warning",
          icon: "el-icon-time",
          comment: "等待群管理员审批"
        }
      ];
    },

    /**
     * 返回上一页
     */
    goBack() {
      this.$router.back();
    }
  }
};
</script>

<style lang="scss" scoped>
.approval-item {
  .approval-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;

    .approval-role {
      font-weight: bold;
      color: var(--contentTextColor);
    }

    .approval-status {
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;

      &.status-submitted {
        background-color: #e6f7ff;
        color: #1890ff;
      }

      &.status-approved {
        background-color: #f6ffed;
        color: #52c41a;
      }

      &.status-rejected {
        background-color: #fff2e8;
        color: #fa8c16;
      }

      &.status-pending {
        background-color: #fff7e6;
        color: #faad14;
      }
    }
  }

  .approval-content {
    margin-top: 8px;

    .approval-comment {
      color: #666;
      font-size: 14px;
      line-height: 1.5;
      margin: 0;
    }
  }
}

.empty-approval {
  text-align: center;
  padding: 40px 0;
  color: #999;

  p {
    margin: 0;
  }
}

.applicant-photo {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid #dcdfe6;
}

.no-photo {
  color: #999;
  font-size: 14px;
}
</style>
