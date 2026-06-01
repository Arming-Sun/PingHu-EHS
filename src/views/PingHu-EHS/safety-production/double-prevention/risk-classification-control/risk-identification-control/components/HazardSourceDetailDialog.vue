<template>
  <space-dialog
    title="危险源详情"
    :visible.sync="dialogVisible"
    width="720px"
    @cancel="handleClose"
  >
    <detail-table
      v-if="detailRow"
      title="基本信息"
      :data="detailRow"
      :props="baseProps"
      label-width="120px"
    />
    <detail-table
      v-if="detailRow"
      title="安全风险评估（固有风险）"
      :data="detailRow"
      :props="evalProps"
      label-width="120px"
    >
      <template #riskLevel="{ data }">
        <el-tag
          :style="getRiskLevelStyle(data.riskLevel)"
          size="small"
          effect="plain"
        >
          {{ data.riskLevel }}
        </el-tag>
      </template>
    </detail-table>
    <detail-table
      v-if="detailRow"
      title="风险管控"
      :data="detailRow"
      :props="controlProps"
      label-width="120px"
    />
    <template #footer>
      <el-button type="primary" @click="handleClose">关闭</el-button>
    </template>
  </space-dialog>
</template>

<script>
import { HAZARD_EVAL_METHOD_OPTIONS } from "../mock/hazard-source-eval-mock";
import { RISK_LEVEL_OPTIONS } from "../mock/risk-identification-mock";

export default {
  name: "HazardSourceDetailDialog",
  data() {
    return {
      dialogVisible: false,
      detailRow: null,
      riskLevelOptions: RISK_LEVEL_OPTIONS
    };
  },
  computed: {
    baseProps() {
      return [
        { label: "步骤/子单位", prop: "stepName", span: 12 },
        { label: "危险源名称", prop: "hazardSource", span: 12 },
        { label: "事故类型", prop: "accidentTypes", span: 24 },
        { label: "事故原因", prop: "accidentCauses", span: 24 }
      ];
    },
    evalProps() {
      const method = this.detailRow ? this.detailRow.evalMethod : "LS";
      const list = [
        { label: "评估方法", prop: "evalMethodLabel", span: 8 },
        { label: "评估公式", prop: "evalFormula", span: 16 },
        { label: "风险等级", prop: "riskLevel", span: 8, slot: true }
      ];
      if (method === "LEC") {
        list.splice(
          1,
          0,
          { label: "L(可能性)", prop: "lecL", span: 8 },
          { label: "E(暴露频率)", prop: "lecE", span: 8 },
          { label: "C(后果)", prop: "lecC", span: 8 },
          { label: "D(风险度)", prop: "lecD", span: 8 }
        );
      } else {
        list.splice(
          1,
          0,
          { label: "L(可能性)", prop: "lsL", span: 8 },
          { label: "S(后果)", prop: "lsS", span: 8 },
          { label: "R(风险度)", prop: "lsR", span: 8 }
        );
      }
      return list;
    },
    controlProps() {
      return [
        { label: "管控层级", prop: "controlLevel", span: 12 },
        { label: "管控责任人", prop: "controlPerson", span: 12 }
      ];
    }
  },
  methods: {
    /**
     * 打开详情弹窗
     * @param {Object} row - 危险源行数据
     */
    open(row) {
      if (!row) {
        return;
      }
      const methodItem = HAZARD_EVAL_METHOD_OPTIONS.find(
        item => item.value === row.evalMethod
      );
      this.detailRow = {
        ...row,
        evalMethodLabel: methodItem ? methodItem.label : row.evalMethod || "--",
        lecL: row.lecL != null ? row.lecL : "--",
        lecE: row.lecE != null ? row.lecE : "--",
        lecC: row.lecC != null ? row.lecC : "--",
        lecD: row.lecD != null ? row.lecD : "--",
        lsL: row.lsL != null ? row.lsL : "--",
        lsS: row.lsS != null ? row.lsS : "--",
        lsR: row.lsR != null ? row.lsR : "--"
      };
      this.dialogVisible = true;
    },
    /**
     * 获取风险等级样式
     * @param {string} level - 风险等级
     */
    getRiskLevelStyle(level) {
      const item = this.riskLevelOptions.find(opt => opt.value === level);
      if (!item) {
        return {
          color: "#909399",
          borderColor: "#dcdfe6",
          backgroundColor: "#f4f4f5"
        };
      }
      return {
        color: item.color,
        borderColor: item.color,
        backgroundColor: item.bg
      };
    },
    /**
     * 关闭弹窗
     */
    handleClose() {
      this.dialogVisible = false;
      this.detailRow = null;
    }
  }
};
</script>
