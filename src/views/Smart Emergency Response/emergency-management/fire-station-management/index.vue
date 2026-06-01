<template>
  <page-card :title="$route.meta.title" border>
    <template #header>
      <el-button type="primary" icon="el-icon-plus" @click="openEdit()"
        >创建消防站</el-button
      >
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
          v-model="searchForm.stationName"
          placeholder="消防站名称"
          clearable
          style="width:180px"
        />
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
      :visible.sync="visible"
      :title="dialogTitle"
      width="760px"
      @cancel="visible = false"
    >
      <div class="sec-title">基本信息</div>
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="100px"
        size="small"
      >
        <el-form-item label="消防站名称" prop="stationName">
          <el-input v-model="form.stationName" maxlength="50" />
        </el-form-item>
        <el-form-item label="所在位置">
          <div class="coord-row">
            <el-input
              v-model="form.longitude"
              placeholder="经度"
              style="width:45%"
            />
            <el-input
              v-model="form.latitude"
              placeholder="纬度"
              style="width:45%"
            />
          </div>
          <gis-map-picker
            :lng="form.longitude"
            :lat="form.latitude"
            @change="onMapChange"
          />
        </el-form-item>
        <el-form-item label="联系人" prop="contact">
          <el-input v-model="form.contact" maxlength="20" />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="form.phone" maxlength="20" />
        </el-form-item>
      </el-form>

      <el-divider />

      <div class="sec-title">
        装备清单
        <el-button type="text" icon="el-icon-plus" @click="openEqDialog()"
          >添加装备</el-button
        >
      </div>
      <el-table :data="equipments" border size="small" style="width:100%">
        <el-table-column prop="equipmentName" label="装备名称" />
        <el-table-column prop="quantity" label="数量" width="90" />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column label="操作" width="120">
          <template slot-scope="scope">
            <el-button
              type="text"
              @click="openEqDialog(scope.row, scope.$index)"
              >编辑</el-button
            >
            <el-button type="text" @click="removeEq(scope.$index)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>

      <template #footer>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="submit"
          >保存</el-button
        >
      </template>
    </space-dialog>

    <space-dialog
      :visible.sync="eqVisible"
      :title="eqTitle"
      width="420px"
      @cancel="eqVisible = false"
    >
      <el-form
        ref="eqForm"
        :model="eqForm"
        :rules="eqRules"
        label-width="90px"
        size="small"
      >
        <el-form-item label="装备名称" prop="equipmentName">
          <el-input v-model="eqForm.equipmentName" maxlength="50" />
        </el-form-item>
        <el-form-item label="数量" prop="quantity">
          <el-input-number v-model="eqForm.quantity" :min="1" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="eqForm.status" style="width:100%">
            <el-option label="可用" value="可用" />
            <el-option label="不可用" value="不可用" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="eqVisible = false">取消</el-button>
        <el-button type="primary" @click="saveEq">确定</el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import GisMapPicker from "../components/gis-map-picker.vue";
import { MOCK_FIRE_STATIONS } from "../mock/emergency-mock";

export default {
  name: "FireStationManagementPage",
  components: { GisMapPicker },
  data() {
    return {
      tableLoading: false,
      tableData: [],
      searchForm: { stationName: "" },
      searchProps: {
        resetBtn: true,
        queryBtn: true,
        addBtn: false,
        filterBtn: true,
        handleReset: () => {
          this.searchForm = { stationName: "" };
          this.handleSearch();
        },
        handleQuery: this.handleSearch
      },
      pageProps: { total: 0, currentPage: 1, pageSize: 10 },
      visible: false,
      dialogTitle: "创建消防站",
      loading: false,
      editingId: null,
      form: {
        stationName: "",
        longitude: "",
        latitude: "",
        contact: "",
        phone: ""
      },
      rules: {
        stationName: [
          { required: true, message: "请输入名称", trigger: "blur" }
        ],
        contact: [{ required: true, message: "请输入联系人", trigger: "blur" }],
        phone: [{ required: true, message: "请输入电话", trigger: "blur" }]
      },
      equipments: [],
      eqVisible: false,
      eqTitle: "添加装备",
      eqEditIndex: -1,
      eqForm: { equipmentName: "", quantity: 1, status: "可用" },
      eqRules: {
        equipmentName: [
          { required: true, message: "请输入装备名称", trigger: "blur" }
        ],
        quantity: [
          { required: true, message: "请输入数量", trigger: "change" }
        ],
        status: [{ required: true, message: "请选择状态", trigger: "change" }]
      }
    };
  },
  computed: {
    tableProps() {
      return [
        { prop: "stationName", label: "消防站名称", attrs: { minWidth: 140 } },
        {
          prop: "posStr",
          label: "所在位置",
          attrs: { minWidth: 160 }
        },
        { prop: "contact", label: "联系人", attrs: { width: 100 } },
        { prop: "phone", label: "联系电话", attrs: { minWidth: 120 } }
      ];
    }
  },
  mounted() {
    this.syncTable();
  },
  methods: {
    syncTable() {
      this.tableData = JSON.parse(JSON.stringify(MOCK_FIRE_STATIONS)).map(
        s => ({
          ...s,
          posStr: `${s.longitude}, ${s.latitude}`
        })
      );
      this.pageProps.total = this.tableData.length;
    },
    handleSearch() {
      this.tableLoading = true;
      setTimeout(() => {
        let list = JSON.parse(JSON.stringify(MOCK_FIRE_STATIONS));
        if (this.searchForm.stationName) {
          list = list.filter(s =>
            s.stationName.includes(this.searchForm.stationName.trim())
          );
        }
        this.tableData = list.map(s => ({
          ...s,
          posStr: `${s.longitude}, ${s.latitude}`
        }));
        this.pageProps.total = list.length;
        this.tableLoading = false;
      }, 150);
    },
    onMapChange({ lng, lat }) {
      this.form.longitude = String(lng);
      this.form.latitude = String(lat);
    },
    openEdit(row) {
      if (row) {
        this.dialogTitle = "编辑消防站";
        this.editingId = row.id;
        const full = MOCK_FIRE_STATIONS.find(s => s.id === row.id);
        this.form = {
          stationName: full.stationName,
          longitude: String(full.longitude),
          latitude: String(full.latitude),
          contact: full.contact,
          phone: full.phone
        };
        this.equipments = JSON.parse(JSON.stringify(full.equipments || []));
      } else {
        this.dialogTitle = "创建消防站";
        this.editingId = null;
        this.form = {
          stationName: "",
          longitude: "",
          latitude: "",
          contact: "",
          phone: ""
        };
        this.equipments = [];
      }
      this.visible = true;
      this.$nextTick(
        () => this.$refs.formRef && this.$refs.formRef.clearValidate()
      );
    },
    openEqDialog(row, index) {
      if (row && index !== undefined) {
        this.eqTitle = "编辑装备";
        this.eqEditIndex = index;
        this.eqForm = { ...row };
      } else {
        this.eqTitle = "添加装备";
        this.eqEditIndex = -1;
        this.eqForm = { equipmentName: "", quantity: 1, status: "可用" };
      }
      this.eqVisible = true;
    },
    saveEq() {
      this.$refs.eqForm.validate(valid => {
        if (!valid) return;
        if (this.eqEditIndex > -1) {
          this.$set(this.equipments, this.eqEditIndex, { ...this.eqForm });
        } else {
          this.equipments.push({ ...this.eqForm });
        }
        this.eqVisible = false;
      });
    },
    removeEq(index) {
      this.equipments.splice(index, 1);
    },
    submit() {
      if (!this.form.longitude || !this.form.latitude) {
        this.$message.warning("请选择所在位置");
        return;
      }
      this.$refs.formRef.validate(valid => {
        if (!valid) return;
        this.loading = true;
        setTimeout(() => {
          const payload = {
            stationName: this.form.stationName,
            longitude: parseFloat(this.form.longitude),
            latitude: parseFloat(this.form.latitude),
            contact: this.form.contact,
            phone: this.form.phone,
            equipments: JSON.parse(JSON.stringify(this.equipments))
          };
          if (this.editingId) {
            const s = MOCK_FIRE_STATIONS.find(x => x.id === this.editingId);
            if (s) Object.assign(s, payload);
          } else {
            MOCK_FIRE_STATIONS.push({ id: Date.now(), ...payload });
          }
          this.loading = false;
          this.visible = false;
          this.syncTable();
          this.$message.success("保存成功（Mock）");
        }, 200);
      });
    },
    handleDelete(row) {
      const i = MOCK_FIRE_STATIONS.findIndex(s => s.id === row.id);
      if (i > -1) MOCK_FIRE_STATIONS.splice(i, 1);
      this.syncTable();
      this.$message.success("已删除");
    }
  }
};
</script>

<style lang="scss" scoped>
::v-deep .page-card__content {
  padding: 20px;
}

.sec-title {
  font-weight: bold;
  margin-bottom: 10px;
}

.coord-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}
</style>
