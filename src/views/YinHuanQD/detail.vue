<template>
  <page-card
    title="隐患详情"
    border
    :go-back="handleGoBack"
    class="hazard-detail-page"
  >
    <div class="detail-container">
      <!-- 左侧主要内容 -->
      <div class="detail-main">
        <!-- 工单详情 -->
        <detail-table
          title="工单详情"
          :data="detailData"
          :props="workOrderProps"
          label-width="120px"
        >
          <template #workOrderNo="{ data }">
            <span>{{ data.workOrderNo }}</span>
            <i
              class="el-icon-info"
              style="margin-left: 4px; color: #409eff; cursor: pointer;"
            ></i>
          </template>
        </detail-table>

        <!-- 隐患内容 -->
        <detail-table
          title="隐患内容"
          :data="detailData"
          :props="hazardContentProps"
          label-width="120px"
        />

        <!-- 图片 -->
        <div class="image-section">
          <div class="section-title">图片</div>
          <div class="image-list">
            <el-image
              v-for="(img, index) in detailData.hazardImages"
              :key="index"
              :src="img.url"
              :preview-src-list="detailData.hazardImages.map(i => i.url)"
              fit="cover"
              class="hazard-image"
            />
          </div>
        </div>

        <!-- 整改情况 -->
        <detail-table
          title="整改情况"
          :data="detailData"
          :props="rectificationProps"
          label-width="120px"
        />

        <!-- 整改后图片 -->
        <div class="image-section">
          <div class="section-title">整改后图片</div>
          <div
            v-if="
              detailData.rectificationImages &&
                detailData.rectificationImages.length > 0
            "
            class="image-list"
          >
            <el-image
              v-for="(img, index) in detailData.rectificationImages"
              :key="index"
              :src="img.url"
              :preview-src-list="detailData.rectificationImages.map(i => i.url)"
              fit="cover"
              class="hazard-image"
            />
          </div>
          <div v-else class="empty-images">暂无图片</div>
        </div>
      </div>

      <!-- 右侧工单轨迹 -->
      <div class="detail-sidebar">
        <div class="timeline-section">
          <div class="section-title">工单轨迹</div>
          <el-timeline>
            <el-timeline-item
              v-for="(item, index) in timelineData"
              :key="index"
              :timestamp="item.timestamp"
              placement="top"
            >
              <div class="timeline-content">
                <div class="timeline-item-row">
                  <span class="timeline-label">操作人:</span>
                  <span class="timeline-value">{{ item.operator }}</span>
                </div>
                <div class="timeline-item-row">
                  <span class="timeline-label">操作记录:</span>
                  <span class="timeline-value">{{ item.operation }}</span>
                </div>
                <div class="timeline-item-row">
                  <span class="timeline-label">操作后状态:</span>
                  <span class="timeline-value">{{ item.status }}</span>
                </div>
                <div v-if="item.rejectionReason" class="timeline-item-row">
                  <span class="timeline-label">驳回原因:</span>
                  <el-input
                    v-if="item.editable"
                    v-model="item.rejectionReason"
                    size="small"
                    style="width: 200px;"
                  />
                  <span v-else class="timeline-value">{{
                    item.rejectionReason
                  }}</span>
                </div>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
    </div>
  </page-card>
</template>

<script>
export default {
  name: "HazardDetail",
  data() {
    return {
      // 详情数据
      detailData: {
        workOrderNo: "YHPC2018939596477435904",
        createTime: "2026-02-04 14:48:05",
        initiator: "颜吉军 18552193951",
        currentHandler: "孙既明, 蓝文辉, 刘燕燕, 王俊杰, 颜吉军, 邹远明",
        hazardStatus: "待审核",
        project: "思倍云项目",
        hazardLevel: "一般隐患",
        hazardType: "安全",
        rectificationDeadline: "2026-02-05 14:50:00",
        hazardDescription: "验收测试",
        hazardSource: "专业性排查",
        formationReason: "验收人测试",
        hazardLocation: "思倍云项目A1栋G层",
        rectificationMeasures: "--",
        relatedWorkOrder: "--",
        rectificationPerson: "颜吉军",
        rectificationTime: "2026-02-04 15:30:00",
        hazardImages: [
          {
            url: "https://via.placeholder.com/150"
          }
        ],
        rectificationImages: []
      },
      // 工单详情配置
      workOrderProps: [
        { label: "工单号", prop: "workOrderNo", span: 12, slot: true },
        { label: "创建时间", prop: "createTime", span: 12 },
        { label: "发起人", prop: "initiator", span: 12 },
        { label: "当前处理人", prop: "currentHandler", span: 12 },
        { label: "隐患状态", prop: "hazardStatus", span: 12 },
        { label: "所属项目", prop: "project", span: 12 }
      ],
      // 隐患内容配置
      hazardContentProps: [
        { label: "隐患等级", prop: "hazardLevel", span: 12 },
        { label: "隐患类型", prop: "hazardType", span: 12 },
        { label: "整改期限", prop: "rectificationDeadline", span: 12 },
        { label: "隐患描述", prop: "hazardDescription", span: 24 },
        { label: "隐患来源", prop: "hazardSource", span: 12 },
        { label: "形成原因", prop: "formationReason", span: 12 },
        { label: "隐患位置", prop: "hazardLocation", span: 24 }
      ],
      // 整改情况配置
      rectificationProps: [
        { label: "整改措施", prop: "rectificationMeasures", span: 12 },
        { label: "关联工单", prop: "relatedWorkOrder", span: 12 },
        { label: "整改人", prop: "rectificationPerson", span: 12 },
        { label: "整改时间", prop: "rectificationTime", span: 12 }
      ],
      // 工单轨迹数据
      timelineData: [
        {
          timestamp: "2026-02-04 14:51:14",
          operator: "颜吉军",
          operation: "提交",
          status: "待审核",
          rejectionReason: "",
          editable: false
        },
        {
          timestamp: "2026-02-04 14:50:52",
          operator: "颜吉军",
          operation: "驳回",
          status: "待修改",
          rejectionReason: "cs",
          editable: true
        },
        {
          timestamp: "2026-02-04 14:48:05",
          operator: "颜吉军",
          operation: "提交",
          status: "待验收",
          rejectionReason: "",
          editable: false
        }
      ]
    };
  },
  mounted() {
    this.loadDetailData();
  },
  methods: {
    /**
     * 加载详情数据
     */
    loadDetailData() {
      // 从路由参数获取ID
      const id = this.$route.params.id || this.$route.query.id;
      if (id) {
        // TODO: 调用API获取详情数据
        // 这里使用mock数据
        this.initMockData();
      }
    },
    /**
     * 初始化Mock数据
     */
    initMockData() {
      // Mock数据已在data中定义，实际应该从API获取
    },
    /**
     * 返回
     */
    handleGoBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style lang="scss" scoped>
.hazard-detail-page {
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }
  }
}

.detail-container {
  display: flex;
  gap: 20px;

  .detail-main {
    flex: 1;
    min-width: 0;

    .image-section {
      margin-top: 20px;
      padding: 20px;
      background: #fff;
      border: 1px solid #e9e9e9;

      .section-title {
        font-size: 12px;
        color: #595959;
        font-weight: 500;
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid #e9e9e9;
      }

      .image-list {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;

        .hazard-image {
          width: 120px;
          height: 120px;
          border: 1px solid #e9e9e9;
          border-radius: 4px;
          cursor: pointer;

          ::v-deep {
            .el-image__inner {
              width: 100%;
              height: 100%;
            }
          }
        }
      }

      .empty-images {
        color: #909399;
        font-size: 14px;
        text-align: center;
        padding: 40px 0;
      }
    }
  }

  .detail-sidebar {
    width: 350px;
    flex-shrink: 0;

    .timeline-section {
      padding: 20px;
      background: #fff;
      border: 1px solid #e9e9e9;

      .section-title {
        font-size: 12px;
        color: #595959;
        font-weight: 500;
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid #e9e9e9;
      }

      .timeline-content {
        .timeline-item-row {
          margin-bottom: 8px;
          font-size: 12px;

          &:last-child {
            margin-bottom: 0;
          }

          .timeline-label {
            color: #909399;
            margin-right: 8px;
          }

          .timeline-value {
            color: #303133;
          }
        }
      }
    }
  }
}

::v-deep {
  .detail-table {
    margin-bottom: 20px;
  }
}
</style>
