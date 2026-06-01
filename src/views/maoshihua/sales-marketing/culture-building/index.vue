<template>
  <div class="culture-building">
    <!-- 营销表彰 -->
    <el-row :gutter="20">
      <el-col :span="16">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>营销标杆</span>
            <el-button-group style="float: right">
              <el-button type="primary" size="small" icon="el-icon-plus"
                >发布表彰</el-button
              >
            </el-button-group>
          </div>
          <div class="honor-wall">
            <div
              v-for="(honor, index) in honorList"
              :key="index"
              class="honor-card"
            >
              <div class="honor-header">
                <el-avatar :src="honor.avatar" :size="60"></el-avatar>
                <div class="honor-title">
                  <div class="name">{{ honor.name }}</div>
                  <div class="position">{{ honor.position }}</div>
                </div>
                <div class="honor-badge">
                  <i
                    class="el-icon-trophy"
                    :style="{
                      color: honor.level === '金牌' ? '#ffd700' : '#c0c0c0'
                    }"
                  ></i>
                  {{ honor.level }}销售
                </div>
              </div>
              <div class="honor-body">
                <div class="achievement">
                  <div class="achievement-item">
                    <span class="label">销售业绩</span>
                    <span class="value">¥{{ honor.performance }}</span>
                  </div>
                  <div class="achievement-item">
                    <span class="label">同比增长</span>
                    <span class="value up">{{ honor.growth }}%</span>
                  </div>
                  <div class="achievement-item">
                    <span class="label">客户满意度</span>
                    <span class="value">{{ honor.satisfaction }}%</span>
                  </div>
                </div>
                <div class="honor-content">{{ honor.content }}</div>
                <div class="honor-tags">
                  <el-tag
                    v-for="(tag, tagIndex) in honor.tags"
                    :key="tagIndex"
                    size="mini"
                    style="margin-right: 5px;"
                    >{{ tag }}</el-tag
                  >
                </div>
              </div>
              <div class="honor-footer">
                <span class="time">{{ honor.time }}</span>
                <div class="actions">
                  <el-button type="text" size="mini" @click="viewDetail(honor)"
                    >查看详情</el-button
                  >
                  <el-button type="text" size="mini" @click="shareBest(honor)"
                    >分享最佳实践</el-button
                  >
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 工作要求 -->
      <el-col :span="8">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>工作要求</span>
            <el-button style="float: right; padding: 3px 0" type="text"
              >查看更多</el-button
            >
          </div>
          <div class="requirement-list">
            <div
              v-for="(req, index) in requirements"
              :key="index"
              class="requirement-item"
            >
              <div class="requirement-header">
                <el-tag :type="getRequirementType(req.type)" size="mini">{{
                  req.type
                }}</el-tag>
                <span class="time">{{ req.time }}</span>
              </div>
              <div class="requirement-title">{{ req.title }}</div>
              <div class="requirement-content">{{ req.content }}</div>
              <div class="requirement-footer">
                <span class="from">来自：{{ req.from }}</span>
                <el-button type="text" size="mini" @click="viewRequirement(req)"
                  >查看详情</el-button
                >
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 文化理念 -->
    <el-row style="margin-top: 20px">
      <el-col :span="24">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>文化理念</span>
          </div>
          <div class="culture-content">
            <div class="culture-section">
              <div class="section-title">
                <i class="el-icon-aim"></i>
                愿景使命
              </div>
              <div class="section-content">
                <div class="vision-card">
                  <div class="vision-title">企业愿景</div>
                  <div class="vision-text">{{ culture.vision }}</div>
                </div>
                <div class="vision-card">
                  <div class="vision-title">企业使命</div>
                  <div class="vision-text">{{ culture.mission }}</div>
                </div>
              </div>
            </div>

            <div class="culture-section">
              <div class="section-title">
                <i class="el-icon-medal"></i>
                核心价值观
              </div>
              <div class="section-content values-grid">
                <div
                  v-for="(value, index) in culture.values"
                  :key="index"
                  class="value-card"
                >
                  <div class="value-title">{{ value.title }}</div>
                  <div class="value-desc">{{ value.description }}</div>
                </div>
              </div>
            </div>

            <div class="culture-section">
              <div class="section-title">
                <i class="el-icon-guide"></i>
                行为准则
              </div>
              <div class="section-content">
                <el-collapse v-model="activeGuidelines">
                  <el-collapse-item
                    v-for="(guide, index) in culture.guidelines"
                    :key="index"
                    :title="guide.title"
                    :name="index"
                  >
                    <div class="guide-content">{{ guide.content }}</div>
                  </el-collapse-item>
                </el-collapse>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: "CultureBuilding",
  data() {
    return {
      honorList: [
        {
          avatar: "path/to/avatar1.jpg",
          name: "张三",
          position: "销售经理",
          level: "金牌",
          performance: "1,234,567",
          growth: 25.8,
          satisfaction: 98,
          content:
            "在过去的一个季度中，成功开发5家大型工业客户，建立长期合作关系，为公司创造显著价值。",
          tags: ["客户开发", "团队协作", "创新营销"],
          time: "2024-03-20"
        },
        {
          avatar: "path/to/avatar2.jpg",
          name: "李四",
          position: "高级销售代表",
          level: "银牌",
          performance: "987,654",
          growth: 18.5,
          satisfaction: 95,
          content:
            "通过创新的营销方案，成功提升了区域市场份额，客户满意度持续提高。",
          tags: ["市场开拓", "客户服务", "销售创新"],
          time: "2024-03-18"
        }
      ],
      requirements: [
        {
          type: "重要通知",
          time: "2024-03-25",
          title: "关于加强客户服务质量的通知",
          content:
            "为提升客户满意度，请各销售人员做好服务跟进记录，定期回访重点客户...",
          from: "销售部"
        },
        {
          type: "工作部署",
          time: "2024-03-24",
          title: "2024年二季度销售任务分解",
          content:
            "根据年度目标，现将二季度销售任务进行分解，各区域销售目标如下...",
          from: "总经理办公室"
        },
        {
          type: "政策更新",
          time: "2024-03-23",
          title: "新版销售激励政策发布",
          content:
            "为激励销售团队更好地完成目标，公司决定对销售激励政策进行优化...",
          from: "人力资源部"
        }
      ],
      culture: {
        vision: "打造最值得信赖的能源服务商",
        mission: "为客户提供优质的产品和服务，为社会创造可持续的能源价值",
        values: [
          {
            title: "诚信为本",
            description: "以诚信赢得客户信任，以专业赢得市场认可"
          },
          {
            title: "客户至上",
            description: "始终将客户需求放在首位，提供卓越的服务体验"
          },
          {
            title: "创新驱动",
            description: "持续创新营销模式，引领行业发展"
          },
          {
            title: "协作共赢",
            description: "团队协作，与客户、伙伴共同发展"
          }
        ],
        guidelines: [
          {
            title: "销售行为规范",
            content: "恪守职业道德，严格遵守公司各项规章制度，维护公司形象..."
          },
          {
            title: "客户服务准则",
            content: "快速响应客户需求，提供专业、规范的服务，确保服务质量..."
          },
          {
            title: "团队协作要求",
            content: "加强部门间协作，信息共享，相互支持，共同完成目标..."
          }
        ]
      },
      activeGuidelines: [0]
    };
  },
  methods: {
    getRequirementType(type) {
      const types = {
        重要通知: "danger",
        工作部署: "warning",
        政策更新: "success"
      };
      return types[type] || "info";
    },
    viewDetail(honor) {
      this.$message.info("查看表彰详情：" + honor.name);
    },
    shareBest(honor) {
      this.$message.info("分享最佳实践：" + honor.name);
    },
    viewRequirement(req) {
      this.$message.info("查看工作要求：" + req.title);
    }
  }
};
</script>

<style lang="scss" scoped>
.culture-building {
  .honor-wall {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;

    .honor-card {
      background: #f5f7fa;
      border-radius: 4px;
      padding: 20px;

      .honor-header {
        display: flex;
        align-items: center;
        margin-bottom: 15px;

        .honor-title {
          flex: 1;
          margin-left: 15px;

          .name {
            font-size: 16px;
            font-weight: bold;
            color: #303133;
            margin-bottom: 5px;
          }

          .position {
            font-size: 13px;
            color: #909399;
          }
        }

        .honor-badge {
          padding: 5px 10px;
          background: #fff;
          border-radius: 15px;
          font-size: 13px;
          color: #606266;

          i {
            margin-right: 5px;
          }
        }
      }

      .honor-body {
        .achievement {
          display: flex;
          margin-bottom: 15px;

          .achievement-item {
            flex: 1;
            text-align: center;

            .label {
              font-size: 12px;
              color: #909399;
              margin-bottom: 5px;
              display: block;
            }

            .value {
              font-size: 16px;
              font-weight: bold;
              color: #303133;

              &.up {
                color: #67c23a;
              }
            }
          }
        }

        .honor-content {
          color: #606266;
          margin-bottom: 10px;
          line-height: 1.5;
        }
      }

      .honor-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 15px;
        padding-top: 15px;
        border-top: 1px solid #ebeef5;

        .time {
          color: #909399;
          font-size: 13px;
        }
      }
    }
  }

  .requirement-list {
    .requirement-item {
      padding: 15px;
      border-bottom: 1px solid #ebeef5;

      &:last-child {
        border-bottom: none;
      }

      .requirement-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;

        .time {
          font-size: 12px;
          color: #909399;
        }
      }

      .requirement-title {
        font-weight: bold;
        color: #303133;
        margin-bottom: 8px;
      }

      .requirement-content {
        color: #606266;
        font-size: 13px;
        margin-bottom: 10px;
        line-height: 1.5;
      }

      .requirement-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .from {
          font-size: 12px;
          color: #909399;
        }
      }
    }
  }

  .culture-content {
    .culture-section {
      margin-bottom: 30px;

      &:last-child {
        margin-bottom: 0;
      }

      .section-title {
        font-size: 18px;
        font-weight: bold;
        color: #303133;
        margin-bottom: 20px;
        display: flex;
        align-items: center;

        i {
          margin-right: 10px;
          color: #409eff;
        }
      }

      .section-content {
        .vision-card {
          background: #f5f7fa;
          padding: 20px;
          border-radius: 4px;
          margin-bottom: 20px;

          &:last-child {
            margin-bottom: 0;
          }

          .vision-title {
            font-size: 16px;
            font-weight: bold;
            color: #303133;
            margin-bottom: 10px;
          }

          .vision-text {
            color: #606266;
            line-height: 1.5;
          }
        }

        &.values-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;

          .value-card {
            background: #f5f7fa;
            padding: 20px;
            border-radius: 4px;

            .value-title {
              font-size: 16px;
              font-weight: bold;
              color: #303133;
              margin-bottom: 10px;
            }

            .value-desc {
              color: #606266;
              line-height: 1.5;
            }
          }
        }

        .guide-content {
          color: #606266;
          line-height: 1.5;
          padding: 10px 0;
        }
      }
    }
  }
}
</style>
