<template>
  <div class="mobile-dangerous-detail-page">
    <header class="m-app-header">
      <button type="button" class="m-app-header__back" @click="handleGoBack">
        <i class="el-icon-arrow-left" />
      </button>
      <h1 class="m-app-header__title">作业详情</h1>
      <div class="m-app-header__right" />
    </header>

    <template v-if="detailReady">
      <div class="m-detail-summary">
        <h2 class="m-detail-summary__title">{{ detailData.workContent }}</h2>
        <div class="m-detail-summary__meta">
          <span>{{ detailData.ticketNo }}</span>
          <span class="m-detail-summary__type">{{ detailData.workType }}</span>
          <span class="m-detail-summary__level">{{
            detailData.workLevel
          }}</span>
          <span class="m-detail-summary__status" :style="progressStyle">{{
            detailData.workProgress
          }}</span>
        </div>
      </div>

      <div ref="tabBar" class="m-detail-tabs">
        <button
          v-for="tab in detailTabList"
          :key="tab.key"
          type="button"
          class="m-detail-tabs__item"
          :class="{ 'is-active': activeTab === tab.key }"
          @click="handleTabChange(tab.key)"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="m-detail-body">
        <div v-show="activeTab === 'basic'" class="m-tab-panel">
          <div v-for="item in basicFields" :key="item.prop" class="m-info-item">
            <span class="m-info-item__label">{{ item.label }}</span>
            <span class="m-info-item__value">{{
              cpBasicInfo[item.prop] || "—"
            }}</span>
          </div>
          <div
            v-if="detailData.workPersonnel && detailData.workPersonnel.length"
            class="m-sub-section"
          >
            <h4 class="m-sub-section__title">作业人员</h4>
            <div
              v-for="(person, index) in detailData.workPersonnel"
              :key="'p-' + index"
              class="m-mini-card"
            >
              <div class="m-mini-card__row">
                <span>姓名</span><span>{{ person.name }}</span>
              </div>
              <div class="m-mini-card__row">
                <span>岗位</span><span>{{ person.post || "—" }}</span>
              </div>
              <div class="m-mini-card__row">
                <span>部门</span><span>{{ person.dept || "—" }}</span>
              </div>
              <div class="m-mini-card__row">
                <span>单位</span><span>{{ person.unit || "—" }}</span>
              </div>
            </div>
          </div>
          <div
            v-if="
              detailData.specialPersonnel && detailData.specialPersonnel.length
            "
            class="m-sub-section"
          >
            <h4 class="m-sub-section__title">特种作业人员</h4>
            <div
              v-for="(person, index) in detailData.specialPersonnel"
              :key="'s-' + index"
              class="m-mini-card m-mini-card--special"
            >
              <div class="m-mini-card__row">
                <span>姓名</span><span>{{ person.name }}</span>
              </div>
              <div class="m-mini-card__row">
                <span>证书</span><span>{{ person.certName || "—" }}</span>
              </div>
              <div class="m-mini-card__row">
                <span>证书编号</span><span>{{ person.certNo || "—" }}</span>
              </div>
            </div>
          </div>
        </div>

        <div v-show="activeTab === 'risk'" class="m-tab-panel">
          <div v-for="item in riskFields" :key="item.prop" class="m-info-item">
            <span class="m-info-item__label">{{ item.label }}</span>
            <span class="m-info-item__value">{{
              cpRiskInfo[item.prop] || "—"
            }}</span>
          </div>
          <div
            v-if="
              detailData.riskAssessment &&
                detailData.riskAssessment.gasDetectionRequired
            "
            class="m-sub-section"
          >
            <h4 class="m-sub-section__title">
              气体检测（{{ detailData.riskAssessment.gasFrequency || "—" }}）
            </h4>
            <template
              v-if="
                detailData.riskAssessment.gasList &&
                  detailData.riskAssessment.gasList.length
              "
            >
              <div
                v-for="(row, idx) in detailData.riskAssessment.gasList"
                :key="idx"
                class="m-record-card"
              >
                <div class="m-record-card__row">
                  <span class="m-record-card__label">检测仪</span
                  ><span>{{ row.detectorName }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">检测时间</span
                  ><span>{{ row.detectTime }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">分析项目</span
                  ><span>{{ row.analysisItem }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">检测结果</span
                  ><span>{{ row.result }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">判定</span
                  ><span>{{ row.judgment }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">签字</span
                  ><span>{{ row.signName }}</span>
                </div>
              </div>
            </template>
            <div v-else class="m-tab-empty">暂无气体检测记录</div>
          </div>
        </div>

        <div v-show="activeTab === 'measure'" class="m-tab-panel">
          <template
            v-if="
              detailData.safetyMeasureList &&
                detailData.safetyMeasureList.length
            "
          >
            <div
              v-for="(row, idx) in detailData.safetyMeasureList"
              :key="idx"
              class="m-record-card"
            >
              <div class="m-record-card__row m-record-card__row--block">
                <span class="m-record-card__label">措施内容</span
                ><span>{{ row.content }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">现场照片</span
                ><span>{{ (row.sitePhotos || []).join("、") || "—" }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">确认人</span
                ><span>{{ row.confirmer }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">确认时间</span
                ><span>{{ row.confirmTime }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">确认结果</span
                ><span>{{ row.confirmResult }}</span>
              </div>
            </div>
          </template>
          <div v-else class="m-tab-empty">暂无安全措施确认记录</div>
        </div>

        <div v-show="activeTab === 'briefing'" class="m-tab-panel">
          <div
            v-for="item in briefingFields"
            :key="item.prop"
            class="m-info-item"
          >
            <span class="m-info-item__label">{{ item.label }}</span>
            <span class="m-info-item__value">{{
              cpBriefingInfo[item.prop] || "—"
            }}</span>
          </div>
          <div class="m-sub-section">
            <h4 class="m-sub-section__title">接受交底人签字</h4>
            <template
              v-if="
                detailData.briefing.recipients &&
                  detailData.briefing.recipients.length
              "
            >
              <div
                v-for="(r, idx) in detailData.briefing.recipients"
                :key="idx"
                class="m-mini-card"
              >
                <div class="m-mini-card__row">
                  <span>姓名</span><span>{{ r.name }}</span>
                </div>
                <div class="m-mini-card__row">
                  <span>签字时间</span><span>{{ r.signTime || "—" }}</span>
                </div>
              </div>
            </template>
            <div v-else class="m-tab-empty">暂无接受交底签字</div>
          </div>
        </div>

        <div v-show="activeTab === 'approval'" class="m-tab-panel">
          <template
            v-if="detailData.approvalList && detailData.approvalList.length"
          >
            <div
              v-for="(row, idx) in detailData.approvalList"
              :key="idx"
              class="m-record-card"
            >
              <div class="m-record-card__row">
                <span class="m-record-card__label">审批节点</span
                ><span>{{ row.nodeName }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">审批人</span
                ><span>{{ row.approver }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">审批意见</span
                ><span>{{ row.opinion || "—" }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">现场照片</span
                ><span>{{ (row.sitePhotos || []).join("、") || "—" }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">电子签名</span
                ><span>{{ row.signed ? "已签" : "待签" }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">签字时间</span
                ><span>{{ row.signTime || "—" }}</span>
              </div>
            </div>
          </template>
          <div v-else class="m-tab-empty">暂无审批记录</div>
        </div>

        <div v-show="activeTab === 'monitoring'" class="m-tab-panel">
          <template
            v-if="detailData.monitoringList && detailData.monitoringList.length"
          >
            <div
              v-for="(row, idx) in detailData.monitoringList"
              :key="idx"
              class="m-record-card"
            >
              <div class="m-record-card__row">
                <span class="m-record-card__label">设备名称</span
                ><span>{{ row.deviceName }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">位置</span
                ><span>{{ row.location }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">监测状态</span
                ><span>{{ row.monitorStatus }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">事件描述</span
                ><span>{{ row.eventDesc }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">处置状态</span
                ><span>{{ row.disposeStatus }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">接收时间</span
                ><span>{{ row.receiveTime }}</span>
              </div>
            </div>
          </template>
          <div v-else class="m-tab-empty">暂无监测记录</div>
        </div>

        <div v-show="activeTab === 'hazard'" class="m-tab-panel">
          <template
            v-if="detailData.hazardList && detailData.hazardList.length"
          >
            <div
              v-for="(row, idx) in detailData.hazardList"
              :key="idx"
              class="m-record-card"
            >
              <div class="m-record-card__row">
                <span class="m-record-card__label">隐患位置</span
                ><span>{{ row.location }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">隐患描述</span
                ><span>{{ row.description }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">隐患类别</span
                ><span>{{ row.category }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">隐患等级</span
                ><span>{{ row.level }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">整改状态</span
                ><span>{{ row.rectStatus }}</span>
              </div>
              <div class="m-record-card__row">
                <span class="m-record-card__label">上报时间</span
                ><span>{{ row.reportTime }}</span>
              </div>
            </div>
          </template>
          <div v-else class="m-tab-empty">暂无隐患记录</div>
        </div>

        <div v-show="activeTab === 'acceptance'" class="m-tab-panel">
          <div
            v-for="item in acceptanceFields"
            :key="item.prop"
            class="m-info-item"
          >
            <span class="m-info-item__label">{{ item.label }}</span>
            <span class="m-info-item__value">{{
              cpAcceptanceInfo[item.prop] || "—"
            }}</span>
          </div>
          <div class="m-sub-section">
            <h4 class="m-sub-section__title">验收审批</h4>
            <template
              v-if="
                detailData.acceptance.approvalList &&
                  detailData.acceptance.approvalList.length
              "
            >
              <div
                v-for="(row, idx) in detailData.acceptance.approvalList"
                :key="idx"
                class="m-record-card"
              >
                <div class="m-record-card__row">
                  <span class="m-record-card__label">审批节点</span
                  ><span>{{ row.nodeName }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">审批人</span
                  ><span>{{ row.approver }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">审批意见</span
                  ><span>{{ row.opinion || "—" }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">现场照片</span
                  ><span>{{ (row.sitePhotos || []).join("、") || "—" }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">电子签名</span
                  ><span>{{ row.signed ? "已签" : "—" }}</span>
                </div>
                <div class="m-record-card__row">
                  <span class="m-record-card__label">签字时间</span
                  ><span>{{ row.signTime || "—" }}</span>
                </div>
              </div>
            </template>
            <div v-else class="m-tab-empty">暂无验收审批记录</div>
          </div>
        </div>
      </div>

      <footer class="m-app-footer m-app-footer--double">
        <button
          type="button"
          class="m-app-footer__btn m-app-footer__btn--outline"
          @click="handleViewTicket"
        >
          电子作业票
        </button>
        <button
          v-if="detailData.monitorEnabled"
          type="button"
          class="m-app-footer__btn"
          @click="handleMonitor"
        >
          实时监控
        </button>
      </footer>
    </template>

    <div v-else class="m-empty-page">
      <p>未找到作业票信息</p>
      <button type="button" class="m-empty-page__btn" @click="handleGoBack">
        返回
      </button>
    </div>
  </div>
</template>

<script>
import {
  getWorkById,
  getWorkProgressStyle
} from "./mock/dangerous-work-mobile-mock";

export default {
  name: "PhEhsMobileDangerousDetail",
  data() {
    return {
      detailReady: false,
      detailData: null,
      activeTab: "basic",
      detailTabList: [
        { key: "basic", label: "基本信息" },
        { key: "risk", label: "风险评估" },
        { key: "measure", label: "安全措施" },
        { key: "briefing", label: "安全交底" },
        { key: "approval", label: "作业审批" },
        { key: "monitoring", label: "过程监测" },
        { key: "hazard", label: "隐患清单" },
        { key: "acceptance", label: "作业验收" }
      ],
      basicFields: [
        { label: "作业类型", prop: "workType" },
        { label: "作业等级", prop: "workLevel" },
        { label: "作业进度", prop: "workProgress" },
        { label: "作业内容", prop: "workContent" },
        { label: "作业方式", prop: "workMethod" },
        { label: "作业方案", prop: "workPlan" },
        { label: "计划开始", prop: "planStartTime" },
        { label: "计划结束", prop: "planEndTime" },
        { label: "关联作业票", prop: "linkedTicketsText" },
        { label: "申请人", prop: "applicant" },
        { label: "申请单位", prop: "applyUnit" },
        { label: "申请时间", prop: "applyTime" },
        { label: "作业单位", prop: "workUnit" },
        { label: "负责人", prop: "chargePerson" },
        { label: "作业所在单位", prop: "workBelongUnit" },
        { label: "安全交底人", prop: "safetyBriefingPerson" },
        { label: "监护人", prop: "supervisor" },
        { label: "作业地点及部位", prop: "workLocationDetail" },
        { label: "抄送成员", prop: "copyToMembers" }
      ],
      riskFields: [
        { label: "辨识结果", prop: "result" },
        { label: "备注说明", prop: "remark" }
      ],
      briefingFields: [
        { label: "交底人", prop: "briefingPerson" },
        { label: "交底签字时间", prop: "briefingSignTime" }
      ],
      acceptanceFields: [
        { label: "实际开始", prop: "actualStartTime" },
        { label: "实际结束", prop: "actualEndTime" },
        { label: "完工确认标准", prop: "endCriteria" },
        { label: "视频记录", prop: "videoText" },
        { label: "完工照片", prop: "photoText" },
        { label: "提交人签字", prop: "submitSign" },
        { label: "提交日期", prop: "submitDate" }
      ]
    };
  },
  computed: {
    progressStyle() {
      return getWorkProgressStyle(this.detailData?.workProgress);
    },
    cpBasicInfo() {
      const d = this.detailData || {};
      return {
        ...d,
        linkedTicketsText: (d.linkedTickets || []).join("、") || "—"
      };
    },
    cpRiskInfo() {
      const r = this.detailData?.riskAssessment || {};
      return { result: r.result || "—", remark: r.remark || "—" };
    },
    cpBriefingInfo() {
      const b = this.detailData?.briefing || {};
      return {
        briefingPerson: b.briefingPerson || "—",
        briefingSignTime: b.briefingSignTime || "—"
      };
    },
    cpAcceptanceInfo() {
      const a = this.detailData?.acceptance || {};
      return {
        actualStartTime: a.actualStartTime || "—",
        actualEndTime: a.actualEndTime || "—",
        endCriteria: a.endCriteria || "—",
        videoText: (a.videoRecords || []).join("、") || "—",
        photoText: (a.completionPhotos || []).join("、") || "—",
        submitSign: a.submitSign || "—",
        submitDate: a.submitDate || "—"
      };
    }
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 初始化详情页
     */
    initPage() {
      const data = getWorkById(this.$route.params.id);
      if (!data) {
        this.$message.error("未找到作业票");
        return;
      }
      this.detailData = data;
      if (this.$route.query.tab) {
        this.activeTab = this.$route.query.tab;
      }
      this.detailReady = true;
    },
    /**
     * 切换详情 Tab
     * @param {string} key - Tab key
     */
    handleTabChange(key) {
      this.activeTab = key;
      this.$nextTick(() => {
        const tabBar = this.$refs.tabBar;
        if (!tabBar) {
          return;
        }
        const activeEl = tabBar.querySelector(".m-detail-tabs__item.is-active");
        if (activeEl && typeof activeEl.scrollIntoView === "function") {
          activeEl.scrollIntoView({
            behavior: "smooth",
            inline: "center",
            block: "nearest"
          });
        }
      });
    },
    /**
     * 查看电子作业票
     */
    handleViewTicket() {
      this.$router.push({
        name: "PingHuEhsMobileDangerousTicket",
        params: { id: this.detailData.id }
      });
    },
    /**
     * 查看监控
     */
    handleMonitor() {
      this.$message.info(`查看监控：${this.detailData.ticketNo}（mock）`);
    },
    /**
     * 返回列表
     */
    handleGoBack() {
      this.$router.push({ name: "PingHuEhsMobileDangerousWork" });
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile-dangerous-detail-page {
  max-width: 414px;
  min-height: 100vh;
  margin: 0 auto;
  background: #f0f2f5;
  padding-bottom: 80px;
}

.m-app-header {
  position: sticky;
  top: 0;
  z-index: 101;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  background: #409eff;
  color: #fff;

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;

    i {
      font-size: 20px;
    }
  }

  &__title {
    flex: 1;
    margin: 0;
    padding: 0 40px;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    line-height: 44px;
  }

  &__right {
    width: 40px;
  }
}

.m-detail-summary {
  padding: 14px 16px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;

  &__title {
    margin: 0 0 8px;
    font-size: 17px;
    font-weight: 600;
    color: #303133;
    line-height: 1.4;
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #909399;
  }

  &__type {
    padding: 2px 8px;
    color: #e6a23c;
    background: #fdf6ec;
    border: 1px solid #f5dab1;
    border-radius: 2px;
  }

  &__level {
    padding: 2px 8px;
    color: #409eff;
    background: #ecf5ff;
    border: 1px solid #b3d8ff;
    border-radius: 2px;
  }

  &__status {
    padding: 2px 8px;
    border-radius: 2px;
    border: 1px solid;
  }
}

.m-detail-tabs {
  position: sticky;
  top: 44px;
  z-index: 100;
  display: flex;
  overflow-x: auto;
  padding: 0 8px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }

  &__item {
    flex-shrink: 0;
    height: 44px;
    padding: 0 10px;
    border: none;
    background: transparent;
    font-size: 13px;
    color: #606266;
    cursor: pointer;
    position: relative;
    white-space: nowrap;

    &.is-active {
      color: #409eff;
      font-weight: 600;

      &::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: 0;
        width: 24px;
        height: 3px;
        margin-left: -12px;
        background: #409eff;
        border-radius: 2px;
      }
    }
  }
}

.m-detail-body {
  padding: 12px;
}

.m-info-item {
  display: flex;
  padding: 12px 14px;
  margin-bottom: 8px;
  background: #fff;
  border-radius: 8px;
  font-size: 13px;
  line-height: 1.5;

  &__label {
    flex-shrink: 0;
    width: 100px;
    color: #909399;
  }

  &__value {
    flex: 1;
    color: #303133;
    word-break: break-all;
  }
}

.m-sub-section {
  margin-top: 4px;

  &__title {
    margin: 8px 0;
    padding-left: 4px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }
}

.m-mini-card {
  margin-bottom: 8px;
  padding: 10px 14px;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #ebeef5;

  &--special {
    border-color: #f5dab1;
    background: #fdf6ec;
  }

  &__row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 6px;
    font-size: 13px;
    color: #606266;

    &:last-child {
      margin-bottom: 0;
    }

    span:first-child {
      color: #909399;
    }
  }
}

.m-record-card {
  margin-bottom: 10px;
  padding: 12px 14px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);

  &__row {
    display: flex;
    margin-bottom: 8px;
    font-size: 13px;
    line-height: 1.5;

    &--block {
      flex-direction: column;

      span:last-child {
        margin-top: 4px;
      }
    }

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__label {
    flex-shrink: 0;
    width: 72px;
    color: #909399;
  }
}

.m-tab-empty {
  padding: 40px 16px;
  text-align: center;
  font-size: 14px;
  color: #c0c4cc;
}

.m-app-footer {
  position: fixed;
  bottom: 0;
  left: 50%;
  z-index: 1001;
  width: 100%;
  max-width: 414px;
  padding: 12px 16px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  transform: translateX(-50%);

  &--double {
    display: flex;
    gap: 12px;
  }

  &__btn {
    flex: 1;
    height: 44px;
    border: none;
    border-radius: 22px;
    background: #409eff;
    color: #fff;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;

    &--outline {
      background: #fff;
      color: #409eff;
      border: 1px solid #409eff;
    }
  }
}

.m-empty-page {
  padding: 80px 16px;
  text-align: center;

  p {
    margin: 0 0 16px;
    color: #909399;
  }

  &__btn {
    padding: 8px 24px;
    border: 1px solid #409eff;
    border-radius: 20px;
    background: #fff;
    color: #409eff;
    cursor: pointer;
  }
}

@media (min-width: 769px) {
  .mobile-dangerous-detail-page {
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  }
}
</style>
