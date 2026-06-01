<template>
  <div class="work-ticket">
    <el-row :gutter="20">
      <!-- 作业票申请列表 -->
      <el-col :span="24">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <el-radio-group v-model="ticketType" size="small">
              <el-radio-button label="all">全部</el-radio-button>
              <el-radio-button label="fire">动火作业</el-radio-button>
              <el-radio-button label="height">高处作业</el-radio-button>
              <el-radio-button label="confined">有限空间</el-radio-button>
              <el-radio-button label="electric">临时用电</el-radio-button>
            </el-radio-group>
            <el-button-group style="float: right">
              <el-button type="primary" size="small" icon="el-icon-plus"
                >新建作业票</el-button
              >
              <el-button type="success" size="small" icon="el-icon-download"
                >导出统计</el-button
              >
            </el-button-group>
          </div>
          <space-table-page
            :table-data="ticketList"
            :columns="ticketColumns"
            :pagination="{ total: 100 }"
          >
            <template #type="{ row }">
              <el-tag :type="getTicketTagType(row.type)">{{ row.type }}</el-tag>
            </template>
            <template #status="{ row }">
              <el-tag :type="getStatusTagType(row.status)">{{
                row.status
              }}</el-tag>
            </template>
            <template #operation="{ row }">
              <el-button type="text" size="mini" @click="viewDetail(row)"
                >查看</el-button
              >
              <el-button
                v-if="row.status === '待审批'"
                type="text"
                size="mini"
                @click="approve(row)"
                >审批</el-button
              >
              <el-button
                v-if="row.status === '进行中'"
                type="text"
                size="mini"
                @click="updateProgress(row)"
                >更新进度</el-button
              >
            </template>
          </space-table-page>
        </el-card>
      </el-col>
    </el-row>

    <!-- 统计分析 -->
    <el-row style="margin-top: 20px" :gutter="20">
      <!-- 作业票统计 -->
      <el-col :span="12">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>作业票统计</span>
            <el-select
              v-model="statisticsTimeRange"
              size="small"
              style="float: right; width: 120px"
            >
              <el-option label="本月" value="month"></el-option>
              <el-option label="本季度" value="quarter"></el-option>
              <el-option label="本年" value="year"></el-option>
            </el-select>
          </div>
          <div class="statistics-chart">
            <!-- 这里后续接入实际的图表组件 -->
            <div
              style="height: 300px; display: flex; align-items: center; justify-content: center; background: #f5f7fa;"
            >
              作业票统计图表
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 审批分析 -->
      <el-col :span="12">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>审批分析</span>
          </div>
          <div class="approval-analysis">
            <div class="analysis-item">
              <div class="analysis-title">审批通过率</div>
              <div class="analysis-value">85%</div>
              <div class="analysis-trend">
                <span class="trend-label">环比</span>
                <span class="trend-value increase">+5%</span>
              </div>
            </div>
            <div class="analysis-item">
              <div class="analysis-title">平均审批时长</div>
              <div class="analysis-value">4.5h</div>
              <div class="analysis-trend">
                <span class="trend-label">环比</span>
                <span class="trend-value decrease">-0.5h</span>
              </div>
            </div>
            <div class="analysis-item">
              <div class="analysis-title">未通过原因TOP3</div>
              <div class="reason-list">
                <div class="reason-item">
                  <span class="reason-text">安全措施不完善</span>
                  <span class="reason-count">12次</span>
                </div>
                <div class="reason-item">
                  <span class="reason-text">现场条件不符</span>
                  <span class="reason-count">8次</span>
                </div>
                <div class="reason-item">
                  <span class="reason-text">资质不符要求</span>
                  <span class="reason-count">5次</span>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 审批弹窗 -->
    <space-dialog
      :visible.sync="approvalDialogVisible"
      title="作业票审批"
      width="600px"
    >
      <el-form ref="approvalForm" :model="approvalForm" label-width="100px">
        <el-form-item label="审批结果" required>
          <el-radio-group v-model="approvalForm.result">
            <el-radio label="agree">同意</el-radio>
            <el-radio label="reject">驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="审批意见" required>
          <el-input
            v-model="approvalForm.comment"
            type="textarea"
            :rows="4"
            placeholder="请输入审批意见"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="approvalDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApproval">确定</el-button>
      </template>
    </space-dialog>

    <!-- 进度更新弹窗 -->
    <space-dialog
      :visible.sync="progressDialogVisible"
      title="更新作业进度"
      width="500px"
    >
      <el-form ref="progressForm" :model="progressForm" label-width="100px">
        <el-form-item label="完成进度" required>
          <el-slider
            v-model="progressForm.progress"
            :step="10"
            show-stops
          ></el-slider>
        </el-form-item>
        <el-form-item label="进度说明">
          <el-input
            v-model="progressForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入进度说明"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="progressDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitProgress">确定</el-button>
      </template>
    </space-dialog>
  </div>
</template>

<script>
export default {
  name: "WorkTicket",
  data() {
    return {
      ticketType: "all",
      statisticsTimeRange: "month",
      ticketList: [
        {
          id: "1",
          type: "动火作业",
          title: "储罐区管道维修",
          applyTime: "2024-03-25 10:30",
          applicant: "张三",
          department: "设备部",
          status: "待审批",
          progress: 0
        },
        {
          id: "2",
          type: "高处作业",
          title: "装置区设备检修",
          applyTime: "2024-03-25 09:15",
          applicant: "李四",
          department: "生产部",
          status: "进行中",
          progress: 30
        }
      ],
      ticketColumns: [
        { label: "作业类型", prop: "type", slot: true },
        { label: "作业内容", prop: "title" },
        { label: "申请时间", prop: "applyTime" },
        { label: "申请人", prop: "applicant" },
        { label: "所属部门", prop: "department" },
        { label: "状态", prop: "status", slot: true },
        { label: "进度", prop: "progress" },
        { label: "操作", prop: "operation", slot: true }
      ],
      approvalDialogVisible: false,
      approvalForm: {
        result: "agree",
        comment: ""
      },
      progressDialogVisible: false,
      progressForm: {
        progress: 0,
        description: ""
      },
      currentTicket: null
    };
  },
  methods: {
    getTicketTagType(type) {
      const types = {
        动火作业: "danger",
        高处作业: "warning",
        有限空间: "info",
        临时用电: "success"
      };
      return types[type] || "info";
    },
    getStatusTagType(status) {
      const types = {
        待审批: "warning",
        进行中: "primary",
        已完成: "success",
        已驳回: "danger"
      };
      return types[status] || "info";
    },
    viewDetail(row) {
      this.$message.info("查看作业票详情：" + row.title);
    },
    approve(row) {
      this.currentTicket = row;
      this.approvalDialogVisible = true;
    },
    updateProgress(row) {
      this.currentTicket = row;
      this.progressForm.progress = row.progress;
      this.progressDialogVisible = true;
    },
    submitApproval() {
      // 提交审批
      this.$message.success("审批提交成功");
      this.approvalDialogVisible = false;
    },
    submitProgress() {
      // 提交进度
      this.$message.success("进度更新成功");
      this.progressDialogVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
.work-ticket {
  .approval-analysis {
    padding: 20px;

    .analysis-item {
      margin-bottom: 20px;

      &:last-child {
        margin-bottom: 0;
      }

      .analysis-title {
        font-size: 14px;
        color: #606266;
        margin-bottom: 10px;
      }

      .analysis-value {
        font-size: 24px;
        font-weight: bold;
        color: #303133;
        margin-bottom: 5px;
      }

      .analysis-trend {
        font-size: 12px;

        .trend-label {
          color: #909399;
          margin-right: 5px;
        }

        .trend-value {
          &.increase {
            color: #67c23a;
          }

          &.decrease {
            color: #f56c6c;
          }
        }
      }

      .reason-list {
        .reason-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: 5px;
          font-size: 13px;

          .reason-text {
            color: #606266;
          }

          .reason-count {
            color: #909399;
          }
        }
      }
    }
  }
}
</style>
