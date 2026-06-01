<template>
  <page-card
    v-if="profileReady"
    title="一人一档培训分析"
    border
    :go-back="handleGoBack"
    class="individual-profile-page"
  >
    <!-- 基本信息 -->
    <div class="m-section">
      <div class="m-section__header">
        <i class="el-icon-d-arrow-right m-section__icon" />
        <span>基本信息</span>
      </div>
      <detail-table
        :data="profileData"
        :props="baseInfoProps"
        label-width="120px"
      >
        <template #safetyLevel="{ data }">
          <span
            class="u-level-tag"
            :style="getSafetyLevelStyle(data.safetyLevel)"
          >
            {{ data.safetyLevel }}
          </span>
        </template>
        <template #evaluationSuggestion="{ data }">
          <div class="u-suggestion-text">{{ data.evaluationSuggestion }}</div>
        </template>
      </detail-table>
    </div>

    <!-- 个人统计 -->
    <div class="m-section">
      <div class="m-section__header">
        <i class="el-icon-d-arrow-right m-section__icon" />
        <span>个人统计</span>
      </div>
      <div class="m-stat-cards">
        <div class="m-stat-card">
          <div class="m-stat-card__value">
            {{ profileData.stat.totalClassHours }}
          </div>
          <div class="m-stat-card__label">培训课时总数（学时）</div>
        </div>
        <div class="m-stat-card m-stat-card--sign">
          <div class="m-stat-card__value">
            {{ profileData.stat.signInCount }}
          </div>
          <div class="m-stat-card__label">签到总次数（次）</div>
        </div>
        <div class="m-stat-card m-stat-card--pass">
          <div class="m-stat-card__value">{{ profileData.stat.passCount }}</div>
          <div class="m-stat-card__label">培训通过次数（次）</div>
        </div>
      </div>
    </div>

    <!-- 培训任务列表 -->
    <div class="m-section">
      <div class="m-section__header">
        <i class="el-icon-d-arrow-right m-section__icon" />
        <span>培训任务列表</span>
      </div>
      <el-table
        :data="profileData.trainingTasks"
        border
        size="small"
        stripe
        class="m-task-table"
      >
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column
          prop="taskName"
          label="培训任务名"
          min-width="200"
          show-overflow-tooltip
        />
        <el-table-column prop="trainingTime" label="培训时间" min-width="160" />
        <el-table-column
          prop="duration"
          label="培训时长（分钟）"
          width="130"
          align="center"
        />
        <el-table-column
          prop="implementer"
          label="培训实施人"
          min-width="140"
          show-overflow-tooltip
        />
        <el-table-column prop="signInTime" label="签到时间点" min-width="160" />
        <el-table-column
          prop="hasExam"
          label="是否考试"
          width="90"
          align="center"
        >
          <template slot-scope="scope">
            {{ scope.row.hasExam ? "是" : "否" }}
          </template>
        </el-table-column>
        <el-table-column
          prop="examScore"
          label="考试分数"
          width="90"
          align="center"
        />
        <el-table-column
          prop="passResult"
          label="培训通过结果"
          width="110"
          align="center"
        >
          <template slot-scope="scope">
            <span
              class="u-result-tag"
              :style="getPassResultStyle(scope.row.passResult)"
            >
              {{ scope.row.passResult }}
            </span>
          </template>
        </el-table-column>
      </el-table>
      <el-empty
        v-if="!profileData.trainingTasks || !profileData.trainingTasks.length"
        description="暂无培训任务记录"
        :image-size="80"
      />
    </div>
  </page-card>
</template>

<script>
import {
  getIndividualProfileById,
  getSafetyLevelStyle,
  getPassResultStyle
} from "./mock/individual-profile-mock";

export default {
  name: "PhEhsSaIndividualProfile",
  data() {
    return {
      profileReady: false,
      profileData: null
    };
  },
  computed: {
    baseInfoProps() {
      return [
        { label: "姓名", prop: "name", span: 8 },
        { label: "企业", prop: "enterprise", span: 8 },
        { label: "部门", prop: "department", span: 8 },
        { label: "岗位", prop: "position", span: 8 },
        { label: "员工类别", prop: "employeeCategory", span: 8 },
        { label: "安全水平", prop: "safetyLevel", span: 8, slot: true },
        {
          label: "评估建议",
          prop: "evaluationSuggestion",
          span: 24,
          slot: true
        }
      ];
    }
  },
  watch: {
    "$route.params.id"() {
      this.initPage();
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    getSafetyLevelStyle,
    getPassResultStyle,
    /**
     * 初始化页面
     */
    initPage() {
      const id =
        this.$route.params.id != null ? String(this.$route.params.id) : "";
      if (!id) {
        this.$message.error("缺少人员参数");
        this.handleGoBack();
        return;
      }
      const profile = getIndividualProfileById(id);
      if (!profile) {
        this.$message.error("未找到该员工培训档案");
        this.handleGoBack();
        return;
      }
      this.profileData = profile;
      this.profileReady = true;
    },
    /**
     * 返回教育培训分析列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsSaEducationTraining" });
    }
  }
};
</script>

<style lang="scss" scoped>
.individual-profile-page {
  .m-section {
    margin-bottom: 24px;

    &__header {
      display: flex;
      align-items: center;
      margin-bottom: 14px;
      font-size: 15px;
      font-weight: 500;
      color: #303133;
    }

    &__icon {
      margin-right: 6px;
      font-size: 14px;
      color: #409eff;
      transform: rotate(90deg);
    }
  }

  .m-stat-cards {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  .m-stat-card {
    flex: 1;
    min-width: 200px;
    padding: 20px 24px;
    text-align: center;
    background: linear-gradient(135deg, #eef5fc 0%, #e8f2fa 100%);
    border: 1px solid #d6e4f0;
    border-radius: 4px;

    &__value {
      font-size: 32px;
      font-weight: 600;
      color: #303133;
      line-height: 1.2;
    }

    &__label {
      margin-top: 8px;
      font-size: 13px;
      color: #606266;
    }

    &--sign .m-stat-card__value {
      color: #409eff;
    }

    &--pass .m-stat-card__value {
      color: #67c23a;
    }
  }

  .u-level-tag,
  .u-result-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }

  .u-suggestion-text {
    line-height: 1.7;
    color: #606266;
    white-space: pre-wrap;
  }

  .m-task-table {
    width: 100%;
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;
    font-weight: 600;
  }
}
</style>
