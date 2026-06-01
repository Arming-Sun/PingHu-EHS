<template>
  <page-card :title="$route.meta.title" border>
    <template #header>
      <el-button type="primary" icon="el-icon-plus" @click="openEdit()">
        新增物资
      </el-button>
    </template>
    <space-table-page
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-form="searchForm"
      :search-props="searchProps"
      :page-props="pageProps"
      :table-index="true"
      size="small"
    >
      <template #search>
        <el-input
          v-model="searchForm.materialName"
          placeholder="物资名称"
          clearable
          style="width: 160px; margin-right: 10px"
          @keyup.enter.native="handleSearch"
        />
        <el-select
          v-model="searchForm.materialType"
          placeholder="物资分类"
          clearable
          style="width: 160px"
        >
          <el-option
            v-for="m in materialTypeOptions"
            :key="m.value"
            :label="m.label"
            :value="m.value"
          />
        </el-select>
      </template>
      <template #columnAfter>
        <el-table-column label="操作" width="120" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="openEdit(scope.row)">编辑</el-button>
            <el-button type="text" @click="handleDelete(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <space-dialog
      :visible.sync="dialogVisible"
      :title="dialogTitle"
      width="560px"
      @cancel="dialogVisible = false"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="100px"
        size="small"
      >
        <el-form-item label="物资名称" prop="materialName">
          <el-input v-model="form.materialName" maxlength="50" />
        </el-form-item>
        <el-form-item label="物资类型" prop="materialType">
          <el-select
            v-model="form.materialType"
            placeholder="请选择"
            style="width:100%"
          >
            <el-option
              v-for="m in materialTypeOptions"
              :key="m.value"
              :label="m.label"
              :value="m.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="存放站点" prop="stationName">
          <el-select
            v-model="form.stationName"
            placeholder="物资站点"
            style="width:100%"
          >
            <el-option
              v-for="s in stationOptions"
              :key="s.id"
              :label="s.stationName"
              :value="s.stationName"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="物资数量" prop="quantity">
          <el-input-number v-model="form.quantity" :min="1" :step="1" />
        </el-form-item>
        <el-form-item label="有效期">
          <el-date-picker
            v-model="form.expiryDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="可选"
            style="width:100%"
          />
        </el-form-item>
        <el-form-item label="用途描述">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            maxlength="200"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit"
          >保存</el-button
        >
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import {
  MATERIAL_TYPE_OPTIONS,
  MOCK_MATERIALS,
  MOCK_MATERIAL_STATIONS,
  genMaterialCode
} from "../mock/emergency-mock";

export default {
  name: "EmergencySuppliesPage",
  data() {
    return {
      tableLoading: false,
      tableData: [],
      searchForm: { materialName: "", materialType: "" },
      searchProps: {
        resetBtn: true,
        queryBtn: true,
        addBtn: false,
        filterBtn: true,
        handleReset: () => {
          this.searchForm = { materialName: "", materialType: "" };
          this.handleSearch();
        },
        handleQuery: this.handleSearch
      },
      pageProps: { total: 0, currentPage: 1, pageSize: 10 },
      materialTypeOptions: MATERIAL_TYPE_OPTIONS,
      stationOptions: MOCK_MATERIAL_STATIONS,
      dialogVisible: false,
      dialogTitle: "新增物资",
      submitLoading: false,
      editingId: null,
      form: {
        materialName: "",
        materialType: "",
        stationName: "",
        quantity: 1,
        expiryDate: "",
        description: ""
      },
      rules: {
        materialName: [
          { required: true, message: "请输入物资名称", trigger: "blur" }
        ],
        materialType: [
          { required: true, message: "请选择类型", trigger: "change" }
        ],
        stationName: [
          { required: true, message: "请选择站点", trigger: "change" }
        ],
        quantity: [{ required: true, message: "请输入数量", trigger: "change" }]
      }
    };
  },
  computed: {
    tableProps() {
      return [
        { prop: "materialCode", label: "物资编号", attrs: { minWidth: 140 } },
        { prop: "materialName", label: "物资名称", attrs: { minWidth: 120 } },
        { prop: "materialType", label: "物资类型", attrs: { minWidth: 120 } },
        { prop: "stationName", label: "存放站点", attrs: { minWidth: 120 } },
        { prop: "quantity", label: "物资数量", attrs: { width: 90 } },
        { prop: "leaderName", label: "责任人", attrs: { width: 90 } },
        { prop: "phone", label: "联系电话", attrs: { minWidth: 120 } }
      ];
    }
  },
  mounted() {
    this.syncTable();
  },
  methods: {
    syncTable() {
      this.tableData = JSON.parse(JSON.stringify(MOCK_MATERIALS));
      this.pageProps.total = this.tableData.length;
    },
    handleSearch() {
      this.tableLoading = true;
      setTimeout(() => {
        let list = JSON.parse(JSON.stringify(MOCK_MATERIALS));
        if (this.searchForm.materialName) {
          list = list.filter(m =>
            m.materialName.includes(this.searchForm.materialName.trim())
          );
        }
        if (this.searchForm.materialType) {
          list = list.filter(
            m => m.materialType === this.searchForm.materialType
          );
        }
        this.tableData = list;
        this.pageProps.total = list.length;
        this.tableLoading = false;
      }, 150);
    },
    openEdit(row) {
      if (row) {
        this.dialogTitle = "编辑物资";
        this.editingId = row.id;
        this.form = {
          materialName: row.materialName,
          materialType: row.materialType,
          stationName: row.stationName,
          quantity: row.quantity,
          expiryDate: "",
          description: ""
        };
      } else {
        this.dialogTitle = "新增物资";
        this.editingId = null;
        this.form = {
          materialName: "",
          materialType: "",
          stationName: "",
          quantity: 1,
          expiryDate: "",
          description: ""
        };
      }
      this.dialogVisible = true;
      this.$nextTick(
        () => this.$refs.formRef && this.$refs.formRef.clearValidate()
      );
    },
    submit() {
      this.$refs.formRef.validate(valid => {
        if (!valid) return;
        const dup = MOCK_MATERIALS.find(
          m =>
            m.stationName === this.form.stationName &&
            m.materialName === this.form.materialName &&
            m.id !== this.editingId
        );
        if (dup) {
          this.$message.error("该站点已存在相同物资名称，请编辑已有记录");
          return;
        }
        this.submitLoading = true;
        setTimeout(() => {
          const st = MOCK_MATERIAL_STATIONS.find(
            s => s.stationName === this.form.stationName
          );
          const leaderName = st ? st.leaderName : "";
          const phone = st ? st.phone : "";
          if (this.editingId) {
            const item = MOCK_MATERIALS.find(m => m.id === this.editingId);
            if (item) {
              Object.assign(item, {
                materialName: this.form.materialName,
                materialType: this.form.materialType,
                stationName: this.form.stationName,
                quantity: this.form.quantity,
                leaderName,
                phone
              });
            }
          } else {
            MOCK_MATERIALS.unshift({
              id: Date.now(),
              materialCode: genMaterialCode(),
              materialName: this.form.materialName,
              materialType: this.form.materialType,
              stationName: this.form.stationName,
              quantity: this.form.quantity,
              leaderName,
              phone
            });
          }
          this.submitLoading = false;
          this.dialogVisible = false;
          this.syncTable();
          this.$message.success("保存成功（Mock）");
        }, 200);
      });
    },
    handleDelete(row) {
      this.$confirm("确认删除该物资？", "提示", { type: "warning" })
        .then(() => {
          const idx = MOCK_MATERIALS.findIndex(m => m.id === row.id);
          if (idx > -1) MOCK_MATERIALS.splice(idx, 1);
          this.syncTable();
          this.$message.success("已删除");
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
::v-deep .page-card__content {
  padding: 20px;
}
</style>
