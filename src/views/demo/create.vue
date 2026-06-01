<template>
  <page-card :title="pageTitle" border :go-back="goBack">
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      label-width="120px"
      class="form-container"
    >
      <!-- 基本信息 -->
      <form-box title="基本信息">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="用户名" prop="username">
              <el-input
                v-model="formData.username"
                placeholder="请输入用户名"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名" prop="name">
              <el-input v-model="formData.name" placeholder="请输入姓名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别" prop="gender">
              <el-select v-model="formData.gender" placeholder="请选择性别">
                <el-option label="男" value="男" />
                <el-option label="女" value="女" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出生日期" prop="birthday">
              <el-date-picker
                v-model="formData.birthday"
                type="date"
                placeholder="请选择出生日期"
                value-format="yyyy-MM-dd"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </form-box>

      <!-- 联系方式 -->
      <form-box title="联系方式">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="formData.phone" placeholder="请输入手机号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="formData.email" placeholder="请输入邮箱" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="联系地址" prop="address">
              <el-input
                v-model="formData.address"
                placeholder="请输入联系地址"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </form-box>

      <!-- 部门信息 -->
      <form-box title="部门信息">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="所属部门" prop="department">
              <el-select v-model="formData.department" placeholder="请选择部门">
                <el-option label="技术部" value="技术部" />
                <el-option label="市场部" value="市场部" />
                <el-option label="销售部" value="销售部" />
                <el-option label="人事部" value="人事部" />
                <el-option label="财务部" value="财务部" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="职位" prop="position">
              <el-input v-model="formData.position" placeholder="请输入职位" />
            </el-form-item>
          </el-col>
        </el-row>
      </form-box>

      <!-- 账号信息 -->
      <form-box title="账号信息">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item
              label="密码"
              prop="password"
              :rules="!userId ? rules.password : []"
            >
              <el-input
                v-model="formData.password"
                type="password"
                placeholder="请输入密码"
                show-password
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="确认密码"
              prop="confirmPassword"
              :rules="!userId ? rules.confirmPassword : []"
            >
              <el-input
                v-model="formData.confirmPassword"
                type="password"
                placeholder="请确认密码"
                show-password
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="账号状态" prop="status">
              <el-switch
                v-model="formData.status"
                :active-value="1"
                :inactive-value="0"
                active-text="启用"
                inactive-text="禁用"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </form-box>

      <!-- 其他信息 -->
      <form-box title="其他信息">
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input
                v-model="formData.remark"
                type="textarea"
                :rows="3"
                placeholder="请输入备注信息"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </form-box>

      <!-- 表单操作 -->
      <div class="form-actions">
        <el-button @click="goBack">取消</el-button>
        <el-button type="primary" @click="submitForm">提交</el-button>
      </div>
    </el-form>
  </page-card>
</template>

<script>
export default {
  name: "UserCreate",
  data() {
    // 密码验证规则
    const validatePassword = (rule, value, callback) => {
      if (!value) {
        callback(new Error("请输入密码"));
      } else if (value.length < 6) {
        callback(new Error("密码长度不能小于6位"));
      } else {
        if (this.formData.confirmPassword) {
          this.$refs.form.validateField("confirmPassword");
        }
        callback();
      }
    };
    // 确认密码验证规则
    const validateConfirmPassword = (rule, value, callback) => {
      if (!value) {
        callback(new Error("请再次输入密码"));
      } else if (value !== this.formData.password) {
        callback(new Error("两次输入密码不一致"));
      } else {
        callback();
      }
    };

    return {
      userId: this.$route.query.id,
      formData: {
        username: "",
        name: "",
        gender: "",
        birthday: "",
        phone: "",
        email: "",
        address: "",
        department: "",
        position: "",
        password: "",
        confirmPassword: "",
        status: 1,
        remark: ""
      },
      rules: {
        username: [
          {
            required: true,
            message: "请输入用户名",
            trigger: "blur"
          },
          {
            min: 3,
            max: 20,
            message: "长度在 3 到 20 个字符",
            trigger: "blur"
          }
        ],
        name: [{ required: true, message: "请输入姓名", trigger: "blur" }],
        gender: [
          {
            required: true,
            message: "请选择性别",
            trigger: "change"
          }
        ],
        phone: [
          {
            required: true,
            message: "请输入手机号",
            trigger: "blur"
          },
          {
            pattern: /^1[3-9]\d{9}$/,
            message: "请输入正确的手机号",
            trigger: "blur"
          }
        ],
        email: [
          { required: true, message: "请输入邮箱", trigger: "blur" },
          {
            type: "email",
            message: "请输入正确的邮箱地址",
            trigger: "blur"
          }
        ],
        department: [
          {
            required: true,
            message: "请选择部门",
            trigger: "change"
          }
        ],
        position: [{ required: true, message: "请输入职位", trigger: "blur" }],
        password: [{ validator: validatePassword, trigger: "blur" }],
        confirmPassword: [
          { validator: validateConfirmPassword, trigger: "blur" }
        ]
      }
    };
  },
  computed: {
    pageTitle() {
      return this.userId ? "编辑信息" : "新增信息";
    }
  },
  created() {
    if (this.userId) {
      this.getDetail();
    }
  },
  methods: {
    // 获取详情
    getDetail() {
      // 这里模拟API调用
      console.log("获取用户详情，ID：", this.userId);
      // 实际项目中这里应该调用API获取数据
      const mockData = {
        username: "admin",
        name: "管理员",
        gender: "男",
        birthday: "1990-01-01",
        phone: "13800138000",
        email: "admin@example.com",
        address: "广东省深圳市南山区科技园",
        department: "技术部",
        position: "系统管理员",
        status: 1,
        remark: "系统超级管理员账号"
      };
      this.formData = { ...this.formData, ...mockData };
    },
    // 提交表单
    submitForm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          const loading = this.$loading({
            lock: true,
            text: "提交中...",
            spinner: "el-icon-loading",
            background: "rgba(0, 0, 0, 0.7)"
          });

          // 模拟API调用
          setTimeout(() => {
            loading.close();
            this.$message.success("提交成功");
            this.goBack();
          }, 1500);
        }
      });
    },
    // 返回列表
    goBack() {
      this.$router.back();
    }
  }
};
</script>

<style lang="scss" scoped>
.form-container {
  padding: 20px;
  .form-actions {
    margin-top: 20px;
    text-align: center;
    .el-button {
      min-width: 120px;
    }
  }
}
</style>
