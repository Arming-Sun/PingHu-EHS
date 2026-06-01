<template>
  <page-card :title="$route.meta.title" border>
    <div class="team-dashboard">
      <el-row :gutter="20">
        <!-- 左侧部门班组树 -->
        <el-col :span="6">
          <el-card class="tree-card" shadow="never">
            <div slot="header" class="card-header">
              <span>部门班组</span>
            </div>
            <el-input
              v-model="filterText"
              placeholder="输入关键字进行过滤"
              size="small"
              prefix-icon="el-icon-search"
              clearable
            >
            </el-input>
            <el-tree
              ref="deptTree"
              class="dept-tree"
              :data="treeData"
              :props="defaultProps"
              :filter-node-method="filterNode"
              highlight-current
              @node-click="handleNodeClick"
            >
            </el-tree>
          </el-card>
        </el-col>

        <!-- 右侧看板内容 -->
        <el-col :span="18">
          <div v-if="!currentTeam.id" class="empty-content">
            <el-empty description="请选择左侧班组查看详细信息"></el-empty>
          </div>
          <template v-else>
            <!-- 人员资质卡片 -->
            <el-card class="dashboard-card qualification-card">
              <div slot="header" class="card-header">
                <span>人员资质</span>
              </div>
              <el-table :data="qualificationList" style="width: 100%">
                <el-table-column
                  prop="name"
                  label="姓名"
                  width="100"
                ></el-table-column>
                <el-table-column
                  prop="position"
                  label="岗位"
                  width="120"
                ></el-table-column>
                <el-table-column label="证书信息">
                  <template slot-scope="scope">
                    <el-table
                      :data="scope.row.certificates"
                      :show-header="false"
                      border
                    >
                      <el-table-column
                        prop="certType"
                        label="证书类型"
                        width="150"
                      ></el-table-column>
                      <el-table-column
                        prop="certNo"
                        label="证书编号"
                        width="150"
                      ></el-table-column>
                      <el-table-column
                        prop="expireDate"
                        label="有效期"
                      ></el-table-column>
                      <el-table-column prop="status" label="状态" width="100">
                        <template slot-scope="cert">
                          <el-tag
                            :type="
                              cert.row.status === '有效' ? 'success' : 'danger'
                            "
                            size="mini"
                          >
                            {{ cert.row.status }}
                          </el-tag>
                        </template>
                      </el-table-column>
                    </el-table>
                  </template>
                </el-table-column>
              </el-table>
            </el-card>

            <!-- 设备管理卡片 -->
            <el-card class="dashboard-card equipment-card">
              <div slot="header" class="card-header">
                <span>设备管理</span>
              </div>
              <el-table
                :data="equipmentList"
                style="width: 100%"
                border
                stripe
                highlight-current-row
              >
                <el-table-column
                  prop="name"
                  label="设备名称"
                  width="160"
                  align="center"
                >
                </el-table-column>
                <el-table-column
                  prop="code"
                  label="设备编号"
                  width="140"
                  align="center"
                >
                </el-table-column>
                <el-table-column
                  prop="model"
                  label="设备型号"
                  width="140"
                  align="center"
                >
                </el-table-column>
                <el-table-column
                  prop="lastMaintenance"
                  label="上次维护时间"
                  width="160"
                  align="center"
                >
                </el-table-column>
                <el-table-column prop="status" label="设备状态" align="center">
                  <template slot-scope="scope">
                    <el-tag
                      :type="getEquipmentStatusType(scope.row.status)"
                      size="medium"
                      effect="plain"
                    >
                      {{ scope.row.status }}
                    </el-tag>
                  </template>
                </el-table-column>
              </el-table>
            </el-card>

            <!-- 班组园地卡片 -->
            <el-card class="dashboard-card team-space-card">
              <div slot="header" class="card-header">
                <span>班组园地</span>
              </div>
              <el-table :data="activityList" style="width: 100%">
                <el-table-column
                  prop="date"
                  label="活动时间"
                  width="150"
                  align="center"
                ></el-table-column>
                <el-table-column
                  prop="title"
                  label="活动主题"
                  min-width="200"
                  align="center"
                ></el-table-column>
                <el-table-column label="活动照片" align="center">
                  <template slot-scope="scope">
                    <el-carousel
                      height="150px"
                      indicator-position="outside"
                      :autoplay="true"
                      :interval="4000"
                      arrow="hover"
                      class="activity-photos"
                    >
                      <el-carousel-item
                        v-for="(photo, index) in scope.row.photos"
                        :key="index"
                      >
                        <el-image
                          :src="photo.url"
                          fit="cover"
                          :preview-src-list="scope.row.photos.map(p => p.url)"
                        >
                        </el-image>
                      </el-carousel-item>
                    </el-carousel>
                  </template>
                </el-table-column>
              </el-table>
            </el-card>

            <!-- 安全责任书栏目 -->
            <el-card class="dashboard-card responsibility-card">
              <div slot="header" class="card-header">
                <span>安全责任书</span>
              </div>
              <el-table :data="responsibilityList" style="width: 100%" border>
                <el-table-column
                  type="index"
                  label="序号"
                  width="80"
                  align="center"
                >
                </el-table-column>
                <el-table-column
                  prop="name"
                  label="姓名"
                  width="120"
                  align="center"
                >
                </el-table-column>
                <el-table-column label="责任书附件" align="center">
                  <template slot-scope="scope">
                    <el-button
                      type="text"
                      @click="handleViewResponsibility(scope.row)"
                    >
                      {{ scope.row.fileName }}
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-card>

            <!-- 风险识别与控制措施栏目 -->
            <el-card class="dashboard-card risk-control-card">
              <div slot="header" class="card-header">
                <span>风险识别与控制措施</span>
              </div>
              <el-table :data="riskControlList" style="width: 100%" border>
                <el-table-column
                  type="index"
                  label="序号"
                  width="80"
                  align="center"
                >
                </el-table-column>
                <el-table-column
                  prop="activity"
                  label="作业活动"
                  min-width="180"
                  align="center"
                >
                </el-table-column>
                <el-table-column label="危险源" align="center">
                  <template slot-scope="scope">
                    <el-tag
                      v-for="(hazard, index) in scope.row.hazards"
                      :key="index"
                      size="medium"
                      style="margin: 2px 5px"
                    >
                      {{ hazard.name }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column label="危险源详情" width="120" align="center">
                  <template slot-scope="scope">
                    <el-button
                      type="text"
                      @click="handleViewHazards(scope.row)"
                    >
                      查看详情
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-card>

            <!-- 危险源详情弹窗 -->
            <el-dialog
              title="危险源详情"
              :visible.sync="hazardDialogVisible"
              width="900px"
              :close-on-click-modal="false"
              custom-class="hazard-dialog"
            >
              <div v-if="currentActivity" class="hazard-detail">
                <div
                  v-for="(hazard, index) in currentActivity.hazards"
                  :key="index"
                  class="hazard-item"
                >
                  <h3>{{ hazard.name }}</h3>

                  <!-- 基本信息表格 -->
                  <el-table
                    :data="[hazard]"
                    border
                    style="width: 100%"
                    class="info-table"
                  >
                    <el-table-column
                      label="现有能量或危险物质"
                      prop="existingEnergy"
                    ></el-table-column>
                    <el-table-column
                      label="可能存在的危险因素"
                      prop="dangerFactors"
                    ></el-table-column>
                    <el-table-column
                      label="危险源类别"
                      prop="category"
                    ></el-table-column>
                    <el-table-column
                      label="可能导致的主要事故"
                      prop="accident"
                    ></el-table-column>
                  </el-table>

                  <!-- 措施表格 -->
                  <el-table
                    :data="[hazard]"
                    border
                    style="width: 100%; margin-top: 15px"
                    class="measures-table"
                  >
                    <el-table-column
                      label="工程技术措施"
                      prop="engineeringMeasures"
                    ></el-table-column>
                    <el-table-column
                      label="管理措施"
                      prop="managementMeasures"
                    ></el-table-column>
                  </el-table>

                  <!-- 固有风险评估表格 -->
                  <div class="risk-evaluation">
                    <h4>固有风险评估</h4>
                    <el-table
                      :data="[hazard.inherentRisk]"
                      border
                      style="width: 100%"
                      class="risk-table"
                    >
                      <el-table-column
                        label="作业条件风险评价法L"
                        prop="L"
                        width="180"
                        align="center"
                      ></el-table-column>
                      <el-table-column
                        label="作业条件风险评价法E"
                        prop="E"
                        width="180"
                        align="center"
                      ></el-table-column>
                      <el-table-column
                        label="作业条件风险评价法C"
                        prop="C"
                        width="180"
                        align="center"
                      ></el-table-column>
                      <el-table-column
                        label="作业条件风险评价法D"
                        prop="D"
                        width="180"
                        align="center"
                      ></el-table-column>
                    </el-table>
                    <el-table
                      :data="[hazard.inherentRisk]"
                      border
                      style="width: 100%; margin-top: 10px"
                      class="risk-level-table"
                    >
                      <el-table-column
                        label="固有风险等级"
                        width="180"
                        align="center"
                      >
                        <template slot-scope="scope">
                          <el-tag :type="getRiskLevelType(scope.row.level)">
                            {{ scope.row.level }}
                          </el-tag>
                        </template>
                      </el-table-column>
                      <el-table-column
                        label="依据"
                        prop="basis"
                      ></el-table-column>
                    </el-table>
                  </div>

                  <!-- 剩余风险评估表格 -->
                  <div class="risk-evaluation">
                    <h4>剩余风险评估</h4>
                    <el-table
                      :data="[hazard.residualRisk]"
                      border
                      style="width: 100%"
                      class="risk-table"
                    >
                      <el-table-column
                        label="作业条件风险评价法L"
                        prop="L"
                        width="180"
                        align="center"
                      ></el-table-column>
                      <el-table-column
                        label="作业条件风险评价法E"
                        prop="E"
                        width="180"
                        align="center"
                      ></el-table-column>
                      <el-table-column
                        label="作业条件风险评价法C"
                        prop="C"
                        width="180"
                        align="center"
                      ></el-table-column>
                      <el-table-column
                        label="作业条件风险评价法D"
                        prop="D"
                        width="180"
                        align="center"
                      ></el-table-column>
                    </el-table>
                    <el-table
                      :data="[hazard.residualRisk]"
                      border
                      style="width: 100%; margin-top: 10px"
                      class="risk-level-table"
                    >
                      <el-table-column label="剩余风险等级" align="center">
                        <template slot-scope="scope">
                          <el-tag :type="getRiskLevelType(scope.row.level)">
                            {{ scope.row.level }}
                          </el-tag>
                        </template>
                      </el-table-column>
                    </el-table>
                  </div>
                </div>
              </div>
            </el-dialog>

            <!-- 责任书预览弹窗 -->
            <el-dialog
              title="安全责任书预览"
              :visible.sync="dialogVisible"
              width="800px"
              :close-on-click-modal="false"
              custom-class="responsibility-dialog"
            >
              <div v-if="currentFile" class="responsibility-preview">
                <div class="preview-header">
                  <h2 class="text-center">安全生产责任书</h2>
                  <p class="text-center">编号：{{ currentFile.code }}</p>
                </div>
                <div class="preview-content">
                  <p class="preview-text">
                    为深入贯彻"安全第一、预防为主"的方针，落实安全生产责任制，确保安全生产，经公司研究决定，特与你签订安全生产责任书。
                  </p>
                  <div class="responsibility-items">
                    <h3>一、安全责任</h3>
                    <ol>
                      <li>
                        严格遵守国家安全生产法律法规和公司各项安全管理规定。
                      </li>
                      <li>认真执行安全操作规程，正确使用防护用品。</li>
                      <li>及时发现和消除工作场所的各种安全隐患。</li>
                    </ol>
                    <h3>二、安全目标</h3>
                    <ol>
                      <li>杜绝重大安全事故发生。</li>
                      <li>工伤事故发生率控制在千分之一以下。</li>
                      <li>安全培训参与率达到100%。</li>
                    </ol>
                  </div>
                  <div class="signature-area">
                    <div class="sign-item">
                      <p>签订人：{{ currentFile.name }}</p>
                      <p>日期：{{ currentFile.signDate }}</p>
                    </div>
                    <div class="sign-item">
                      <p>部门主管：{{ currentFile.manager }}</p>
                      <p>日期：{{ currentFile.signDate }}</p>
                    </div>
                  </div>
                </div>
              </div>
              <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">关 闭</el-button>
                <el-button type="primary" @click="handlePrint">打 印</el-button>
              </span>
            </el-dialog>

            <!-- 班组标准化栏目 -->
            <el-card class="dashboard-card standardization-card">
              <div slot="header" class="card-header">
                <span>班组标准化</span>
              </div>
              <el-tabs v-model="standardActiveTab" type="card">
                <!-- 安全目标卡片 -->
                <el-tab-pane label="安全目标" name="safetyGoal">
                  <div class="safety-goal">
                    <el-table :data="safetyGoalList" border style="width: 100%">
                      <el-table-column
                        type="index"
                        label="序号"
                        width="80"
                        align="center"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="indicator"
                        label="指标"
                        min-width="180"
                        align="center"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="value"
                        label="指标值"
                        min-width="180"
                        align="center"
                      >
                      </el-table-column>
                    </el-table>
                  </div>
                </el-tab-pane>

                <!-- 安全目标考核卡片 -->
                <el-tab-pane label="安全目标考核" name="safetyAssessment">
                  <el-table
                    :data="safetyAssessmentList"
                    border
                    style="width: 100%"
                  >
                    <el-table-column
                      type="index"
                      label="序号"
                      width="60"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="indicator"
                      label="指标"
                      min-width="180"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="target"
                      label="指标值"
                      min-width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="q1"
                      label="一季度自评"
                      width="120"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <el-tag :type="getAssessmentResultType(scope.row.q1)">
                          {{ scope.row.q1 }}
                        </el-tag>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="q2"
                      label="二季度自评"
                      width="120"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <el-tag :type="getAssessmentResultType(scope.row.q2)">
                          {{ scope.row.q2 }}
                        </el-tag>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="q3"
                      label="三季度自评"
                      width="120"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <el-tag :type="getAssessmentResultType(scope.row.q3)">
                          {{ scope.row.q3 }}
                        </el-tag>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="q4"
                      label="四季度自评"
                      width="120"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <el-tag :type="getAssessmentResultType(scope.row.q4)">
                          {{ scope.row.q4 }}
                        </el-tag>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-tab-pane>

                <!-- 安全培训卡片 -->
                <el-tab-pane label="安全培训" name="safetyTraining">
                  <el-table :data="trainingList" style="width: 100%" border>
                    <el-table-column
                      type="index"
                      label="序号"
                      width="80"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="plan"
                      label="培训计划"
                      min-width="200"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="planTime"
                      label="计划完成时间"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="attendance"
                      label="签到率"
                      width="100"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <el-tag :type="getAttendanceType(scope.row.attendance)">
                          {{ scope.row.attendance }}
                        </el-tag>
                      </template>
                    </el-table-column>
                    <el-table-column label="详情" width="120" align="center">
                      <template slot-scope="scope">
                        <el-button
                          type="text"
                          @click="handleViewTraining(scope.row)"
                        >
                          查看详情
                        </el-button>
                      </template>
                    </el-table-column>
                  </el-table>

                  <!-- 培训详情弹窗 -->
                  <el-dialog
                    title="培训详情"
                    :visible.sync="trainingDialogVisible"
                    width="900px"
                    :close-on-click-modal="false"
                    custom-class="training-dialog"
                  >
                    <div v-if="currentTraining" class="training-detail">
                      <!-- 基本信息表格 -->
                      <div class="detail-section">
                        <div class="section-title">基本信息</div>
                        <el-table
                          :data="[currentTraining]"
                          border
                          style="width: 100%"
                        >
                          <el-table-column
                            label="培训计划"
                            min-width="200"
                            align="center"
                          >
                            <template slot-scope="scope">
                              {{ scope.row.plan }}
                            </template>
                          </el-table-column>
                          <el-table-column
                            label="计划完成时间"
                            width="120"
                            align="center"
                          >
                            <template slot-scope="scope">
                              {{ scope.row.planTime }}
                            </template>
                          </el-table-column>
                          <el-table-column
                            label="培训讲师"
                            width="120"
                            align="center"
                          >
                            <template slot-scope="scope">
                              {{ scope.row.trainer }}
                            </template>
                          </el-table-column>
                          <el-table-column
                            label="培训地点"
                            width="150"
                            align="center"
                          >
                            <template slot-scope="scope">
                              {{ scope.row.location }}
                            </template>
                          </el-table-column>
                          <el-table-column
                            label="签到率"
                            width="100"
                            align="center"
                          >
                            <template slot-scope="scope">
                              <el-tag
                                :type="getAttendanceType(scope.row.attendance)"
                              >
                                {{ scope.row.attendance }}
                              </el-tag>
                            </template>
                          </el-table-column>
                        </el-table>
                      </div>

                      <!-- 培训内容表格 -->
                      <div class="detail-section">
                        <div class="section-title">培训内容</div>
                        <el-table
                          :data="[currentTraining]"
                          border
                          style="width: 100%"
                        >
                          <el-table-column label="培训内容" min-width="300">
                            <template slot-scope="scope">
                              <div class="pre-line-text">
                                {{ scope.row.content }}
                              </div>
                            </template>
                          </el-table-column>
                          <el-table-column label="培训要求" min-width="300">
                            <template slot-scope="scope">
                              <div class="pre-line-text">
                                {{ scope.row.requirements }}
                              </div>
                            </template>
                          </el-table-column>
                        </el-table>
                      </div>

                      <!-- 参训人员名单表格 -->
                      <div class="detail-section">
                        <div class="section-title">参训人员名单</div>
                        <el-table
                          :data="currentTraining.attendees"
                          border
                          style="width: 100%"
                        >
                          <el-table-column
                            type="index"
                            label="序号"
                            width="80"
                            align="center"
                          >
                          </el-table-column>
                          <el-table-column
                            prop="name"
                            label="姓名"
                            width="120"
                            align="center"
                          >
                          </el-table-column>
                          <el-table-column
                            prop="department"
                            label="部门"
                            width="150"
                            align="center"
                          >
                          </el-table-column>
                          <el-table-column
                            prop="position"
                            label="岗位"
                            width="150"
                            align="center"
                          >
                          </el-table-column>
                          <el-table-column
                            prop="status"
                            label="签到状态"
                            align="center"
                          >
                            <template slot-scope="scope">
                              <el-tag
                                :type="
                                  scope.row.status === '已签到'
                                    ? 'success'
                                    : 'danger'
                                "
                              >
                                {{ scope.row.status }}
                              </el-tag>
                            </template>
                          </el-table-column>
                        </el-table>
                      </div>
                    </div>
                  </el-dialog>
                </el-tab-pane>

                <!-- 班组应急小组卡片 -->
                <el-tab-pane label="班组应急小组" name="emergencyTeam">
                  <el-table
                    :data="emergencyTeamList"
                    style="width: 100%"
                    border
                  >
                    <el-table-column
                      type="index"
                      label="序号"
                      width="80"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="position"
                      label="职务"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="name"
                      label="姓名"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column prop="duties" label="职责" align="left">
                      <template slot-scope="scope">
                        <div
                          v-for="(duty, index) in scope.row.duties"
                          :key="index"
                          class="duty-item"
                        >
                          {{ index + 1 }}. {{ duty }}
                        </div>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-tab-pane>

                <!-- 班组应急演练卡片 -->
                <el-tab-pane label="班组应急演练" name="emergencyDrill">
                  <el-table
                    :data="emergencyDrillList"
                    style="width: 100%"
                    border
                  >
                    <el-table-column
                      type="index"
                      label="序号"
                      width="80"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="date"
                      label="演练时间"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="location"
                      label="演练地点"
                      width="150"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="planName"
                      label="演练方案名称"
                      min-width="200"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="type"
                      label="演练类型"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column label="详情" width="100" align="center">
                      <template slot-scope="scope">
                        <el-button
                          type="text"
                          @click="handleViewDrillDetail(scope.row)"
                        >
                          查看详情
                        </el-button>
                      </template>
                    </el-table-column>
                  </el-table>

                  <!-- 演练详情弹窗 -->
                  <el-dialog
                    title="演练详情"
                    :visible.sync="drillDialogVisible"
                    width="900px"
                    :close-on-click-modal="false"
                    custom-class="drill-dialog"
                  >
                    <div v-if="currentDrill" class="drill-detail">
                      <!-- 基本信息表格 -->
                      <div class="detail-section">
                        <div class="section-title">基本信息</div>
                        <el-table
                          :data="[currentDrill]"
                          border
                          style="width: 100%"
                        >
                          <el-table-column label="演练时间" align="center">
                            <template slot-scope="scope">
                              {{ scope.row.date }}
                            </template>
                          </el-table-column>
                          <el-table-column label="演练地点" align="center">
                            <template slot-scope="scope">
                              {{ scope.row.location }}
                            </template>
                          </el-table-column>
                          <el-table-column label="演练类型" align="center">
                            <template slot-scope="scope">
                              {{ scope.row.type }}
                            </template>
                          </el-table-column>
                          <el-table-column label="参与人数" align="center">
                            <template slot-scope="scope">
                              {{ scope.row.participants }}人
                            </template>
                          </el-table-column>
                          <el-table-column label="演练结果" align="center">
                            <template slot-scope="scope">
                              <el-tag
                                :type="
                                  scope.row.result === '合格'
                                    ? 'success'
                                    : 'danger'
                                "
                              >
                                {{ scope.row.result }}
                              </el-tag>
                            </template>
                          </el-table-column>
                        </el-table>
                      </div>

                      <!-- 演练方案表格 -->
                      <div class="detail-section">
                        <div class="section-title">演练方案</div>
                        <el-table
                          :data="[currentDrill]"
                          border
                          style="width: 100%"
                        >
                          <el-table-column label="演练方案名称" min-width="200">
                            <template slot-scope="scope">
                              {{ scope.row.planName }}
                            </template>
                          </el-table-column>
                          <el-table-column label="演练目的">
                            <template slot-scope="scope">
                              {{ scope.row.purpose }}
                            </template>
                          </el-table-column>
                          <el-table-column label="演练内容">
                            <template slot-scope="scope">
                              {{ scope.row.content }}
                            </template>
                          </el-table-column>
                        </el-table>
                      </div>

                      <!-- 演练过程表格 -->
                      <div class="detail-section">
                        <div class="section-title">演练过程</div>
                        <el-table
                          :data="[
                            {
                              process: currentDrill.process,
                              summary: currentDrill.summary,
                              improvement: currentDrill.improvement
                            }
                          ]"
                          border
                          style="width: 100%"
                        >
                          <el-table-column label="演练步骤" min-width="250">
                            <template slot-scope="scope">
                              <div class="pre-line-text">
                                {{ scope.row.process }}
                              </div>
                            </template>
                          </el-table-column>
                          <el-table-column label="演练总结" min-width="250">
                            <template slot-scope="scope">
                              {{ scope.row.summary }}
                            </template>
                          </el-table-column>
                          <el-table-column label="改进建议" min-width="250">
                            <template slot-scope="scope">
                              <div class="pre-line-text">
                                {{ scope.row.improvement }}
                              </div>
                            </template>
                          </el-table-column>
                        </el-table>
                      </div>
                    </div>
                  </el-dialog>
                </el-tab-pane>
              </el-tabs>
            </el-card>

            <!-- 危险点巡回检查记录栏目 -->
            <el-card class="dashboard-card inspection-record-card">
              <div slot="header" class="card-header">
                <span>危险点巡回检查记录</span>
              </div>
              <el-table :data="inspectionRecordList" style="width: 100%" border>
                <el-table-column
                  type="index"
                  label="序号"
                  width="80"
                  align="center"
                >
                </el-table-column>
                <el-table-column
                  prop="dangerPointName"
                  label="危险点名称"
                  min-width="180"
                  align="center"
                >
                </el-table-column>
                <el-table-column
                  label="检查记录详情"
                  width="120"
                  align="center"
                >
                  <template slot-scope="scope">
                    <el-button
                      type="text"
                      @click="handleViewInspection(scope.row)"
                    >
                      查看详情
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-card>

            <!-- 检查记录详情弹窗 -->
            <el-dialog
              title="检查记录详情"
              :visible.sync="inspectionDialogVisible"
              width="900px"
              :close-on-click-modal="false"
              custom-class="inspection-dialog"
            >
              <div v-if="currentInspection" class="inspection-detail">
                <el-table
                  :data="currentInspection.records"
                  border
                  style="width: 100%"
                >
                  <el-table-column
                    prop="checkDate"
                    label="检查日期"
                    width="120"
                    align="center"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="inspector"
                    label="检查人"
                    width="100"
                    align="center"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="checkItems"
                    label="检查项目"
                    align="center"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="checkResult"
                    label="检查结果"
                    width="100"
                    align="center"
                  >
                    <template slot-scope="scope">
                      <el-tag :type="getCheckResultType(scope.row.checkResult)">
                        {{ scope.row.checkResult }}
                      </el-tag>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="problems"
                    label="存在问题"
                    align="center"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="measures"
                    label="整改措施"
                    align="center"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="status"
                    label="整改状态"
                    width="100"
                    align="center"
                  >
                    <template slot-scope="scope">
                      <el-tag :type="getStatusType(scope.row.status)">
                        {{ scope.row.status }}
                      </el-tag>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </el-dialog>

            <!-- 职业病危害公示栏栏目 -->
            <el-card class="dashboard-card occupational-hazard-card">
              <div slot="header" class="card-header">
                <span>职业病危害公示栏</span>
              </div>
              <el-tabs v-model="hazardActiveTab" type="card">
                <!-- 职业卫生规章制度卡片 -->
                <el-tab-pane label="职业卫生规章制度" name="regulations">
                  <el-table
                    :data="occupationalRegulations"
                    border
                    style="width: 100%"
                  >
                    <el-table-column
                      type="index"
                      label="序号"
                      width="80"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="name"
                      label="制度名称"
                      min-width="200"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="publishDate"
                      label="发布日期"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="status"
                      label="状态"
                      width="100"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <el-tag
                          :type="
                            scope.row.status === '有效' ? 'success' : 'danger'
                          "
                        >
                          {{ scope.row.status }}
                        </el-tag>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-tab-pane>

                <!-- 职业卫生操作规程卡片 -->
                <el-tab-pane label="职业卫生操作规程" name="procedures">
                  <el-table
                    :data="occupationalProcedures"
                    border
                    style="width: 100%"
                  >
                    <el-table-column
                      type="index"
                      label="序号"
                      width="80"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="name"
                      label="操作规程名称"
                      min-width="300"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column label="详情" width="100" align="center">
                      <template slot-scope="scope">
                        <el-button
                          type="text"
                          @click="handleViewProcedure(scope.row)"
                        >
                          查看详情
                        </el-button>
                      </template>
                    </el-table-column>
                  </el-table>

                  <!-- 操作规程详情弹窗 -->
                  <el-dialog
                    title="操作规程详情"
                    :visible.sync="procedureDialogVisible"
                    width="800px"
                    :close-on-click-modal="false"
                    custom-class="procedure-dialog"
                  >
                    <div v-if="currentProcedure" class="procedure-detail">
                      <!-- 基本信息表格 -->
                      <div class="detail-section">
                        <div class="section-title">基本信息</div>
                        <el-table
                          :data="[currentProcedure]"
                          border
                          style="width: 100%"
                        >
                          <el-table-column label="操作规程名称" min-width="200">
                            <template slot-scope="scope">
                              {{ scope.row.name }}
                            </template>
                          </el-table-column>
                          <el-table-column label="适用岗位" width="150">
                            <template slot-scope="scope">
                              {{ scope.row.position }}
                            </template>
                          </el-table-column>
                          <el-table-column label="危害类型" width="150">
                            <template slot-scope="scope">
                              {{ scope.row.hazardType }}
                            </template>
                          </el-table-column>
                        </el-table>
                      </div>

                      <!-- 操作要求表格 -->
                      <div class="detail-section">
                        <div class="section-title">操作要求</div>
                        <el-table
                          :data="[currentProcedure]"
                          border
                          style="width: 100%"
                        >
                          <el-table-column label="作业准备" min-width="300">
                            <template slot-scope="scope">
                              <div class="pre-line-text">
                                {{ scope.row.preparation }}
                              </div>
                            </template>
                          </el-table-column>
                          <el-table-column label="操作步骤" min-width="300">
                            <template slot-scope="scope">
                              <div class="pre-line-text">
                                {{ scope.row.procedure }}
                              </div>
                            </template>
                          </el-table-column>
                        </el-table>
                      </div>

                      <!-- 安全防护表格 -->
                      <div class="detail-section">
                        <div class="section-title">安全防护</div>
                        <el-table
                          :data="[currentProcedure]"
                          border
                          style="width: 100%"
                        >
                          <el-table-column label="防护要求" min-width="300">
                            <template slot-scope="scope">
                              <div class="pre-line-text">
                                {{ scope.row.protection }}
                              </div>
                            </template>
                          </el-table-column>
                          <el-table-column label="注意事项" min-width="300">
                            <template slot-scope="scope">
                              <div class="pre-line-text">
                                {{ scope.row.attention }}
                              </div>
                            </template>
                          </el-table-column>
                        </el-table>
                      </div>
                    </div>
                  </el-dialog>
                </el-tab-pane>

                <!-- 职业病危害事故应急救援措施卡片 -->
                <el-tab-pane
                  label="职业病危害事故应急救援措施"
                  name="emergency"
                >
                  <el-table
                    :data="hazardEmergencyMeasures"
                    border
                    style="width: 100%"
                  >
                    <el-table-column
                      type="index"
                      label="序号"
                      width="80"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="accidentType"
                      label="事故类型"
                      width="150"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="measures"
                      label="应急救援措施"
                      min-width="300"
                      align="left"
                    >
                      <template slot-scope="scope">
                        <div class="pre-line-text">
                          {{ scope.row.measures }}
                        </div>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="equipment"
                      label="应急设备"
                      width="200"
                      align="center"
                    >
                    </el-table-column>
                  </el-table>
                </el-tab-pane>

                <!-- 职业病危害因素检测结果卡片 -->
                <el-tab-pane label="职业病危害因素检测结果" name="detection">
                  <el-table
                    :data="hazardDetectionResults"
                    border
                    style="width: 100%"
                  >
                    <el-table-column
                      type="index"
                      label="序号"
                      width="80"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="hazardFactor"
                      label="危害因素"
                      width="150"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="location"
                      label="检测点位"
                      width="150"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="detectionValue"
                      label="检测值"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="standard"
                      label="标准值"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="result"
                      label="评价结果"
                      width="100"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <el-tag
                          :type="
                            scope.row.result === '合格' ? 'success' : 'danger'
                          "
                        >
                          {{ scope.row.result }}
                        </el-tag>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="date"
                      label="检测日期"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                  </el-table>
                </el-tab-pane>
              </el-tabs>
            </el-card>

            <!-- 三卡管理栏目 -->
            <el-card class="dashboard-card three-card-management">
              <div slot="header" class="card-header">
                <span>三卡管理</span>
              </div>
              <el-tabs v-model="threeCardActiveTab" type="card">
                <!-- 岗位风险告知卡 -->
                <el-tab-pane label="岗位风险告知卡" name="riskNotification">
                  <el-table
                    :data="riskNotificationList"
                    border
                    style="width: 100%"
                  >
                    <el-table-column
                      type="index"
                      label="序号"
                      width="60"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="positionName"
                      label="岗位名称"
                      min-width="180"
                    >
                    </el-table-column>
                    <el-table-column label="操作" width="100" align="center">
                      <template slot-scope="scope">
                        <el-button
                          type="text"
                          size="small"
                          @click="handleViewRiskCard(scope.row)"
                        >
                          详情
                        </el-button>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-tab-pane>

                <!-- 安全职责承诺书 -->
                <el-tab-pane label="安全职责承诺书" name="safetyCommitment">
                  <el-table
                    :data="safetyCommitmentList"
                    border
                    style="width: 100%"
                  >
                    <el-table-column
                      type="index"
                      label="序号"
                      width="60"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="name"
                      label="姓名"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="position"
                      label="岗位"
                      width="120"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <el-tag
                          :type="
                            scope.row.position === '班组长'
                              ? 'danger'
                              : scope.row.position === '安全员'
                              ? 'warning'
                              : 'info'
                          "
                          size="mini"
                        >
                          {{ scope.row.position }}
                        </el-tag>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="department"
                      label="所属部门"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="commitmentType"
                      label="承诺书类型"
                      width="180"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <el-tooltip
                          :content="scope.row.commitmentType"
                          placement="top"
                        >
                          <span class="ellipsis">{{
                            scope.row.commitmentType
                          }}</span>
                        </el-tooltip>
                      </template>
                    </el-table-column>
                    <el-table-column label="签署信息" align="center">
                      <template slot-scope="scope">
                        <div class="sign-info">
                          <div>签署日期：{{ scope.row.signDate }}</div>
                          <div>有效期至：{{ scope.row.validDate }}</div>
                        </div>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="status"
                      label="状态"
                      width="100"
                      align="center"
                    >
                      <template slot-scope="scope">
                        <el-tag
                          :type="
                            scope.row.status === '已签署' ? 'success' : 'danger'
                          "
                          size="mini"
                        >
                          {{ scope.row.status }}
                        </el-tag>
                      </template>
                    </el-table-column>
                    <el-table-column label="操作" width="150" align="center">
                      <template slot-scope="scope">
                        <el-button
                          type="text"
                          size="small"
                          @click="handleViewCommitment(scope.row)"
                        >
                          <i class="el-icon-view"></i> 查看
                        </el-button>
                        <el-button
                          type="text"
                          size="small"
                          @click="handlePrintCommitment(scope.row)"
                        >
                          <i class="el-icon-printer"></i> 打印
                        </el-button>
                      </template>
                    </el-table-column>
                  </el-table>

                  <!-- 承诺书详情弹窗 -->
                  <el-dialog
                    title="安全职责承诺书详情"
                    :visible.sync="commitmentDialogVisible"
                    width="800px"
                    :close-on-click-modal="false"
                    custom-class="commitment-dialog"
                  >
                    <div v-if="currentCommitment" class="commitment-detail">
                      <!-- 基本信息 -->
                      <div class="detail-section">
                        <div class="section-title">基本信息</div>
                        <el-descriptions :column="3" border>
                          <el-descriptions-item label="姓名">{{
                            currentCommitment.name
                          }}</el-descriptions-item>
                          <el-descriptions-item label="岗位">
                            <el-tag
                              size="small"
                              :type="
                                currentCommitment.position === '班组长'
                                  ? 'danger'
                                  : currentCommitment.position === '安全员'
                                  ? 'warning'
                                  : 'info'
                              "
                            >
                              {{ currentCommitment.position }}
                            </el-tag>
                          </el-descriptions-item>
                          <el-descriptions-item label="部门">{{
                            currentCommitment.department
                          }}</el-descriptions-item>
                          <el-descriptions-item label="签署日期">{{
                            currentCommitment.signDate
                          }}</el-descriptions-item>
                          <el-descriptions-item label="有效期至">{{
                            currentCommitment.validDate
                          }}</el-descriptions-item>
                          <el-descriptions-item label="状态">
                            <el-tag
                              size="small"
                              :type="
                                currentCommitment.status === '已签署'
                                  ? 'success'
                                  : 'danger'
                              "
                            >
                              {{ currentCommitment.status }}
                            </el-tag>
                          </el-descriptions-item>
                        </el-descriptions>
                      </div>

                      <!-- 承诺内容 -->
                      <div class="detail-section">
                        <div class="section-title">承诺内容</div>
                        <div class="commitment-content">
                          <el-card shadow="never">
                            <div class="content-list">
                              <div
                                v-for="(item,
                                index) in currentCommitment.commitmentContent"
                                :key="'commitment-' + index"
                                class="content-item"
                              >
                                {{ item }}
                              </div>
                            </div>
                          </el-card>
                        </div>
                      </div>

                      <!-- 安全职责 -->
                      <div class="detail-section">
                        <div class="section-title">安全职责</div>
                        <div class="commitment-content">
                          <el-card shadow="never">
                            <div class="content-list">
                              <div
                                v-for="(item,
                                index) in currentCommitment.safetyDuties"
                                :key="'duty-' + index"
                                class="content-item"
                              >
                                {{ item }}
                              </div>
                            </div>
                          </el-card>
                        </div>
                      </div>

                      <!-- 考核标准 -->
                      <div class="detail-section">
                        <div class="section-title">考核标准</div>
                        <div class="commitment-content">
                          <el-card shadow="never">
                            <div class="content-list">
                              <div
                                v-for="(item,
                                index) in currentCommitment.assessmentCriteria"
                                :key="'criteria-' + index"
                                class="content-item"
                              >
                                {{ item }}
                              </div>
                            </div>
                          </el-card>
                        </div>
                      </div>

                      <!-- 签字区域 -->
                      <div class="detail-section">
                        <div class="section-title">签字确认</div>
                        <el-row :gutter="20">
                          <el-col :span="12">
                            <div class="signature-box">
                              <div class="signature-title">承诺人签字</div>
                              <div class="signature-content">
                                <p>姓名：{{ currentCommitment.name }}</p>
                                <p>日期：{{ currentCommitment.signDate }}</p>
                              </div>
                            </div>
                          </el-col>
                          <el-col :span="12">
                            <div class="signature-box">
                              <div class="signature-title">部门负责人签字</div>
                              <div class="signature-content">
                                <p>姓名：_______________</p>
                                <p>日期：_______________</p>
                              </div>
                            </div>
                          </el-col>
                        </el-row>
                      </div>
                    </div>
                    <span slot="footer" class="dialog-footer">
                      <el-button @click="commitmentDialogVisible = false"
                        >关 闭</el-button
                      >
                      <el-button
                        type="primary"
                        @click="handlePrintCommitment(currentCommitment)"
                        >打 印</el-button
                      >
                    </span>
                  </el-dialog>
                </el-tab-pane>

                <!-- 岗位应急处置卡 -->
                <el-tab-pane label="岗位应急处置卡" name="emergencyCard">
                  <el-table
                    :data="emergencyCardList"
                    style="width: 100%"
                    border
                  >
                    <el-table-column
                      type="index"
                      label="序号"
                      width="60"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="riskArea"
                      label="风险区域"
                      min-width="180"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="responsiblePerson"
                      label="责任人"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="responsiblePhone"
                      label="责任人联系方式"
                      width="130"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="updateTime"
                      label="更新时间"
                      width="160"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column label="操作" width="100" align="center">
                      <template slot-scope="scope">
                        <el-button
                          type="text"
                          size="small"
                          @click="handleViewEmergencyCard(scope.row)"
                        >
                          详情
                        </el-button>
                      </template>
                    </el-table-column>
                  </el-table>

                  <!-- 应急处置卡详情弹窗 -->
                  <el-dialog
                    title="岗位应急处置卡详情"
                    :visible.sync="emergencyCardDialogVisible"
                    width="900px"
                    :close-on-click-modal="false"
                    custom-class="emergency-card-dialog"
                  >
                    <div
                      v-if="currentEmergencyCard"
                      class="emergency-card-detail"
                    >
                      <!-- 基本信息 -->
                      <div class="detail-section">
                        <div class="section-title">基本信息</div>
                        <el-descriptions :column="2" border>
                          <el-descriptions-item label="风险区域">{{
                            currentEmergencyCard.riskArea
                          }}</el-descriptions-item>
                          <el-descriptions-item label="责任人">{{
                            currentEmergencyCard.responsiblePerson
                          }}</el-descriptions-item>
                          <el-descriptions-item label="联系电话">{{
                            currentEmergencyCard.responsiblePhone
                          }}</el-descriptions-item>
                          <el-descriptions-item label="更新时间">{{
                            currentEmergencyCard.updateTime
                          }}</el-descriptions-item>
                        </el-descriptions>
                      </div>

                      <!-- 应急类型和风险等级 -->
                      <div class="detail-section">
                        <div class="section-title">应急类型和风险等级</div>
                        <el-card shadow="never">
                          <el-tag type="danger" size="medium">{{
                            currentEmergencyCard.emergencyType
                          }}</el-tag>
                          <el-tag
                            type="warning"
                            size="medium"
                            style="margin-left: 10px"
                            >{{ currentEmergencyCard.emergencyLevel }}</el-tag
                          >
                        </el-card>
                      </div>

                      <!-- 警示标志 -->
                      <div class="detail-section">
                        <div class="section-title">警示标志</div>
                        <el-alert
                          :title="currentEmergencyCard.warningSign"
                          type="warning"
                          :closable="false"
                          show-icon
                        >
                        </el-alert>
                      </div>

                      <!-- 应急物资 -->
                      <div class="detail-section">
                        <div class="section-title">应急物资</div>
                        <el-card shadow="never">
                          <div class="supplies-list">
                            <el-tag
                              v-for="(item,
                              index) in currentEmergencyCard.emergencySupplies.split(
                                '、'
                              )"
                              :key="index"
                              size="medium"
                              style="margin: 5px"
                            >
                              {{ item }}
                            </el-tag>
                          </div>
                        </el-card>
                      </div>

                      <!-- 应急处置措施 -->
                      <div class="detail-section">
                        <div class="section-title">应急处置措施</div>
                        <el-card shadow="never">
                          <div class="measures-list">
                            <div
                              v-for="(measure,
                              index) in currentEmergencyCard.emergencyMeasures"
                              :key="index"
                              class="measure-item"
                            >
                              {{ measure }}
                            </div>
                          </div>
                        </el-card>
                      </div>

                      <!-- 应急联系人 -->
                      <div class="detail-section">
                        <div class="section-title">应急联系人</div>
                        <el-table
                          :data="currentEmergencyCard.contacts"
                          border
                          style="width: 100%"
                        >
                          <el-table-column
                            prop="name"
                            label="姓名"
                            width="120"
                            align="center"
                          >
                          </el-table-column>
                          <el-table-column
                            prop="role"
                            label="职责"
                            min-width="150"
                            align="center"
                          >
                          </el-table-column>
                          <el-table-column
                            prop="phone"
                            label="联系电话"
                            width="150"
                            align="center"
                          >
                          </el-table-column>
                        </el-table>
                      </div>
                    </div>
                    <span slot="footer" class="dialog-footer">
                      <el-button @click="emergencyCardDialogVisible = false"
                        >关 闭</el-button
                      >
                      <el-button
                        type="primary"
                        @click="handlePrintEmergencyCard"
                        >打 印</el-button
                      >
                    </span>
                  </el-dialog>
                </el-tab-pane>
              </el-tabs>
            </el-card>
          </template>
        </el-col>
      </el-row>
    </div>
  </page-card>
</template>

<script>
export default {
  name: "TeamDashboard",
  data() {
    return {
      // 树形结构过滤文本
      filterText: "",
      // 当前选中的班组信息
      currentTeam: {},
      // 部门班组树数据
      treeData: [
        {
          id: 1,
          label: "生产部",
          children: [
            {
              id: 11,
              label: "一号班组"
            },
            {
              id: 12,
              label: "二号班组"
            }
          ]
        },
        {
          id: 2,
          label: "安全部",
          children: [
            {
              id: 21,
              label: "安全检查班组"
            }
          ]
        }
      ],
      defaultProps: {
        children: "children",
        label: "label"
      },
      // 班组园地相关数据
      activeTab: "news",
      // 活动列表数据
      activityList: [
        {
          date: "2024-01-15",
          title: "班组安全培训活动",
          photos: [
            {
              url:
                "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop"
            },
            {
              url:
                "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=400&fit=crop"
            },
            {
              url:
                "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=400&fit=crop"
            }
          ]
        },
        {
          date: "2024-01-20",
          title: "团队拓展训练",
          photos: [
            {
              url:
                "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&h=400&fit=crop"
            },
            {
              url:
                "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop"
            },
            {
              url:
                "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=400&fit=crop"
            }
          ]
        },
        {
          date: "2024-01-25",
          title: "文化建设活动",
          photos: [
            {
              url:
                "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=400&fit=crop"
            },
            {
              url:
                "https://images.unsplash.com/photo-1527525443983-6e60c75fff46?w=800&h=400&fit=crop"
            },
            {
              url:
                "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&h=400&fit=crop"
            }
          ]
        }
      ],
      // 人员资质列表
      qualificationList: [
        {
          name: "张三",
          position: "班长",
          certificates: [
            {
              certType: "特种作业证",
              certNo: "XZ2024001",
              expireDate: "2025-01-01",
              status: "有效"
            },
            {
              certType: "安全管理证",
              certNo: "AQ2024002",
              expireDate: "2024-12-31",
              status: "有效"
            }
          ]
        },
        {
          name: "李四",
          position: "技术员",
          certificates: [
            {
              certType: "电工证",
              certNo: "DG2024003",
              expireDate: "2024-06-30",
              status: "有效"
            },
            {
              certType: "焊工证",
              certNo: "HG2024004",
              expireDate: "2024-03-31",
              status: "即将过期"
            }
          ]
        }
      ],
      // 设备列表数据
      equipmentList: [
        {
          name: "数控车床",
          code: "EQ2024001",
          model: "CK6136",
          lastMaintenance: "2024-01-15",
          status: "正常运行"
        },
        {
          name: "铣床",
          code: "EQ2024002",
          model: "XK5750",
          lastMaintenance: "2024-01-20",
          status: "维护中"
        },
        {
          name: "焊接机",
          code: "EQ2024003",
          model: "WS-400",
          lastMaintenance: "2024-01-10",
          status: "待检修"
        },
        {
          name: "空压机",
          code: "EQ2024004",
          model: "SA-100",
          lastMaintenance: "2024-01-18",
          status: "正常运行"
        }
      ],
      // 班组标准化当前激活的标签
      standardActiveTab: "safetyGoal",

      // 安全培训列表数据
      trainingList: [
        {
          plan: "特种设备安全操作培训",
          planTime: "2024-03-15",
          attendance: "100%",
          trainer: "张工",
          location: "三楼培训室",
          content:
            "1.特种设备安全操作规程\n2.特种设备事故案例分析\n3.应急处置方案演练",
          requirements:
            "1.特种设备操作人员必须参加\n2.带好劳保用品\n3.提前10分钟到场",
          attendees: [
            {
              name: "张三",
              department: "生产部",
              position: "操作工",
              status: "已签到"
            },
            {
              name: "李四",
              department: "生产部",
              position: "操作工",
              status: "已签到"
            },
            {
              name: "王五",
              department: "生产部",
              position: "操作工",
              status: "已签到"
            }
          ]
        },
        {
          plan: "消防安全知识培训",
          planTime: "2024-03-20",
          attendance: "95%",
          trainer: "李工",
          location: "消防培训基地",
          content: "1.消防器材使用方法\n2.火灾逃生技能\n3.消防应急预案演练",
          requirements: "1.全体员工必须参加\n2.穿工作服\n3.准时到场",
          attendees: [
            {
              name: "张三",
              department: "生产部",
              position: "操作工",
              status: "已签到"
            },
            {
              name: "李四",
              department: "生产部",
              position: "操作工",
              status: "已签到"
            },
            {
              name: "王五",
              department: "生产部",
              position: "操作工",
              status: "未签到"
            }
          ]
        },
        {
          plan: "安全生产责任制培训",
          planTime: "2024-03-25",
          attendance: "90%",
          trainer: "王工",
          location: "二楼会议室",
          content: "1.安全生产法律法规\n2.岗位安全职责\n3.事故案例分析",
          requirements: "1.各班组长必须参加\n2.带好笔记本\n3.提前5分钟到场",
          attendees: [
            {
              name: "张三",
              department: "生产部",
              position: "班组长",
              status: "已签到"
            },
            {
              name: "李四",
              department: "安全部",
              position: "班组长",
              status: "已签到"
            },
            {
              name: "王五",
              department: "质检部",
              position: "班组长",
              status: "未签到"
            }
          ]
        }
      ],

      // 班组应急小组列表
      emergencyTeamList: [
        {
          position: "组长",
          name: "张三",
          duties: [
            "负责应急救援的组织和指挥工作",
            "组织制定应急救援预案",
            "组织应急救援演练",
            "确保应急救援物资的储备",
            "事故发生时及时组织救援",
            "负责与上级部门的沟通协调"
          ]
        },
        {
          position: "副组长",
          name: "李四",
          duties: [
            "协助组长开展应急救援工作",
            "负责现场应急救援的具体实施",
            "组织开展应急救援培训",
            "督促检查应急物资管理",
            "组长不在时代行组长职责"
          ]
        },
        {
          position: "小组成员",
          name: "王五",
          duties: [
            "熟悉应急救援预案",
            "掌握应急救援技能",
            "参与应急救援演练",
            "事故发生时服从指挥",
            "做好应急救援的后勤保障",
            "定期检查应急设备设施"
          ]
        }
      ],

      // 班组应急演练列表
      emergencyDrillList: [
        {
          date: "2024-01-10",
          location: "生产车间A区",
          planName: "特种设备事故应急演练方案",
          type: "实战演练",
          participants: 28,
          result: "合格",
          purpose:
            "提高班组对特种设备事故的应急处置能力，确保在发生事故时能够快速、有效地开展救援工作。",
          content:
            "模拟特种设备运行过程中发生故障导致的事故场景，开展应急救援演练。",
          process:
            "1. 事故警报发出\n2. 应急小组快速集结\n3. 实施现场救援\n4. 人员疏散与救护\n5. 事故处置与善后",
          summary: "演练过程基本顺畅，各环节衔接及时，达到了预期目标。",
          improvement:
            "1. 进一步缩短响应时间\n2. 加强各小组之间的协调配合\n3. 完善应急物资储备"
        },
        {
          date: "2024-01-25",
          location: "安全培训室",
          planName: "消防应急疏散演练方案",
          type: "桌面演练",
          participants: 15,
          result: "合格",
          purpose: "熟悉掌握火灾发生时的应急处置流程，提高班组消防应急能力。",
          content:
            "开展消防应急疏散演练，包括火情报警、扑救初期火灾、人员疏散等内容。",
          process:
            "1. 火灾报警\n2. 启动应急预案\n3. 组织人员疏散\n4. 实施灭火行动\n5. 清点人数与总结",
          summary:
            "参演人员能够按照预案要求完成各项任务，体现了良好的应急意识和协作能力。",
          improvement:
            "1. 强化个人防护意识\n2. 优化疏散路线设置\n3. 加强消防设备使用培训"
        }
      ],
      // 安全责任书列表
      responsibilityList: [
        {
          name: "张三",
          fileName: "2024年安全生产责任书-张三",
          code: "AQ2024001",
          signDate: "2024-01-15",
          manager: "李主管"
        },
        {
          name: "李四",
          fileName: "2024年安全生产责任书-李四",
          code: "AQ2024002",
          signDate: "2024-01-15",
          manager: "李主管"
        },
        {
          name: "王五",
          fileName: "2024年安全生产责任书-王五",
          code: "AQ2024003",
          signDate: "2024-01-15",
          manager: "李主管"
        }
      ],

      // 弹窗控制
      dialogVisible: false,
      currentFile: null,

      // 风险识别与控制措施列表
      riskControlList: [
        {
          activity: "高处作业",
          hazards: [
            {
              name: "坠落",
              existingEnergy: "重力势能",
              dangerFactors: "高空坠落、物体打击",
              category: "物理危险源",
              accident: "人员坠落伤亡事故",
              engineeringMeasures:
                "1.设置安全防护栏杆 2.安装安全网 3.配备安全带及其他防护用品",
              managementMeasures:
                "1.制定专项施工方案 2.专人监护 3.定期检查防护设施 4.开展安全教育培训",
              inherentRisk: {
                L: 6,
                E: 6,
                C: 7,
                D: 3,
                level: "重大风险",
                basis: "GB/T 13861-2009"
              },
              residualRisk: {
                L: 3,
                E: 3,
                C: 4,
                D: 1,
                level: "一般风险"
              }
            },
            {
              name: "物体打击",
              existingEnergy: "重力势能、动能",
              dangerFactors: "物体坠落、摆动、碰撞",
              category: "物理危险源",
              accident: "物体打击伤害事故",
              engineeringMeasures: "1.设置安全警戒区 2.安装防护棚 3.工具系绳",
              managementMeasures:
                "1.规范作业流程 2.加强现场管理 3.配备安全帽等防护用品",
              inherentRisk: {
                L: 5,
                E: 5,
                C: 6,
                D: 2,
                level: "较大风险",
                basis: "GB/T 13861-2009"
              },
              residualRisk: {
                L: 2,
                E: 2,
                C: 3,
                D: 1,
                level: "低风险"
              }
            }
          ]
        },
        {
          activity: "动火作业",
          hazards: [
            {
              name: "火灾爆炸",
              existingEnergy: "化学能、热能",
              dangerFactors: "明火、高温、易燃易爆物质",
              category: "火灾爆炸危险源",
              accident: "火灾、爆炸事故",
              engineeringMeasures:
                "1.配备消防设施 2.通风降温 3.安装可燃气体检测报警装置",
              managementMeasures:
                "1.办理动火工作票 2.清除易燃物 3.专人监护 4.定时检测可燃气体浓度",
              inherentRisk: {
                L: 6,
                E: 5,
                C: 7,
                D: 3,
                level: "重大风险",
                basis: "GB/T 13861-2009"
              },
              residualRisk: {
                L: 3,
                E: 2,
                C: 4,
                D: 1,
                level: "一般风险"
              }
            }
          ]
        },
        {
          activity: "有限空间作业",
          hazards: [
            {
              name: "中毒窒息",
              existingEnergy: "有毒有害气体",
              dangerFactors: "缺氧、有毒气体积聚",
              category: "职业危害源",
              accident: "中毒窒息事故",
              engineeringMeasures:
                "1.安装通风设备 2.配备气体检测仪 3.设置应急救援设施",
              managementMeasures:
                "1.办理作业许可 2.检测有害气体 3.专人监护 4.配备呼吸防护用品",
              inherentRisk: {
                L: 6,
                E: 5,
                C: 7,
                D: 3,
                level: "重大风险",
                basis: "GB/T 13861-2009"
              },
              residualRisk: {
                L: 3,
                E: 2,
                C: 4,
                D: 1,
                level: "一般风险"
              }
            }
          ]
        }
      ],

      // 危险源详情弹窗控制
      hazardDialogVisible: false,
      currentActivity: null,

      // 危险点巡回检查记录列表
      inspectionRecordList: [
        {
          dangerPointName: "高处作业区域",
          records: [
            {
              checkDate: "2024-01-15",
              inspector: "张三",
              checkItems: "安全防护设施、警示标识、作业人员防护用品",
              checkResult: "合格",
              problems: "无",
              measures: "继续保持",
              status: "已完成"
            },
            {
              checkDate: "2024-01-20",
              inspector: "李四",
              checkItems: "安全网状态、防护栏牢固性",
              checkResult: "不合格",
              problems: "部分安全网有破损",
              measures: "更换破损安全网",
              status: "整改中"
            }
          ]
        },
        {
          dangerPointName: "动火作业区域",
          records: [
            {
              checkDate: "2024-01-16",
              inspector: "王五",
              checkItems: "消防设施、可燃气体检测、警戒区设置",
              checkResult: "合格",
              problems: "无",
              measures: "继续保持",
              status: "已完成"
            },
            {
              checkDate: "2024-01-21",
              inspector: "赵六",
              checkItems: "灭火器压力、应急通道",
              checkResult: "不合格",
              problems: "两个灭火器压力不足",
              measures: "更换新灭火器",
              status: "已完成"
            }
          ]
        },
        {
          dangerPointName: "有限空间作业区域",
          records: [
            {
              checkDate: "2024-01-17",
              inspector: "张三",
              checkItems: "通风设备、气体检测仪、应急设施",
              checkResult: "不合格",
              problems: "通风设备运转异常",
              measures: "维修通风设备",
              status: "待整改"
            },
            {
              checkDate: "2024-01-22",
              inspector: "李四",
              checkItems: "有毒气体浓度、氧气含量",
              checkResult: "合格",
              problems: "无",
              measures: "继续保持",
              status: "已完成"
            }
          ]
        }
      ],

      // 检查记录详情弹窗控制
      inspectionDialogVisible: false,
      currentInspection: null,

      // 安全目标列表数据
      safetyGoalList: [
        {
          indicator: "重大安全事故",
          value: "杜绝发生"
        },
        {
          indicator: "一般安全事故",
          value: "≤1次/年"
        },
        {
          indicator: "设备完好率",
          value: "≥98%"
        },
        {
          indicator: "安全培训完成率",
          value: "100%"
        },
        {
          indicator: "安全检查覆盖率",
          value: "100%"
        },
        {
          indicator: "隐患整改率",
          value: "100%"
        },
        {
          indicator: "员工安全考核合格率",
          value: "≥95%"
        },
        {
          indicator: "安全生产投入",
          value: "按计划完成"
        }
      ],

      // 安全目标考核列表数据
      safetyAssessmentList: [
        {
          indicator: "重大安全事故",
          target: "杜绝发生",
          q1: "达标",
          q2: "达标",
          q3: "达标",
          q4: "达标"
        },
        {
          indicator: "一般安全事故",
          target: "≤1次/年",
          q1: "达标",
          q2: "达标",
          q3: "未达标",
          q4: "达标"
        },
        {
          indicator: "设备完好率",
          target: "≥98%",
          q1: "达标（98.5%）",
          q2: "达标（98.2%）",
          q3: "达标（98.7%）",
          q4: "基本达标（97.9%）"
        },
        {
          indicator: "安全培训完成率",
          target: "100%",
          q1: "达标（100%）",
          q2: "基本达标（95%）",
          q3: "达标（100%）",
          q4: "达标（100%）"
        },
        {
          indicator: "安全检查覆盖率",
          target: "100%",
          q1: "达标（100%）",
          q2: "达标（100%）",
          q3: "达标（100%）",
          q4: "达标（100%）"
        },
        {
          indicator: "隐患整改率",
          target: "100%",
          q1: "基本达标（95%）",
          q2: "达标（100%）",
          q3: "达标（100%）",
          q4: "达标（100%）"
        },
        {
          indicator: "员工安全考核合格率",
          target: "≥95%",
          q1: "达标（97%）",
          q2: "达标（98%）",
          q3: "基本达标（95%）",
          q4: "达标（96%）"
        },
        {
          indicator: "安全生产投入",
          target: "按计划完成",
          q1: "达标（100%）",
          q2: "达标（100%）",
          q3: "达标（100%）",
          q4: "达标（100%）"
        }
      ],

      // 培训详情弹窗控制
      trainingDialogVisible: false,
      currentTraining: null,

      // 演练详情弹窗控制
      drillDialogVisible: false,
      currentDrill: null,

      // 职业病危害公示栏当前激活的标签
      hazardActiveTab: "regulations",

      // 职业卫生规章制度列表
      occupationalRegulations: [
        {
          name: "职业病危害防治责任制度",
          publishDate: "2024-01-01",
          status: "有效"
        },
        {
          name: "职业卫生培训教育制度",
          publishDate: "2024-01-01",
          status: "有效"
        },
        {
          name: "职业病危害告知制度",
          publishDate: "2024-01-01",
          status: "有效"
        }
      ],

      // 职业卫生操作规程列表
      occupationalProcedures: [
        {
          name: "喷漆作业操作规程",
          position: "喷漆工",
          hazardType: "化学品危害",
          preparation:
            "1. 检查个人防护用品是否完好\n2. 确认通风设施运行正常\n3. 检查消防设施是否到位\n4. 准备必要的应急处置设备",
          procedure:
            "1. 作业前检查防护用品\n2. 确保通风设施正常运行\n3. 按要求佩戴防护面具\n4. 作业时保持良好通风\n5. 定期检查更换防护装备",
          protection:
            "1. 佩戴防毒面具\n2. 穿戴防护服\n3. 佩戴防护手套\n4. 使用防护眼镜",
          attention:
            "1. 严禁在作业区域吸烟\n2. 保持作业场所通风良好\n3. 发现异常及时报告\n4. 定期进行职业健康体检"
        },
        {
          name: "电焊作业操作规程",
          position: "电焊工",
          hazardType: "物理危害",
          preparation:
            "1. 检查焊接设备完好性\n2. 确认工作场所通风条件\n3. 检查防护用品是否齐全\n4. 清理作业区域易燃物",
          procedure:
            "1. 检查焊接防护设备\n2. 佩戴防护面罩和手套\n3. 确保通风除尘设备运行\n4. 保持工作区域通风\n5. 做好防火安全措施",
          protection:
            "1. 佩戴焊接面罩\n2. 穿戴阻燃工作服\n3. 使用绝缘手套\n4. 佩戴防护鞋",
          attention:
            "1. 确保接地良好\n2. 注意电源线绝缘\n3. 防止焊接飞溅\n4. 保持作业区域通风"
        }
      ],

      // 职业病危害事故应急救援措施列表
      hazardEmergencyMeasures: [
        {
          accidentType: "化学品泄露",
          measures:
            "1. 立即疏散现场人员\n2. 启动应急通风设备\n3. 穿戴防护装备处置泄露\n4. 及时送医救治\n5. 封锁现场进行处理",
          equipment: "防毒面具、防护服、急救箱"
        },
        {
          accidentType: "粉尘超标",
          measures:
            "1. 停止作业疏散人员\n2. 开启除尘净化设备\n3. 检查除尘系统故障\n4. 佩戴防尘口罩\n5. 待浓度降低后复工",
          equipment: "防尘口罩、排风机、检测仪"
        }
      ],

      // 职业病危害因素检测结果列表
      hazardDetectionResults: [
        {
          hazardFactor: "粉尘",
          location: "打磨工位",
          detectionValue: "8.5mg/m³",
          standard: "10mg/m³",
          result: "合格",
          date: "2024-01-15"
        },
        {
          hazardFactor: "噪声",
          location: "冲压车间",
          detectionValue: "85dB(A)",
          standard: "85dB(A)",
          result: "合格",
          date: "2024-01-15"
        },
        {
          hazardFactor: "苯",
          location: "喷漆房",
          detectionValue: "15mg/m³",
          standard: "10mg/m³",
          result: "不合格",
          date: "2024-01-15"
        }
      ],

      // 操作规程详情弹窗控制
      procedureDialogVisible: false,
      currentProcedure: null,

      // 三卡管理栏目相关数据
      threeCardActiveTab: "riskNotification",
      safetyCommitmentList: [
        {
          name: "张三",
          position: "班组长",
          department: "生产一班",
          signDate: "2024-01-15",
          validDate: "2024-12-31",
          status: "已签署",
          commitmentType: "班组长安全责任承诺书",
          commitmentContent: [
            "1. 严格遵守国家安全生产法律法规",
            "2. 认真执行公司安全生产规章制度",
            "3. 及时发现和消除安全隐患",
            "4. 定期组织班组安全教育培训",
            "5. 确保班组安全生产目标的实现"
          ],
          safetyDuties: [
            "1. 负责班组日常安全管理工作",
            "2. 组织开展班组安全活动",
            "3. 监督检查班组成员安全操作",
            "4. 及时报告安全生产异常情况",
            "5. 做好班组安全记录和统计工作"
          ],
          assessmentCriteria: [
            "1. 班组安全事故发生率",
            "2. 安全培训完成率",
            "3. 安全检查整改率",
            "4. 安全活动参与率",
            "5. 安全制度执行率"
          ]
        },
        {
          name: "李四",
          position: "安全员",
          department: "生产一班",
          signDate: "2024-01-15",
          validDate: "2024-12-31",
          status: "已签署",
          commitmentType: "安全员安全责任承诺书",
          commitmentContent: [
            "1. 协助班组长做好安全管理工作",
            "2. 开展日常安全检查和隐患排查",
            "3. 督促员工正确使用劳保用品",
            "4. 参与安全事故调查和处理",
            "5. 做好安全技术交底工作"
          ],
          safetyDuties: [
            "1. 执行安全检查制度",
            "2. 监督安全操作规程执行",
            "3. 检查劳保用品使用情况",
            "4. 协助开展安全教育培训",
            "5. 做好安全隐患整改跟踪"
          ],
          assessmentCriteria: [
            "1. 安全检查完成率",
            "2. 隐患整改及时率",
            "3. 安全培训参与率",
            "4. 安全记录完整率",
            "5. 事故预防有效率"
          ]
        },
        {
          name: "王五",
          position: "操作工",
          department: "生产一班",
          signDate: "2024-01-15",
          validDate: "2024-12-31",
          status: "已签署",
          commitmentType: "操作工安全责任承诺书",
          commitmentContent: [
            "1. 严格遵守安全操作规程",
            "2. 正确佩戴和使用劳保用品",
            "3. 及时报告安全隐患",
            "4. 参加安全教育培训",
            "5. 遵守岗位安全规定"
          ],
          safetyDuties: [
            "1. 执行安全操作规程",
            "2. 做好设备安全检查",
            "3. 保持工作场所整洁",
            "4. 参与安全活动",
            "5. 配合安全检查工作"
          ],
          assessmentCriteria: [
            "1. 安全操作规范性",
            "2. 劳保用品使用率",
            "3. 安全培训出勤率",
            "4. 安全制度遵守率",
            "5. 工作场所整洁率"
          ]
        },
        {
          name: "赵六",
          position: "操作工",
          department: "生产一班",
          signDate: "2024-01-15",
          validDate: "2024-12-31",
          status: "未签署",
          commitmentType: "操作工安全责任承诺书",
          commitmentContent: [
            "1. 严格遵守安全操作规程",
            "2. 正确佩戴和使用劳保用品",
            "3. 及时报告安全隐患",
            "4. 参加安全教育培训",
            "5. 遵守岗位安全规定"
          ],
          safetyDuties: [
            "1. 执行安全操作规程",
            "2. 做好设备安全检查",
            "3. 保持工作场所整洁",
            "4. 参与安全活动",
            "5. 配合安全检查工作"
          ],
          assessmentCriteria: [
            "1. 安全操作规范性",
            "2. 劳保用品使用率",
            "3. 安全培训出勤率",
            "4. 安全制度遵守率",
            "5. 工作场所整洁率"
          ]
        }
      ],
      currentCommitment: null,
      commitmentDialogVisible: false,
      emergencyCardList: [
        {
          riskArea: "高处作业区域",
          responsiblePerson: "张三",
          responsiblePhone: "13800138001",
          updateTime: "2024-01-15",
          emergencyType: "坠落事故",
          emergencyLevel: "重大风险",
          warningSign: "禁止在无防护措施的情况下进行高处作业",
          emergencySupplies: "安全带、安全网、急救箱",
          emergencyMeasures: [
            "1. 立即停止作业，疏散无关人员",
            "2. 拨打120急救电话",
            "3. 保护事故现场",
            "4. 对伤员进行必要的救护",
            "5. 向上级部门报告事故情况"
          ],
          contacts: [
            { name: "张三", role: "安全负责人", phone: "13800138001" },
            { name: "李四", role: "医护人员", phone: "13800138002" },
            { name: "王五", role: "应急救援组长", phone: "13800138003" }
          ]
        },
        {
          riskArea: "动火作业区域",
          responsiblePerson: "李四",
          responsiblePhone: "13800138002",
          updateTime: "2024-01-16",
          emergencyType: "火灾事故",
          emergencyLevel: "重大风险",
          warningSign: "禁止携带火种，严禁烟火",
          emergencySupplies: "灭火器、消防栓、防毒面具",
          emergencyMeasures: [
            "1. 立即切断电源和气源",
            "2. 使用灭火器进行初期火灾扑救",
            "3. 拨打119报警",
            "4. 组织人员疏散",
            "5. 向上级部门报告火情"
          ],
          contacts: [
            { name: "李四", role: "消防负责人", phone: "13800138002" },
            { name: "赵六", role: "疏散引导员", phone: "13800138004" },
            { name: "钱七", role: "应急救援员", phone: "13800138005" }
          ]
        },
        {
          riskArea: "有限空间作业区域",
          responsiblePerson: "王五",
          responsiblePhone: "13800138003",
          updateTime: "2024-01-17",
          emergencyType: "中毒窒息事故",
          emergencyLevel: "重大风险",
          warningSign: "禁止在未经检测和通风的情况下进入",
          emergencySupplies: "空气呼吸器、气体检测仪、救生绳",
          emergencyMeasures: [
            "1. 立即停止作业，撤离作业人员",
            "2. 佩戴空气呼吸器进行救援",
            "3. 拨打120急救电话",
            "4. 对中毒人员进行紧急救护",
            "5. 向上级部门报告事故情况"
          ],
          contacts: [
            { name: "王五", role: "作业负责人", phone: "13800138003" },
            { name: "孙八", role: "医疗救护员", phone: "13800138006" },
            { name: "周九", role: "应急救援员", phone: "13800138007" }
          ]
        }
      ],
      currentEmergencyCard: null,
      emergencyCardDialogVisible: false,
      // 三卡管理相关数据
      riskNotificationList: [
        {
          positionName: "高处作业操作工",
          riskLevel: "重大风险",
          riskFactors: [
            {
              name: "高处坠落",
              type: "物理危害",
              consequence: "可能造成人员伤亡",
              preventiveMeasures: [
                "1. 正确佩戴安全带",
                "2. 系牢安全绳",
                "3. 检查防护设施",
                "4. 保持工作平台整洁"
              ],
              protectiveEquipment: ["安全帽", "安全带", "防滑鞋", "防护手套"]
            },
            {
              name: "物体打击",
              type: "物理危害",
              consequence: "可能造成人员受伤",
              preventiveMeasures: [
                "1. 设置安全警戒区",
                "2. 工具系绳使用",
                "3. 规范放置材料",
                "4. 佩戴防护用品"
              ],
              protectiveEquipment: ["安全帽", "防护眼镜", "防护手套"]
            }
          ],
          emergencyMeasures: [
            "1. 立即停止作业",
            "2. 拨打急救电话",
            "3. 采取紧急救援",
            "4. 保护事故现场",
            "5. 上报相关部门"
          ],
          updateTime: "2024-01-15"
        },
        {
          positionName: "电气作业工",
          riskLevel: "重大风险",
          riskFactors: [
            {
              name: "触电",
              type: "电气危害",
              consequence: "可能造成人员伤亡",
              preventiveMeasures: [
                "1. 执行停电作业",
                "2. 验电确认无电",
                "3. 执行接地措施",
                "4. 悬挂警示标志"
              ],
              protectiveEquipment: ["绝缘手套", "绝缘鞋", "绝缘工具", "验电笔"]
            },
            {
              name: "电弧灼伤",
              type: "电气危害",
              consequence: "可能造成烧伤",
              preventiveMeasures: [
                "1. 穿戴防护用品",
                "2. 使用绝缘工具",
                "3. 保持安全距离",
                "4. 检查防护设备"
              ],
              protectiveEquipment: [
                "防护面罩",
                "阻燃工作服",
                "绝缘手套",
                "绝缘鞋"
              ]
            }
          ],
          emergencyMeasures: [
            "1. 切断电源",
            "2. 拨打急救电话",
            "3. 进行心肺复苏",
            "4. 采取救援措施",
            "5. 上报相关部门"
          ],
          updateTime: "2024-01-15"
        },
        {
          positionName: "焊接工",
          riskLevel: "较大风险",
          riskFactors: [
            {
              name: "火灾爆炸",
              type: "火灾危害",
              consequence: "可能造成火灾事故",
              preventiveMeasures: [
                "1. 清理易燃物",
                "2. 配备灭火器",
                "3. 通风换气",
                "4. 设置防火措施"
              ],
              protectiveEquipment: ["防火服", "焊接面罩", "防护手套", "防护鞋"]
            },
            {
              name: "烟尘危害",
              type: "职业危害",
              consequence: "可能影响呼吸系统",
              preventiveMeasures: [
                "1. 开启通风设备",
                "2. 佩戴防护用品",
                "3. 定期体检",
                "4. 工间休息"
              ],
              protectiveEquipment: ["防尘口罩", "防护眼镜", "防护手套"]
            }
          ],
          emergencyMeasures: [
            "1. 停止作业",
            "2. 启动消防设施",
            "3. 疏散人员",
            "4. 拨打报警电话",
            "5. 上报相关部门"
          ],
          updateTime: "2024-01-15"
        }
      ],
      // 风险告知卡弹窗控制
      riskCardDialogVisible: false,
      currentRiskCard: null,
      // 警示图片列表
      warningImages: [
        "path/to/warning-image-1.jpg",
        "path/to/warning-image-2.jpg",
        "path/to/warning-image-3.jpg"
      ]
    };
  },
  watch: {
    filterText(val) {
      this.$refs.deptTree.filter(val);
    }
  },
  methods: {
    // 树节点过滤方法
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    // 处理树节点点击
    handleNodeClick(data) {
      if (!data.children) {
        this.currentTeam = data;
        // 这里可以根据选中的班组ID加载对应的数据
        this.loadTeamData(data.id);
      }
    },
    // 加载班组数据
    loadTeamData(teamId) {
      // 这里添加加载班组数据的逻辑
      console.log("加载班组数据:", teamId);
    },
    // 查看标准化手册
    handleViewManual(manual) {
      // 实现查看手册逻辑
    },
    // 下载标准化手册
    handleDownloadManual(manual) {
      // 实现下载手册逻辑
    },
    // 获取进度条颜色
    getProgressColor(percentage) {
      if (percentage < 60) return "#F56C6C";
      if (percentage < 80) return "#E6A23C";
      return "#67C23A";
    },
    // 获取设备状态类型
    getEquipmentStatusType(status) {
      const statusMap = {
        正常运行: "success",
        维护中: "warning",
        待检修: "danger",
        停用: "info"
      };
      return statusMap[status] || "info";
    },
    // 查看责任书
    handleViewResponsibility(row) {
      this.currentFile = row;
      this.dialogVisible = true;
    },

    // 关闭弹窗
    handleDialogClose() {
      this.dialogVisible = false;
      this.currentFile = null;
    },
    // 打印责任书
    handlePrint() {
      window.print();
    },
    // 查看危险源详情
    handleViewHazards(row) {
      this.currentActivity = row;
      this.hazardDialogVisible = true;
    },

    // 获取风险等级样式
    getRiskLevelType(level) {
      const typeMap = {
        重大风险: "danger",
        较大风险: "warning",
        一般风险: "success",
        低风险: "info"
      };
      return typeMap[level] || "info";
    },
    // 查看检查记录详情
    handleViewInspection(row) {
      this.currentInspection = row;
      this.inspectionDialogVisible = true;
    },

    // 获取检查结果样式
    getCheckResultType(result) {
      return result === "合格" ? "success" : "danger";
    },

    // 获取整改状态样式
    getStatusType(status) {
      const typeMap = {
        已完成: "success",
        整改中: "warning",
        待整改: "danger"
      };
      return typeMap[status] || "info";
    },
    // 获取考核结果样式
    getAssessmentResultType(result) {
      const typeMap = {
        达标: "success",
        基本达标: "warning",
        未达标: "danger"
      };
      return typeMap[result] || "info";
    },
    // 查看培训详情
    handleViewTraining(row) {
      this.currentTraining = row;
      this.trainingDialogVisible = true;
    },

    // 获取签到率样式
    getAttendanceType(attendance) {
      const rate = parseInt(attendance);
      if (rate >= 95) return "success";
      if (rate >= 90) return "warning";
      return "danger";
    },
    // 查看演练详情
    handleViewDrillDetail(drill) {
      this.currentDrill = drill;
      this.drillDialogVisible = true;
    },
    // 查看操作规程详情
    handleViewProcedure(procedure) {
      this.currentProcedure = procedure;
      this.procedureDialogVisible = true;
    },
    // 查看安全职责承诺书详情
    handleViewCommitment(row) {
      this.currentCommitment = row;
      this.commitmentDialogVisible = true;
    },
    // 打印安全职责承诺书
    handlePrintCommitment(row) {
      // 实现打印安全职责承诺书逻辑
    },
    // 查看应急处置卡详情
    handleViewEmergencyCard(row) {
      this.currentEmergencyCard = row;
      this.emergencyCardDialogVisible = true;
    },
    // 打印应急处置卡
    handlePrintEmergencyCard() {
      window.print();
    },
    // 获取应急类型对应的标签类型
    getEmergencyTypeTag(type) {
      const typeMap = {
        火灾: "danger",
        中毒窒息: "warning",
        机械伤害: "info"
      };
      return typeMap[type] || "primary";
    },
    // 获取危害类型对应的标签类型
    getHazardTypeTag(type) {
      const typeMap = {
        物理危害: "danger",
        化学危害: "warning",
        机械危害: "info",
        电气危害: "danger",
        职业病危害: "warning"
      };
      return typeMap[type] || "info";
    },
    // 打印风险告知卡
    handlePrintRiskCard() {
      window.print();
    },
    // 获取文件图标样式
    getFileIconClass(fileName) {
      if (fileName.endsWith(".pdf")) {
        return "el-icon-document";
      } else if (fileName.endsWith(".png") || fileName.endsWith(".jpg")) {
        return "el-icon-picture-outline";
      }
      return "el-icon-document";
    },
    // 处理附件下载
    handleDownloadAttachment(file) {
      // 实现附件下载逻辑
      console.log("下载附件:", file.name);
    },
    getFileIcon(fileName) {
      if (fileName.endsWith(".pdf")) {
        return "el-icon-document";
      }
      return "el-icon-picture-outline";
    },
    downloadFile(file) {
      console.log("下载文件:", file.fileName);
    },
    // 查看岗位风险告知卡详情
    handleViewRiskCard(row) {
      this.currentRiskCard = row;
      this.riskCardDialogVisible = true;
    }
    // 查看安全职责承诺书详情
    // handleViewCommitment(row) {
    //     console.log('查看安全职责承诺书详情:', row);
    //     this.commitmentDialogVisible = true;
    // }
  }
};
</script>

<style lang="scss" scoped>
.team-dashboard {
  .tree-card {
    margin-bottom: 20px;
    .el-input {
      margin-bottom: 15px;
    }
    .dept-tree {
      height: calc(100vh - 280px);
      overflow-y: auto;
    }
  }

  .dashboard-card {
    margin-bottom: 20px;
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }

  .qualification-card {
    ::v-deep .el-table {
      margin: 10px 0;

      th {
        background-color: #f5f7fa;
        color: #606266;
        font-weight: 500;
        font-size: 14px;
      }

      td {
        padding: 8px 0;
      }

      .el-tag {
        padding: 0 15px;
        height: 28px;
        line-height: 26px;
        font-size: 13px;
      }
    }
  }

  .equipment-card {
    ::v-deep .el-table {
      margin: 10px 0;

      th {
        background-color: #f5f7fa;
        color: #606266;
        font-weight: 500;
        font-size: 14px;
      }

      td {
        padding: 8px 0;
      }

      .el-tag {
        padding: 0 15px;
        height: 28px;
        line-height: 26px;
        font-size: 13px;
      }
    }
  }

  .empty-content {
    height: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .team-space-card {
    ::v-deep .el-table {
      .activity-photos {
        width: 100%;
        .el-carousel__container {
          height: 150px;
        }
        .el-image {
          width: 100%;
          height: 150px;
          border-radius: 4px;
        }
        .el-carousel__indicators {
          bottom: -20px;
        }
      }
    }
  }

  .assessment-item {
    text-align: center;
    padding: 20px;
    .item-title {
      margin-bottom: 15px;
      font-weight: bold;
    }
    .item-detail {
      margin-top: 15px;
      color: #606266;
      font-size: 14px;
    }
  }

  .standardization-card {
    ::v-deep .el-tabs__header {
      margin-bottom: 20px;
    }

    .safety-goal {
      padding: 10px;
    }

    .el-descriptions {
      margin: 10px 0;
    }

    ::v-deep .el-table {
      margin: 10px 0;
      th {
        background-color: #f5f7fa;
        color: #606266;
        font-weight: 500;
        font-size: 14px;
      }
      td {
        padding: 8px;
      }
    }
  }

  .responsibility-card {
    ::v-deep .el-table {
      margin: 10px 0;

      th {
        background-color: #f5f7fa;
        color: #606266;
        font-weight: 500;
        font-size: 14px;
      }

      td {
        padding: 8px 0;
      }
    }
  }

  .responsibility-dialog {
    .responsibility-preview {
      padding: 20px;
      background: #fff;

      .preview-header {
        margin-bottom: 30px;
        h2 {
          font-size: 24px;
          margin-bottom: 10px;
        }
        p {
          color: #666;
        }
      }

      .preview-content {
        .preview-text {
          line-height: 1.8;
          margin-bottom: 20px;
          text-indent: 2em;
        }

        .responsibility-items {
          margin: 20px 0;
          h3 {
            font-size: 16px;
            margin: 15px 0 10px;
          }
          ol {
            padding-left: 20px;
            li {
              line-height: 1.8;
              margin-bottom: 10px;
            }
          }
        }

        .signature-area {
          margin-top: 50px;
          display: flex;
          justify-content: space-around;

          .sign-item {
            p {
              line-height: 1.8;
              margin-bottom: 10px;
            }
          }
        }
      }
    }
  }

  .text-center {
    text-align: center;
  }

  .risk-control-card {
    ::v-deep .el-table {
      margin: 10px 0;

      th {
        background-color: #f5f7fa;
        color: #606266;
        font-weight: 500;
        font-size: 14px;
      }

      td {
        padding: 8px 0;
      }

      .el-tag {
        margin: 2px 5px;
      }
    }
  }

  .hazard-dialog {
    .hazard-detail {
      .hazard-item {
        margin-bottom: 30px;

        h3 {
          margin: 10px 0;
          padding-left: 10px;
          border-left: 4px solid #409eff;
          font-size: 16px;
        }

        h4 {
          margin: 15px 0 10px;
          font-size: 14px;
          color: #606266;
        }

        .risk-evaluation {
          margin: 15px 0;
        }

        &:last-child {
          margin-bottom: 0;
        }

        ::v-deep {
          .el-table {
            th {
              background-color: #f5f7fa;
              color: #606266;
              font-weight: 500;
              padding: 8px;
            }

            td {
              padding: 8px;
            }
          }

          .info-table,
          .measures-table {
            td {
              white-space: pre-line;
              line-height: 1.5;
            }
          }

          .risk-table,
          .risk-level-table {
            td {
              text-align: center;
            }
          }

          .el-tag {
            padding: 0 15px;
            height: 28px;
            line-height: 26px;
            font-size: 13px;
          }
        }
      }
    }
  }

  .inspection-record-card {
    ::v-deep .el-table {
      margin: 10px 0;

      th {
        background-color: #f5f7fa;
        color: #606266;
        font-weight: 500;
        font-size: 14px;
      }

      td {
        padding: 8px 0;
      }
    }
  }

  .inspection-dialog {
    .inspection-detail {
      ::v-deep .el-table {
        th {
          background-color: #f5f7fa;
          color: #606266;
          font-weight: 500;
          padding: 8px;
        }

        td {
          padding: 8px;
          line-height: 1.5;
        }

        .el-tag {
          padding: 0 15px;
          height: 28px;
          line-height: 26px;
          font-size: 13px;
        }
      }
    }
  }

  .training-dialog {
    .training-detail {
      .detail-section {
        margin-bottom: 20px;

        &:last-child {
          margin-bottom: 0;
        }

        .section-title {
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 10px;
          padding-left: 10px;
          border-left: 4px solid #409eff;
          line-height: 1.4;
        }

        ::v-deep .el-table {
          th {
            background-color: #f5f7fa;
            color: #606266;
            font-weight: 500;
            padding: 8px;
          }

          td {
            padding: 12px 8px;
          }

          .el-tag {
            padding: 0 15px;
            height: 28px;
            line-height: 26px;
            font-size: 13px;
          }
        }

        .pre-line-text {
          white-space: pre-line;
          line-height: 1.8;
        }
      }
    }
  }

  .duty-item {
    line-height: 1.8;
    margin: 5px 0;
    padding-left: 10px;
  }

  .contact-info {
    color: #909399;
    font-size: 12px;
    margin-top: 5px;
  }

  .drill-dialog {
    .drill-detail {
      .detail-section {
        margin-bottom: 20px;

        &:last-child {
          margin-bottom: 0;
        }

        .section-title {
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 10px;
          padding-left: 10px;
          border-left: 4px solid #409eff;
          line-height: 1.4;
        }

        ::v-deep .el-table {
          th {
            background-color: #f5f7fa;
            color: #606266;
            font-weight: 500;
            padding: 8px;
          }

          td {
            padding: 12px 8px;
          }

          .el-tag {
            padding: 0 15px;
            height: 28px;
            line-height: 26px;
            font-size: 13px;
          }
        }

        .pre-line-text {
          white-space: pre-line;
          line-height: 1.8;
        }
      }
    }
  }

  .occupational-hazard-card {
    ::v-deep .el-tabs__header {
      margin-bottom: 20px;
    }

    .pre-line-text {
      white-space: pre-line;
      line-height: 1.8;
    }

    ::v-deep .el-table {
      margin: 10px 0;

      th {
        background-color: #f5f7fa;
        color: #606266;
        font-weight: 500;
        font-size: 14px;
      }

      td {
        padding: 8px;
      }

      .el-tag {
        padding: 0 15px;
        height: 28px;
        line-height: 26px;
        font-size: 13px;
      }
    }
  }

  .procedure-dialog {
    .procedure-detail {
      .detail-section {
        margin-bottom: 20px;

        &:last-child {
          margin-bottom: 0;
        }

        .section-title {
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 10px;
          padding-left: 10px;
          border-left: 4px solid #409eff;
          line-height: 1.4;
        }

        ::v-deep .el-table {
          th {
            background-color: #f5f7fa;
            color: #606266;
            font-weight: 500;
            padding: 8px;
          }

          td {
            padding: 12px 8px;
          }
        }

        .pre-line-text {
          white-space: pre-line;
          line-height: 1.8;
        }
      }
    }
  }

  .commitment-dialog {
    .commitment-detail {
      .detail-section {
        margin-bottom: 20px;

        &:last-child {
          margin-bottom: 0;
        }

        .section-title {
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 15px;
          padding-left: 10px;
          border-left: 4px solid #409eff;
          line-height: 1.4;
        }

        ::v-deep {
          .el-descriptions {
            margin-bottom: 15px;

            .el-descriptions-item__label {
              background-color: #f5f7fa;
              color: #606266;
              font-weight: 500;
              width: 120px;
            }
          }

          .el-tabs--border-card {
            box-shadow: none;
            border: 1px solid #dcdfe6;

            .el-tabs__header {
              background-color: #f5f7fa;
            }
          }

          .el-table {
            th {
              background-color: #f5f7fa;
              color: #606266;
              font-weight: 500;
              padding: 8px;
            }

            td {
              padding: 8px;
            }
          }
        }

        .commitment-content {
          padding: 15px;

          .content-title {
            font-size: 15px;
            font-weight: 500;
            color: #303133;
            margin-bottom: 15px;
          }

          .content-list {
            .content-item {
              margin-bottom: 10px;
              line-height: 1.8;
              color: #606266;
              padding-left: 20px;
              position: relative;

              &:last-child {
                margin-bottom: 0;
              }
            }
          }
        }

        .signature-area {
          padding: 20px 0;

          .signature-box {
            background-color: #f5f7fa;
            border-radius: 4px;
            padding: 15px;
            height: 100%;

            .signature-title {
              font-size: 14px;
              font-weight: 500;
              color: #303133;
              margin-bottom: 15px;
              text-align: center;
              border-bottom: 1px solid #dcdfe6;
              padding-bottom: 10px;
            }

            .signature-content {
              p {
                margin: 5px 0;
                color: #606266;
              }

              .signature-image {
                margin-top: 15px;
                text-align: center;

                img {
                  max-width: 120px;
                  max-height: 60px;
                }
              }
            }
          }
        }
      }
    }
  }

  .emergency-card-dialog {
    .emergency-card-detail {
      .detail-section {
        margin-bottom: 20px;

        &:last-child {
          margin-bottom: 0;
        }

        .section-title {
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 15px;
          padding-left: 10px;
          border-left: 4px solid #409eff;
          line-height: 1.4;
        }

        .supplies-list {
          .el-tag {
            margin: 5px;
          }
        }

        .measures-list {
          .measure-item {
            margin-bottom: 10px;
            line-height: 1.8;
            padding-left: 20px;
            position: relative;

            &:last-child {
              margin-bottom: 0;
            }
          }
        }

        ::v-deep {
          .el-descriptions {
            .el-descriptions-item__label {
              width: 120px;
              background-color: #f5f7fa;
            }
          }

          .el-table {
            th {
              background-color: #f5f7fa;
              color: #606266;
              font-weight: 500;
            }
          }

          .el-alert {
            margin: 0;
          }
        }
      }
    }
  }
}
</style>
