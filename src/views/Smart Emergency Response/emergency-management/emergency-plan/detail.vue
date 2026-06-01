<template>
  <div class="emergency-plan-detail-wrap">
    <page-card :title="pageTitle" border>
      <el-tabs v-model="activeTab">
        <el-tab-pane label="基本信息" name="base">
          <detail-table
            label-width="120px"
            :data="baseInfo"
            :props="baseProps"
          />
        </el-tab-pane>
        <el-tab-pane label="处置任务" name="tasks">
          <el-table :data="tasks" border size="small" style="width:100%">
            <el-table-column type="index" label="顺序" width="55" />
            <el-table-column prop="taskName" label="任务名称" min-width="140" />
            <el-table-column prop="handlerName" label="处理人" width="100" />
            <el-table-column label="连线属性" width="100">
              <template slot-scope="scope">
                {{ scope.row.orderType === "ORDERED" ? "有序" : "无序" }}
              </template>
            </el-table-column>
            <el-table-column prop="taskDesc" label="任务描述" min-width="160" />
          </el-table>
          <p v-if="!tasks.length" class="empty-hint">暂无处置任务</p>
        </el-tab-pane>
        <el-tab-pane label="评审记录" name="review">
          <el-table
            :data="reviewRecords"
            border
            size="small"
            style="width:100%"
          >
            <el-table-column prop="reviewers" label="评审人" min-width="120" />
            <el-table-column prop="reviewTime" label="评审时间" width="170" />
            <el-table-column
              prop="reviewPurpose"
              label="评审目的"
              min-width="140"
            />
            <el-table-column
              prop="reviewDecision"
              label="评审决议"
              min-width="180"
            />
          </el-table>
          <p v-if="!reviewRecords.length" class="empty-hint">暂无评审记录</p>
        </el-tab-pane>
      </el-tabs>
    </page-card>
  </div>
</template>

<script>
import { MOCK_PLANS } from "../mock/emergency-mock";

export default {
  name: "EmergencyPlanDetail",
  data() {
    return {
      activeTab: "base",
      baseInfo: {},
      tasks: [],
      reviewRecords: []
    };
  },
  computed: {
    pageTitle() {
      return this.baseInfo.planCode
        ? `应急预案详情 · ${this.baseInfo.planCode}`
        : "应急预案详情";
    },
    baseProps() {
      return [
        { label: "预案编号", prop: "planCode", span: 12 },
        { label: "预案名称", prop: "planName", span: 12 },
        { label: "预案类型", prop: "planType", span: 12 },
        { label: "预案描述", prop: "planDesc", span: 24 },
        { label: "预案责任人", prop: "responsiblePerson", span: 12 },
        { label: "状态", prop: "status", span: 12 },
        { label: "创建时间", prop: "createTime", span: 12 },
        { label: "更新时间", prop: "updateTime", span: 12 }
      ];
    }
  },
  mounted() {
    const id = parseInt(this.$route.params.id, 10);
    const row = MOCK_PLANS.find(p => p.id === id) || MOCK_PLANS[0];
    if (!row) return;
    this.baseInfo = { ...row };
    this.tasks = row.tasks ? [...row.tasks] : [];
    this.reviewRecords = row.reviewRecords ? [...row.reviewRecords] : [];
  }
};
</script>

<style lang="scss" scoped>
.emergency-plan-detail-wrap {
  min-height: 100vh;
  padding: 16px;
  background: #f0f2f5;
  box-sizing: border-box;
}

.empty-hint {
  color: #909399;
  font-size: 13px;
  margin-top: 12px;
}
</style>
