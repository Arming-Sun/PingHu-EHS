<template>
  <div class="space-tree">
    <el-input
      v-if="filter"
      v-model="filterText"
      :placeholder="searchText"
      maxlength="20"
      class="search-input"
      suffix-icon="el-icon-search"
    ></el-input>
    <el-tree
      :key="timer"
      ref="tree"
      :data="data"
      :props="props"
      :node-key="nodeKey"
      :expand-on-click-node="false"
      :filter-node-method="filterNode"
      :default-expanded-keys="defaultExpandedKeys"
      :default-expand-all="defaultExpandAll"
      :show-checkbox="showCheckbox"
      :check-on-click-node="checkOnClickNode"
      @node-click="nodeClick"
      @check="checkClick"
      @check-change="checkChange"
      @node-contextmenu="showContextmenu"
    >
      <template v-slot:default="{ node, data: nodeData }">
        <slot :data="{ ...nodeData }" :node="{ ...node }">
          <span class="label-name">{{ nodeData[props.label] }}</span>
        </slot>
      </template>
    </el-tree>

    <v-contextmenu ref="contextmenu">
      <slot name="contextmenu" :data="treeData" :node="treeNode"></slot>
    </v-contextmenu>
  </div>
</template>

<script>
export default {
  props: {
    // 展示数据
    data: {
      type: Array,
      default: () => []
    },
    // 内容为空的时候展示的文本
    emptyText: {
      type: String,
      default: ""
    },
    // 是否显示过滤
    filter: {
      type: Boolean,
      default: false
    },
    // 节点被点击时的回调：左键
    nodeClick: {
      type: Function,
      default: () => {}
    },
    // 当复选框被点击的时候触发
    checkClick: {
      type: Function,
      default: () => {}
    },
    // 节点选中状态发生变化时的回调
    checkChange: {
      type: Function,
      default: () => {}
    },
    // 默认展开节点的keys
    defaultExpandedKeys: {
      type: Array,
      default: () => []
    },
    // 配置选项
    props: {
      type: Object,
      default: () => ({
        label: "label",
        key: "key",
        children: "children"
      })
    },
    // 是否默认展开
    defaultExpandAll: {
      type: Boolean,
      default: false
    },
    // 设置默认选中值
    setDefaultKey: {
      type: String,
      default: ""
    },
    nodeKey: {
      type: String,
      default: "id"
    },
    // 设置搜索提示问题
    searchText: {
      type: String,
      default: "请输入"
    },
    // 筛选字段名
    filterName: {
      type: String,
      default: "label"
    },
    // 是否多选
    showCheckbox: {
      type: Boolean,
      default: false
    },
    //是否在点击节点的时候选中节点
    checkOnClickNode: {
      type: Boolean,
      default: false
    },
    checkedKeys: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      treeData: null,
      treeNode: null,
      timer: "",
      filterText: ""
    };
  },
  watch: {
    data() {
      this.timer = Date.now();
    },
    filterText(val) {
      this.$refs.tree.filter(val);
    },
    setDefaultKey(val) {
      console.log(val);
      this.$nextTick(() => {
        this.$refs.tree.setCurrentKey(val);
      });
    },
    checkedKeys: {
      handler(val) {
        this.$nextTick(() => {
          this.$refs.tree.setCheckedKeys(val);
        });
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    console.log(this.$slots);
  },
  methods: {
    // tree右键打开面板
    showContextmenu(e, data, node) {
      this.treeData = { ...data };
      this.treeNode = { ...node };
      let position = {
        top: e.clientY,
        left: e.clientX
      };
      this.$refs.contextmenu.show(position);
    },
    // 筛选
    filterNode(value, data) {
      if (!value) return true;
      return data[this.filterName].indexOf(value) !== -1;
    },
    // 获取当前被选中节点
    getCurrentNode() {
      this.$nextTick(() => {
        this.$refs.tree.getCurrentNode();
        console.log(this.$refs.tree.getCurrentNode());
      });
      return this.$refs.tree.getCurrentNode();
    }
  }
};
</script>

<style lang="scss" scoped>
.space-tree ::v-deep {
  height: 100%;
  font-size: 12px;
  color: var(--contentTextColor);
  overflow: auto;
  > .search-input {
    margin: 20px;
    margin-bottom: 12px;
    width: calc(100% - 40px);
  }
  .el-tree-node__content {
    height: 30px;
    font-family: PingFangSC-Regular;
    .label-name {
      width: 100%;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
  .is-current,
  .is-checked {
    > .el-tree-node__content {
      font-family: PingFangSC-Medium;
      // background: var(--selectHighlightColor);
      // color: var(--bisicColor);
    }
  }

  .el-tree-node__content > .el-tree-node__expand-icon {
    margin-left: 12px;
    padding: 6px 8px 6px 8px;
  }
}
.el-tree ::v-deep > .el-tree-node > .el-tree-node__content {
  font-weight: bold;
}
</style>
