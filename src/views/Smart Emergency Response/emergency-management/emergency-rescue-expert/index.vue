<template>
  <page-card :title="$route.meta.title" border>
    <template #header>
      <el-button type="primary" icon="el-icon-plus" @click="openEdit()"
        >新增专家</el-button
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
          v-model="searchForm.expertName"
          placeholder="专家姓名"
          clearable
          style="width:160px"
        />
      </template>
      <template #certBundle="{ row }">
        <span>{{ row.certName }}</span>
        <el-image
          v-if="row.certUrl"
          style="width:36px;height:36px;margin-left:8px;vertical-align:middle"
          :src="row.certUrl"
          fit="cover"
          @click.native="
            previewUrl = row.certUrl;
            previewVisible = true;
          "
        />
        <span v-else class="cert-placeholder">未上传</span>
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
      width="640px"
      @cancel="visible = false"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="110px"
        size="small"
      >
        <el-form-item label="专家名称" prop="expertName">
          <el-input v-model="form.expertName" maxlength="20" />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="form.phone" maxlength="20" />
        </el-form-item>
        <el-form-item label="常驻位置">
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
        <el-form-item label="学历" prop="education">
          <el-select v-model="form.education" style="width:100%">
            <el-option
              v-for="e in educationOpts"
              :key="e"
              :label="e"
              :value="e"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="专业" prop="specialty">
          <el-input v-model="form.specialty" maxlength="50" />
        </el-form-item>
        <el-form-item label="资质证书名称" prop="certName">
          <el-input v-model="form.certName" maxlength="100" />
        </el-form-item>
        <el-form-item label="资质证书附件">
          <el-upload
            class="cert-upload"
            action="#"
            list-type="picture-card"
            :auto-upload="false"
            :limit="1"
            :file-list="certFileList"
            :on-change="onCertChange"
            :on-remove="onCertRemove"
            accept=".jpg,.jpeg,.png"
          >
            <i class="el-icon-plus" />
          </el-upload>
          <div class="upload-tip">支持 jpg/png，≤5MB（演示本地预览）</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="submit"
          >保存</el-button
        >
      </template>
    </space-dialog>

    <el-dialog
      title="证书预览"
      :visible.sync="previewVisible"
      width="480px"
      append-to-body
    >
      <div v-if="previewUrl" style="text-align:center">
        <img :src="previewUrl" alt="cert" style="max-width:100%" />
      </div>
    </el-dialog>
  </page-card>
</template>

<script>
import GisMapPicker from "../components/gis-map-picker.vue";
import { EDUCATION_OPTIONS, MOCK_EXPERTS } from "../mock/emergency-mock";

export default {
  name: "EmergencyRescueExpertPage",
  components: { GisMapPicker },
  data() {
    return {
      tableLoading: false,
      tableData: [],
      searchForm: { expertName: "" },
      searchProps: {
        resetBtn: true,
        queryBtn: true,
        addBtn: false,
        filterBtn: true,
        handleReset: () => {
          this.searchForm = { expertName: "" };
          this.handleSearch();
        },
        handleQuery: this.handleSearch
      },
      pageProps: { total: 0, currentPage: 1, pageSize: 10 },
      educationOpts: EDUCATION_OPTIONS.map(e => e.label),
      visible: false,
      dialogTitle: "新增专家",
      loading: false,
      editingId: null,
      form: {
        expertName: "",
        phone: "",
        longitude: "",
        latitude: "",
        education: "",
        specialty: "",
        certName: "",
        certUrl: ""
      },
      rules: {
        expertName: [
          { required: true, message: "请输入姓名", trigger: "blur" }
        ],
        phone: [{ required: true, message: "请输入电话", trigger: "blur" }],
        education: [
          { required: true, message: "请选择学历", trigger: "change" }
        ],
        specialty: [{ required: true, message: "请输入专业", trigger: "blur" }],
        certName: [
          { required: true, message: "请输入证书名称", trigger: "blur" }
        ]
      },
      certFileList: [],
      previewVisible: false,
      previewUrl: ""
    };
  },
  computed: {
    tableProps() {
      return [
        { prop: "expertName", label: "专家名称", attrs: { minWidth: 100 } },
        { prop: "phone", label: "联系电话", attrs: { minWidth: 120 } },
        {
          prop: "posStr",
          label: "常驻位置",
          attrs: { minWidth: 140 }
        },
        { prop: "specialty", label: "专业", attrs: { minWidth: 120 } },
        {
          prop: "certBundle",
          label: "资质证书",
          attrs: { minWidth: 200 },
          slot: true
        }
      ];
    }
  },
  mounted() {
    this.syncTable();
  },
  methods: {
    syncTable() {
      this.tableData = JSON.parse(JSON.stringify(MOCK_EXPERTS)).map(e => ({
        ...e,
        certBundle: e.certName || "",
        posStr: e.longitude != null ? `${e.longitude}, ${e.latitude}` : "-"
      }));
      this.pageProps.total = this.tableData.length;
    },
    handleSearch() {
      this.tableLoading = true;
      setTimeout(() => {
        let list = JSON.parse(JSON.stringify(MOCK_EXPERTS));
        if (this.searchForm.expertName) {
          list = list.filter(
            e => e.expertName === this.searchForm.expertName.trim()
          );
        }
        this.tableData = list.map(e => ({
          ...e,
          certBundle: e.certName || "",
          posStr: e.longitude != null ? `${e.longitude}, ${e.latitude}` : "-"
        }));
        this.pageProps.total = list.length;
        this.tableLoading = false;
      }, 150);
    },
    onMapChange({ lng, lat }) {
      this.form.longitude = String(lng);
      this.form.latitude = String(lat);
    },
    onCertChange(file, fileList) {
      this.certFileList = fileList.slice(-1);
      const raw = file.raw;
      if (raw && raw.size > 5 * 1024 * 1024) {
        this.$message.error("文件不能超过 5MB");
        this.certFileList = [];
        return;
      }
      if (raw) {
        this.form.certUrl = URL.createObjectURL(raw);
      }
    },
    onCertRemove() {
      this.form.certUrl = "";
      this.certFileList = [];
    },
    openEdit(row) {
      if (row) {
        this.dialogTitle = "编辑专家";
        this.editingId = row.id;
        this.form = {
          expertName: row.expertName,
          phone: row.phone,
          longitude: String(row.longitude),
          latitude: String(row.latitude),
          education: row.education,
          specialty: row.specialty,
          certName: row.certName,
          certUrl: row.certUrl || ""
        };
        this.certFileList = row.certUrl
          ? [{ url: row.certUrl, name: "cert" }]
          : [];
      } else {
        this.dialogTitle = "新增专家";
        this.editingId = null;
        this.form = {
          expertName: "",
          phone: "",
          longitude: "",
          latitude: "",
          education: "",
          specialty: "",
          certName: "",
          certUrl: ""
        };
        this.certFileList = [];
      }
      this.visible = true;
      this.$nextTick(
        () => this.$refs.formRef && this.$refs.formRef.clearValidate()
      );
    },
    submit() {
      this.$refs.formRef.validate(valid => {
        if (!valid) return;
        if (!this.form.longitude || !this.form.latitude) {
          this.$message.warning("请选择常驻位置");
          return;
        }
        this.loading = true;
        setTimeout(() => {
          const payload = {
            expertName: this.form.expertName,
            phone: this.form.phone,
            longitude: parseFloat(this.form.longitude),
            latitude: parseFloat(this.form.latitude),
            education: this.form.education,
            specialty: this.form.specialty,
            certName: this.form.certName,
            certUrl: this.form.certUrl || ""
          };
          if (this.editingId) {
            const e = MOCK_EXPERTS.find(x => x.id === this.editingId);
            if (e) Object.assign(e, payload);
          } else {
            MOCK_EXPERTS.push({ id: Date.now(), ...payload });
          }
          this.loading = false;
          this.visible = false;
          this.syncTable();
          this.$message.success("保存成功（Mock）");
        }, 200);
      });
    },
    handleDelete(row) {
      const i = MOCK_EXPERTS.findIndex(e => e.id === row.id);
      if (i > -1) MOCK_EXPERTS.splice(i, 1);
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

.coord-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.cert-placeholder {
  color: #909399;
  font-size: 12px;
}

.upload-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 6px;
}

.cert-upload {
  ::v-deep .el-upload--picture-card {
    width: 80px;
    height: 80px;
    line-height: 88px;
  }
}
</style>
