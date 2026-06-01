<template>
  <space-dialog
    title="自定义快捷入口"
    :visible.sync="dialogVisible"
    width="520px"
    @close="handleClose"
  >
    <el-checkbox-group v-model="checkedIds">
      <el-checkbox
        v-for="item in allModules"
        :key="item.id"
        :label="item.id"
        class="m-config-item"
      >
        {{ item.title }}
      </el-checkbox>
    </el-checkbox-group>
    <template slot="footer">
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleConfirm"
        >确定</el-button
      >
    </template>
  </space-dialog>
</template>

<script>
import { QUICK_MODULES } from "../mock/workbench-mock";

export default {
  name: "QuickEntryConfigDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    selectedIds: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      dialogVisible: false,
      checkedIds: [],
      allModules: QUICK_MODULES,
      submitLoading: false
    };
  },
  watch: {
    visible(val) {
      this.dialogVisible = val;
      if (val) {
        this.checkedIds = [...this.selectedIds];
      }
    },
    dialogVisible(val) {
      this.$emit("update:visible", val);
    }
  },
  methods: {
    handleClose() {
      this.dialogVisible = false;
    },
    handleConfirm() {
      if (!this.checkedIds.length) {
        this.$message.warning("请至少选择一个模块");
        return;
      }
      this.submitLoading = true;
      setTimeout(() => {
        this.submitLoading = false;
        this.$emit("confirm", [...this.checkedIds]);
        this.handleClose();
        this.$message.success("配置已保存");
      }, 300);
    }
  }
};
</script>

<style lang="scss" scoped>
.m-config-item {
  display: block;
  margin-bottom: 12px;
}
</style>
