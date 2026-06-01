<template>
  <page-card
    v-if="detailReady"
    :title="cpPageTitle"
    border
    :go-back="handleGoBack"
    class="scattered-detail-page"
  >
    <template #header>
      <el-button size="small" @click="handleViewTicket">电子作业票</el-button>
      <el-button
        v-if="detailData.monitorEnabled"
        size="small"
        plain
        @click="handleMonitor"
        >实时/回放监控</el-button
      >
    </template>

    <div class="m-detail-head">
      <h2>{{ detailData.workContent }}</h2>
      <div class="m-detail-head__meta">
        <span>{{ detailData.ticketNo }}</span>
        <el-tag size="mini" type="success" effect="plain">{{
          detailData.workType
        }}</el-tag>
        <el-tag size="mini" effect="plain">{{ detailData.workLevel }}</el-tag>
        <span class="u-status-tag" :style="progressStyle">{{
          detailData.workProgress
        }}</span>
      </div>
    </div>

    <el-tabs v-model="activeTab">
      <el-tab-pane label="作业基本信息" name="basic">
        <detail-table
          title="基本信息"
          label-width="140px"
          :data="basicInfo"
          :props="basicProps"
        />
        <div class="m-sub-block">
          <div class="m-sub-block__title">作业人员</div>
          <el-table :data="detailData.workPersonnel" border size="small" stripe>
            <el-table-column type="index" width="55" align="center" />
            <el-table-column prop="name" label="姓名" width="90" />
            <el-table-column prop="post" label="岗位" width="90" />
            <el-table-column prop="dept" label="部门" min-width="100" />
            <el-table-column prop="unit" label="单位" min-width="120" />
          </el-table>
        </div>
        <div class="m-sub-block">
          <div class="m-sub-block__title">特种作业人员</div>
          <el-table
            :data="detailData.specialPersonnel"
            border
            size="small"
            stripe
          >
            <el-table-column type="index" width="55" align="center" />
            <el-table-column prop="name" label="姓名" width="80" />
            <el-table-column prop="post" label="岗位" width="80" />
            <el-table-column prop="dept" label="部门" width="100" />
            <el-table-column prop="unit" label="单位" width="110" />
            <el-table-column
              prop="certName"
              label="证书名称"
              min-width="160"
              show-overflow-tooltip
            />
            <el-table-column prop="certNo" label="证书编号" min-width="130" />
          </el-table>
          <el-empty
            v-if="!detailData.specialPersonnel.length"
            description="无特种作业人员"
            :image-size="50"
          />
        </div>
      </el-tab-pane>

      <el-tab-pane label="风险评估" name="risk">
        <detail-table
          title="风险辨识"
          label-width="140px"
          :data="riskInfo"
          :props="riskProps"
        />
        <div
          v-if="detailData.riskAssessment.gasDetectionRequired"
          class="m-sub-block"
        >
          <div class="m-sub-block__title">
            气体检测（{{ detailData.riskAssessment.gasFrequency }}）
          </div>
          <el-table
            :data="detailData.riskAssessment.gasList"
            border
            size="small"
            stripe
          >
            <el-table-column
              prop="detectorName"
              label="检测仪"
              min-width="140"
            />
            <el-table-column prop="detectTime" label="检测时间" width="150" />
            <el-table-column
              prop="analysisItem"
              label="分析项目"
              min-width="120"
            />
            <el-table-column
              prop="analysisPart"
              label="分析部位"
              min-width="120"
            />
            <el-table-column
              prop="result"
              label="检测结果"
              min-width="140"
              show-overflow-tooltip
            />
            <el-table-column
              prop="standard"
              label="合格标准"
              min-width="140"
              show-overflow-tooltip
            />
            <el-table-column
              prop="judgment"
              label="判定"
              width="70"
              align="center"
            />
            <el-table-column prop="signName" label="签字" width="80" />
          </el-table>
          <el-empty
            v-if="!detailData.riskAssessment.gasList.length"
            description="暂无气体检测记录"
            :image-size="50"
          />
        </div>
      </el-tab-pane>

      <el-tab-pane label="安全措施" name="measure">
        <el-table
          :data="detailData.safetyMeasureList"
          border
          size="small"
          stripe
        >
          <el-table-column type="index" width="55" align="center" />
          <el-table-column
            prop="content"
            label="安全措施内容"
            min-width="220"
          />
          <el-table-column label="现场照片" width="120">
            <template slot-scope="s">{{
              (s.row.sitePhotos || []).join("、") || "—"
            }}</template>
          </el-table-column>
          <el-table-column prop="confirmer" label="确认人" width="90" />
          <el-table-column prop="confirmTime" label="确认时间" width="150" />
          <el-table-column
            prop="confirmResult"
            label="确认结果"
            width="90"
            align="center"
          />
        </el-table>
      </el-tab-pane>

      <el-tab-pane label="安全交底" name="briefing">
        <detail-table
          title="交底信息"
          label-width="140px"
          :data="briefingInfo"
          :props="briefingProps"
        />
        <div class="m-sub-block">
          <div class="m-sub-block__title">接受交底人签字</div>
          <el-table :data="detailData.briefing.recipients" border size="small">
            <el-table-column type="index" width="55" align="center" />
            <el-table-column prop="name" label="姓名" />
            <el-table-column prop="signTime" label="签字时间" min-width="160" />
          </el-table>
        </div>
      </el-tab-pane>

      <el-tab-pane label="作业审批" name="approval">
        <el-table :data="detailData.approvalList" border size="small" stripe>
          <el-table-column prop="nodeName" label="审批节点" min-width="140" />
          <el-table-column prop="approver" label="审批人" width="100" />
          <el-table-column
            prop="opinion"
            label="审批意见"
            min-width="180"
            show-overflow-tooltip
          />
          <el-table-column label="现场照片" width="110">
            <template slot-scope="s">{{
              (s.row.sitePhotos || []).join("、") || "—"
            }}</template>
          </el-table-column>
          <el-table-column label="电子签名" width="90" align="center">
            <template slot-scope="s"
              ><el-tag v-if="s.row.signed" size="mini" type="success"
                >已签</el-tag
              ><span v-else>待签</span></template
            >
          </el-table-column>
          <el-table-column prop="signTime" label="签字时间" min-width="150" />
        </el-table>
        <el-empty
          v-if="!detailData.approvalList.length"
          description="暂无审批记录"
          :image-size="60"
        />
      </el-tab-pane>

      <el-tab-pane label="过程监测" name="monitoring">
        <el-table :data="detailData.monitoringList" border size="small" stripe>
          <el-table-column prop="deviceName" label="设备名称" min-width="150" />
          <el-table-column prop="location" label="位置" min-width="120" />
          <el-table-column
            prop="monitorStatus"
            label="监测状态"
            width="100"
            align="center"
          />
          <el-table-column prop="eventDesc" label="事件描述" min-width="140" />
          <el-table-column prop="disposeStatus" label="处置状态" width="100" />
          <el-table-column
            prop="receiveTime"
            label="接收时间"
            min-width="150"
          />
        </el-table>
        <el-empty
          v-if="!detailData.monitoringList.length"
          description="暂无监测数据"
          :image-size="60"
        />
      </el-tab-pane>

      <el-tab-pane label="过程隐患" name="hazard">
        <el-table :data="detailData.hazardList" border size="small" stripe>
          <el-table-column prop="location" label="隐患位置" min-width="120" />
          <el-table-column
            prop="description"
            label="隐患描述"
            min-width="180"
          />
          <el-table-column prop="category" label="隐患类别" width="100" />
          <el-table-column
            prop="level"
            label="隐患等级"
            width="90"
            align="center"
          />
          <el-table-column prop="rectStatus" label="整改状态" width="100" />
          <el-table-column prop="reportTime" label="上报时间" min-width="150" />
        </el-table>
        <el-empty
          v-if="!detailData.hazardList.length"
          description="暂无过程隐患"
          :image-size="60"
        />
      </el-tab-pane>

      <el-tab-pane label="作业验收" name="acceptance">
        <detail-table
          title="验收提交"
          label-width="140px"
          :data="acceptanceInfo"
          :props="acceptanceProps"
        />
        <div class="m-sub-block">
          <div class="m-sub-block__title">验收审批</div>
          <el-table
            :data="detailData.acceptance.approvalList"
            border
            size="small"
            stripe
          >
            <el-table-column prop="nodeName" label="节点" min-width="120" />
            <el-table-column prop="approver" label="审批人" width="100" />
            <el-table-column
              prop="opinion"
              label="意见"
              min-width="160"
              show-overflow-tooltip
            />
            <el-table-column prop="signTime" label="签字时间" min-width="150" />
          </el-table>
        </div>
      </el-tab-pane>

      <el-tab-pane label="监护记录" name="supervision">
        <detail-table
          title="监护信息"
          label-width="140px"
          :data="detailData.supervision"
          :props="supervisionProps"
        />
        <div class="m-sub-block">
          <div class="m-sub-block__title">特种作业人员（含证书）</div>
          <el-table :data="detailData.specialPersonnel" border size="small">
            <el-table-column prop="name" label="姓名" width="80" />
            <el-table-column prop="unit" label="单位" min-width="120" />
            <el-table-column prop="certName" label="证书名称" min-width="160" />
            <el-table-column prop="certNo" label="证书编号" min-width="130" />
          </el-table>
        </div>
        <div class="m-actions">
          <el-button type="primary" plain size="small" @click="handleGenReport"
            >生成监护报告</el-button
          >
          <el-button size="small" @click="handleDownloadSupervision"
            >下载监护记录</el-button
          >
        </div>
      </el-tab-pane>
    </el-tabs>
  </page-card>
</template>

<script>
import {
  getWorkById,
  getWorkProgressStyle
} from "./mock/scattered-small-work-mock";

export default {
  name: "PhEhsWorkScatteredSmallDetail",
  data() {
    return {
      detailReady: false,
      detailData: null,
      activeTab: "basic",
      basicProps: [
        { label: "作业类型", prop: "workType", span: 8 },
        { label: "作业等级", prop: "workLevel", span: 8 },
        { label: "作业进度", prop: "workProgress", span: 8 },
        { label: "作业内容", prop: "workContent", span: 24 },
        { label: "作业方式", prop: "workMethod", span: 24 },
        { label: "作业方案", prop: "workPlan", span: 24 },
        { label: "计划开始", prop: "planStartTime", span: 12 },
        { label: "计划结束", prop: "planEndTime", span: 12 },
        { label: "关联作业票", prop: "linkedTicketsText", span: 24 },
        { label: "申请人", prop: "applicant", span: 8 },
        { label: "申请单位", prop: "applyUnit", span: 8 },
        { label: "申请时间", prop: "applyTime", span: 8 },
        { label: "作业单位", prop: "workUnit", span: 8 },
        { label: "负责人", prop: "chargePerson", span: 8 },
        { label: "作业所在单位", prop: "workBelongUnit", span: 8 },
        { label: "安全交底人", prop: "safetyBriefingPerson", span: 8 },
        { label: "监护人", prop: "supervisor", span: 8 },
        { label: "作业地点及部位", prop: "workLocationDetail", span: 8 },
        { label: "抄送成员", prop: "copyToMembers", span: 24 }
      ],
      riskProps: [
        { label: "辨识结果", prop: "result", span: 24 },
        { label: "备注说明", prop: "remark", span: 24 }
      ],
      briefingProps: [
        { label: "交底人", prop: "briefingPerson", span: 8 },
        { label: "交底签字时间", prop: "briefingSignTime", span: 8 }
      ],
      acceptanceProps: [
        { label: "实际开始", prop: "actualStartTime", span: 12 },
        { label: "实际结束", prop: "actualEndTime", span: 12 },
        { label: "完工确认标准", prop: "endCriteria", span: 24 },
        { label: "提交人签字", prop: "submitSign", span: 8 },
        { label: "提交日期", prop: "submitDate", span: 8 }
      ],
      supervisionProps: [
        { label: "单位名称", prop: "unitName", span: 12 },
        { label: "作业内容", prop: "workContent", span: 12 },
        { label: "作业地点", prop: "location", span: 12 },
        { label: "监护人", prop: "supervisor", span: 8 },
        { label: "负责人", prop: "chargePerson", span: 8 },
        { label: "作业人员", prop: "personnelSummary", span: 24 }
      ]
    };
  },
  computed: {
    cpPageTitle() {
      return this.detailData
        ? `作业详情 - ${this.detailData.ticketNo}`
        : "作业详情";
    },
    progressStyle() {
      return getWorkProgressStyle(this.detailData?.workProgress);
    },
    basicInfo() {
      const d = this.detailData || {};
      return {
        ...d,
        linkedTicketsText: (d.linkedTickets || []).join("、") || "—"
      };
    },
    riskInfo() {
      const r = this.detailData?.riskAssessment || {};
      return { result: r.result || "—", remark: r.remark || "—" };
    },
    briefingInfo() {
      const b = this.detailData?.briefing || {};
      return {
        briefingPerson: b.briefingPerson || "—",
        briefingSignTime: b.briefingSignTime || "—"
      };
    },
    acceptanceInfo() {
      const a = this.detailData?.acceptance || {};
      return {
        actualStartTime: a.actualStartTime || "—",
        actualEndTime: a.actualEndTime || "—",
        endCriteria: a.endCriteria || "—",
        submitSign: a.submitSign || "—",
        submitDate: a.submitDate || "—"
      };
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    initPage() {
      const data = getWorkById(this.$route.params.id);
      if (!data) {
        this.$message.error("未找到作业票");
        this.handleGoBack();
        return;
      }
      this.detailData = data;
      if (this.$route.query.tab) this.activeTab = this.$route.query.tab;
      this.detailReady = true;
    },
    handleViewTicket() {
      this.$router.push({
        name: "PingHuEhsWorkScatteredSmallTicket",
        params: { id: this.detailData.id }
      });
    },
    handleMonitor() {
      this.$message.info(`查看监控：${this.detailData.ticketNo}（mock）`);
    },
    handleGenReport() {
      this.$message.success("监护报告已生成（mock）");
    },
    handleDownloadSupervision() {
      this.$message.success("监护记录下载成功（mock）");
    },
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsWorkScatteredSmallWork" });
    }
  }
};
</script>

<style lang="scss" scoped>
.scattered-detail-page {
  .m-detail-head {
    margin-bottom: 16px;
    h2 {
      margin: 0 0 8px;
      font-size: 17px;
    }
    &__meta {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: #909399;
    }
  }
  .u-status-tag {
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 2px;
    border: 1px solid;
  }
  .m-sub-block {
    margin-top: 16px;
    &__title {
      margin-bottom: 10px;
      font-weight: 600;
    }
  }
  .m-actions {
    margin-top: 16px;
  }
}
</style>
