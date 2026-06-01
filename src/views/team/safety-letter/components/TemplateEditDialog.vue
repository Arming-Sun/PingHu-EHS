<template>
  <space-dialog
    :visible.sync="dialogVisible"
    :title="templateData ? '编辑模板' : '新增模板'"
    width="800px"
    @close="handleClose"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="模板名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入模板名称" />
      </el-form-item>

      <el-form-item label="模板内容" prop="content">
        <el-input
          v-model="form.content"
          type="textarea"
          :rows="15"
          placeholder="请输入模板内容"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit"
        >确定</el-button
      >
    </template>
  </space-dialog>
</template>

<script>
export default {
  name: "TemplateEditDialog",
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
      loading: false,
      form: {
        name: "",
        content: ""
      },
      defaultContent: `一、岗位安全职责
1. 严格遵守公司各项安全管理制度和操作规程。
2. 正确佩戴和使用劳动防护用品。
3. 及时发现和报告安全隐患。

二、安全承诺
1. 遵守安全生产法律法规。
2. 服从安全生产管理。
3. 不违章指挥、不违章作业。

三、安全保证
本人已经认真阅读并理解以上内容，承诺严格遵守执行。`,
      rules: {
        name: [
          { required: true, message: "请输入模板名称", trigger: "blur" },
          { max: 50, message: "长度不能超过50个字符", trigger: "blur" }
        ],
        content: [
          { required: true, message: "请输入模板内容", trigger: "blur" }
        ]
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
      if (val) {
        if (this.templateData) {
          this.form = {
            ...this.templateData
          };
        } else {
          // 新增时使用默认内容
          this.form = {
            name: "",
            content: this.defaultContent
          };
        }
      }
    }
  },
  methods: {
    // 关闭弹窗
    handleClose() {
      this.dialogVisible = false;
      this.$refs.form?.resetFields();
      this.form = {
        name: "",
        content: ""
      };
    },

    // 提交表单
    async handleSubmit() {
      if (!this.$refs.form) return;

      try {
        await this.$refs.form.validate();
        this.loading = true;

        // 模拟保存操作
        await new Promise(resolve => setTimeout(resolve, 1000));

        this.$message.success("保存成功");
        this.$emit("success");
      } catch (error) {
        console.error(error);
        this.$message.error("保存失败");
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>
