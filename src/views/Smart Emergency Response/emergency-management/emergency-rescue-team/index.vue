<template>
  <page-card :title="$route.meta.title" border>
    <template #header>
      <el-button type="primary" icon="el-icon-plus" @click="openMainDialog()"
        >新增队伍</el-button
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
          v-model="searchForm.teamName"
          placeholder="队伍名称"
          clearable
          style="width:160px;margin-right:10px"
        />
        <el-input
          v-model="searchForm.leaderName"
          placeholder="责任人(队长)"
          clearable
          style="width:160px"
        />
      </template>
      <template #columnAfter>
        <el-table-column label="操作" width="120" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="openMainDialog(scope.row)"
              >编辑</el-button
            >
            <el-button type="text" @click="handleDelete(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <space-dialog
      :visible.sync="mainVisible"
      :title="mainTitle"
      width="880px"
      @cancel="mainVisible = false"
    >
      <el-form
        ref="mainForm"
        :model="mainForm"
        :rules="mainRules"
        label-width="100px"
        size="small"
      >
        <el-form-item label="队伍名称" prop="teamName">
          <el-input v-model="mainForm.teamName" maxlength="50" />
        </el-form-item>
        <el-form-item label="队伍类型" prop="teamType">
          <el-select v-model="mainForm.teamType" style="width:100%">
            <el-option v-for="t in teamTypes" :key="t" :label="t" :value="t" />
          </el-select>
        </el-form-item>
        <el-form-item label="队长" prop="leaderName">
          <el-select
            v-model="mainForm.leaderName"
            filterable
            style="width:100%"
            @change="onLeaderChange"
          >
            <el-option
              v-for="p in personOptions"
              :key="p.id"
              :label="p.personName"
              :value="p.personName"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="联系电话">
          <el-input :value="mainForm.leaderPhone" disabled />
        </el-form-item>
        <el-form-item label="所在位置" prop="longitude">
          <div class="coord-row">
            <el-input
              v-model="mainForm.longitude"
              placeholder="经度"
              style="width:45%"
            />
            <el-input
              v-model="mainForm.latitude"
              placeholder="纬度"
              style="width:45%"
            />
          </div>
          <gis-map-picker
            :lng="mainForm.longitude"
            :lat="mainForm.latitude"
            @change="onMapChange"
          />
        </el-form-item>
      </el-form>

      <div class="member-block-title">队员列表</div>
      <el-table :data="memberRows" border size="small">
        <el-table-column prop="memberName" label="姓名" />
        <el-table-column prop="position" label="职位" width="100" />
        <el-table-column prop="memberPhone" label="联系电话" />
        <el-table-column prop="dutyDesc" label="职责描述" />
        <el-table-column label="操作" width="90">
          <template slot-scope="scope">
            <el-button
              v-if="!scope.row.isLeader"
              type="text"
              @click="removeMember(scope.$index)"
            >
              删除
            </el-button>
            <span v-else>-</span>
          </template>
        </el-table-column>
      </el-table>
      <el-button
        type="text"
        icon="el-icon-plus"
        @click="memberDialogVisible = true"
        >添加队员</el-button
      >

      <template #footer>
        <el-button @click="mainVisible = false">取消</el-button>
        <el-button type="primary" :loading="mainLoading" @click="submitMain"
          >保存</el-button
        >
      </template>
    </space-dialog>

    <space-dialog
      :visible.sync="memberDialogVisible"
      title="添加队员"
      width="480px"
      @cancel="memberDialogVisible = false"
    >
      <el-form
        ref="memForm"
        :model="memForm"
        :rules="memRules"
        label-width="90px"
        size="small"
      >
        <el-form-item label="姓名" prop="memberName">
          <el-input v-model="memForm.memberName" maxlength="20" />
        </el-form-item>
        <el-form-item label="联系电话" prop="memberPhone">
          <el-input v-model="memForm.memberPhone" maxlength="20" />
        </el-form-item>
        <el-form-item label="职位" prop="position">
          <el-select v-model="memForm.position" style="width:100%">
            <el-option label="副队长" value="副队长" />
            <el-option label="队员" value="队员" />
          </el-select>
        </el-form-item>
        <el-form-item label="职责描述">
          <el-input
            v-model="memForm.dutyDesc"
            type="textarea"
            :rows="2"
            maxlength="100"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="memberDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="addMemberConfirm">确定</el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import GisMapPicker from "../components/gis-map-picker.vue";
import {
  MOCK_PERSONS,
  MOCK_TEAMS,
  TEAM_TYPE_OPTIONS
} from "../mock/emergency-mock";

export default {
  name: "EmergencyRescueTeamPage",
  components: { GisMapPicker },
  data() {
    return {
      tableLoading: false,
      tableData: [],
      searchForm: { teamName: "", leaderName: "" },
      searchProps: {
        resetBtn: true,
        queryBtn: true,
        addBtn: false,
        filterBtn: true,
        handleReset: () => {
          this.searchForm = { teamName: "", leaderName: "" };
          this.handleSearch();
        },
        handleQuery: this.handleSearch
      },
      pageProps: { total: 0, currentPage: 1, pageSize: 10 },
      teamTypes: TEAM_TYPE_OPTIONS.map(t => t.label),
      personOptions: MOCK_PERSONS,
      mainVisible: false,
      mainTitle: "新增救援队伍",
      mainLoading: false,
      editingId: null,
      mainForm: {
        teamName: "",
        teamType: "",
        leaderName: "",
        leaderPhone: "",
        longitude: "",
        latitude: ""
      },
      mainRules: {
        teamName: [
          { required: true, message: "请输入队伍名称", trigger: "blur" }
        ],
        teamType: [
          { required: true, message: "请选择类型", trigger: "change" }
        ],
        leaderName: [
          { required: true, message: "请选择队长", trigger: "change" }
        ]
      },
      memberRows: [],
      memberDialogVisible: false,
      memForm: {
        memberName: "",
        memberPhone: "",
        position: "队员",
        dutyDesc: ""
      },
      memRules: {
        memberName: [
          { required: true, message: "请输入姓名", trigger: "blur" }
        ],
        memberPhone: [
          { required: true, message: "请输入电话", trigger: "blur" }
        ],
        position: [{ required: true, message: "请选择职位", trigger: "change" }]
      }
    };
  },
  computed: {
    tableProps() {
      return [
        { prop: "teamName", label: "队伍名称", attrs: { minWidth: 130 } },
        { prop: "teamType", label: "队伍类型", attrs: { minWidth: 110 } },
        { prop: "memberCount", label: "队伍人数", attrs: { width: 90 } },
        { prop: "leaderName", label: "队长名称", attrs: { width: 90 } },
        {
          prop: "leaderPhone",
          label: "队长联系电话",
          attrs: { minWidth: 120 }
        },
        { prop: "posStr", label: "所在位置", attrs: { minWidth: 140 } }
      ];
    }
  },
  mounted() {
    this.syncTable();
  },
  methods: {
    syncTable() {
      this.tableData = JSON.parse(JSON.stringify(MOCK_TEAMS)).map(t => ({
        ...t,
        posStr: `${t.longitude}, ${t.latitude}`
      }));
      this.pageProps.total = this.tableData.length;
    },
    handleSearch() {
      this.tableLoading = true;
      setTimeout(() => {
        let list = JSON.parse(JSON.stringify(MOCK_TEAMS));
        if (this.searchForm.teamName) {
          list = list.filter(t =>
            t.teamName.includes(this.searchForm.teamName.trim())
          );
        }
        if (this.searchForm.leaderName) {
          list = list.filter(t =>
            t.leaderName.includes(this.searchForm.leaderName.trim())
          );
        }
        this.tableData = list.map(t => ({
          ...t,
          posStr: `${t.longitude}, ${t.latitude}`
        }));
        this.pageProps.total = list.length;
        this.tableLoading = false;
      }, 150);
    },
    onLeaderChange(name) {
      const p = MOCK_PERSONS.find(x => x.personName === name);
      this.mainForm.leaderPhone = p ? p.phone : "";
    },
    onMapChange({ lng, lat }) {
      this.mainForm.longitude = String(lng);
      this.mainForm.latitude = String(lat);
    },
    openMainDialog(row) {
      if (row) {
        this.mainTitle = "编辑救援队伍";
        this.editingId = row.id;
        const full = MOCK_TEAMS.find(t => t.id === row.id);
        this.mainForm = {
          teamName: full.teamName,
          teamType: full.teamType,
          leaderName: full.leaderName,
          leaderPhone: full.leaderPhone,
          longitude: String(full.longitude),
          latitude: String(full.latitude)
        };
        this.memberRows = JSON.parse(JSON.stringify(full.members || []));
      } else {
        this.mainTitle = "新增救援队伍";
        this.editingId = null;
        this.mainForm = {
          teamName: "",
          teamType: "",
          leaderName: "",
          leaderPhone: "",
          longitude: "",
          latitude: ""
        };
        this.memberRows = [];
      }
      this.mainVisible = true;
      this.$nextTick(
        () => this.$refs.mainForm && this.$refs.mainForm.clearValidate()
      );
    },
    removeMember(index) {
      this.memberRows.splice(index, 1);
    },
    addMemberConfirm() {
      this.$refs.memForm.validate(valid => {
        if (!valid) return;
        this.memberRows.push({
          memberName: this.memForm.memberName,
          memberPhone: this.memForm.memberPhone,
          position: this.memForm.position,
          dutyDesc: this.memForm.dutyDesc || "",
          isLeader: false
        });
        this.memberDialogVisible = false;
        this.memForm = {
          memberName: "",
          memberPhone: "",
          position: "队员",
          dutyDesc: ""
        };
      });
    },
    submitMain() {
      if (!this.mainForm.longitude || !this.mainForm.latitude) {
        this.$message.warning("请在地图上选择所在位置");
        return;
      }
      this.$refs.mainForm.validate(valid => {
        if (!valid) return;
        const leaderRow = {
          memberName: this.mainForm.leaderName,
          position: "队长",
          memberPhone: this.mainForm.leaderPhone,
          dutyDesc: "指挥",
          isLeader: true
        };
        const others = this.memberRows.filter(m => !m.isLeader);
        const members = [leaderRow, ...others];
        const memberCount = members.length;
        this.mainLoading = true;
        setTimeout(() => {
          const payload = {
            teamName: this.mainForm.teamName,
            teamType: this.mainForm.teamType,
            memberCount,
            leaderName: this.mainForm.leaderName,
            leaderPhone: this.mainForm.leaderPhone,
            longitude: parseFloat(this.mainForm.longitude),
            latitude: parseFloat(this.mainForm.latitude),
            members
          };
          if (this.editingId) {
            const t = MOCK_TEAMS.find(x => x.id === this.editingId);
            if (t) Object.assign(t, payload, { id: this.editingId });
          } else {
            MOCK_TEAMS.push({ id: Date.now(), ...payload });
          }
          this.mainLoading = false;
          this.mainVisible = false;
          this.syncTable();
          this.$message.success("保存成功（Mock）");
        }, 250);
      });
    },
    handleDelete(row) {
      this.$confirm("确认删除该队伍？", "提示", { type: "warning" })
        .then(() => {
          const i = MOCK_TEAMS.findIndex(t => t.id === row.id);
          if (i > -1) MOCK_TEAMS.splice(i, 1);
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

.coord-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.member-block-title {
  font-weight: bold;
  margin: 16px 0 8px;
}
</style>
