<template>
  <space-dialog
    title="查看应急演练"
    :visible.sync="dialogVisible"
    width="800px"
    :close-on-click-modal="false"
    :before-close="handleClose"
  >
    <div class="detail-content">
      <el-table
        :data="[getDetailData()]"
        border
        size="small"
        :show-header="false"
      >
        <el-table-column prop="drillNo" label="演练编号">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">演练编号：</span>
              <span class="value">{{ scope.row.drillNo }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="teamName" label="演练部门">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">演练部门：</span>
              <span class="value">{{ scope.row.teamName }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        :data="[getDetailData()]"
        border
        size="small"
        :show-header="false"
        class="mt10"
      >
        <el-table-column prop="drillTime" label="演练时间">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">演练时间：</span>
              <span class="value">{{ scope.row.drillTime }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="location" label="地点">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">地点：</span>
              <span class="value">{{ scope.row.location }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        :data="[getDetailData()]"
        border
        size="small"
        :show-header="false"
        class="mt10"
      >
        <el-table-column prop="drillName" label="演练名称">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">演练名称：</span>
              <span class="value">{{ scope.row.drillName }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        :data="[getDetailData()]"
        border
        size="small"
        :show-header="false"
        class="mt10"
      >
        <el-table-column prop="drillContent" label="演练内容">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">演练内容：</span>
              <span class="value">{{ scope.row.drillContent }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        :data="[getDetailData()]"
        border
        size="small"
        :show-header="false"
        class="mt10"
      >
        <el-table-column prop="participants" label="参加人员">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">参加人员：</span>
              <span class="value">{{ scope.row.participants }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        :data="[getDetailData()]"
        border
        size="small"
        :show-header="false"
        class="mt10"
      >
        <el-table-column prop="drillSituation" label="演练情况">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">演练情况：</span>
              <span class="value">{{ scope.row.drillSituation }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        :data="[getDetailData()]"
        border
        size="small"
        :show-header="false"
        class="mt10"
      >
        <el-table-column prop="evaluation" label="应急评价">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">应急评价：</span>
              <span class="value">{{ scope.row.evaluation }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        :data="[getDetailData()]"
        border
        size="small"
        :show-header="false"
        class="mt10"
      >
        <el-table-column prop="planReview" label="应急预案评审">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">应急预案评审：</span>
              <span class="value">{{ scope.row.planReview }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        :data="[getDetailData()]"
        border
        size="small"
        :show-header="false"
        class="mt10"
      >
        <el-table-column prop="reviewer" label="评审人签字">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">评审人签字：</span>
              <span class="value">{{ scope.row.reviewer }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        :data="[getDetailData()]"
        border
        size="small"
        :show-header="false"
        class="mt10"
      >
        <el-table-column prop="remarks" label="备注">
          <template slot-scope="scope">
            <div class="table-item">
              <span class="label">备注：</span>
              <span class="value">{{ scope.row.remarks }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <template #footer>
      <el-button @click="handleClose">关 闭</el-button>
    </template>
  </space-dialog>
</template>

<script>
export default {
  name: "EmergencyDrillDetail",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    rowData: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      dialogVisible: false,
      // 班组选项
      teamOptions: [
        { value: "1", label: "生产一班" },
        { value: "2", label: "生产二班" },
        { value: "3", label: "生产三班" },
        { value: "4", label: "生产四班" },
        { value: "5", label: "维修班" },
        { value: "6", label: "安全班" }
      ]
    };
  },
  watch: {
    visible: {
      handler(val) {
        this.dialogVisible = val;
      },
      immediate: true
    }
  },
  methods: {
    handleClose() {
      this.$emit("update:visible", false);
    },
    getTeamName(teamId) {
      const team = this.teamOptions.find(t => t.value === teamId);
      return team ? team.label : "-";
    },
    formatParticipants(participants) {
      return Array.isArray(participants) ? participants.join("、") : "-";
    },
    getDetailData() {
      if (!this.rowData) {
        return {
          drillNo: "-",
          teamName: "-",
          drillTime: "-",
          location: "-",
          drillName: "-",
          drillContent: "-",
          participants: "-",
          drillSituation: "-",
          evaluation: "-",
          planReview: "-",
          reviewer: "-",
          remarks: "-"
        };
      }

      return {
        drillNo: this.rowData.drillNo || "-",
        teamName: this.getTeamName(this.rowData.teamId),
        drillTime: this.rowData.drillTime || "-",
        location: this.rowData.location || "-",
        drillName: this.rowData.drillName || "-",
        drillContent: this.rowData.drillContent || "-",
        participants: this.formatParticipants(this.rowData.participants),
        drillSituation: this.rowData.drillSituation || "-",
        evaluation: this.rowData.evaluation || "-",
        planReview: this.rowData.planReview || "-",
        reviewer: this.rowData.reviewer || "-",
        remarks: this.rowData.remarks || "-"
      };
    }
  }
};
</script>

<style lang="scss" scoped>
.detail-content {
  padding: 16px;
}

.mt10 {
  margin-top: 10px;
}

.table-item {
  padding: 8px;
  line-height: 1.5;
  display: flex;

  .label {
    width: 120px;
    color: #606266;
    text-align: right;
    padding-right: 12px;
    flex-shrink: 0;
  }

  .value {
    flex: 1;
    word-break: break-all;
  }
}

::v-deep .el-table {
  &::before {
    display: none;
  }

  .el-table__row {
    background-color: #fff;
  }
}
</style>
