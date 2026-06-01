<template>
  <page-card :title="$route.meta.title" border class="basic-settings-page">
    <el-tabs v-model="activeTab" class="basic-settings-tabs" type="border-card">
      <!-- 事件类型 -->
      <el-tab-pane label="事件类型" name="event-type">
        <div class="tab-toolbar">
          <el-button
            type="primary"
            icon="el-icon-plus"
            @click="openEventTypeEdit()"
          >
            新增类型
          </el-button>
        </div>
        <el-table :data="eventTypeTable" border size="small" style="width:100%">
          <el-table-column type="index" label="#" width="50" />
          <el-table-column prop="typeName" label="类型名称" min-width="140" />
          <el-table-column prop="typeCode" label="类型编码" min-width="120" />
          <el-table-column label="状态" width="100">
            <template slot-scope="scope">
              <el-switch
                :value="scope.row.status === 1"
                @change="val => toggleEventTypeStatus(scope.row, val)"
              />
            </template>
          </el-table-column>
          <el-table-column prop="sortOrder" label="排序" width="80" />
          <el-table-column label="操作" width="140" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" @click="openEventTypeEdit(scope.row)"
                >编辑</el-button
              >
              <el-button type="text" @click="deleteEventType(scope.row)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <!-- 物资站点 -->
      <el-tab-pane label="物资站点" name="supply-site">
        <div class="tab-toolbar">
          <el-button
            type="primary"
            icon="el-icon-plus"
            @click="openStationEdit()"
          >
            新增站点
          </el-button>
        </div>
        <el-table :data="stationTable" border size="small" style="width:100%">
          <el-table-column
            prop="stationCode"
            label="站点编号"
            min-width="140"
          />
          <el-table-column
            prop="stationName"
            label="站点名称"
            min-width="120"
          />
          <el-table-column prop="posStr" label="所在位置" min-width="160" />
          <el-table-column prop="leaderName" label="负责人" width="100" />
          <el-table-column prop="phone" label="联系电话" min-width="120" />
          <el-table-column prop="createTime" label="创建时间" width="170" />
          <el-table-column label="操作" width="120" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" @click="openStationEdit(scope.row)"
                >编辑</el-button
              >
              <el-button type="text" @click="deleteStation(scope.row)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <!-- 值班岗亭 -->
      <el-tab-pane label="值班岗亭" name="duty-post">
        <div class="tab-toolbar">
          <el-button type="primary" icon="el-icon-plus" @click="openPostEdit()">
            新增岗亭
          </el-button>
        </div>
        <el-table :data="postTable" border size="small" style="width:100%">
          <el-table-column prop="postName" label="岗亭名称" min-width="140" />
          <el-table-column prop="posStr" label="所在位置" min-width="160" />
          <el-table-column prop="phone" label="岗亭电话" min-width="130" />
          <el-table-column label="操作" width="120" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" @click="openPostEdit(scope.row)"
                >编辑</el-button
              >
              <el-button type="text" @click="deletePost(scope.row)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
    </el-tabs>

    <space-dialog
      :visible.sync="evtDlg"
      :title="evtDlgTitle"
      width="480px"
      @cancel="evtDlg = false"
    >
      <el-form
        ref="evtFormRef"
        :model="evtForm"
        :rules="evtRules"
        label-width="90px"
        size="small"
      >
        <el-form-item label="类型名称" prop="typeName">
          <el-input v-model="evtForm.typeName" maxlength="50" />
        </el-form-item>
        <el-form-item label="类型编码" prop="typeCode">
          <el-input v-model="evtForm.typeCode" maxlength="20" />
        </el-form-item>
        <el-form-item label="排序" prop="sortOrder">
          <el-input-number v-model="evtForm.sortOrder" :min="1" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="evtDlg = false">取消</el-button>
        <el-button type="primary" @click="saveEventType">保存</el-button>
      </template>
    </space-dialog>

    <space-dialog
      :visible.sync="stDlg"
      :title="stDlgTitle"
      width="620px"
      @cancel="stDlg = false"
    >
      <el-form
        ref="stFormRef"
        :model="stForm"
        :rules="stRules"
        label-width="100px"
        size="small"
      >
        <el-form-item label="站点名称" prop="stationName">
          <el-input v-model="stForm.stationName" maxlength="50" />
        </el-form-item>
        <el-form-item label="所在位置">
          <div class="coord-row">
            <el-input
              v-model="stForm.longitude"
              placeholder="经度"
              style="width:45%"
            />
            <el-input
              v-model="stForm.latitude"
              placeholder="纬度"
              style="width:45%"
            />
          </div>
          <gis-map-picker
            :lng="stForm.longitude"
            :lat="stForm.latitude"
            @change="onStationMap"
          />
        </el-form-item>
        <el-form-item label="负责人" prop="leaderName">
          <el-input v-model="stForm.leaderName" maxlength="20" />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="stForm.phone" maxlength="20" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="stDlg = false">取消</el-button>
        <el-button type="primary" @click="saveStation">保存</el-button>
      </template>
    </space-dialog>

    <space-dialog
      :visible.sync="postDlg"
      :title="postDlgTitle"
      width="560px"
      @cancel="postDlg = false"
    >
      <el-form
        ref="postFormRef"
        :model="postForm"
        :rules="postRules"
        label-width="90px"
        size="small"
      >
        <el-form-item label="岗亭名称" prop="postName">
          <el-input v-model="postForm.postName" maxlength="50" />
        </el-form-item>
        <el-form-item label="所在位置">
          <div class="coord-row">
            <el-input
              v-model="postForm.longitude"
              placeholder="经度"
              style="width:45%"
            />
            <el-input
              v-model="postForm.latitude"
              placeholder="纬度"
              style="width:45%"
            />
          </div>
          <gis-map-picker
            :lng="postForm.longitude"
            :lat="postForm.latitude"
            @change="onPostMap"
          />
        </el-form-item>
        <el-form-item label="岗亭电话" prop="phone">
          <el-input v-model="postForm.phone" maxlength="20" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="postDlg = false">取消</el-button>
        <el-button type="primary" @click="savePost">保存</el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import GisMapPicker from "../components/gis-map-picker.vue";
import {
  MOCK_EVENT_TYPES_CFG,
  MOCK_MATERIAL_STATIONS,
  MOCK_DUTY_POSTS,
  MOCK_MATERIALS
} from "../mock/emergency-mock";

export default {
  name: "BasicSettingsPage",
  components: { GisMapPicker },
  data() {
    return {
      activeTab: "event-type",
      eventTypeTable: [],
      stationTable: [],
      postTable: [],
      evtDlg: false,
      evtDlgTitle: "新增事件类型",
      evtEditId: null,
      evtForm: { typeName: "", typeCode: "", sortOrder: 1 },
      evtRules: {
        typeName: [{ required: true, message: "请输入名称", trigger: "blur" }],
        typeCode: [{ required: true, message: "请输入编码", trigger: "blur" }]
      },
      stDlg: false,
      stDlgTitle: "新增物资站点",
      stEditId: null,
      stForm: {
        stationName: "",
        longitude: "",
        latitude: "",
        leaderName: "",
        phone: ""
      },
      stRules: {
        stationName: [
          { required: true, message: "请输入站点名称", trigger: "blur" }
        ],
        leaderName: [
          { required: true, message: "请输入负责人", trigger: "blur" }
        ],
        phone: [{ required: true, message: "请输入电话", trigger: "blur" }]
      },
      postDlg: false,
      postDlgTitle: "新增值班岗亭",
      postEditId: null,
      postForm: {
        postName: "",
        longitude: "",
        latitude: "",
        phone: ""
      },
      postRules: {
        postName: [
          { required: true, message: "请输入岗亭名称", trigger: "blur" }
        ],
        phone: [{ required: true, message: "请输入电话", trigger: "blur" }]
      }
    };
  },
  mounted() {
    this.refreshAll();
  },
  methods: {
    refreshAll() {
      this.eventTypeTable = JSON.parse(JSON.stringify(MOCK_EVENT_TYPES_CFG));
      this.stationTable = JSON.parse(
        JSON.stringify(MOCK_MATERIAL_STATIONS)
      ).map(s => ({
        ...s,
        posStr: `${s.longitude}, ${s.latitude}`
      }));
      this.postTable = JSON.parse(JSON.stringify(MOCK_DUTY_POSTS)).map(p => ({
        ...p,
        posStr: `${p.longitude}, ${p.latitude}`
      }));
    },
    toggleEventTypeStatus(row, on) {
      row.status = on ? 1 : 0;
      const item = MOCK_EVENT_TYPES_CFG.find(e => e.id === row.id);
      if (item) item.status = row.status;
    },
    openEventTypeEdit(row) {
      if (row) {
        this.evtDlgTitle = "编辑事件类型";
        this.evtEditId = row.id;
        this.evtForm = {
          typeName: row.typeName,
          typeCode: row.typeCode,
          sortOrder: row.sortOrder
        };
      } else {
        this.evtDlgTitle = "新增事件类型";
        this.evtEditId = null;
        this.evtForm = {
          typeName: "",
          typeCode: "",
          sortOrder: MOCK_EVENT_TYPES_CFG.length + 1
        };
      }
      this.evtDlg = true;
      this.$nextTick(
        () => this.$refs.evtFormRef && this.$refs.evtFormRef.clearValidate()
      );
    },
    saveEventType() {
      this.$refs.evtFormRef.validate(valid => {
        if (!valid) return;
        const payload = {
          typeName: this.evtForm.typeName,
          typeCode: this.evtForm.typeCode,
          sortOrder: this.evtForm.sortOrder,
          status: 1
        };
        if (this.evtEditId) {
          const e = MOCK_EVENT_TYPES_CFG.find(x => x.id === this.evtEditId);
          if (e) Object.assign(e, payload);
        } else {
          MOCK_EVENT_TYPES_CFG.push({
            id: Date.now(),
            ...payload,
            createTime: new Date()
              .toISOString()
              .slice(0, 19)
              .replace("T", " ")
          });
        }
        this.evtDlg = false;
        this.refreshAll();
        this.$message.success("已保存（Mock）");
      });
    },
    deleteEventType(row) {
      const i = MOCK_EVENT_TYPES_CFG.findIndex(e => e.id === row.id);
      if (i > -1) MOCK_EVENT_TYPES_CFG.splice(i, 1);
      this.refreshAll();
    },
    onStationMap({ lng, lat }) {
      this.stForm.longitude = String(lng);
      this.stForm.latitude = String(lat);
    },
    openStationEdit(row) {
      if (row) {
        this.stDlgTitle = "编辑物资站点";
        this.stEditId = row.id;
        const full = MOCK_MATERIAL_STATIONS.find(s => s.id === row.id);
        this.stForm = {
          stationName: full.stationName,
          longitude: String(full.longitude),
          latitude: String(full.latitude),
          leaderName: full.leaderName,
          phone: full.phone
        };
      } else {
        this.stDlgTitle = "新增物资站点";
        this.stEditId = null;
        this.stForm = {
          stationName: "",
          longitude: "",
          latitude: "",
          leaderName: "",
          phone: ""
        };
      }
      this.stDlg = true;
      this.$nextTick(
        () => this.$refs.stFormRef && this.$refs.stFormRef.clearValidate()
      );
    },
    saveStation() {
      if (!this.stForm.longitude || !this.stForm.latitude) {
        this.$message.warning("请在地图上选择所在位置");
        return;
      }
      this.$refs.stFormRef.validate(valid => {
        if (!valid) return;
        const payload = {
          stationName: this.stForm.stationName,
          latitude: parseFloat(this.stForm.latitude),
          longitude: parseFloat(this.stForm.longitude),
          leaderName: this.stForm.leaderName,
          phone: this.stForm.phone,
          createTime: new Date()
            .toISOString()
            .slice(0, 19)
            .replace("T", " ")
        };
        if (this.stEditId) {
          const s = MOCK_MATERIAL_STATIONS.find(x => x.id === this.stEditId);
          if (s) {
            Object.assign(s, payload);
            s.stationCode = s.stationCode || `ZD${Date.now()}`;
          }
        } else {
          const code = `ZD${new Date()
            .toISOString()
            .slice(0, 10)
            .replace(/-/g, "")}${String(
            Math.floor(Math.random() * 900) + 100
          )}`;
          MOCK_MATERIAL_STATIONS.push({
            id: Date.now(),
            stationCode: code,
            ...payload
          });
        }
        this.stDlg = false;
        this.refreshAll();
        this.$message.success("已保存（Mock）");
      });
    },
    deleteStation(row) {
      const used = MOCK_MATERIALS.some(m => m.stationName === row.stationName);
      if (used) {
        this.$message.error("该站点已被物资关联，无法删除");
        return;
      }
      const i = MOCK_MATERIAL_STATIONS.findIndex(s => s.id === row.id);
      if (i > -1) MOCK_MATERIAL_STATIONS.splice(i, 1);
      this.refreshAll();
    },
    onPostMap({ lng, lat }) {
      this.postForm.longitude = String(lng);
      this.postForm.latitude = String(lat);
    },
    openPostEdit(row) {
      if (row) {
        this.postDlgTitle = "编辑值班岗亭";
        this.postEditId = row.id;
        const full = MOCK_DUTY_POSTS.find(p => p.id === row.id);
        this.postForm = {
          postName: full.postName,
          longitude: String(full.longitude),
          latitude: String(full.latitude),
          phone: full.phone
        };
      } else {
        this.postDlgTitle = "新增值班岗亭";
        this.postEditId = null;
        this.postForm = {
          postName: "",
          longitude: "",
          latitude: "",
          phone: ""
        };
      }
      this.postDlg = true;
      this.$nextTick(
        () => this.$refs.postFormRef && this.$refs.postFormRef.clearValidate()
      );
    },
    savePost() {
      if (!this.postForm.longitude || !this.postForm.latitude) {
        this.$message.warning("请在地图上选择所在位置");
        return;
      }
      this.$refs.postFormRef.validate(valid => {
        if (!valid) return;
        const payload = {
          postName: this.postForm.postName,
          latitude: parseFloat(this.postForm.latitude),
          longitude: parseFloat(this.postForm.longitude),
          phone: this.postForm.phone
        };
        if (this.postEditId) {
          const p = MOCK_DUTY_POSTS.find(x => x.id === this.postEditId);
          if (p) Object.assign(p, payload);
        } else {
          MOCK_DUTY_POSTS.push({ id: Date.now(), ...payload });
        }
        this.postDlg = false;
        this.refreshAll();
        this.$message.success("已保存（Mock）");
      });
    },
    deletePost(row) {
      const i = MOCK_DUTY_POSTS.findIndex(p => p.id === row.id);
      if (i > -1) MOCK_DUTY_POSTS.splice(i, 1);
      this.refreshAll();
    }
  }
};
</script>

<style lang="scss" scoped>
.basic-settings-page {
  ::v-deep .page-card__content {
    padding: 20px;
  }
}

.basic-settings-tabs {
  ::v-deep .el-tabs__content {
    padding-top: 12px;
  }
}

.tab-toolbar {
  margin-bottom: 12px;
}

.coord-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}
</style>
