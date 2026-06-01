<template>
  <space-dialog
    :title="dialog.title"
    class="selector-personnel"
    custom-class="selector-personnel-dialog"
    :visible.sync="dialog.visible"
    width="1180px"
    :append-to-body="true"
    :show-close="false"
    :before-close="beforeClose"
  >
    <section class="slot-main">
      <div
        class="slot-main__content"
        :style="{
          '--flex-basis': currentTab === 'userGroup' ? '25%' : '33.51%'
        }"
      >
        <div class="slot-main__item tabs">
          <div class="part-header">
            选择维度
          </div>
          <div class="part-content">
            <div
              v-for="item in range"
              :key="item.type"
              :class="['tab', { 'tab--on': currentTab === item.type }]"
              @click="bindTabChange(item.type)"
            >
              <span :class="['iconfont', rangeMap[item.type].icon]"></span>
              <span class="text">
                {{ rangeMap[item.type].label }}
              </span>
            </div>
          </div>
        </div>
        <component
          :is="rangeMap[currentTab].component"
          :ref="currentTab"
          :key="currentTab"
          :current-range="rangeMap[currentTab]"
          :global-data.sync="globalCacheData"
          :selector-data="selectorData"
          :icon="rangeMap[currentTab].icon"
          @add="addUser"
          @delete="deleteUser"
        ></component>
        <div class="slot-main__item">
          <div class="part-header flex">
            <div class="total">
              已选({{ Object.keys(selectorData).length }})
            </div>
            <el-button type="text" @click="bindEmptyUser">清空</el-button>
          </div>
          <div v-if="Object.keys(selectorData).length" class="part-content">
            <div
              v-for="data in selectorData"
              :key="data.config"
              class="select-item flex"
            >
              <div>
                <span
                  v-if="data.type === 'user'"
                  class="iconfont icongeren"
                ></span>
                <span
                  v-if="data.type === 'group'"
                  class="iconfont iconbumen"
                ></span>
                <span
                  v-if="data.type === 'position'"
                  class="iconfont icongangwei"
                ></span>
                <span>{{ data.display }}</span>
              </div>
              <span
                class="iconfont icondangqianliucheng-shibai"
                @click="bindRemoveUser(data)"
              ></span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <template #footer>
      <el-button class="btn btn-primary" type="primary" @click="save"
        >确 定</el-button
      >
      <el-button class="btn" @click="close">取 消</el-button>
    </template>
  </space-dialog>
</template>
<script>
const DIMENSIONS = ["userGroup", "position", "role", "process", "groups"];
import UserGroup from "./components/user-group.vue";
import BaseSelect from "./components/base-select.vue";
export default {
  name: "SelectorPersonnel",
  components: {
    UserGroup,
    BaseSelect
  },
  model: {
    prop: "value",
    event: "save"
  },
  props: {
    value: {
      type: [Array, Object],
      default() {
        return [];
      }
    },
    range: {
      type: Array,
      default() {
        // 部门/人员, 选岗位, 选角色, 流程相关, C端用户组
        return DIMENSIONS.map(dim => {
          return {
            type: dim,
            api: []
          };
        });
      },
      validator(val) {
        const unusual = val.findIndex(item => {
          return !DIMENSIONS.includes(item.type);
        });
        if (unusual !== -1) {
          console.error(`${val[unusual]}不在指定范围`);
        }
        return unusual === -1 && val.length;
      }
    },
    config: {
      type: Object,
      default() {
        return {};
      }
    }
  },
  data() {
    return {
      rangeMap: {
        userGroup: {
          id: "userGroup",
          label: "部门/人员",
          value: "group",
          icon: "iconbumen",
          method: "getGroup",
          component: "UserGroup"
        },
        position: {
          id: "position",
          label: "选岗位",
          value: "position",
          icon: "icongangwei",
          method: "getBaseSelect",
          component: "BaseSelect",
          props: {
            label: "positionName",
            value: "positionCode"
          }
        },
        role: {
          id: "role",
          label: "选角色",
          value: "role",
          icon: "iconjiaose",
          method: "getBaseSelect",
          component: "baseSelect",
          props: {
            label: "roleName",
            value: "roleCode"
          }
        },
        process: {
          id: "process",
          label: "流程相关",
          value: "process",
          icon: "iconliuchengxiangguan",
          method: "getGroup",
          component: "UserGroup"
        },
        groups: {
          id: "groups",
          label: "C端用户组",
          value: "group",
          icon: "iconCduanyonghuzu",
          method: "getGroup",
          component: "UserGroup"
        }
      },
      currentTab: "userGroup",
      currentTabData: {},
      // 选择器全局缓存数据
      globalCacheData: {
        user: {},
        group: null,
        position: null,
        role: null,
        process: null,
        groups: null
      },
      // 弹窗控制器
      dialog: {
        visible: false,
        title: "选择人员"
      },
      // 已选数据
      selectorData: {}
    };
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      this.currentTab = this.range[0].type;
      // 取出api方法
      this.range.forEach(item => {
        this.rangeMap[item.type].api = item.api;
      });
    },
    open(data) {
      console.log(data, 11111111111111);
      this.dialog.visible = true;
      data[0]?.configList.forEach(user => {
        this.$set(this.selectorData, user.config, user);
      });
      this.getGlobalData(this.currentTab);
    },
    beforeClose(done) {
      this.globalCacheData = {
        user: {},
        group: null,
        position: null,
        role: null,
        process: null,
        groups: null
      };
      this.bindEmptyUser();
      done && done();
    },
    close() {
      this.beforeClose();
      this.dialog.visible = false;
    },
    save() {
      const userConfigs = [
        {
          uid: "",
          condition: "",
          configList: [],
          name: ""
        }
      ];
      for (let id in this.selectorData) {
        const data = this.selectorData[id];
        userConfigs[0].configList.push(data);
      }
      console.log(userConfigs);
      this.$emit("save", userConfigs);
      this.close();
    },
    bindTabChange(type) {
      this.currentTab = type;
      this.getGlobalData(type);
    },
    // 获取用户组
    getGroup(parentId = 0) {
      const apiMethod = this.rangeMap.userGroup.api[0];
      return apiMethod({
        dimId: 1,
        isGrade: "yes",
        parentId
      }).then(res => {
        // 特殊处理 usergroup - group
        this.globalCacheData.group = res.data;
        return res.data;
      });
    },
    // 获取岗位/获取角色
    getBaseSelect() {
      const type = this.currentTab;
      const apiMethod = this.rangeMap[type].api[0];
      return apiMethod({}).then(res => {
        return res.data;
      });
    },
    async getGlobalData(type) {
      console.log(type);
      const data = this.globalCacheData[type];
      if (data) {
        return data;
      }
      const getDataMethod = this.rangeMap[type].method;
      const apiData = await this[getDataMethod]();
      this.globalCacheData[type] = type === "role" ? apiData.list : apiData;
      return apiData;
    },
    // 添加用户
    addUser(data, type) {
      this.$set(this.selectorData, data.config, {
        type,
        ...data,
        logic: "or",
        calcType: "no"
      });
    },
    // 删除用户数据
    deleteUser(data) {
      this.$delete(this.selectorData, data.config);
    },
    // 删除用户
    bindRemoveUser(data) {
      const { config } = data;
      this.$refs[this.currentTab].removeUser(config);
      this.deleteUser(data);
    },
    // 清空
    bindEmptyUser() {
      this.selectorData = {};
      this.$refs[this.currentTab].emptyUser();
    }
  }
};
</script>
<style lang="scss" scoped>
@import "~@/style/configuration.module.scss";
.slot-head {
  font-size: 14px;
  .title {
    font-weight: 600;
    color: var(--mainTextColor);
  }
  .iconguanbi {
    font-size: 12px;
    padding: 0 20px;
    color: var(--contentTextColor);
    cursor: pointer;
  }
}

.slot-main {
  padding: 30px 30px 40px;
  &__content {
    display: flex;
    box-sizing: border-box;
    border: 1px solid var(--border2Color);
  }
  &__item {
    box-sizing: border-box;
    flex: 0 0 var(--flex-basis);
    // padding: 20px 0;
    border-right: 1px solid var(--border2Color);
    height: 510px;
    overflow-y: auto;
    &:last-child {
      border-right: none;
    }
    .iconfont {
      padding-right: 5px;
      font-size: 14px;
      color: var(--contentTextColor);
      vertical-align: middle;
    }
  }
  .slot-main-padding {
    padding-left: 20px;
    padding-right: 20px;
  }
  .slot-main-search {
    margin-bottom: 20px;
  }

  .tab {
    padding: 0 20px;
    height: 30px;
    line-height: 30px;
    font-size: 12px;
    margin-bottom: 6px;
    color: var(--mainTextColor);
    cursor: pointer;
    font-family: Helvetica;
    .iconfont {
      padding-right: 5px;
      color: var(--contentTextColor);
      vertical-align: middle;
    }
    .text {
      vertical-align: middle;
    }
    &--on {
      font-family: PingFangSC-Medium;
      font-size: 12px;
      color: var(--bisicColor);
      background: var(--selectHighlightColor);
      .iconfont {
        color: var(--bisicColor);
      }
    }
  }
  .select-head {
    box-sizing: border-box;
    flex-direction: row-reverse;
    height: 28px;
    margin-bottom: 20px;
    padding: 0 20px;
    font-size: 12px;
    color: var(--contentTextColor);

    .btn {
      color: var(--textButtonColor);
      cursor: pointer;
    }
  }
  .select-item {
    box-sizing: border-box;
    padding: 0 20px;
    height: 30px;
    line-height: 30px;
    margin-bottom: 6px;
    font-size: 12px;
    color: var(--mainTextColor);
    font-family: Helvetica;
    overflow: hidden;

    .text {
      vertical-align: middle;
    }
    .icondangqianliucheng-shibai {
      position: relative;
      left: 20px;
      padding: 0 20px;
      cursor: pointer;
      font-size: 12px;
    }
    .iconfont {
      display: none;
      &:hover {
        color: var(--bisicColor);
        background: var(--selectHighlightColor);
      }
    }
    &:hover {
      background: var(--selectHighlightColor);
      .icondangqianliucheng-shibai {
        display: block;
      }
    }
  }
}

.slot-foot {
  padding: 10px 20px;
  text-align: right;
  .btn {
    height: 30px;
    line-height: 30px;
    min-width: 50px;
    padding: 0 12px;
    font-size: 12px;
    border-radius: 2px;
    color: var(--contentTextColor);
    background-color: #fff;
    border-color: #dfdfdf;
    &-primary {
      color: #fff;
      background-color: var(--bisicColor);
      border-color: transparent;
    }
  }
}
// 重置样式
.selector-personnel::v-deep {
  .selector-personnel-dialog {
    border-radius: 2px 2px 0 0;
    border-color: transparent;
  }
  .el-dialog__header {
    background: #fafafa;
    border-radius: 2px 2px 0 0;
    padding: 14px 20px;
    height: 50px;
    font-family: PingFangSC-Medium;
    font-size: 14px;
    color: var(--mainTextColor);
    line-height: 22px;
  }
  .el-dialog__body {
    padding: 0;
  }
}
::v-deep {
  .part-header {
    width: 100%;
    height: 40px;
    background: #fafafa;
    border-bottom: 1px solid #e9e9e9;
    font-family: PingFangSC-Medium;
    font-size: 12px;
    color: #595959;
    line-height: 40px;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .el-button {
      padding: 0;
    }
  }
  .part-content {
    padding: 20px 0 0 0;
    height: 470px;
    overflow: auto;
  }
}
</style>
