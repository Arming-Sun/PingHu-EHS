<!--
 * @Description: 文化建设组件
 * @Author: AI
 * @Date: 2024-04-02
-->

<template>
  <el-card class="culture-building" shadow="hover">
    <div slot="header" class="card-header">
      <span class="title">文化建设</span>
    </div>

    <div class="content-wrapper">
      <el-row :gutter="20">
        <!-- 先进人物 -->
        <el-col :span="12">
          <div class="section-card">
            <div class="section-header">
              <h4>先进人物</h4>
              <el-radio-group v-model="honorType" size="small">
                <el-radio-button label="year">年度</el-radio-button>
                <el-radio-button label="month">月度</el-radio-button>
              </el-radio-group>
            </div>
            <div class="honor-list">
              <el-card
                v-for="person in honorPersons"
                :key="person.id"
                shadow="hover"
                class="honor-card"
              >
                <div class="honor-info">
                  <el-avatar :size="60" :src="person.avatar"></el-avatar>
                  <div class="person-info">
                    <h5>{{ person.name }}</h5>
                    <p>{{ person.position }}</p>
                    <el-tag size="mini" type="success">{{
                      person.honor
                    }}</el-tag>
                  </div>
                </div>
                <div class="achievement">
                  {{ person.achievement }}
                </div>
              </el-card>
            </div>
          </div>
        </el-col>

        <!-- 点赞台与曝光台 -->
        <el-col :span="12">
          <div class="section-card">
            <div class="section-header">
              <h4>点赞台 / 曝光台</h4>
              <el-radio-group v-model="feedbackType" size="small">
                <el-radio-button label="praise">点赞台</el-radio-button>
                <el-radio-button label="exposure">曝光台</el-radio-button>
              </el-radio-group>
            </div>
            <div class="feedback-list">
              <div
                v-for="item in feedbackItems"
                :key="item.id"
                class="feedback-item"
                :class="{ exposure: feedbackType === 'exposure' }"
              >
                <div class="feedback-header">
                  <span class="time">{{ item.time }}</span>
                  <el-tag
                    size="mini"
                    :type="feedbackType === 'praise' ? 'success' : 'danger'"
                  >
                    {{ feedbackType === "praise" ? "优秀表现" : "违规行为" }}
                  </el-tag>
                </div>
                <div class="feedback-content">
                  {{ item.content }}
                </div>
                <div class="feedback-footer">
                  <span>{{ item.department }}</span>
                  <span>{{ item.reporter }}</span>
                </div>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>

      <el-row :gutter="20" class="mt20">
        <!-- 上级工作要求 -->
        <el-col :span="12">
          <div class="section-card">
            <div class="section-header">
              <h4>上级工作要求</h4>
            </div>
            <div class="requirement-list">
              <el-timeline>
                <el-timeline-item
                  v-for="req in requirements"
                  :key="req.id"
                  :timestamp="req.time"
                  placement="top"
                  :type="req.type"
                >
                  <el-card class="requirement-card">
                    <h5>{{ req.title }}</h5>
                    <p>{{ req.content }}</p>
                    <div class="requirement-footer">
                      <el-tag size="mini" :type="req.type">{{
                        req.category
                      }}</el-tag>
                      <span class="department">{{ req.department }}</span>
                    </div>
                  </el-card>
                </el-timeline-item>
              </el-timeline>
            </div>
          </div>
        </el-col>

        <!-- 公司文化理念 -->
        <el-col :span="12">
          <div class="section-card">
            <div class="section-header">
              <h4>公司文化理念</h4>
            </div>
            <div class="culture-content">
              <el-card
                v-for="culture in cultures"
                :key="culture.id"
                class="culture-card"
                :body-style="{ padding: '15px' }"
              >
                <div class="culture-header">
                  <i :class="culture.icon"></i>
                  <h5>{{ culture.title }}</h5>
                </div>
                <div class="culture-text">
                  {{ culture.content }}
                </div>
              </el-card>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </el-card>
</template>

<script>
export default {
  name: "CultureBuilding",

  data() {
    return {
      honorType: "month",
      feedbackType: "praise",
      honorPersons: [
        {
          id: 1,
          name: "张工",
          position: "设备维修工程师",
          honor: "月度之星",
          achievement:
            "在1号装置大修过程中，凭借丰富经验成功解决多个技术难题，缩短检修时间2天。",
          avatar: "path/to/avatar1.jpg"
        },
        {
          id: 2,
          name: "李工",
          position: "巡检班长",
          honor: "年度标兵",
          achievement:
            "创新巡检方法，建立设备预警机制，全年设备故障率下降30%。",
          avatar: "path/to/avatar2.jpg"
        }
      ],
      feedbackItems: [
        {
          id: 1,
          time: "2024-04-02",
          content:
            "在换热器检修过程中，发现并及时处理潜在安全隐患，避免了可能的事故发生。",
          department: "设备维修部",
          reporter: "王主任"
        },
        {
          id: 2,
          time: "2024-04-01",
          content: "未按规定佩戴安全帽进入作业区域，存在安全隐患。",
          department: "安全管理部",
          reporter: "安全专员"
        }
      ],
      requirements: [
        {
          id: 1,
          time: "2024-04-02",
          title: "设备管理提升专项行动",
          content:
            "开展为期3个月的设备管理提升专项行动，重点关注设备预防性维护和可靠性提升。",
          category: "专项工作",
          department: "设备管理部",
          type: "primary"
        },
        {
          id: 2,
          time: "2024-04-01",
          title: "安全生产月活动部署",
          content: "各部门要积极开展安全生产月活动，组织安全培训和应急演练。",
          category: "安全工作",
          department: "安全管理部",
          type: "danger"
        }
      ],
      cultures: [
        {
          id: 1,
          title: "安全至上",
          content: "始终将安全生产放在首位，追求零事故、零伤害的安全目标。",
          icon: "el-icon-warning-outline"
        },
        {
          id: 2,
          title: "精益求精",
          content: "坚持高标准、严要求，不断提升设备管理和维护水平。",
          icon: "el-icon-star-off"
        },
        {
          id: 3,
          title: "创新发展",
          content: "鼓励技术创新和管理创新，推动设备管理水平持续提升。",
          icon: "el-icon-light-rain"
        }
      ]
    };
  }
};
</script>

<style lang="scss" scoped>
.culture-building {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .title {
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }
  }

  .content-wrapper {
    .mt20 {
      margin-top: 20px;
    }

    .section-card {
      background: #fff;
      border-radius: 4px;
      padding: 20px;
      height: 100%;
      box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

      .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;

        h4 {
          margin: 0;
          color: #303133;
          font-size: 16px;
        }
      }
    }

    .honor-list {
      .honor-card {
        margin-bottom: 15px;

        &:last-child {
          margin-bottom: 0;
        }

        .honor-info {
          display: flex;
          gap: 15px;
          margin-bottom: 10px;

          .person-info {
            h5 {
              margin: 0 0 5px;
              color: #303133;
            }

            p {
              margin: 0 0 5px;
              color: #606266;
              font-size: 13px;
            }
          }
        }

        .achievement {
          color: #606266;
          font-size: 13px;
          line-height: 1.6;
        }
      }
    }

    .feedback-list {
      .feedback-item {
        padding: 15px;
        border: 1px solid #e4e7ed;
        border-radius: 4px;
        margin-bottom: 15px;

        &:last-child {
          margin-bottom: 0;
        }

        &.exposure {
          border-color: #fde2e2;
          background-color: #fef0f0;
        }

        .feedback-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;

          .time {
            color: #909399;
            font-size: 13px;
          }
        }

        .feedback-content {
          color: #606266;
          line-height: 1.6;
          margin-bottom: 10px;
        }

        .feedback-footer {
          display: flex;
          justify-content: space-between;
          color: #909399;
          font-size: 13px;
        }
      }
    }

    .requirement-list {
      .requirement-card {
        h5 {
          margin: 0 0 10px;
          color: #303133;
        }

        p {
          margin: 0 0 10px;
          color: #606266;
          line-height: 1.6;
        }

        .requirement-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .department {
            color: #909399;
            font-size: 13px;
          }
        }
      }
    }

    .culture-content {
      .culture-card {
        margin-bottom: 15px;

        &:last-child {
          margin-bottom: 0;
        }

        .culture-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;

          i {
            font-size: 24px;
            color: #409eff;
          }

          h5 {
            margin: 0;
            color: #303133;
          }
        }

        .culture-text {
          color: #606266;
          line-height: 1.6;
        }
      }
    }
  }
}
</style>
