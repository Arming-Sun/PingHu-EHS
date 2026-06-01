<template>
  <div class="space-input-range">
    <el-input
      v-model="min"
      class="min"
      :type="type"
      :placeholder="minPlaceholder"
      @change="change"
      @blur="blur($event, 1)"
    ></el-input>
    <p class="separator">{{ rangeSeparator }}</p>
    <el-input
      v-model="max"
      class="max"
      :type="type"
      :placeholder="maxPlaceholder"
      @change="change"
      @blur="blur($event, 2)"
    ></el-input>
  </div>
</template>

<script>
export default {
  name: "inputRange",
  props: {
    value: {
      type: Array,
      default: () => []
    },
    minPlaceholder: {
      type: String,
      default: "最小值"
    },
    maxPlaceholder: {
      type: String,
      default: "最大值"
    },
    rangeSeparator: {
      type: String,
      default: "~"
    },
    type: {
      type: String,
      default: "number"
    }
  },
  computed: {
    min: {
      get: function() {
        return this.value[0];
      },
      set: function(val) {
        this.$emit("input", [val, this.max]);
      }
    },
    max: {
      get: function() {
        return this.value[1];
      },
      set: function(val) {
        this.$emit("input", [this.min, val]);
      }
    }
  },
  methods: {
    change() {
      this.$emit("change", this.value);
    },
    blur(e, num) {
      this.$emit("change", e, num);
    }
  }
};
</script>

<style lang="scss" scoped>
.space-input-range {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .min,
  .max {
    flex: 1;
  }
  .separator {
    padding: 0 14px;
    text-align: center;
  }
}
</style>
