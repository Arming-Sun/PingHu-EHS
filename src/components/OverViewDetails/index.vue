<template>
  <div class="overview-head">
    <div class="overview-device">
      <div class="overview-device-item">
        <el-select
          v-model="searchForm.productId"
          size="small"
          class="all-type"
          placeholder="请选择产品"
          filterable
          @change="refresh"
        >
          <el-option
            v-for="item in productList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          ></el-option>
        </el-select>
      </div>
      <el-divider direction="vertical" class="line"></el-divider>
      <div class="overview-device-item">
        <div class="label">设备总数</div>
        <div class="value">{{ deviceCount.totalNum }}</div>
      </div>
      <el-divider direction="vertical" class="line"></el-divider>
      <div class="overview-device-item">
        <div class="label">在线总数</div>
        <div class="value text-success">{{ deviceCount.onlineNum }}</div>
      </div>
      <el-divider direction="vertical" class="line"></el-divider>
      <div class="overview-device-item">
        <div class="label">离线总数</div>
        <div class="value text-disables">{{ deviceCount.offlineNum }}</div>
      </div>
      <el-divider direction="vertical" class="line"></el-divider>
      <div class="overview-device-item">
        <div class="label">故障总数</div>
        <div class="value text-warning">{{ deviceCount.malfunctionNum }}</div>
      </div>
      <el-divider direction="vertical" class="line"></el-divider>
      <div class="overview-device-item">
        <div class="label">告警总数</div>
        <div class="value text-danger">{{ deviceCount.alarmNum }}</div>
      </div>
      <el-divider direction="vertical" class="line"></el-divider>
      <div class="overview-device-item">
        <el-button
          size="small"
          class="co-button button-fresh"
          @click="refresh('')"
          >刷&ensp;新</el-button
        >
      </div>
    </div>
  </div>
</template>
<script>
// {
//     MonitoringDeviceList: "monitor-manage", // 监控
//     FireControlList: "fire-summary", // 消防
//     PowerSuSpplyList: "power-distribution", // 供配电
//     AirConditionerList: "air-cond" // 空调
// };
/**
 * 查看设备数量
 * @date 2020-12-10
 * @property {String} appCode 系统参数
 * @event {Function} refresh  刷新事件返回当前选择类型对象
 * @example <overview-device app-code="fire-summary" @refresh="bindRefresh"></overview-device>
 */

// import api from '@/api/portal/projectManage';
import apiProduct from "@/api/deviceIot/product";
import api from "@/api/deviceIot/device";
export default {
  props: {
    appCode: {
      type: String,
      default: ""
    },
    belongSystem: {
      type: String,
      default: ""
    },
    productId: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      productList: [],
      productIndex: 0,
      deviceCount: {},
      searchForm: {
        productId: "" //选择的产品ID
      }
    };
  },
  mounted() {
    this.searchForm.productId = this.$route.query.product_id;
    this.getAllProduct();
    this.getDeviceCount();
  },
  methods: {
    refresh(val) {
      this.searchForm.productId = val;
      this.getDeviceCount();
      this.$emit("refresh", val);
    },
    //获取产品列表
    getAllProduct() {
      apiProduct
        .getAllProduct()
        .then(res => {
          if (res.returnCode == 200) {
            this.productList = [...res.data];
            this.productList.unshift({
              id: "",
              name: "全部产品"
            });
          } else {
            this.$message({
              duration: 1200,
              message: res.message,
              type: "error"
            });
          }
        })
        .catch(() => {});
    },
    getDeviceCount() {
      let params = { belongSystem: this.belongSystem, ...this.searchForm };
      api
        .getDeviceCount(params)
        .then(res => {
          if (res.returnCode == "200") {
            this.deviceCount = res.data;
          } else {
            this.$message({
              duration: 1200,
              message: res.message,
              type: "error"
            });
          }
        })
        .catch(error => {});
    }
  }
};
</script>
<style lang="scss" scoped>
.text-danger {
  color: #ff3338 !important;
}
.text-warning {
  color: #ffa100 !important;
}
.text-success {
  color: #15af15 !important;
}
.text-disables {
  color: #bfbfbf !important;
}
.line {
  height: 49px;
}
.overview-head {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  .overview-device {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 19px 0;
    color: var(--mainTextColor);
    background-color: #fff;
    width: 100%;
    &:nth-of-type(2) {
      width: 33%;
      margin-left: 10px;
      padding-left: 100px;
    }
    &-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      .label {
        font-size: 12px;
        line-height: 17px;
        color: var(--contentTextColor);
      }
      .value {
        margin-top: 2px;
        line-height: 28px;
        font-size: 20px;
        color: var(--mainTextColor);
      }
    }
    &-item:first-child {
      align-items: flex-start;
      width: 180px;
    }
    &-item:last-child {
      border-left: none;
      align-items: flex-end;
      width: 30px;
    }
  }
}
</style>
