<template>
  <space-dialog
    class="space-dialog"
    :title="dialog.title"
    :width="width"
    :visible.sync="dialog.visible"
    :append-to-body="true"
  >
    <div class="mian-content">
      <div class="part category">
        <div class="part-header">选择维度</div>
        <div class="part-div">
          <span
            v-for="i in categoryList"
            v-if="!categoryHide.includes(i.value)"
            :key="i.value"
            class="item"
            :class="{ active: categoryActive === i.value }"
            @click="changeCategory(i)"
          >
            <i class="iconfont" :class="i.icon"></i>
            {{ i.label }}
          </span>
        </div>
      </div>

      <div class="part selector">
        <div class="part-header">选择组</div>
        <div class="part-div select-part">
          <div class="select-input">
            <el-input
              v-model="filterTreeText"
              placeholder="搜索关键字"
              prefix-icon="el-icon-search"
            ></el-input>
          </div>
          <div class="part-content">
            <el-tree
              ref="tree"
              :key="selected.length"
              :data="selectTree[categoryActive].tree"
              :default-expanded-keys="selected.map(i => i.code)"
              :default-checked-keys="selected.map(i => i.code)"
              :show-checkbox="selectTree[categoryActive].showCheck"
              node-key="code"
              check-strictly
              :props="selectProps"
              :filter-node-method="filterTree"
              @node-click="nodeClick"
              @check="dealTreeCheckItem"
            ></el-tree>
          </div>
        </div>
      </div>

      <div v-if="categoryActive === 'userGroup'" class="part selector-next">
        <div class="part-header">
          <el-button v-if="multiple" type="text" @click="selectAll"
            >全选</el-button
          >
        </div>
        <div class="part-div">
          <div class="select-input">
            <el-input
              v-model="queryUser.realName"
              clearable
              placeholder="搜索关键字"
              prefix-icon="el-icon-search"
              @input="searchUser"
            ></el-input>
          </div>
          <div v-infinite-scroll="loadData" class="part-content">
            <div class="checkgroup">
              <el-checkbox-group v-model="checked">
                <el-checkbox
                  v-for="(i, index) in selectList"
                  :key="index"
                  :label="i.code"
                  @change="dealCheckItem(i, $event)"
                >
                  <i class="iconfont icongeren"></i>
                  {{ i.name }}
                  <span v-if="categoryHide.includes('jobNumber') && i.number"
                    >/ {{ i.number }}</span
                  >
                </el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </div>
      </div>

      <div class="part selected">
        <div class="part-header">
          <p class="title">已选({{ selected.length }})</p>
          <el-button type="text" @click="selectedClear">清空</el-button>
        </div>
        <div class="part-content select-count">
          <span
            v-for="(i, index) in selected"
            :key="index"
            class="item"
            :class="{ active: categoryActive === i.value }"
          >
            <div class="select-item">
              <div>
                <i class="iconfont" :class="getIconByType(i.type)"></i>
                {{ i.name }}
                <span v-if="categoryHide.includes('jobNumber') && i.number"
                  >/ {{ i.number }}</span
                >
              </div>
              <span
                v-if="!disabledCodes.includes(i.code)"
                class="iconfont icondangqianliucheng-shibai"
                @click="deleteSelected(index)"
              ></span>
            </div>
          </span>
        </div>
      </div>
    </div>
    <template #footer>
      <el-button type="primary" @click="submit">确 定</el-button>
      <el-button @click="cancel">取 消</el-button>
    </template>
  </space-dialog>
</template>

<script>
import api from "./api.js";
import { dealTree } from "./utils.js";
export default {
  name: "SelectPerson",
  props: {
    // 隐藏的选择类型，传入数组选项：userGroup,position,role
    categoryHide: {
      type: Array,
      default: () => ["device"]
    },
    // 是否的多选
    multiple: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      width: window.screen.width > 1600 ? "1200px" : "920px",
      // 弹窗控制器
      dialog: {
        visible: false,
        title: "选择人员"
      },
      // 选择类型列表（后期可添加）
      categoryList: [
        { value: "userGroup", label: "部门/人员", icon: "iconbumen" },
        { value: "position", label: "选岗位", icon: "icongangwei" },
        { value: "role", label: "选角色", icon: "iconjiaose" },
        { value: "device", label: "选设备人员", icon: "iconshebeirenyuan" }
      ],
      categoryActive: "userGroup", // 选中选择类型（第一栏）
      filterTreeText: "", // 树过滤字段（第二栏）
      selectTree: {
        // 树选择器 （第二栏）
        userGroup: {
          tree: [],
          showCheck: false,
          hasChildren: true
        },
        position: {
          tree: [],
          showCheck: true,
          hasChildren: true
        },
        role: {
          tree: [],
          showCheck: true,
          hasChildren: true
        },
        device: {
          tree: [],
          showCheck: true,
          hasChildren: true
        }
      },
      selectProps: {
        label: "name"
      },
      selectList: [], // 列表选择器 （第三栏）
      checked: [], // 已选择（第三栏）
      selected: [], // 已选择人员
      queryUser: {
        orgCode: "",
        realName: "", // 列表过滤字段（第三栏）
        pageNo: 1,
        pageSize: 20,
        totalCount: 0
      },
      disabledUsers: []
    };
  },
  computed: {
    disabledCodes() {
      return this.disabledUsers.map(v => v.code);
    }
  },
  watch: {
    filterTreeText(val) {
      this.$refs.tree.filter(val);
    }
  },
  methods: {
    // 打开弹窗初始化
    async openDialog(val, cb, disabledUsers) {
      this.queryUser.pageNo = 1;
      await this.getData(cb);

      this.dialog.visible = true;

      // 隐藏选择维度
      this.categoryHide.forEach(i => {
        this.categoryList.forEach((item, index) => {
          if (i == item.value) {
            this.categoryList.splice(index, 1);
          }
        });
      });
      // 传入选中项数组，包含type-类型, code-唯一标识, name-显示字符串
      this.updateName(val);
      this.disabledUsers = disabledUsers || [];
      this.checked = val.map(item => item.code);
      console.log(this.checked);
      this.categoryActive = this.categoryList[0].value;
      this.changeCategory(this.categoryList[0]);
    },
    async getData(cb) {
      // 弹窗组件加载时获取类型选择器，降低后台请求频率
      if (!this.categoryHide.includes("position")) {
        await api
          .queryPositionTree({ pageSize: 500 })
          .then(res => {
            this.selectTree.position.tree =
              dealTree(
                res.data,
                { name: "positionName", code: "positionCode" },
                { type: 3 }
              ) || [];
          })
          .finally(cb);
      }
      if (!this.categoryHide.includes("role")) {
        await api
          .queryRoleList({ pageSize: 500 })
          .then(res => {
            this.selectTree.role.tree =
              dealTree(
                res.data.list,
                { name: "roleName", code: "roleCode" },
                { type: 1 }
              ) || [];
          })
          .finally(cb);
      }
      if (!this.categoryHide.includes("userGroup")) {
        await api
          .queryOsGroups({ dimId: 1, isGrade: "yes", parentId: 0 })
          .then(res => {
            this.selectTree.userGroup.tree =
              dealTree(
                res.data,
                { name: "orgName", code: "orgCode" },
                { type: 2 }
              ) || [];
            console.log(this.selectTree.userGroup.tree);
          })
          .finally(cb);
      }

      if (!this.categoryHide.includes("device")) {
        const data = [
          { name: "维保工一", code: "1", type: 4 },
          { name: "维保工二", code: "2", type: 4 },
          { name: "安全员", code: "3", type: 4 },
          { name: "年检负责人", code: "4", type: 4 }
        ];
        this.selectTree.device.tree = [...data];
      }
    },
    // 更新岗位和角色名称
    updateName(list) {
      const fileList = [
        ...this.selectTree.userGroup.tree,
        ...this.selectTree.position.tree,
        ...this.selectTree.role.tree,
        ...this.selectTree.device.tree
      ];
      let groupList = [];

      list?.forEach(item => {
        fileList.forEach(item2 => {
          if (item.code === item2.code) {
            groupList.push({
              type: item2.type,
              name: item2.name,
              code: item2.code
            });
          }
        });
      });

      let person = list?.filter(c => {
        return c.type === 0;
      });
      this.selected = [...person, ...groupList];
      console.log(this.selected);
    },
    // 切换选择人员类型
    changeCategory(val) {
      this.categoryActive = val.value;
      // 清除过滤字段
      this.filterTreeText = "";
      if (val.value == "userGroup") {
        this.searchUser();
      }
    },
    // 搜索人员关键字
    searchUser() {
      this.queryUser.pageNo = 1;
      this.getUser();
    },
    // 翻页
    loadData() {
      if (this.queryUser.totalCount > this.queryUser.pageNo * 20) {
        this.queryUser.pageNo += 1;
        this.getUser();
      }
    },
    // 根据部门查询用户列表
    getUser() {
      let postData = {
        queryType: 2,
        relation: 0,
        ...this.queryUser
      };
      api.queryOsUser(postData).then(res => {
        const data = dealTree(
          res.data.list,
          { name: "realName", code: "personCode", number: "number" },
          { type: 0 }
        );
        if (this.queryUser.pageNo == 1) {
          this.selectList = [...(data || [])];
        } else {
          this.selectList = [...this.selectList, ...data];
        }
        this.queryUser.totalCount = res.data.totalCount;
      });
    },
    nodeClick(val) {
      this.queryUser.orgCode = val?.code || "";
      this.queryUser.pageNo = 1;
      this.getUser();
    },
    // 处理树选中事件
    dealTreeCheckItem(data, checked) {
      if (checked.checkedKeys.includes(data.code)) {
        this.selected.push({
          type: data.type,
          name: data.name,
          code: data.code
        });
      } else {
        this.selectedDelete(data.code);
      }
    },
    // 处理列表选中方法
    dealCheckItem(data, checked) {
      if (checked) {
        if (this.multiple) {
          this.selected.push({
            type: data.type,
            name: data.name,
            code: data.code,
            number: data.number
          });
        } else {
          this.selected = [
            {
              type: data.type,
              name: data.name,
              code: data.code,
              number: data.number
            }
          ];
          this.checked = [data.code];
        }
      } else {
        this.selectedDelete(data.code);
      }
    },
    // 过滤树方法
    filterTree(value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
    },
    // 删除已选中工具类
    selectedDelete(code) {
      let idx = this.selected.findIndex(item => item.code === code);
      this.selected.splice(idx, 1);
      this.checked = this.selected.map(item => item.code);
    },
    deleteSelected(idx) {
      this.selected.splice(idx, 1);
      this.$refs.tree.setCheckedKeys(this.selected.map(i => i.code));
      this.checked = this.selected.map(item => item.code);
    },
    // 获取icon图标
    getIconByType(type) {
      switch (type) {
        case 0:
          // 个人
          return "icongeren";
        case 1:
          // 角色
          return "iconjiaose";
        case 2:
          // 部门
          return "iconbumen";
        case 3:
          // 岗位
          return "icongangwei";
        case 4:
          // 设备人员
          return "iconshebeirenyuan";
        default:
          return "";
      }
    },
    // 确认
    submit() {
      let isShow = this.categoryHide.includes("jobNumber");
      if (isShow) {
        this.selected = this.selected.map(item => {
          return {
            ...item
            // name: isShow && item.number ? item.name + '/' + item.number : item.name
          };
        });
      }
      this.$emit("get-data", this.selected);
      this.dialog.visible = false;
    },
    // 全选
    selectAll() {
      this.selectList.forEach(item => {
        if (!this.checked.includes(item.code)) {
          this.selected.push({
            type: item.type,
            name: item.name,
            code: item.code,
            number: item.number
          });
        }
      });
      this.checked = this.selected.map(item => item.code);
    },
    // 清空
    selectedClear() {
      this.selected = this.selected.filter(v =>
        this.disabledCodes.includes(v.code)
      );
      this.checked = this.selected.map(item => item.code);
      this.$nextTick(() => {
        this.$refs.tree.setCheckedKeys(this.checked);
      });
    },
    // 取消
    cancel() {
      this.selected = [];
      this.checked = [];
      this.dialog.visible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
.space-dialog ::v-deep {
  .el-dialog__body {
    padding: 30px 30px 40px;
    .mian-content {
      display: flex;
      border: 1px solid var(--border2Color);
      .part {
        width: 100%;
        height: 510px;
        .part-header {
          width: 100%;
          height: 40px;
          background: #fafafa;
          border-bottom: 1px solid var(--border2Color);
          font-family: PingFangSC-Medium;
          font-size: 12px;
          color: var(--contentTextColor);
          line-height: 40px;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          .el-button {
            padding: 0;
          }
        }
        .part-div {
          padding: 20px 0;
          .select-input {
            margin: 0 20px;
          }
        }
        .part-content {
          height: 400px;
          overflow: auto;
        }
        .select-count {
          height: 450px;
        }

        .el-input {
          margin-bottom: 12px;
        }
        &.category {
          .item {
            display: block;
            padding: 0 20px;
            height: 30px;
            font-family: PingFangSC-Regular;
            font-size: 12px;
            color: var(--contentTextColor);
            margin-bottom: 6px;
            line-height: 30px;
            cursor: pointer;
            .iconfont {
              margin-right: 5px;
            }
            &.active {
              color: var(--bisicColor);
              background: var(--selectHighlightColor);
            }
          }
        }
        &.selector-next {
          .el-checkbox-group {
            .el-checkbox {
              font-size: 12px;
              height: 26px;
              line-height: 26px;
              display: flex;
              align-items: center;
              &.is-checked {
                .el-checkbox__label {
                  color: var(--contentTextColor);
                }
              }
              &:hover {
                background: #f5f7fa;
              }
            }
          }
        }
        &.selected {
          .part-header {
            margin-bottom: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .part-content {
            span.item {
              display: block;
              width: 100%;
              padding: 0 20px;
              // height: 26px;
              // line-height: 26px;
              .select-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                line-height: 30px;
                font-size: 12px;
                i {
                  margin-right: 5px;
                }
                .icondangqianliucheng-shibai {
                  position: relative;
                  left: 20px;
                  padding: 0 20px;
                  cursor: pointer;
                  font-size: 12px;
                  color: #c0c4cc;
                  display: none;
                  &:hover {
                    color: var(--bisicColor);
                    display: inline-block;
                  }
                }
              }
              &:hover {
                background: #f5f7fa;
                .icondangqianliucheng-shibai {
                  display: block;
                }
              }

              height: 30px;
              line-height: 30px;
              margin-bottom: 6px;
            }
          }
        }
        &:not(:last-child) {
          border-right: 1px solid var(--border2Color);
        }
        &:last-child,
        &:first-child {
          .part-div {
            padding-left: 0;
            padding-right: 0;
          }
        }
      }
    }
  }
}
.part-content ::v-deep {
  .el-tree-node__content,
  .el-checkbox {
    height: 30px;
    line-height: 30px;
    font-size: 12px;
    color: var(--contentTextColor);
  }
  .checkgroup {
    .el-checkbox {
      margin-bottom: 6px;
      width: 100%;
      padding: 0 20px;
      height: 30px !important;
      line-height: 30px !important;
    }
  }
  .el-tree-node__label {
    font-size: 12px;
  }
}
.iconfont {
  font-size: 12px;
}
</style>
