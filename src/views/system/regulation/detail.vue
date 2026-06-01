<template>
  <page-card :title="$route.meta.title" border>
    <div class="regulation-detail">
      <detail-table
        title="制度详情"
        :data="detail"
        :props="baseOption"
        label-width="120"
      >
        <template #status="{ data }">
          <el-tag :type="data.status === '生效' ? 'success' : 'info'">
            {{ data.status }}
          </el-tag>
        </template>
      </detail-table>

      <div class="content-section">
        <h3>制度内容</h3>
        <div class="content-box">{{ detail.content }}</div>
      </div>

      <div
        v-if="detail.attachments && detail.attachments.length"
        class="attachment-section"
      >
        <h3>附件</h3>
        <space-table-page
          :table-data="detail.attachments"
          :columns="attachmentColumns"
        >
        </space-table-page>
      </div>

      <div v-if="detail.remark" class="remark-section">
        <h3>备注</h3>
        <div class="remark-box">{{ detail.remark }}</div>
      </div>

      <div class="operation-section">
        <el-button @click="goBack">返回</el-button>
        <el-button type="primary" @click="handleEdit">编辑</el-button>
      </div>
    </div>
  </page-card>
</template>

<script>
export default {
  components: {},
  data() {
    return {
      detail: {
        regulationName: "",
        regulationCode: "",
        department: "",
        version: "",
        effectiveDate: "",
        expiryDate: "",
        content: "",
        remark: "",
        status: "",
        createTime: "",
        updateTime: "",
        creator: "",
        attachments: []
      },
      baseOption: [
        { label: "制度名称", value: "regulationName", span: 12 },
        { label: "制度编号", value: "regulationCode", span: 12 },
        { label: "责任部门", value: "department", span: 12 },
        { label: "版本", value: "version", span: 12 },
        { label: "生效日期", value: "effectiveDate", span: 12 },
        { label: "到期日期", value: "expiryDate", span: 12 },
        { label: "创建时间", value: "createTime", span: 12 },
        { label: "更新时间", value: "updateTime", span: 12 },
        { label: "状态", value: "status", span: 12, slot: true },
        { label: "创建人", value: "creator", span: 12 }
      ],
      attachmentColumns: [
        {
          prop: "name",
          label: "文件名",
          attrs: {
            minWidth: "200"
          }
        },
        {
          prop: "size",
          label: "大小",
          attrs: {
            width: "120"
          }
        },
        {
          prop: "uploadTime",
          label: "上传时间",
          attrs: {
            width: "180"
          }
        },
        {
          label: "操作",
          attrs: {
            width: "120",
            fixed: "right"
          },
          slot: true
        }
      ]
    };
  },
  created() {
    const id = this.$route.query.id;
    if (id) {
      this.loadData(id);
    }
  },
  methods: {
    loadData(id) {
      // 模拟加载数据
      this.detail = {
        regulationName: "安全生产管理制度",
        regulationCode: "AQ-2024-001",
        department: "安全环保部",
        version: "V1.0",
        effectiveDate: "2024-01-01",
        expiryDate: "2024-12-31",
        content: "这是制度内容...",
        remark: "这是备注信息...",
        status: "生效",
        createTime: "2024-01-01 10:00:00",
        updateTime: "2024-01-01 10:00:00",
        creator: "张三",
        attachments: [
          {
            name: "附件1.pdf",
            size: "1.2MB",
            uploadTime: "2024-01-01 10:00:00"
          }
        ]
      };
    },
    goBack() {
      this.$router.push("/system/regulation");
    },
    handleEdit() {
      this.$router.push({
        path: "/system/regulation/create",
        query: { id: this.$route.query.id }
      });
    },
    handleDownload(file) {
      // 模拟下载
      this.$message.success(`开始下载文件：${file.name}`);
    }
  }
};
</script>

<style lang="scss" scoped>
.regulation-detail {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;

  .content-section,
  .attachment-section,
  .remark-section {
    margin-top: 20px;

    h3 {
      margin-bottom: 15px;
      font-size: 16px;
      font-weight: bold;
      color: #303133;
    }
  }

  .content-box,
  .remark-box {
    padding: 15px;
    background-color: #f5f7fa;
    border-radius: 4px;
    min-height: 100px;
    white-space: pre-wrap;
    line-height: 1.6;
  }

  .operation-section {
    margin-top: 30px;
    text-align: center;
  }
}
</style>
