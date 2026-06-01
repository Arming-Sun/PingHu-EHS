<!--
 * @Description: 设备运维检修岗工作台
 * @Author: AI
 * @Date: 2024-04-02
-->

<template>
  <div class="equipment-maintenance">
    <!-- 设备台账 -->
    <equipment-account />

    <!-- 巡检与保养 & 故障维修 -->
    <el-row :gutter="20" class="mt20">
      <el-col :span="12">
        <inspection-maintenance />
      </el-col>
      <el-col :span="12">
        <fault-repair />
      </el-col>
    </el-row>

    <!-- 备品备件 & 运维报表 -->
    <el-row :gutter="20" class="mt20">
      <el-col :span="12">
        <spare-parts />
      </el-col>
      <el-col :span="12">
        <operation-report />
      </el-col>
    </el-row>

    <!-- 文化建设 -->
    <el-row class="mt20">
      <el-col :span="24">
        <culture-building />
      </el-col>
    </el-row>
  </div>
</template>

<script>
// 组件导入
import EquipmentAccount from "./components/EquipmentAccount";
import InspectionMaintenance from "./components/InspectionMaintenance";
import FaultRepair from "./components/FaultRepair";
import SpareParts from "./components/SpareParts";
import OperationReport from "./components/OperationReport";
import CultureBuilding from "./components/CultureBuilding";

export default {
  name: "EquipmentMaintenance",

  components: {
    EquipmentAccount,
    InspectionMaintenance,
    FaultRepair,
    SpareParts,
    OperationReport,
    CultureBuilding
  },

  data() {
    return {};
  },

  computed: {},

  watch: {},

  created() {},

  mounted() {},

  methods: {}
};
</script>

<style lang="scss" scoped>
.equipment-maintenance {
  padding: 20px;
  min-height: calc(100vh - 84px);
  background-color: #f0f2f5;

  .mt20 {
    margin-top: 20px;
  }
}
</style>
