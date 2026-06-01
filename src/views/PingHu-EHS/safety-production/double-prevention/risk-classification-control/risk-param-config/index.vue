<template>
  <page-card border class="risk-param-config-page ph-ehs-tabs-left">
    <template #header>
      <el-tabs
        v-model="activeTab"
        class="m-page-tabs"
        @tab-click="handleTabChange"
      >
        <el-tab-pane label="风险地图配置" name="map" />
        <el-tab-pane label="风险分级管控配置" name="control" />
      </el-tabs>
    </template>

    <risk-map-config-tab v-if="activeTab === 'map'" />
    <risk-control-config-tab v-else />
  </page-card>
</template>

<script>
import RiskMapConfigTab from "./components/RiskMapConfigTab.vue";
import RiskControlConfigTab from "./components/RiskControlConfigTab.vue";

export default {
  name: "PhEhsRiskParamConfig",
  components: {
    RiskMapConfigTab,
    RiskControlConfigTab
  },
  data() {
    return {
      activeTab: "map"
    };
  },
  methods: {
    /**
     * Tab 切换
     */
    handleTabChange() {
      // 预留：切换时可刷新子页数据
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../../../styles/page-tabs-left.scss";

.risk-param-config-page {
  @include ph-ehs-page-tabs-left;
}
</style>
