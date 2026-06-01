<template>
  <el-select
    v-model="multipleVlue"
    style="width: 220px"
    :placeholder="placeholder"
    multiple
    :collapse-tags="collapseTags"
    :filterable="filterable"
  >
    <el-option
      v-for="item in selectList"
      :key="item[dafaultProp.value]"
      :label="item[dafaultProp.label]"
      :value="item[dafaultProp.value]"
      @click.native="handleOption(item)"
    ></el-option>
  </el-select>
</template>

<script>
export default {
  props: {
    value: {
      type: Array,
      default: () => []
    },
    data: {
      type: Array,
      default: () => []
    },
    props: {
      type: Object,
      default: () => {}
    },
    placeholder: {
      type: String,
      default: "请选择"
    },
    // 是否折叠显示
    collapseTags: {
      type: Boolean,
      default: true
    },
    // 是否可以搜索
    filterable: {
      type: Boolean,
      default: true
    },
    // 是否需要补充全部
    isAll: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      multipleVlue: ""
    };
  },
  computed: {
    dafaultProp() {
      return {
        label: "label",
        value: "value",
        key: "value",
        ...(this.props || {})
      };
    },
    selectList() {
      const data = this.data;
      const defaultItem = {
        label: "全部",
        value: "-1"
      };
      const hasTotal = data?.some(
        item => item[this.dafaultProp.value] === "-1"
      );
      if (!hasTotal && this.isAll) {
        return [
          {
            [this.dafaultProp.label]: defaultItem.label,
            [this.dafaultProp.value]: defaultItem.value
          },
          ...data
        ];
      }
      return data;
    }
  },
  watch: {
    value: {
      immediate: true,
      handler(val) {
        this.multipleVlue = val;
      }
    }
  },
  methods: {
    // 选择项目
    handleOption(item) {
      let hasAll = this.multipleVlue.indexOf("-1");
      if (item[this.dafaultProp.value] == "-1" && hasAll > -1) {
        this.multipleVlue = this.selectList.map(i => i[this.dafaultProp.value]);
      } else if (item[this.dafaultProp.value] != "-1" && hasAll > -1) {
        this.multipleVlue.splice(hasAll, 1);
      } else if (item[this.dafaultProp.value] == "-1" && hasAll == -1) {
        this.multipleVlue = [];
      } else if (
        item[this.dafaultProp.value] != "-1" &&
        hasAll == -1 &&
        this.multipleVlue.length == this.selectList.length - 1
      ) {
        this.multipleVlue = this.selectList.map(i => i[this.dafaultProp.value]);
      }
      this.$emit("select", this.multipleVlue);
    }
  }
};
</script>
<style lang="scss" scoped>
.el-select {
  height: 30px;
}
</style>
