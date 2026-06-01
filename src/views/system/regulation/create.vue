<template>
  <page-card :title="$route.meta.title" border>
    <el-form
      ref="form"
      :model="form"
      :rules="rules"
      label-width="120px"
      class="regulation-form"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="制度名称" prop="regulationName">
            <el-input
              v-model="form.regulationName"
              placeholder="请输入制度名称"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="制度编号" prop="regulationCode">
            <el-input
              v-model="form.regulationCode"
              placeholder="请输入制度编号"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="责任部门" prop="department">
            <el-select
              v-model="form.department"
              placeholder="请选择责任部门"
              style="width: 100%"
            >
              <el-option
                v-for="item in departmentOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="版本" prop="version">
            <el-input
              v-model="form.version"
              placeholder="请输入版本号"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="生效日期" prop="effectiveDate">
            <el-date-picker
              v-model="form.effectiveDate"
              type="date"
              placeholder="选择生效日期"
              style="width: 100%"
              value-format="yyyy-MM-dd"
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="到期日期" prop="expiryDate">
            <el-date-picker
              v-model="form.expiryDate"
              type="date"
              placeholder="选择到期日期"
              style="width: 100%"
              value-format="yyyy-MM-dd"
            ></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="制度内容" prop="content">
        <el-input
          v-model="form.content"
          type="textarea"
          :rows="10"
          placeholder="请输入制度内容"
        ></el-input>
      </el-form-item>

      <el-form-item label="附件">
        <el-upload
          class="upload-demo"
          action="#"
          :http-request="handleUpload"
          :file-list="fileList"
          :before-upload="beforeUpload"
        >
          <el-button size="small" type="primary">点击上传</el-button>
          <div slot="tip" class="el-upload__tip">
            只能上传jpg/png/pdf文件，且不超过10MB
          </div>
        </el-upload>
      </el-form-item>

      <el-form-item label="备注">
        <el-input
          v-model="form.remark"
          type="textarea"
          :rows="3"
          placeholder="请输入备注信息"
        ></el-input>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" :loading="submitLoading" @click="submitForm"
          >保存</el-button
        >
        <el-button @click="cancel">取消</el-button>
      </el-form-item>
    </el-form>
  </page-card>
</template>

<script>
export default {
  components: {},
  data() {
    return {
      form: {
        regulationName: "",
        regulationCode: "",
        department: "",
        version: "",
        effectiveDate: "",
        expiryDate: "",
        content: "",
        remark: ""
      },
      rules: {
        regulationName: [
          { required: true, message: "请输入制度名称", trigger: "blur" },
          { min: 2, max: 50, message: "长度在 2 到 50 个字符", trigger: "blur" }
        ],
        regulationCode: [
          { required: true, message: "请输入制度编号", trigger: "blur" }
        ],
        department: [
          { required: true, message: "请选择责任部门", trigger: "change" }
        ],
        version: [{ required: true, message: "请输入版本号", trigger: "blur" }],
        effectiveDate: [
          { required: true, message: "请选择生效日期", trigger: "change" }
        ],
        expiryDate: [
          { required: true, message: "请选择到期日期", trigger: "change" }
        ],
        content: [
          { required: true, message: "请输入制度内容", trigger: "blur" }
        ]
      },
      departmentOptions: [
        { label: "安全环保部", value: "安全环保部" },
        { label: "生产部", value: "生产部" },
        { label: "人力资源部", value: "人力资源部" }
      ],
      fileList: [],
      submitLoading: false,
      isEdit: false
    };
  },
  created() {
    // 判断是否是编辑模式
    const id = this.$route.query.id;
    if (id) {
      this.isEdit = true;
      this.loadData(id);
    }
  },
  methods: {
    loadData(id) {
      // 模拟加载数据
      this.form = {
        regulationName: "安全生产管理制度",
        regulationCode: "AQ-2024-001",
        department: "安全环保部",
        version: "V1.0",
        effectiveDate: "2024-01-01",
        expiryDate: "2024-12-31",
        content: "这是制度内容...",
        remark: "这是备注信息..."
      };
    },
    submitForm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          this.submitLoading = true;
          // 模拟提交
          setTimeout(() => {
            this.submitLoading = false;
            this.$message.success(this.isEdit ? "更新成功" : "创建成功");
            this.$router.push("/system/regulation");
          }, 1000);
        }
      });
    },
    cancel() {
      this.$confirm("确认取消？未保存的内容将会丢失", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.$router.push("/system/regulation");
        })
        .catch(() => {});
    },
    handleUpload(options) {
      // 模拟上传
      setTimeout(() => {
        this.fileList.push({
          name: options.file.name,
          url: "#"
        });
        this.$message.success("上传成功");
      }, 1000);
    },
    beforeUpload(file) {
      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isLt10M) {
        this.$message.error("上传文件大小不能超过 10MB!");
        return false;
      }
      return true;
    }
  }
};
</script>

<style lang="scss" scoped>
.regulation-form {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.upload-demo {
  :deep(.el-upload__tip) {
    line-height: 1.2;
    margin-top: 5px;
  }
}
</style>
