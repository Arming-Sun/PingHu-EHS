<template>
  <page-card
    :title="$route.meta.title"
    border
    :go-back="handleGoBack"
    class="tenant-project-detail-page"
  >
    <template v-if="detailData">
      <div class="g-detail-layout">
        <!-- 主内容区 -->

        <div ref="mainScroll" class="g-detail-main" @scroll="handleMainScroll">
          <!-- 企业头部 -->

          <div class="m-company-header">
            <div class="m-company-header__icon">
              <i class="el-icon-office-building" />
            </div>

            <div class="m-company-header__info">
              <h2 class="m-company-header__name">
                {{ detailData.customerName }}

                <span class="m-company-header__code"
                  >（{{ detailData.creditCode }}）</span
                >
              </h2>

              <div class="m-company-header__tags">
                <el-tag size="small" effect="plain">{{
                  detailData.tenantType
                }}</el-tag>

                <el-tag size="small" type="info" effect="plain">{{
                  detailData.resourceType
                }}</el-tag>

                <el-tag
                  size="small"
                  :type="
                    detailData.customerNature === '企业客户' ? '' : 'warning'
                  "
                  effect="plain"
                >
                  {{ detailData.customerNature }}
                </el-tag>
              </div>
            </div>
          </div>

          <!-- 基本信息 -->

          <section :id="sectionIds.basicInfo" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">基础信息</span>

              <span class="m-section-card__extra"
                >更新时间：{{ detailData.updateTime }}</span
              >
            </div>

            <div class="m-section-card__body">
              <el-row :gutter="16" class="m-field-grid">
                <el-col
                  v-for="field in basicInfoFields"
                  :key="field.prop"
                  :span="field.span || 8"
                >
                  <div class="m-field-item">
                    <span class="m-field-item__label">{{ field.label }}</span>

                    <div class="m-field-item__value">
                      {{ detailData[field.prop] || "—" }}
                    </div>
                  </div>
                </el-col>
              </el-row>

              <div class="m-field-item m-field-item--full">
                <span class="m-field-item__label">租户简介</span>

                <div class="m-field-item__value m-field-item__value--textarea">
                  {{ detailData.tenantProfile }}
                </div>
              </div>

              <div class="m-field-item m-field-item--full">
                <span class="m-field-item__label">经营范围</span>

                <div class="m-field-item__value m-field-item__value--textarea">
                  {{ detailData.businessScope }}
                </div>
              </div>
            </div>
          </section>

          <!-- 营业执照 -->

          <section :id="sectionIds.businessLicense" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">营业执照</span>
            </div>

            <div class="m-section-card__body">
              <div v-if="detailData.hasBusinessLicense" class="m-image-preview">
                <div class="m-image-preview__placeholder">
                  <i class="el-icon-document" />

                  <p>营业执照扫描件</p>

                  <el-button
                    type="text"
                    size="small"
                    @click="handlePreviewImage('营业执照')"
                  >
                    查看大图
                  </el-button>
                </div>
              </div>

              <div v-else class="m-empty-block">
                <i class="el-icon-picture-outline" />

                <p>暂无营业执照</p>
              </div>
            </div>
          </section>

          <!-- 租户平面图 -->

          <section :id="sectionIds.floorPlan" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">租户平面图</span>
            </div>

            <div class="m-section-card__body">
              <div
                v-if="detailData.hasFloorPlan"
                class="m-image-preview m-image-preview--wide"
              >
                <div class="m-image-preview__placeholder">
                  <i class="el-icon-map-location" />

                  <p>租户平面布置图</p>

                  <el-button
                    type="text"
                    size="small"
                    @click="handlePreviewImage('租户平面图')"
                  >
                    查看大图
                  </el-button>
                </div>
              </div>

              <div v-else class="m-empty-block">
                <i class="el-icon-picture-outline" />

                <p>暂无租户平面图</p>
              </div>
            </div>
          </section>

          <!-- 安全机构 -->

          <section :id="sectionIds.safetyOrg" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">安全机构</span>
            </div>

            <div class="m-section-card__body">
              <detail-table
                :data="safetyOrgData"
                :props="safetyOrgProps"
                label-width="120px"
              />
            </div>
          </section>

          <!-- 安全负责人 -->

          <section :id="sectionIds.safetyPerson" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">安全负责人</span>
            </div>

            <div class="m-section-card__body">
              <detail-table
                :data="safetyPersonData"
                :props="safetyPersonProps"
                label-width="120px"
              />
            </div>
          </section>

          <!-- 安全生产责任书 -->

          <section :id="sectionIds.responsibilityDoc" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">安全生产责任书</span>
            </div>

            <div class="m-section-card__body">
              <div
                v-if="detailData.responsibilityFiles.length"
                class="m-attach-list"
              >
                <div
                  v-for="file in detailData.responsibilityFiles"
                  :key="file.id"
                  class="m-attach-item"
                >
                  <i class="el-icon-document m-attach-item__icon" />

                  <div class="m-attach-item__info">
                    <span class="m-attach-item__name">{{ file.name }}</span>

                    <span class="m-attach-item__meta"
                      >{{ file.size }} · {{ file.uploadTime }}</span
                    >
                  </div>

                  <el-button
                    type="text"
                    size="small"
                    @click="handlePreviewFile(file)"
                    >预览</el-button
                  >

                  <el-button
                    type="text"
                    size="small"
                    @click="handleDownloadFile(file)"
                    >下载</el-button
                  >
                </div>
              </div>

              <div v-else class="m-empty-block">
                <i class="el-icon-folder-opened" />

                <p>暂无附件</p>
              </div>
            </div>
          </section>

          <!-- 标准化制度 -->

          <section :id="sectionIds.standardSystem" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">标准化制度</span>
            </div>

            <div class="m-section-card__body">
              <div v-if="detailData.standardFiles.length" class="m-attach-list">
                <div
                  v-for="file in detailData.standardFiles"
                  :key="file.id"
                  class="m-attach-item"
                >
                  <i class="el-icon-document m-attach-item__icon" />

                  <div class="m-attach-item__info">
                    <span class="m-attach-item__name">{{ file.name }}</span>

                    <span class="m-attach-item__meta"
                      >{{ file.size }} · {{ file.uploadTime }}</span
                    >
                  </div>

                  <el-button
                    type="text"
                    size="small"
                    @click="handlePreviewFile(file)"
                    >预览</el-button
                  >

                  <el-button
                    type="text"
                    size="small"
                    @click="handleDownloadFile(file)"
                    >下载</el-button
                  >
                </div>
              </div>

              <div v-else class="m-empty-block">
                <i class="el-icon-folder-opened" />

                <p>暂无附件</p>
              </div>
            </div>
          </section>

          <!-- 特种设备 -->

          <section :id="sectionIds.specialEquipment" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">特种设备</span>

              <span class="m-section-card__count"
                >共 {{ detailData.specialEquipmentList.length }} 条</span
              >
            </div>

            <div class="m-section-card__body">
              <el-table
                v-if="detailData.specialEquipmentList.length"
                :data="detailData.specialEquipmentList"
                border
                stripe
                size="small"
                class="m-data-table"
              >
                <el-table-column
                  type="index"
                  label="序号"
                  width="55"
                  align="center"
                />

                <el-table-column
                  prop="equipName"
                  label="设备名称"
                  min-width="140"
                  show-overflow-tooltip
                />

                <el-table-column
                  prop="equipType"
                  label="设备类型"
                  width="110"
                  align="center"
                />

                <el-table-column
                  prop="registerNo"
                  label="登记编号"
                  min-width="120"
                />

                <el-table-column
                  prop="inspectDate"
                  label="最近检验日期"
                  width="120"
                  align="center"
                />

                <el-table-column
                  prop="nextInspectDate"
                  label="下次检验日期"
                  width="120"
                  align="center"
                />

                <el-table-column
                  prop="status"
                  label="状态"
                  width="100"
                  align="center"
                >
                  <template slot-scope="scope">
                    <span
                      :class="[
                        'u-status-tag',
                        getEquipStatusClass(scope.row.status)
                      ]"
                    >
                      {{ scope.row.status }}
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                  label="操作"
                  width="90"
                  align="center"
                  fixed="right"
                >
                  <template slot-scope="scope">
                    <el-button
                      type="text"
                      size="small"
                      @click="handleViewRow('特种设备', scope.row)"
                    >
                      详情
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>

              <div v-else class="m-empty-block">
                <i class="el-icon-box" />

                <p>暂无特种设备记录</p>
              </div>
            </div>
          </section>

          <!-- 隐患台账 -->

          <section :id="sectionIds.hazardLedger" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">隐患台账</span>

              <span class="m-section-card__count"
                >共 {{ detailData.hazardLedgerList.length }} 条</span
              >
            </div>

            <div class="m-section-card__body">
              <el-table
                v-if="detailData.hazardLedgerList.length"
                :data="detailData.hazardLedgerList"
                border
                stripe
                size="small"
                class="m-data-table"
              >
                <el-table-column
                  type="index"
                  label="序号"
                  width="55"
                  align="center"
                />

                <el-table-column
                  prop="hazardDesc"
                  label="隐患描述"
                  min-width="200"
                  show-overflow-tooltip
                />

                <el-table-column
                  prop="hazardLevel"
                  label="隐患等级"
                  width="100"
                  align="center"
                >
                  <template slot-scope="scope">
                    <span
                      :class="[
                        'u-level-tag',
                        scope.row.hazardLevel === '重大隐患' ? 'is-major' : ''
                      ]"
                    >
                      {{ scope.row.hazardLevel }}
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                  prop="findDate"
                  label="发现日期"
                  width="110"
                  align="center"
                />

                <el-table-column
                  prop="rectifyStatus"
                  label="整改状态"
                  width="100"
                  align="center"
                >
                  <template slot-scope="scope">
                    <span
                      :class="[
                        'u-status-tag',
                        getRectifyStatusClass(scope.row.rectifyStatus)
                      ]"
                    >
                      {{ scope.row.rectifyStatus }}
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                  prop="deadline"
                  label="整改期限"
                  width="110"
                  align="center"
                />

                <el-table-column
                  label="操作"
                  width="90"
                  align="center"
                  fixed="right"
                >
                  <template slot-scope="scope">
                    <el-button
                      type="text"
                      size="small"
                      @click="handleViewRow('隐患', scope.row)"
                    >
                      详情
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>

              <div v-else class="m-empty-block">
                <i class="el-icon-warning-outline" />

                <p>暂无隐患记录</p>
              </div>
            </div>
          </section>

          <!-- 风险管控台账 -->

          <section :id="sectionIds.riskControl" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">风险管控台账</span>

              <span class="m-section-card__count"
                >共 {{ detailData.riskControlList.length }} 条</span
              >
            </div>

            <div class="m-section-card__body">
              <el-table
                v-if="detailData.riskControlList.length"
                :data="detailData.riskControlList"
                border
                stripe
                size="small"
                class="m-data-table"
              >
                <el-table-column
                  type="index"
                  label="序号"
                  width="55"
                  align="center"
                />

                <el-table-column
                  prop="riskPoint"
                  label="风险点"
                  min-width="140"
                  show-overflow-tooltip
                />

                <el-table-column
                  prop="riskLevel"
                  label="风险等级"
                  width="100"
                  align="center"
                >
                  <template slot-scope="scope">
                    <span
                      :class="[
                        'u-risk-tag',
                        getRiskLevelClass(scope.row.riskLevel)
                      ]"
                    >
                      {{ scope.row.riskLevel }}
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                  prop="controlMeasure"
                  label="管控措施"
                  min-width="200"
                  show-overflow-tooltip
                />

                <el-table-column
                  prop="responsiblePerson"
                  label="责任人"
                  width="100"
                  align="center"
                />

                <el-table-column
                  prop="updateDate"
                  label="更新日期"
                  width="110"
                  align="center"
                />

                <el-table-column
                  label="操作"
                  width="90"
                  align="center"
                  fixed="right"
                >
                  <template slot-scope="scope">
                    <el-button
                      type="text"
                      size="small"
                      @click="handleViewRow('风险点', scope.row)"
                    >
                      详情
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>

              <div v-else class="m-empty-block">
                <i class="el-icon-data-analysis" />

                <p>暂无风险管控记录</p>
              </div>
            </div>
          </section>

          <!-- 作业报备台账 -->

          <section :id="sectionIds.workReport" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">作业报备台账</span>

              <span class="m-section-card__count"
                >共 {{ detailData.workReportList.length }} 条</span
              >
            </div>

            <div class="m-section-card__body">
              <el-table
                v-if="detailData.workReportList.length"
                :data="detailData.workReportList"
                border
                stripe
                size="small"
                class="m-data-table"
              >
                <el-table-column
                  type="index"
                  label="序号"
                  width="55"
                  align="center"
                />

                <el-table-column
                  prop="ticketNo"
                  label="作业票编号"
                  min-width="140"
                />

                <el-table-column
                  prop="workType"
                  label="作业类型"
                  width="110"
                  align="center"
                />

                <el-table-column
                  prop="workLocation"
                  label="作业地点"
                  min-width="140"
                  show-overflow-tooltip
                />

                <el-table-column
                  prop="applicant"
                  label="申请人"
                  width="100"
                  align="center"
                />

                <el-table-column
                  prop="planStart"
                  label="计划开始"
                  width="150"
                  align="center"
                />

                <el-table-column
                  prop="planEnd"
                  label="计划结束"
                  width="150"
                  align="center"
                />

                <el-table-column
                  prop="status"
                  label="状态"
                  width="90"
                  align="center"
                >
                  <template slot-scope="scope">
                    <span
                      :class="[
                        'u-status-tag',
                        scope.row.status === '作业中' ? 'is-warn' : 'is-success'
                      ]"
                    >
                      {{ scope.row.status }}
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                  label="操作"
                  width="90"
                  align="center"
                  fixed="right"
                >
                  <template slot-scope="scope">
                    <el-button
                      type="text"
                      size="small"
                      @click="handleViewRow('作业票', scope.row)"
                    >
                      详情
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>

              <div v-else class="m-empty-block">
                <i class="el-icon-tickets" />

                <p>暂无作业报备记录</p>
              </div>
            </div>
          </section>

          <!-- 消防维保记录 -->

          <section :id="sectionIds.fireMaintenance" class="m-section-card">
            <div class="m-section-card__head">
              <span class="u-title-bar" />

              <span class="m-section-card__title">消防维保记录</span>

              <span class="m-section-card__count"
                >共 {{ detailData.fireMaintenanceList.length }} 条</span
              >
            </div>

            <div class="m-section-card__body">
              <el-table
                v-if="detailData.fireMaintenanceList.length"
                :data="detailData.fireMaintenanceList"
                border
                stripe
                size="small"
                class="m-data-table"
              >
                <el-table-column
                  type="index"
                  label="序号"
                  width="55"
                  align="center"
                />

                <el-table-column
                  prop="recordNo"
                  label="记录编号"
                  min-width="130"
                />

                <el-table-column
                  prop="maintenanceDate"
                  label="维保日期"
                  width="110"
                  align="center"
                />

                <el-table-column
                  prop="maintenanceUnit"
                  label="维保单位"
                  min-width="180"
                  show-overflow-tooltip
                />

                <el-table-column
                  prop="maintenanceContent"
                  label="维保内容"
                  min-width="140"
                  show-overflow-tooltip
                />

                <el-table-column
                  prop="result"
                  label="维保结果"
                  width="100"
                  align="center"
                >
                  <template slot-scope="scope">
                    <span
                      :class="[
                        'u-status-tag',
                        scope.row.result === '合格' ? 'is-success' : 'is-warn'
                      ]"
                    >
                      {{ scope.row.result }}
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                  prop="recorder"
                  label="记录人"
                  width="90"
                  align="center"
                />

                <el-table-column
                  label="操作"
                  width="90"
                  align="center"
                  fixed="right"
                >
                  <template slot-scope="scope">
                    <el-button
                      type="text"
                      size="small"
                      @click="handleViewRow('消防维保', scope.row)"
                    >
                      详情
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>

              <div v-else class="m-empty-block">
                <i class="el-icon-first-aid-kit" />

                <p>暂无消防维保记录</p>
              </div>
            </div>
          </section>
        </div>

        <!-- 右侧锚点导航 -->

        <aside class="g-detail-aside">
          <nav class="m-anchor-nav">
            <div
              v-for="group in sectionNavList"
              :key="group.group"
              class="m-anchor-nav__group"
            >
              <div class="m-anchor-nav__group-title">{{ group.group }}</div>

              <button
                v-for="item in group.children"
                :key="item.key"
                type="button"
                class="m-anchor-nav__item"
                :class="{ 'is-active': activeSection === item.key }"
                @click="scrollToSection(item.key)"
              >
                {{ item.label }}
              </button>
            </div>
          </nav>
        </aside>
      </div>
    </template>

    <div v-else class="m-page-empty">
      <i class="el-icon-warning-outline" />

      <p>未找到承租方信息</p>

      <el-button type="primary" size="small" @click="handleGoBack"
        >返回列表</el-button
      >
    </div>
  </page-card>
</template>

<script>
import {
  getProjectDetailById,
  SECTION_NAV_LIST
} from "./mock/project-detail-mock";

/** 区块 DOM id 映射 */

const SECTION_ID_MAP = {
  "basic-info": "section-basic-info",

  "business-license": "section-business-license",

  "floor-plan": "section-floor-plan",

  "safety-org": "section-safety-org",

  "safety-person": "section-safety-person",

  "responsibility-doc": "section-responsibility-doc",

  "standard-system": "section-standard-system",

  "special-equipment": "section-special-equipment",

  "hazard-ledger": "section-hazard-ledger",

  "risk-control": "section-risk-control",

  "work-report": "section-work-report",

  "fire-maintenance": "section-fire-maintenance"
};

export default {
  name: "PhEhsEaTenantProjectDetail",

  data() {
    return {
      detailData: null,

      sectionNavList: SECTION_NAV_LIST,

      activeSection: "basic-info",

      scrollTicking: false,

      sectionIds: {
        basicInfo: SECTION_ID_MAP["basic-info"],

        businessLicense: SECTION_ID_MAP["business-license"],

        floorPlan: SECTION_ID_MAP["floor-plan"],

        safetyOrg: SECTION_ID_MAP["safety-org"],

        safetyPerson: SECTION_ID_MAP["safety-person"],

        responsibilityDoc: SECTION_ID_MAP["responsibility-doc"],

        standardSystem: SECTION_ID_MAP["standard-system"],

        specialEquipment: SECTION_ID_MAP["special-equipment"],

        hazardLedger: SECTION_ID_MAP["hazard-ledger"],

        riskControl: SECTION_ID_MAP["risk-control"],

        workReport: SECTION_ID_MAP["work-report"],

        fireMaintenance: SECTION_ID_MAP["fire-maintenance"]
      },

      basicInfoFields: [
        { label: "租户类型", prop: "tenantType" },

        { label: "所属行业", prop: "industry" },

        { label: "成立日期", prop: "establishDate" },

        { label: "法定代表人", prop: "legalRepresentative" },

        { label: "安全负责人", prop: "safetyPerson" },

        { label: "联系方式", prop: "safetyPhone" },

        { label: "注册资金(万元)", prop: "registeredCapital" },

        { label: "营业期限", prop: "businessTerm" },

        { label: "从业人员数量", prop: "employeeCount" },

        { label: "工商注册地址", prop: "registeredAddress", span: 16 },

        { label: "行政区划", prop: "adminDivision", span: 8 },

        { label: "租赁面积", prop: "leaseArea" },

        { label: "租赁期限", prop: "leaseTerm" },

        { label: "所属单位", prop: "affiliatedUnit" }
      ],

      safetyOrgProps: [{ label: "机构名称", prop: "orgName", span: 24 }],

      safetyPersonProps: [
        { label: "姓名", prop: "name", span: 8 },

        { label: "职务", prop: "position", span: 8 },

        { label: "所属部门", prop: "dept", span: 8 },

        { label: "联系电话", prop: "phone", span: 8 },

        { label: "客户负责人", prop: "chargePerson", span: 8 },

        { label: "负责人电话", prop: "chargePhone", span: 8 }
      ]
    };
  },

  computed: {
    safetyOrgData() {
      if (!this.detailData) {
        return {};
      }

      return { orgName: this.detailData.safetyOrgName };
    },

    safetyPersonData() {
      if (!this.detailData) {
        return {};
      }

      return {
        name: this.detailData.safetyPerson,

        position: this.detailData.safetyPersonPosition,

        dept: this.detailData.safetyPersonDept,

        phone: this.detailData.safetyPhone,

        chargePerson: this.detailData.chargePerson,

        chargePhone: this.detailData.chargePhone
      };
    }
  },

  mounted() {
    this.loadDetail();

    this.$nextTick(() => {
      this.bindScrollSpy();
    });
  },

  beforeDestroy() {
    this.unbindScrollSpy();
  },

  methods: {
    /**

     * 加载承租方详情

     */

    loadDetail() {
      const id = this.$route.params.id;

      this.detailData = getProjectDetailById(id);
    },

    /**

     * 返回承租方管理列表

     */

    handleGoBack() {
      this.$router.push({ name: "PingHuEhsEaTenantManagement" });
    },

    /**

     * 绑定滚动监听（锚点高亮）

     */

    bindScrollSpy() {
      const el = this.$refs.mainScroll;

      if (el) {
        el.addEventListener("scroll", this.handleMainScroll, { passive: true });
      }

      window.addEventListener("scroll", this.handleWindowScroll, {
        passive: true
      });

      this.handleWindowScroll();
    },

    /**

     * 解绑滚动监听

     */

    unbindScrollSpy() {
      const el = this.$refs.mainScroll;

      if (el) {
        el.removeEventListener("scroll", this.handleMainScroll);
      }

      window.removeEventListener("scroll", this.handleWindowScroll);
    },

    /**

     * 主区域滚动

     */

    handleMainScroll() {
      this.updateActiveSection();
    },

    /**

     * 窗口滚动（page-card 整体滚动时）

     */

    handleWindowScroll() {
      if (this.scrollTicking) {
        return;
      }

      this.scrollTicking = true;

      requestAnimationFrame(() => {
        this.updateActiveSection();

        this.scrollTicking = false;
      });
    },

    /**

     * 根据滚动位置更新当前激活锚点

     */

    updateActiveSection() {
      const offset = 120;

      const keys = Object.keys(SECTION_ID_MAP);

      let current = keys[0];

      keys.forEach(key => {
        const el = document.getElementById(SECTION_ID_MAP[key]);

        if (el) {
          const top = el.getBoundingClientRect().top;

          if (top <= offset) {
            current = key;
          }
        }
      });

      this.activeSection = current;
    },

    /**

     * 滚动到指定区块

     * @param {string} key - 区块 key

     */

    scrollToSection(key) {
      const el = document.getElementById(SECTION_ID_MAP[key]);

      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });

        this.activeSection = key;
      }
    },

    /**

     * 预览图片

     * @param {string} name - 图片名称

     */

    handlePreviewImage(name) {
      this.$message.info(`预览「${name}」功能待开发`);
    },

    /**

     * 预览附件

     * @param {Object} file - 附件信息

     */

    handlePreviewFile(file) {
      this.$message.info(`预览附件「${file.name}」功能待开发`);
    },

    /**

     * 下载附件

     * @param {Object} file - 附件信息

     */

    handleDownloadFile(file) {
      this.$message.success(`下载附件「${file.name}」（演示）`);
    },

    /**

     * 查看行详情

     * @param {string} type - 数据类型

     * @param {Object} row - 行数据

     */

    handleViewRow(type, row) {
      this.$message.info(`查看${type}详情功能待开发`);
    },

    /**

     * 特种设备状态样式

     * @param {string} status - 状态

     */

    getEquipStatusClass(status) {
      if (status === "即将到期") {
        return "is-warn";
      }

      if (status === "异常") {
        return "is-danger";
      }

      return "is-success";
    },

    /**

     * 整改状态样式

     * @param {string} status - 状态

     */

    getRectifyStatusClass(status) {
      if (status === "已整改") {
        return "is-success";
      }

      if (status === "整改中") {
        return "is-warn";
      }

      return "is-danger";
    },

    /**

     * 风险等级样式

     * @param {string} level - 等级

     */

    getRiskLevelClass(level) {
      const map = {
        重大风险: "is-danger",

        较大风险: "is-warn",

        一般风险: "is-info",

        低风险: "is-success"
      };

      return map[level] || "";
    }
  }
};
</script>

<style lang="scss" scoped>
.tenant-project-detail-page {
  ::v-deep .page-card__content {
    padding: 0 0 24px;

    overflow: visible;
  }

  .g-detail-layout {
    display: flex;

    align-items: flex-start;

    gap: 0;

    min-height: 400px;
  }

  .g-detail-main {
    flex: 1;

    min-width: 0;

    padding-right: 16px;
  }

  .g-detail-aside {
    flex-shrink: 0;

    width: 168px;

    position: sticky;

    top: 72px;

    align-self: flex-start;

    max-height: calc(100vh - 100px);

    overflow-y: auto;

    border-left: 1px solid #ebeef5;

    background: #fff;
  }

  .m-company-header {
    display: flex;

    align-items: center;

    gap: 16px;

    padding: 20px 0 24px;

    border-bottom: 1px solid #ebeef5;

    margin-bottom: 8px;

    &__icon {
      flex-shrink: 0;

      width: 56px;

      height: 56px;

      display: flex;

      align-items: center;

      justify-content: center;

      background: linear-gradient(135deg, #409eff, #66b1ff);

      border-radius: 8px;

      color: #fff;

      font-size: 28px;
    }

    &__name {
      margin: 0 0 8px;

      font-size: 20px;

      font-weight: 600;

      color: #303133;

      line-height: 1.4;
    }

    &__code {
      font-size: 14px;

      font-weight: 400;

      color: #909399;
    }

    &__tags {
      display: flex;

      flex-wrap: wrap;

      gap: 8px;
    }
  }

  .m-section-card {
    margin-bottom: 16px;

    background: #fff;

    border: 1px solid #ebeef5;

    border-radius: 4px;

    scroll-margin-top: 80px;

    &__head {
      display: flex;

      align-items: center;

      padding: 12px 16px;

      border-bottom: 1px solid #ebeef5;

      background: #fafbfc;
    }

    &__title {
      font-size: 15px;

      font-weight: 600;

      color: #303133;
    }

    &__extra {
      margin-left: auto;

      font-size: 12px;

      color: #909399;
    }

    &__count {
      margin-left: auto;

      font-size: 12px;

      color: #909399;
    }

    &__body {
      padding: 16px;
    }
  }

  .u-title-bar {
    display: inline-block;

    width: 3px;

    height: 14px;

    margin-right: 8px;

    background: #409eff;

    border-radius: 2px;

    vertical-align: middle;
  }

  .m-field-grid {
    margin-bottom: 0;
  }

  .m-field-item {
    margin-bottom: 12px;

    &__label {
      display: block;

      margin-bottom: 6px;

      font-size: 13px;

      color: #909399;

      line-height: 1.4;
    }

    &__value {
      min-height: 36px;

      padding: 8px 12px;

      font-size: 14px;

      color: #303133;

      line-height: 1.5;

      background: #f5f7fa;

      border: 1px solid #e4e7ed;

      border-radius: 4px;

      word-break: break-all;

      &--textarea {
        min-height: 72px;
      }
    }

    &--full {
      margin-top: 4px;
    }
  }

  .m-image-preview {
    &__placeholder {
      display: flex;

      flex-direction: column;

      align-items: center;

      justify-content: center;

      min-height: 200px;

      background: #f5f7fa;

      border: 1px dashed #dcdfe6;

      border-radius: 4px;

      color: #909399;

      i {
        font-size: 48px;

        margin-bottom: 12px;

        color: #c0c4cc;
      }

      p {
        margin: 0 0 8px;

        font-size: 14px;
      }
    }

    &--wide .m-image-preview__placeholder {
      min-height: 280px;
    }
  }

  .m-attach-list {
    display: flex;

    flex-direction: column;

    gap: 8px;
  }

  .m-attach-item {
    display: flex;

    align-items: center;

    padding: 10px 12px;

    background: #f5f7fa;

    border: 1px solid #e4e7ed;

    border-radius: 4px;

    &__icon {
      font-size: 28px;

      color: #409eff;

      margin-right: 12px;
    }

    &__info {
      flex: 1;

      min-width: 0;
    }

    &__name {
      display: block;

      font-size: 14px;

      color: #303133;

      overflow: hidden;

      text-overflow: ellipsis;

      white-space: nowrap;
    }

    &__meta {
      font-size: 12px;

      color: #909399;
    }
  }

  .m-empty-block {
    display: flex;

    flex-direction: column;

    align-items: center;

    justify-content: center;

    padding: 40px 16px;

    color: #c0c4cc;

    i {
      font-size: 40px;

      margin-bottom: 8px;
    }

    p {
      margin: 0;

      font-size: 13px;

      color: #909399;
    }
  }

  .m-anchor-nav {
    padding: 12px 0 12px 12px;

    &__group {
      margin-bottom: 12px;

      &:last-child {
        margin-bottom: 0;
      }
    }

    &__group-title {
      padding: 4px 8px 6px;

      font-size: 12px;

      font-weight: 600;

      color: #909399;
    }

    &__item {
      display: block;

      width: 100%;

      padding: 6px 8px 6px 12px;

      margin-bottom: 2px;

      border: none;

      border-left: 2px solid transparent;

      background: transparent;

      text-align: left;

      font-size: 13px;

      color: #606266;

      cursor: pointer;

      line-height: 1.4;

      transition: all 0.2s;

      &:hover {
        color: #409eff;

        background: #ecf5ff;
      }

      &.is-active {
        color: #409eff;

        font-weight: 500;

        border-left-color: #409eff;

        background: #ecf5ff;
      }
    }
  }

  .m-data-table {
    width: 100%;
  }

  .u-status-tag {
    font-size: 12px;

    &.is-success {
      color: #67c23a;
    }

    &.is-warn {
      color: #e6a23c;
    }

    &.is-danger {
      color: #f56c6c;
    }

    &.is-info {
      color: #909399;
    }
  }

  .u-level-tag {
    font-size: 12px;

    &.is-major {
      color: #f56c6c;
      font-weight: 500;
    }
  }

  .u-risk-tag {
    font-size: 12px;

    &.is-danger {
      color: #f56c6c;
    }

    &.is-warn {
      color: #e6a23c;
    }

    &.is-info {
      color: #409eff;
    }

    &.is-success {
      color: #67c23a;
    }
  }

  .m-page-empty {
    display: flex;

    flex-direction: column;

    align-items: center;

    padding: 80px 16px;

    color: #909399;

    i {
      font-size: 48px;

      margin-bottom: 12px;

      color: #c0c4cc;
    }

    p {
      margin: 0 0 16px;
    }
  }

  ::v-deep .el-table th {
    background: #eef3f9 !important;

    font-weight: 600;
  }

  ::v-deep .detail-table {
    margin-bottom: 0;
  }
}
</style>
