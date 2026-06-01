<template>
  <detail-drawer
    ref="detailDrawer"
    title="用户详情"
    :data="detailData"
    :show-edit-btn="true"
    @handleEdit="handleEdit"
  >
  </detail-drawer>
</template>

<script>
export default {
  name: "UserDetailDrawer",
  data() {
    return {
      userId: "",
      detailData: []
    };
  },
  methods: {
    // 显示抽屉
    showDrawer(row) {
      this.userId = row.id;
      this.formatDetailData(row);
      this.$refs.detailDrawer.showDrawer();
    },
    // 隐藏抽屉
    hideDrawer() {
      this.$refs.detailDrawer.hideDrawer();
    },
    // 处理编辑按钮点击
    handleEdit() {
      this.$router.push({
        path: "/system/user/edit",
        query: { id: this.userId }
      });
    },
    // 格式化详情数据
    formatDetailData(data) {
      this.detailData = [
        {
          label: "用户名",
          value: data.username
        },
        {
          label: "姓名",
          value: data.name
        },
        {
          label: "手机号",
          value: data.phone
        },
        {
          label: "邮箱",
          value: data.email
        },
        {
          label: "所属部门",
          value: data.department
        },
        {
          label: "职位",
          value: data.position
        },
        {
          label: "账号状态",
          value: data.status === 1 ? "启用" : "禁用"
        },
        {
          label: "创建时间",
          value: data.createTime
        }
      ];
    }
  }
};
</script>
