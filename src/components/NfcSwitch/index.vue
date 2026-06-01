<template>
  <div class="form-item-box">
    <el-form-item v-if="mainSwitch && showNfc" label="NFC应用">
      <el-radio-group
        v-model="_nfcRule"
        class="nfc-radio-group"
        :disabled="disabled"
      >
        <el-radio
          v-for="(item, index) in nfcOptions"
          :key="index"
          :label="item.value"
          >{{ item.label }}</el-radio
        >
      </el-radio-group>
    </el-form-item>
    <!-- 强制NFC时隐藏扫码、定位 -->
    <template v-if="_nfcRule !== '2'">
      <el-form-item v-if="source === 'scan'" label="是否扫码">
        <el-switch
          v-model="_scanRequired"
          :active-value="true"
          :inactive-value="false"
          :disabled="disabled"
        ></el-switch>
      </el-form-item>
      <el-form-item v-else-if="showPosition" label="定位校验">
        <el-switch
          v-model="_position"
          :active-value="1"
          :inactive-value="0"
          :disabled="disabled"
        ></el-switch>
      </el-form-item>
    </template>
  </div>
</template>

<script>
import { nfcOptions } from "./config";
import { nfcPolicyconfigService } from "@/api/Inspection/common";

export default {
  props: {
    source: {
      type: String,
      default: "scan" // 扫码scan, 定位position
    },
    nfcRule: {
      type: [String, Number],
      default: ""
    },
    scanRequired: {
      type: Boolean,
      default: false
    },
    disabled: {
      // 是否可编辑
      type: Boolean,
      default: false
    },
    position: {
      type: Number,
      default: 0
    },
    showPosition: {
      type: Boolean,
      default: false
    },
    showNfc: {
      type: Boolean,
      default: true
    },
    businessType: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      nfcOptions,
      mainSwitch: false // 策略配置中的开关
    };
  },
  computed: {
    _nfcRule: {
      get() {
        return String(this.nfcRule);
      },
      set(val) {
        this.$emit("update:nfcRule", val);
      }
    },
    _scanRequired: {
      get() {
        return this.scanRequired;
      },
      set(val) {
        this.$emit("update:scanRequired", val);
      }
    },
    _position: {
      get() {
        return this.position;
      },
      set(val) {
        this.$emit("update:position", val);
      }
    }
  },
  created() {
    this.getNfcConfig();
  },
  methods: {
    async getNfcConfig() {
      if (!this.businessType) return;
      const ret = await nfcPolicyconfigService(this.businessType);
      console.log(ret);
      if (ret?.returnCode === "200") {
        this.mainSwitch = ret.data;
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.form-item-box {
  .nfc-radio-group {
    height: 30px !important;
  }
}
</style>
