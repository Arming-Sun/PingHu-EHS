<template>
  <div class="comp-person-select">
    <el-select
      popper-class="comp-person-select-selector"
      placeholder="请选择"
      :value="value"
      @visible-change="showDialog"
    >
      <el-option
        v-for="item in options"
        :key="item.personCode"
        :label="item.realName"
        :value="item.personCode"
      ></el-option>
    </el-select>
    <space-dialog
      width="637px"
      class="co-dialog"
      :visible.sync="visible"
      :title="title"
    >
      <div class="dialog-content" @click="preventDefault">
        <div class="tree-wrap">
          <div class="title">选择项目</div>
          <div class="tree-content">
            <div class="search">
              <el-input
                v-model="treeSearch"
                placeholder="请输入"
                suffix-icon="el-icon-search"
              />
            </div>
            <div class="tree">
              <el-tree
                :data="filterTreeData"
                :props="treeProps"
                highlight-current
                @node-click="nodeClick"
              ></el-tree>
            </div>
          </div>
        </div>
        <div class="list-wrap">
          <div class="title">选择人员</div>
          <div class="list-content">
            <div class="search">
              <el-input
                v-model="userSearch"
                placeholder="请输入"
                suffix-icon="el-icon-search"
              />
            </div>
            <div class="list">
              <div
                v-for="item in filterUsers"
                :key="item.personCode"
                class="list-item"
                @click="
                  activeUser = item;
                  relationDepartment = activeTreeNode;
                "
              >
                <div
                  :class="{
                    icon: true,
                    active: activeUser.personCode === item.personCode
                  }"
                ></div>
                <div class="name">{{ item.realName }}</div>
                <div class="phone-num">{{ item.phone }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <span slot="footer" class="dialog-footer co-button">
        <el-button type="primary" @click="onOk">确 定</el-button>
        <el-button @click="visible = false">取 消</el-button>
      </span>
    </space-dialog>
  </div>
</template>

<script>
import api from "@/api/assetManagement/deviceAssets/deviceAccount";
export default {
  model: {
    prop: "value",
    event: "change"
  },
  props: {
    value: {
      type: String,
      default: ""
    },
    title: {
      type: String,
      default: "提示"
    },
    data: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      optionList: [],
      visible: false,

      treeSearch: "",
      treeData: [],
      treeProps: {
        children: "children",
        label: "orgName",
        value: "orgCode"
      },

      userSearch: "",
      users: [], //  人员集合
      activeUser: {
        personCode: this.$props.value
      }, // 当前选中人员

      activeTreeNode: {}, // 当前点击的树节点
      relationDepartment: {} // 当前所选人员所在的部门
    };
  },
  computed: {
    options() {
      if (this.optionList.length) {
        return this.optionList;
      }
      return this.data.options ? this.data.options : [];
    },
    /** 树节点过滤 */
    filterTreeData() {
      if (this.treeSearch) {
        const treeTemp = [];
        const filterFn = data => {
          data.forEach(item => {
            if (item.orgName.match(this.treeSearch)) {
              treeTemp.push(item);
            } else if (item.children) {
              filterFn(item.children);
            }
          });
        };
        filterFn(this.treeData);
        return treeTemp;
      }
      return this.treeData;
    },
    /** 人员过滤 */
    filterUsers() {
      if (this.userSearch) {
        return this.users.filter(item => {
          return item.realName.match(this.userSearch);
        });
      }
      return this.users;
    }
  },
  mounted() {},
  methods: {
    /** 打开弹窗 */
    showDialog(visible) {
      if (visible) {
        api.getAssDeviceTree().then(res => {
          this.treeData = res.data || [];
        });
        this.visible = visible;
      }
      return visible;
    },
    /** 阻止默认事件 */
    preventDefault(event) {
      event.stopPropagation();
      event.preventDefault();
    },
    /** 点击树节点 */
    nodeClick(data) {
      this.activeUserId = "";
      this.activeTreeNode = data;
      api
        .getAssDeviceUserTree({
          orgCode: data.orgCode,
          curPage: 1,
          pageSize: 10000,
          relation: 0,
          queryType: 2
        })
        .then(res => {
          this.users = res.data.list || [];
        });
    },
    /** 确定 */
    onOk() {
      this.visible = false;
      console.log("this.activeUser", this.activeUser);
      this.optionList = [this.activeUser];
      this.$emit(
        "change",
        this.activeUser.personCode,
        this.activeUser,
        this.relationDepartment
      );
    }
  }
};
</script>

<style lang="scss" scoped>
.space-tree {
  padding: 0;
}
::v-deep {
  .space-dialog {
    .el-dialog__body {
      padding: 20px 30px;
    }
  }
}

.comp-person-select {
  .dialog-content {
    display: flex;
    border: 1px solid var(--border2Color);
    .tree-wrap {
      width: 251px;
      border-right: 1px solid var(--border2Color);
    }
    .list-wrap {
      flex: 1;
    }
    .title {
      display: flex;
      height: 40px;
      padding: 0 20px;
      align-items: center;
      background: #fafafa;
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: var(--contentTextColor);
      border-bottom: 1px solid var(--border2Color);
    }
    .tree,
    .list {
      height: 260px;
      overflow-y: auto;
      margin-top: 10px;
    }
    .tree {
      padding: 10px 0;
    }
  }
  .tree-content,
  .list-content {
    padding: 20px;
  }
  .list-content {
    .list-item {
      display: flex;
      align-items: center;
      font-size: 12px;
      color: var(--contentTextColor);
      .name {
        width: 100px;
        margin: 8px;
        flex: 1;
      }
      .phone-num {
        width: 100px;
      }
      // &:hover {
      // 	background: #f5f7fa;
      // 	cursor: pointer;
      // }
    }
  }
  .icon {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #ffffff;
    border: 1px solid var(--border1Color);
  }
  .active {
    display: flex;
    align-items: center;
    justify-content: center;
    &::after {
      content: " ";
      display: block;
      width: 8px;
      height: 8px;
      background: var(--bisicColor);
      border-radius: 50%;
    }
  }
  //滚动条的样式
  ::-webkit-scrollbar {
    width: 9px;
    height: 9px;
  }
  // ///*定义滚动条的轨道，内阴影及圆角*/
  // ::-webkit-scrollbar-track {
  // 	border-radius: 10px;
  // 	background-color: #f1f1f1;
  // }
  // ///*定义滑块，内阴影及圆角*/
  // ::-webkit-scrollbar-thumb {
  // 	border-radius: 10px;
  // 	background-color: #a8a8a8;
  // }
}
</style>
<style lang="scss">
.comp-person-select {
  &-selector {
    display: none;
  }
}
</style>
