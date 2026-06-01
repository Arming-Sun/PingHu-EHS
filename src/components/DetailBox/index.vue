<template>
  <div>
    <div class="m-parma-box">
      <div class="u-title-box">
        <div class="u-title-left">
          <span class="u-title">{{ title }}</span>

          <el-tooltip v-if="tip" effect="light" placement="bottom-start">
            <i class="iconfont iconwenhao u-tip"></i>
            <template #content>
              <div class="tip-box">
                {{ tip }}
              </div>
            </template>
          </el-tooltip>

          <el-switch
            v-if="showSwitch"
            :value="switchVal"
            active-color="#4F7AFF"
            class="u-switch"
            @change="switchchange"
          ></el-switch>

          <span v-if="showSwitch" class="u-switch-text">{{
            switchVal ? "已开启" : "未开启"
          }}</span>
        </div>

        <div v-if="rightText" class="u-title-right" @click="rightTextFn">
          {{ rightText }}
        </div>
      </div>
      <div v-if="switchVal || contentSlot" class="u-content">
        <slot></slot>
      </div>
    </div>
    <div v-if="footerText" class="u-footer-box" @click="footerFn">
      + {{ footerText }}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: ""
    },
    tip: {
      type: String,
      default: ""
    },
    showSwitch: {
      type: Boolean,
      default: false
    },
    switchVal: {
      type: [Number, Boolean],
      default: 0
    },
    contentSlot: {
      type: Boolean,
      default: false
    },
    boxType: {
      type: String,
      default: ""
    },
    footerText: {
      type: String,
      default: ""
    },
    rightText: {
      type: String,
      default: ""
    }
  },
  data() {
    return {};
  },
  methods: {
    switchchange() {
      const { boxType, switchVal } = this;

      this.$emit("switchChange", { boxType, switchVal });
    },
    footerFn() {
      this.$emit("footerAdd");
    },
    rightTextFn() {
      this.$emit("rightText");
    }
  }
};
</script>

<style lang="scss" scoped>
.m-parma-box {
  border: 1px solid #e9e9e9;
}

.u-title-box {
  height: 40px;
  line-height: 40px;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fafafa;
  border-bottom: 1px solid #e9e9e9;

  .u-title {
    font-size: 12px;
    color: #595959;
    font-weight: 500;
  }

  .u-switch {
    margin: 0 6px 0 20px;
  }

  .u-switch-text {
    font-size: 12px;
    color: #595959;
    font-weight: 400;
  }
}

.u-title-right {
  font-size: 12px;
  color: #4f7aff;
  font-weight: 500;
}

.u-title-right:hover {
  cursor: pointer;
}

.u-footer-box {
  width: 100%;
  font-size: 12px;
  height: 46px;
  line-height: 46px;
  text-align: center;
  border: 1px solid #e9e9e9;
  border-top: none;
}

.u-footer-box:hover {
  cursor: pointer;
  color: #4a83e6;
  background: #f1f6ff;
}

.u-tip {
  font-size: 8px;
  margin-left: 4px;
  color: #8c8c8c;

  &:hover {
    cursor: pointer;
    color: #4f7aff;
  }
}

.u-content {
  padding: 20px;
  padding-bottom: 0;
}
</style>
