<!--
 * @Description: 维保历史记录组件
 * @Author: AI
 * @Date: 2024-04-02
-->

<template>
  <div class="maintenance-history">
    <el-timeline>
      <el-timeline-item
        v-for="record in history"
        :key="record.id"
        :timestamp="record.time"
        :type="record.type"
      >
        <el-card class="history-card">
          <h4>{{ record.title }}</h4>
          <div class="history-content">
            <p><strong>维保类型：</strong>{{ record.maintenanceType }}</p>
            <p><strong>维保内容：</strong>{{ record.content }}</p>
            <p><strong>更换配件：</strong>{{ record.parts.join("、") }}</p>
            <p><strong>维保人员：</strong>{{ record.operator }}</p>
            <div
              v-if="record.images && record.images.length"
              class="history-images"
            >
              <el-image
                v-for="img in record.images"
                :key="img.url"
                :src="img.url"
                :preview-src-list="[img.url]"
                fit="cover"
                class="history-image"
              >
              </el-image>
            </div>
          </div>
          <div class="history-footer">
            <el-tag
              size="mini"
              :type="record.status === '已完成' ? 'success' : 'warning'"
            >
              {{ record.status }}
            </el-tag>
            <span v-if="record.cost" class="cost">
              维保费用：{{ record.cost }}元
            </span>
          </div>
        </el-card>
      </el-timeline-item>
    </el-timeline>
  </div>
</template>

<script>
export default {
  name: "MaintenanceHistory",

  props: {
    history: {
      type: Array,
      required: true,
      default: () => []
    }
  }
};
</script>

<style lang="scss" scoped>
.maintenance-history {
  .history-card {
    h4 {
      margin: 0 0 10px;
      color: #303133;
      font-size: 16px;
    }

    .history-content {
      p {
        margin: 8px 0;
        color: #606266;
        line-height: 1.6;

        strong {
          color: #303133;
        }
      }

      .history-images {
        margin-top: 15px;
        display: flex;
        gap: 10px;

        .history-image {
          width: 120px;
          height: 120px;
          border-radius: 4px;
          overflow: hidden;
        }
      }
    }

    .history-footer {
      margin-top: 15px;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .cost {
        color: #f56c6c;
        font-size: 13px;
      }
    }
  }
}
</style>
