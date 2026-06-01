<template>
  <div class="content">
    <div class="table-before">
      <div class="search">
        <input-button
          v-model="searchForm.searchKey"
          placeholder="检查项"
          @icon-click="search"
        />
      </div>
      <div class="control">
        <el-button v-if="titleIndex == 1" type="" @click="preview"
          >预 览</el-button
        >
        <el-button v-permission="['patrol_1_1']" type="" @click="importTable"
          >导 入</el-button
        >
        <el-button
          v-permission="['patrol_1_2']"
          type="primary"
          icon="el-icon-plus"
          class="addbtn"
          @click="addItem"
        >
          新 增
        </el-button>
      </div>
    </div>
    <space-table
      :columns="tableProps"
      :table-data="tableData"
      @filter-method="filterMethod"
    >
      <template #contentType="{row}">
        <div v-if="row.contentType == 0">判断</div>
        <div v-if="row.contentType == 1">数值</div>
        <div v-if="row.contentType == 2">文字</div>
        <div v-if="row.contentType == 3">拍图</div>
        <div v-if="row.contentType == 4">附件</div>
      </template>
      <template #required="{row}">
        <div>{{ row.required ? "是" : "否" }}</div>
      </template>
      <template #numberBottomValue="{row}">
        <div>{{ row.numberBottomValue }}</div>
      </template>
      <template #numberTopValue="{row}">
        <div>{{ row.numberTopValue }}</div>
      </template>
      <template #columnAfter>
        <el-table-column label="操作" width="200px" fixed="right">
          <template slot-scope="scope">
            <el-button
              v-permission="['patrol_1_3']"
              :disabled="tableData[0].id === scope.row.id"
              type="text primary"
              @click="moveUp(scope.row)"
            >
              上移
            </el-button>
            <el-button
              v-permission="['patrol_1_4']"
              :disabled="tableData[tableData.length - 1].id === scope.row.id"
              type="text primary"
              @click="moveDown(scope.row)"
            >
              下移
            </el-button>
            <el-button
              v-permission="['patrol_1_5']"
              type="text primary"
              @click="editItem(scope.row)"
            >
              编辑
            </el-button>
            <el-button
              v-permission="['patrol_1_6']"
              type="text primary"
              @click="delItem(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table>
    <add-table-dialog ref="dialog" @submit="submit"></add-table-dialog>
    <preview ref="preview"></preview>
  </div>
</template>
<script>
import { addTableDialog, Preview } from "./Dialog";

import api from "@/api/Inspection/standardManage";
export default {
  components: {
    Preview,
    addTableDialog
  },
  props: {
    tableData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      searchForm: {
        searchKey: ""
      },
      tableProps: [
        // 表格头
        {
          prop: "checkContent",
          label: "检查项",
          attrs: {
            minWidth: "120",
            fixed: "left"
          }
        },
        {
          prop: "contentType",
          label: "类型",
          filtertable: true,
          dict: [
            { label: "判断", value: 0 },
            { label: "数值", value: 1 },
            { label: "文字", value: 2 },
            { label: "拍图", value: 3 },
            { label: "附件", value: 4 }
          ]
        },
        { prop: "selectItems", label: "选择项" },
        { prop: "selectNormalItem", label: "正常值" },
        {
          prop: "required",
          label: "必填",
          filtertable: true,
          dict: [
            { label: "是", value: true },
            { label: "否", value: false }
          ]
        },
        { prop: "numberBottomValue", label: "下限" },
        { prop: "numberTopValue", label: "上限" }
      ]
    };
  },
  mounted() {},
  methods: {
    search() {
      this.searchForm.standardType =
        this.titleIndex == 0 ? "DEVICE_CHECK" : "ROOM_CHECK";
      api
        .getInspectionStandardList({ ...this.searchForm })
        .then(res => {
          this.tableLoading = false;
          if (res.returnCode === "200") {
            this.tableData = res.data;
          } else {
            this.$message({
              duration: 1200,
              message: res.returnMsg,
              type: "error"
            });
          }
        })
        .finally(() => {
          this.tableLoading = false;
        });
    }
  }
};
</script>
