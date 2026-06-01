<!--
 * @Description: 文档查看器组件
 * @Author: AI
 * @Date: 2024-04-02
-->

<template>
  <div class="doc-viewer">
    <el-tabs v-model="activeTab" type="card">
      <el-tab-pane
        v-for="doc in documents"
        :key="doc.id"
        :label="doc.name"
        :name="doc.id"
      >
        <div class="doc-content">
          <div class="doc-toolbar">
            <el-button-group>
              <el-button
                size="small"
                type="primary"
                icon="el-icon-download"
                @click="handleDownload(doc)"
              >
                下载
              </el-button>
              <el-button size="small" type="primary" icon="el-icon-zoom-in">
                放大
              </el-button>
            </el-button-group>
          </div>
          <div class="doc-preview">
            <!-- 根据文档类型显示不同的预览方式 -->
            <template v-if="doc.type === 'cad'">
              <div class="cad-viewer">
                <img :src="doc.previewUrl" alt="CAD预览" />
              </div>
            </template>
            <template v-else>
              <iframe
                v-if="doc.url"
                :src="doc.url"
                frameborder="0"
                class="doc-iframe"
              >
              </iframe>
            </template>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
export default {
  name: "DocViewer",

  props: {
    documents: {
      type: Array,
      required: true,
      default: () => []
    }
  },

  data() {
    return {
      activeTab: ""
    };
  },

  watch: {
    documents: {
      immediate: true,
      handler(docs) {
        if (docs.length > 0) {
          this.activeTab = docs[0].id;
        }
      }
    }
  },

  methods: {
    handleDownload(doc) {
      this.$emit("download", doc);
    }
  }
};
</script>

<style lang="scss" scoped>
.doc-viewer {
  .doc-content {
    .doc-toolbar {
      margin-bottom: 15px;
    }

    .doc-preview {
      height: 500px;
      border: 1px solid #e4e7ed;
      border-radius: 4px;
      overflow: hidden;

      .cad-viewer {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f5f7fa;

        img {
          max-width: 100%;
          max-height: 100%;
        }
      }

      .doc-iframe {
        width: 100%;
        height: 100%;
      }
    }
  }
}
</style>
