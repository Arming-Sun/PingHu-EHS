<template>
  <page-card :title="$route.meta.title" border :go-back="goBack">
    <detail-table
      title="用户详情"
      label-width="120"
      :data="detailData"
      :props="baseOption"
    >
    </detail-table>
  </page-card>
</template>

<script>
export default {
  name: "UserDetail",
  data() {
    return {
      userId: "",
      detailData: {
        username: "admin",
        name: "管理员",
        phone: "13800138000",
        email: "admin@example.com",
        department: "技术部",
        position: "系统管理员",
        status: 1,
        createTime: "2024-03-20 10:00:00",
        lastLoginTime: "2024-03-21 15:30:00",
        lastLoginIp: "192.168.1.100",
        role: "超级管理员",
        roleDesc: "系统内所有功能的操作权限",
        gender: "男",
        birthday: "1990-01-01",
        address: "广东省深圳市南山区科技园",
        remark: "系统超级管理员账号"
      },
      baseOption: [
        { label: "基本信息", type: "title", span: 24 },
        { label: "用户名", value: "username", span: 12 },
        { label: "姓名", value: "name", span: 12 },
        { label: "性别", value: "gender", span: 12 },
        { label: "出生日期", value: "birthday", span: 12 },
        { label: "手机号", value: "phone", span: 12 },
        { label: "邮箱", value: "email", span: 12 },
        { label: "联系地址", value: "address", span: 24 },

        { label: "部门信息", type: "title", span: 24 },
        { label: "所属部门", value: "department", span: 12 },
        { label: "职位", value: "position", span: 12 },

        { label: "账号信息", type: "title", span: 24 },
        {
          label: "账号状态",
          value: "status",
          formatter: row => (row.status === 1 ? "启用" : "禁用"),
          span: 12
        },
        { label: "创建时间", value: "createTime", span: 12 },
        { label: "最后登录时间", value: "lastLoginTime", span: 12 },
        { label: "最后登录IP", value: "lastLoginIp", span: 12 },

        { label: "角色权限", type: "title", span: 24 },
        { label: "角色", value: "role", span: 12 },
        { label: "权限说明", value: "roleDesc", span: 24 },

        { label: "其他信息", type: "title", span: 24 },
        {
          label: "备注",
          value: "remark",
          type: "textarea",
          span: 24
        }
      ]
    };
  },
  created() {
    // 获取路由参数中的用户ID
    this.userId = this.$route.query.id;
    if (this.userId) {
      this.getDetail();
    }
  },
  methods: {
    // 获取用户详情
    getDetail() {
      // 这里模拟API调用
      console.log("获取用户详情，ID：", this.userId);
      // 实际项目中这里应该调用API获取数据
      // 这里使用模拟数据
      const mockData = {
        username: "admin",
        name: "管理员",
        phone: "13800138000",
        email: "admin@example.com",
        department: "技术部",
        position: "系统管理员",
        status: 1,
        createTime: "2024-03-20 10:00:00",
        lastLoginTime: "2024-03-21 15:30:00",
        lastLoginIp: "192.168.1.100",
        role: "超级管理员",
        roleDesc: "系统内所有功能的操作权限",
        gender: "男",
        birthday: "1990-01-01",
        address: "广东省深圳市南山区科技园",
        remark: "系统超级管理员账号"
      };
      this.detailData = mockData;
    },
    // 编辑用户
    handleEdit() {
      this.$router.push({
        path: "/system/user/edit",
        query: { id: this.userId }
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
.header-actions {
  display: flex;
  justify-content: flex-end;
  padding: 16px;
  .el-button {
    margin-left: 8px;
  }
}
</style>
