<template>
  <el-input
    v-model="inputData"
    class="space-input-button"
    :maxlength="maxlength"
    :placeholder="placeholder"
    :style="`width:${width}`"
    @keyup.enter.native="iconClick"
  >
    <i :slot="iconPosition" :class="suffixIcon" @click="iconClick"></i>
  </el-input>
</template>

<script>
export default {
  name: "inputButton",
  props: {
    value: {
      type: [String, Number],
      default: ""
    },
    maxlength: {
      type: [String, Number],
      default: 20
    },
    placeholder: {
      type: String,
      default: "模糊搜索"
    },
    width: {
      type: String,
      default: "200px"
    },
    suffixIcon: {
      type: String,
      default: "el-input__icon el-icon-search"
    },
    iconPosition: {
      type: String,
      default: "suffix"
    }
  },
  computed: {
    inputData: {
      get: function() {
        return this.value;
      },
      set: function(val) {
        this.$emit("input", val);
      }
    }
  },
  methods: {
    iconClick() {
      this.$emit("icon-click");
    }
  }
};
</script>

<style lang="scss" scoped>
.space-input-button.el-input.el-input--prefix ::v-deep {
  .el-input__inner {
    padding-left: 41px;
  }
}
.space-input-button.el-input.el-input--suffix ::v-deep {
  .el-input__inner {
    padding-right: 41px;
  }
}
.space-input-button.el-input ::v-deep {
  .el-input__suffix,
  .el-input__prefix {
    cursor: pointer;
    i {
      width: 36px;
    }
    &:hover {
      background: var(--selectHighlightColor);
    }
  }
  .el-input__suffix {
    right: 0;
  }
  .el-input__prefix {
    left: 0;
  }
}
</style>
