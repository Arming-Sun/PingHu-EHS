<template>
  <space-dialog
    :visible.sync="dialogVisible"
    title="查看安全责任书"
    width="800px"
    @close="handleClose"
  >
    <el-form ref="form" :model="form" label-width="100px" disabled>
      <el-form-item label="模板编号">
        <el-input v-model="form.code" />
      </el-form-item>

      <el-form-item label="模板名称">
        <el-input v-model="form.name" />
      </el-form-item>

      <el-form-item label="状态">
        <el-tag :type="form.status === 1 ? 'success' : 'info'">
          {{ form.status === 1 ? "启用" : "停用" }}
        </el-tag>
      </el-form-item>

      <el-form-item label="创建时间">
        <el-input v-model="form.createTime" />
      </el-form-item>

      <el-form-item label="更新时间">
        <el-input v-model="form.updateTime" />
      </el-form-item>

      <el-form-item label="模板内容">
        <el-input
          v-model="form.content"
          type="textarea"
          :rows="15"
          class="content-textarea"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="handleClose">关闭</el-button>
    </template>
  </space-dialog>
</template>

<script>
export default {
  name: "ViewDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    templateData: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      form: {
        name: "",
        content: ""
      }
    };
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(val) {
        this.$emit("update:visible", val);
      }
    }
  },
  watch: {
    visible(val) {
      if (val && this.templateData) {
        this.form = {
          ...this.templateData
        };
      }
    }
  },
  methods: {
    // 关闭弹窗
    handleClose() {
      this.dialogVisible = false;
      this.form = {
        name: "",
        content: ""
      };
    }
  }
};
</script>

<style lang="scss" scoped>
::v-deep .el-textarea__inner {
  font-family: inherit;
  white-space: pre-wrap;
  line-height: 1.8;
  padding: 15px;
}

.content-textarea {
  ::v-deep .el-textarea__inner {
    background-color: #f5f7fa;
    border-color: #e4e7ed;
  }
}

::v-deep .el-tag {
  min-width: 60px;
  text-align: center;
}
</style>
