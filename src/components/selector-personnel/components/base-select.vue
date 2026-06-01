<template>
  <section class="simple-wrapper">
    <div class="part-header">
      <el-button type="text" @click="selectAll">全选</el-button>
    </div>
    <div class="part-content">
      <el-input
        v-model="searchWord"
        class="simple-search"
        placeholder="搜索关键字"
        prefix-icon="el-icon-search"
      ></el-input>
      <div class="checkgroup">
        <el-checkbox-group v-model="checkedList">
          <el-checkbox
            v-for="data in filterGlobalData"
            :key="data[propsData.value]"
            :label="data[propsData.value]"
            class="simple-checkbox"
            @change="checkboxChange($event, data)"
          >
            <span :class="['iconfont', icon]"></span>
            <span>{{ data[propsData.label] }}</span>
          </el-checkbox>
        </el-checkbox-group>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "BaseSelect",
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
    },
    currentRange: {
      type: Object,
      default() {
        return {
          label: "label",
          value: "value"
        };
      }
    },
    icon: {
      type: String,
      default: "icongeren"
    }
  },
  data() {
    return {
      searchWord: "",
      checkedList: [],
      propsData: {},
      iconMap: {
        iconbumen: "user",
        iconjiaose: "role",
        icongangwei: "position",
        iconliuchengxiangguan: "process",
        iconCduanyonghuzu: "group"
      }
    };
  },
  computed: {
    filterGlobalData() {
      const type = this.currentRange.value;
      console.log(type);
      return (
        this.globalData[type] &&
        this.globalData[type].filter(item => {
          return item[this.propsData.label].indexOf(this.searchWord) !== -1;
        })
      );
    },
    defaultChecked() {
      return Object.keys(this.selectorData);
    }
  },
  watch: {
    selectorData(val) {
      this.checkedList = Object.keys(val);
    }
  },
  created() {
    this.init();
  },

  methods: {
    init() {
      this.propsData = this.currentRange.props;
    },
    checkboxChange(state, data) {
      const { label, value } = this.propsData;
      const emitData = {
        config: data[value],
        display: data[label]
      };
      const type = state ? "add" : "delete";
      // const name = this.icon === 'icongeren' ? 'user' : 'position';
      const name = this.iconMap[this.icon] || "";
      this.$emit(type, emitData, name);
    },
    removeUser(id) {
      this.checkedList = this.checkedList.filter(item => {
        return item !== id;
      });
    },
    emptyUser() {
      this.searchWord = "";
      this.checkedList = [];
    },
    selectAll() {
      console.log(this.filterGlobalData, "	this.filterGlobalData");
      const { label, value } = this.propsData;
      this.filterGlobalData.forEach(item => {
        // const name = this.icon === 'icongeren' ? 'user' : 'position';
        const name = this.iconMap[this.icon] || "";
        const emitData = {
          config: item[value],
          display: item[label]
        };
        this.$emit("add", emitData, name);
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.simple-wrapper {
  flex: 0 0 33%;
  border-right: 1px solid var(--border2Color);
  box-sizing: border-box;
  height: 510px;
  overflow-y: auto;
}
.simple-search {
  margin: 0 20px 12px;
  width: calc(100% - 40px);
}
.simple-checkbox {
  display: block;
  margin-bottom: 20px;
  .iconfont {
    padding-right: 5px;
  }
}
::v-deep {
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
