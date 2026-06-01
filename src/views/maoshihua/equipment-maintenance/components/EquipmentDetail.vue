<!--
 * @Description: 设备详情组件
 * @Author: AI
 * @Date: 2024-04-02
-->

<template>
  <div class="equipment-detail">
    <el-row :gutter="20">
      <el-col :span="12">
        <el-descriptions :column="1" border>
          <el-descriptions-item label="设备编号">{{
            detail.code
          }}</el-descriptions-item>
          <el-descriptions-item label="设备型号">{{
            detail.model
          }}</el-descriptions-item>
          <el-descriptions-item label="出厂日期">{{
            detail.manufactureDate
          }}</el-descriptions-item>
          <el-descriptions-item label="生产厂家">{{
            detail.manufacturer
          }}</el-descriptions-item>
          <el-descriptions-item label="供应商">{{
            detail.supplier
          }}</el-descriptions-item>
        </el-descriptions>
      </el-col>
      <el-col :span="12">
        <el-descriptions :column="1" border>
          <el-descriptions-item label="安装位置">{{
            detail.location
          }}</el-descriptions-item>
          <el-descriptions-item label="责任人">{{
            detail.responsible
          }}</el-descriptions-item>
          <el-descriptions-item label="保养周期">{{
            detail.maintenanceCycle
          }}</el-descriptions-item>
          <el-descriptions-item label="最近保养">{{
            detail.lastMaintenance
          }}</el-descriptions-item>
          <el-descriptions-item label="下次保养">{{
            detail.nextMaintenance
          }}</el-descriptions-item>
        </el-descriptions>
      </el-col>
    </el-row>

    <div class="technical-params mt20">
      <h4>技术参数</h4>
      <el-table :data="detail.params || []" border stripe size="small">
        <el-table-column prop="name" label="参数名称"></el-table-column>
        <el-table-column prop="value" label="参数值"></el-table-column>
        <el-table-column prop="unit" label="单位" width="100"></el-table-column>
        <el-table-column
          prop="standard"
          label="标准范围"
          width="150"
        ></el-table-column>
      </el-table>
    </div>

    <div class="maintenance-history mt20">
      <h4>维保记录</h4>
      <el-timeline>
        <el-timeline-item
          v-for="record in detail.maintenanceRecords || []"
          :key="record.id"
          :timestamp="record.time"
          :type="record.type"
        >
          <h5>{{ record.title }}</h5>
          <p>{{ record.content }}</p>
          <p class="operator">操作人：{{ record.operator }}</p>
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<script>
export default {
  name: "EquipmentDetail",

  props: {
    detail: {
      type: Object,
      required: true,
      default: () => ({})
    }
  }
};
</script>

<style lang="scss" scoped>
.equipment-detail {
  padding: 20px;

  .mt20 {
    margin-top: 20px;
  }

  h4 {
    margin: 0 0 15px;
    font-size: 16px;
    font-weight: 500;
    color: #303133;
  }

  .maintenance-history {
    h5 {
      margin: 0 0 8px;
      font-size: 14px;
      color: #303133;
    }

    p {
      margin: 0;
      color: #606266;
      line-height: 1.6;

      &.operator {
        margin-top: 8px;
        color: #909399;
        font-size: 13px;
      }
    }
  }
}
</style>
