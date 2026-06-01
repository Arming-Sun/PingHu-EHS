<template>
  <page-card :title="$route.meta.title" border>
    <template #header>
      <el-button type="primary" icon="el-icon-plus" @click="openEdit()"
        >新增人员</el-button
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
          v-model="searchForm.personName"
          placeholder="人员姓名"
          clearable
          style="width: 140px; margin-right: 10px"
        />
        <el-input
          v-model="searchForm.phone"
          placeholder="联系电话"
          clearable
          style="width: 160px"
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
      width="520px"
      @cancel="visible = false"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="100px"
        size="small"
      >
        <el-form-item label="人员姓名" prop="personName">
          <el-input v-model="form.personName" maxlength="20" />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="form.phone" maxlength="20" />
        </el-form-item>
        <el-form-item label="岗位角色" prop="positionRole">
          <el-input v-model="form.positionRole" maxlength="50" />
        </el-form-item>
        <el-form-item label="主要职责" prop="mainDuty">
          <el-input
            v-model="form.mainDuty"
            type="textarea"
            :rows="4"
            maxlength="200"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="submit"
          >保存</el-button
        >
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import { MOCK_PERSONS, MOCK_PERSONNEL_ROWS } from "../mock/emergency-mock";

export default {
  name: "EmergencyPersonnelPage",
  data() {
    return {
      tableLoading: false,
      tableData: [],
      searchForm: { personName: "", phone: "" },
      searchProps: {
        resetBtn: true,
        queryBtn: true,
        addBtn: false,
        filterBtn: true,
        handleReset: () => {
          this.searchForm = { personName: "", phone: "" };
          this.handleSearch();
        },
        handleQuery: this.handleSearch
      },
      pageProps: { total: 0, currentPage: 1, pageSize: 10 },
      visible: false,
      dialogTitle: "新增人员",
      loading: false,
      editingId: null,
      form: {
        personName: "",
        phone: "",
        positionRole: "",
        mainDuty: ""
      },
      rules: {
        personName: [
          { required: true, message: "请输入姓名", trigger: "blur" }
        ],
        phone: [{ required: true, message: "请输入电话", trigger: "blur" }],
        positionRole: [
          { required: true, message: "请输入岗位", trigger: "blur" }
        ],
        mainDuty: [{ required: true, message: "请输入职责", trigger: "blur" }]
      }
    };
  },
  computed: {
    tableProps() {
      return [
        { prop: "personName", label: "人员姓名", attrs: { minWidth: 100 } },
        { prop: "phone", label: "联系电话", attrs: { minWidth: 120 } },
        { prop: "positionRole", label: "岗位角色", attrs: { minWidth: 120 } },
        { prop: "mainDuty", label: "主要职责", attrs: { minWidth: 160 } }
      ];
    }
  },
  mounted() {
    this.syncTable();
  },
  methods: {
    syncTable() {
      this.tableData = JSON.parse(JSON.stringify(MOCK_PERSONNEL_ROWS));
      this.pageProps.total = this.tableData.length;
    },
    handleSearch() {
      this.tableLoading = true;
      setTimeout(() => {
        let list = JSON.parse(JSON.stringify(MOCK_PERSONNEL_ROWS));
        if (this.searchForm.personName) {
          list = list.filter(
            p => p.personName === this.searchForm.personName.trim()
          );
        }
        if (this.searchForm.phone) {
          list = list.filter(p => p.phone === this.searchForm.phone.trim());
        }
        this.tableData = list;
        this.pageProps.total = list.length;
        this.tableLoading = false;
      }, 150);
    },
    openEdit(row) {
      if (row) {
        this.dialogTitle = "编辑人员";
        this.editingId = row.id;
        this.form = { ...row };
      } else {
        this.dialogTitle = "新增人员";
        this.editingId = null;
        this.form = {
          personName: "",
          phone: "",
          positionRole: "",
          mainDuty: ""
        };
      }
      this.visible = true;
      this.$nextTick(
        () => this.$refs.formRef && this.$refs.formRef.clearValidate()
      );
    },
    submit() {
      this.$refs.formRef.validate(valid => {
        if (!valid) return;
        const dup = MOCK_PERSONNEL_ROWS.find(
          p =>
            p.personName === this.form.personName &&
            p.phone === this.form.phone &&
            p.id !== this.editingId
        );
        if (dup) {
          this.$message.error("该人员已存在（姓名+电话唯一）");
          return;
        }
        this.loading = true;
        setTimeout(() => {
          if (this.editingId) {
            const item = MOCK_PERSONNEL_ROWS.find(p => p.id === this.editingId);
            const itemP = MOCK_PERSONS.find(p => p.id === this.editingId);
            if (item) Object.assign(item, this.form);
            if (itemP) Object.assign(itemP, this.form);
          } else {
            const nid = Date.now();
            const row = { id: nid, ...this.form };
            MOCK_PERSONNEL_ROWS.push(row);
            MOCK_PERSONS.push({ ...row });
          }
          this.loading = false;
          this.visible = false;
          this.syncTable();
          this.$message.success("保存成功（Mock）");
        }, 200);
      });
    },
    handleDelete(row) {
      this.$confirm("若人员已被关联则可能不可删除（演示直接删除）", "提示", {
        type: "warning"
      })
        .then(() => {
          const i = MOCK_PERSONNEL_ROWS.findIndex(p => p.id === row.id);
          if (i > -1) MOCK_PERSONNEL_ROWS.splice(i, 1);
          const j = MOCK_PERSONS.findIndex(p => p.id === row.id);
          if (j > -1) MOCK_PERSONS.splice(j, 1);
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
