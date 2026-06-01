<template>
  <div class="search-bar m-tabel-search">
    <el-form :inline="inline" @submit.native.prevent>
      <div v-if="isShowSearch" class="g-left">
        <slot />
        <el-form-item class="m-left-btns">
          <div class="search">
            <input-button
              v-model="searchInput"
              :placeholder="searchText"
              width="210px"
              @icon-click="handleSearch(searchInput)"
            ></input-button>
          </div>
        </el-form-item>
      </div>
      <div class="g-right">
        <el-form-item>
          <el-popover
            v-if="filterBtn"
            placement="bottom"
            width="40"
            trigger="click"
            class="filter-column"
          >
            <el-checkbox
              v-for="item in columns"
              :key="item.prop"
              :label="item"
              :checked="item.visible"
              @change="fn_change__checked($event, item)"
            >
              {{ item.label }}
            </el-checkbox>
            <span slot="reference" class="table-filter-btn">
              <svg-icon name="menu-filter" />
            </span>
          </el-popover>
          <!-- v-has="permission.addBtn" -->
          <el-button
            v-if="addBtn"
            v-permission="[addPermission]"
            :size="size"
            type="primary"
            @click="fn_click__add"
          >
            <i class="el-icon-plus" />
            {{ addText }}
          </el-button>
        </el-form-item>
      </div>
    </el-form>
  </div>
</template>
<script>
export default {
  name: "SearchBar",
  // inject: ['crudProvide'],
  props: {
    addPermission: {
      type: String,
      default: ""
    },
    value: {
      type: Array,
      default: () => []
    },
    isShowSearch: {
      type: Boolean,
      default: false
    },
    searchText: {
      type: String,
      default: ""
    },
    queryText: {
      type: String,
      default: "查询"
    },
    addBtn: {
      type: Boolean,
      default: true
    },
    addText: {
      type: String,
      default: "新 增"
    },
    filterBtn: {
      type: Boolean,
      default: true
    },
    size: {
      type: String,
      default: "small"
    },
    inline: {
      type: Boolean,
      default: true
    },
    handleQuery: {
      type: Function,
      default() {
        return () => {};
      }
    },
    handleReset: {
      type: Function,
      default() {
        return () => {};
      }
    },
    handleAdd: {
      type: Function,
      default() {
        return () => {};
      }
    },
    handleSearch: {
      type: Function,
      default() {
        return () => {};
      }
    }
  },
  data() {
    return {
      columns: [],
      visibleColumns: [],
      searchInput: ""
    };
  },
  computed: {
    // permission() {
    // 	return this.crudProvide.permission;
    // }
  },
  watch: {
    visibleColumns(val) {
      this.$emit("input", val);
    }
  },
  created() {
    this.columns = [...this.value];
    this.visibleColumns = [...this.value];
  },
  methods: {
    fn_click__reset() {
      this.handleReset();
    },
    fn_click__add() {
      this.handleAdd();
    },
    fn_click__query() {
      this.handleQuery();
    },
    fn_change__checked(val, item) {
      item.visible = val;
      this.$emit("filter-method", this.value);
    }
  }
};
</script>
<style lang="scss" scoped>
// @import '@/style/config.scss';
.m-tabel-search {
  .el-form-item {
    margin: 20px 0;
  }
}
.el-form {
  display: flex;
  justify-content: flex-end;
}
.g-left {
  margin-right: auto;
}
.filter-column {
  width: 30px;
  height: 30px;
  display: inline-block;
  border: 1px solid var(--border1Color);
  text-align: center;
  line-height: 30px;
  vertical-align: middle;
  color: $contentText;
  cursor: pointer;
  margin-right: 6px;
  &:hover {
    color: #409eff;
  }
}
.table-filter-btn {
  display: inline-block;
  width: 30px;
  height: 30px;
}
.m-left-btns {
  margin-left: -6px;
  .el-button {
    transform: translateY(-1px);
  }
}
.el-checkbox,
.el-checkbox-button__inner {
  line-height: 25px;
}
</style>
