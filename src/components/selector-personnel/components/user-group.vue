<template>
  <section class="user-group">
    <div class="user-group__item">
      <div class="part-header">
        选择组
      </div>
      <div class="part-content">
        <el-input
          v-model="query.groupKeyword"
          class="user-group-search"
          placeholder="搜索关键字"
          prefix-icon="el-icon-search"
          @input="bindSearchTree"
        ></el-input>
        <el-tree
          ref="treeGruop"
          :props="propsTree"
          :filter-node-method="filterTree"
          :expand-on-click-node="false"
          :data="globalData.group"
          :node-key="propsTree.value"
          :default-expanded-keys="defaultChecked"
          :default-checked-keys="defaultChecked"
          check-strictly
          check-on-click-node
          @node-click="bindNodeClick"
          @check-change="bindCheckChange"
        ></el-tree>
      </div>
    </div>
    <div class="user-group__item">
      <div class="part-header">
        <el-button type="text" @click="selectAll">全选</el-button>
      </div>
      <div class="part-content">
        <div class="search">
          <el-input
            v-model="query.realName"
            class="user-group-search"
            placeholder="搜索关键字"
            prefix-icon="el-icon-search"
            @input="bindSearchUser"
          ></el-input>
        </div>
        <div v-infinite-scroll="loadData" class="checkgroup">
          <el-checkbox-group v-model="checkedUser">
            <el-checkbox
              v-for="data in globalData.user"
              :key="data.personCode"
              class="user-group-checkbox"
              :label="data.personCode"
              @change="bindUserChange($event, data)"
            >
              <span class="iconfont icongeren"></span>
              <span>{{ data.realName }}</span>
            </el-checkbox>
          </el-checkbox-group>
          <!-- <el-pagination
						class="user-group-pagination"
						:hide-on-single-page="paging.totalPage < 2"
						small
						layout="prev, pager, next"
						:total="paging.totalCount"
						:curPage-page="paging.curPage"
						@curPage-change="bindPagingChange"
					></el-pagination> -->
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import spApi from "@/api/Inspection/portalCommon";
export default {
  name: "UserGroup",
  props: {
    selectorData: {
      type: Object,
      default() {
        return {};
      }
    },
    globalData: {
      type: Object,
      default() {
        return {};
      }
    }
  },
  data() {
    return {
      // 查询参数
      query: {
        groupKeyword: "",
        realName: "",
        orgCode: ""
      },
      paging: {
        curPage: 1,
        pageSize: 20,
        totalPage: 0,
        totalCount: 0
      },
      propsTree: {
        label: "orgName",
        children: "children",
        isLeaf: "isLeaf",
        value: "orgCode"
      },
      checkedUser: []
    };
  },
  computed: {
    defaultChecked() {
      return Object.keys(this.selectorData);
    }
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      this.checkedUser = this.defaultChecked;
      if (this.globalData.paging) {
        this.paging = this.globalData.paging;
      }
    },
    bindSearchTree(val) {
      this.$refs.treeGruop.filter(val);
    },
    filterTree(value, data) {
      const label = this.propsTree.label;
      if (!value) return true;
      return data[label].indexOf(value) !== -1;
    },
    bindCheckChange(data, state) {
      // 可选组织/人员
      // const { label, value } = this.propsTree;
      // const groupData = {
      // 	config: data[value],
      // 	display: data[label]
      // };
      // const type = state ? 'add' : 'delete';
      // this.$emit(type, groupData, 'group');
      // 可选人员
      if (state) {
        var labvalojb = data; //暂存选中节点
        this.$refs.treeGruop.setCheckedKeys([]); //删除所有选中节点
        this.$refs.treeGruop.setCheckedNodes([labvalojb]); //选中已选中节点
        this.query.orgCode = data.orgCode;
        this.paging.curPage = 1;
        this.getUser();
      }
    },
    bindNodeClick(data) {
      this.query.orgCode = data.orgCode;
      this.paging.curPage = 1;
      this.getUser();
    },
    bindPagingChange(curPage) {
      this.paging.curPage = curPage;
      this.getUser();
    },
    bindUserChange(state, data) {
      const userData = {
        config: data.personCode,
        display: data.realName
      };
      const type = state ? "add" : "delete";
      this.$emit(type, userData, "user");
    },
    selectAll() {
      this.globalData.user.forEach(item => {
        const userData = {
          config: item.personCode,
          display: item.realName
        };
        this.$emit("add", userData, "user");
        this.checkedUser.push(item.personCode);
      });
    },
    bindSearchUser() {
      this.paging.curPage = 1;
      this.getUser();
    },
    removeUser(id) {
      this.checkedUser = this.checkedUser.filter(item => {
        return item !== id;
      });
    },
    emptyUser() {
      this.checkedUser = [];
      this.paging = {
        curPage: 1,
        pageSize: 10,
        totalPage: 0,
        totalCount: 0
      };
      this.query = {
        groupKeyword: "",
        realName: "",
        orgCode: ""
      };
      this.$refs.treeGruop.setCheckedKeys([]);
    },
    // 获取用户
    getUser() {
      return spApi
        .queryOsUser({
          queryType: 2,
          relation: 0,
          ...this.query,
          pageNo: this.paging.curPage,
          pageSize: this.paging.pageSize
        })
        .then(res => {
          const { list, page, totalCount, totalPage } = res.data;

          const paging = {
            curPage: page,
            pageSize: 20,
            totalPage: totalPage,
            totalCount: totalCount
          };
          let data = [];
          if (this.paging.curPage == 1) {
            data = [...list];
          } else {
            data = [...this.globalData.user, ...list];
          }
          this.globalData.user = data;
          this.$set(this.globalData, "paging", paging);
          this.paging = paging;
          return data;
        });
    },
    // 翻页
    loadData() {
      console.log(this.paging);
      if (this.paging.totalCount > this.paging.curPage * 20) {
        this.paging.curPage += 1;
        this.getUser();
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.user-group {
  display: flex;
  box-sizing: border-box;
  flex: 0 0 50%;
  border-right: 1px solid var(--border2Color);
}
.user-group__item ::v-deep {
  box-sizing: border-box;
  // padding: 20px;
  flex: 0 0 50%;
  border-right: 1px solid var(--border2Color);
  height: 510px;
  overflow-y: auto;
  .search {
    display: flex;

    .el-button {
      margin: 0;
      padding: 0;
      line-height: 30px;
      height: 30px;
      margin-left: 10px;
    }
  }
  .el-tree-node__content {
    height: 30px;
    line-height: 30px;
    margin-bottom: 6px;
    .el-tree-node__label {
      font-size: 12px;
      color: var(--contentTextColor);
    }
  }
}
.user-group-search {
  margin: 0 20px 12px;
  width: calc(100% - 40px);
}
.user-group-pagination {
  margin-top: 20px;
}
.user-group-checkbox {
  display: block;
  height: 30px;
  line-height: 30px;
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--contentTextColor);
  .iconfont {
    padding-right: 5px;
  }
  .el-checkbox__label {
    padding-left: 8px;
  }
}
.user-group-pagination {
  margin-top: 20px;
}
.part-content {
  overflow: hidden !important;
}
::v-deep {
  .el-tree {
    height: 408px;
    overflow: auto;
  }
  .checkgroup {
    height: 408px;
    overflow: auto;
    .el-checkbox {
      margin-bottom: 6px;
      width: 100%;
      padding: 0 20px;
      height: 30px !important;
      line-height: 30px !important;
    }
  }
}
</style>
