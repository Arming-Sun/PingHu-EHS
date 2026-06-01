<template>
  <page-card :title="$route.meta.title" border class="emergency-duty-page">
    <el-tabs v-model="activeTab" type="border-card" class="emergency-duty-tabs">
      <!-- 应急小组配置 -->
      <el-tab-pane label="应急小组配置" name="group">
        <div class="tab-toolbar">
          <el-button
            type="primary"
            icon="el-icon-plus"
            @click="openGroupEdit()"
          >
            新增值班小组
          </el-button>
        </div>
        <space-table-page
          v-loading="loadingGroup"
          :action="loadGroups"
          :columns="groupCols"
          :table-data="groupTable"
          :search-form="groupSearch"
          :search-props="groupSearchProps"
          :page-props="groupPage"
          :table-index="true"
          size="small"
        >
          <template #search>
            <el-input
              v-model="groupSearch.groupName"
              placeholder="小组名称"
              clearable
              style="width:180px"
            />
          </template>
          <template #columnAfter>
            <el-table-column label="操作" width="120" fixed="right">
              <template slot-scope="scope">
                <el-button type="text" @click="openGroupEdit(scope.row)"
                  >编辑</el-button
                >
                <el-button type="text" @click="deleteGroup(scope.row)"
                  >删除</el-button
                >
              </template>
            </el-table-column>
          </template>
        </space-table-page>
      </el-tab-pane>

      <!-- 班次配置 -->
      <el-tab-pane label="班次配置" name="shift">
        <div class="tab-toolbar">
          <el-button
            type="primary"
            icon="el-icon-plus"
            @click="openShiftEdit()"
          >
            添加班次
          </el-button>
        </div>
        <space-table-page
          v-loading="loadingShift"
          :action="loadShifts"
          :columns="shiftCols"
          :table-data="shiftTable"
          :search-form="shiftSearch"
          :search-props="shiftSearchProps"
          :page-props="shiftPage"
          :table-index="true"
          size="small"
        >
          <template #search>
            <el-input
              v-model="shiftSearch.shiftName"
              placeholder="班次名称"
              clearable
              style="width:180px"
            />
          </template>
          <template #columnAfter>
            <el-table-column label="操作" width="120" fixed="right">
              <template slot-scope="scope">
                <el-button type="text" @click="openShiftEdit(scope.row)"
                  >编辑</el-button
                >
                <el-button type="text" @click="deleteShift(scope.row)"
                  >删除</el-button
                >
              </template>
            </el-table-column>
          </template>
        </space-table-page>
      </el-tab-pane>

      <!-- 应急值班表 -->
      <el-tab-pane label="应急值班表" name="schedule">
        <div class="schedule-toolbar">
          <span>日期：</span>
          <el-date-picker
            v-model="scheduleDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="选择日期"
            @change="loadSchedule"
          />
        </div>
        <el-table :data="scheduleTable" border size="small" style="width:100%">
          <el-table-column prop="groupName" label="值班小组" min-width="120" />
          <el-table-column prop="leaderLine" label="组长" min-width="140" />
          <el-table-column prop="deputyLines" label="副组长" min-width="160">
            <template slot-scope="scope">
              <div v-for="(line, i) in scope.row.deputyLines" :key="i">
                {{ line }}
              </div>
              <span v-if="!scope.row.deputyLines.length">-</span>
            </template>
          </el-table-column>
          <el-table-column prop="shiftName" label="班次名称" width="100" />
          <el-table-column prop="shiftType" label="班次类型" width="90" />
          <el-table-column prop="dutyRange" label="值班时段" width="160" />
          <el-table-column prop="dutyState" label="状态" width="90" />
          <el-table-column
            prop="checkDisplay"
            label="打卡状态(应到/未到)"
            min-width="140"
          />
        </el-table>
      </el-tab-pane>
    </el-tabs>

    <space-dialog
      :visible.sync="groupDlg"
      :title="groupDlgTitle"
      width="560px"
      @cancel="groupDlg = false"
    >
      <el-form
        ref="groupFormRef"
        :model="groupForm"
        :rules="groupRules"
        label-width="100px"
        size="small"
      >
        <el-form-item label="小组名称" prop="groupName">
          <el-input v-model="groupForm.groupName" maxlength="50" />
        </el-form-item>
        <el-form-item label="值班岗亭" prop="postId">
          <el-select
            v-model="groupForm.postId"
            placeholder="请选择"
            style="width:100%"
            @change="onPostChange"
          >
            <el-option
              v-for="p in posts"
              :key="p.id"
              :label="p.postName"
              :value="p.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="岗亭电话">
          <el-input :value="groupForm.postPhone" disabled />
        </el-form-item>
        <el-form-item label="值班班次" prop="shiftId">
          <el-select
            v-model="groupForm.shiftId"
            placeholder="请选择"
            style="width:100%"
          >
            <el-option
              v-for="s in shifts"
              :key="s.id"
              :label="s.shiftName"
              :value="s.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="组长" prop="leaderId">
          <el-select
            v-model="groupForm.leaderId"
            filterable
            placeholder="应急人员"
            style="width:100%"
          >
            <el-option
              v-for="p in persons"
              :key="p.id"
              :label="p.personName"
              :value="p.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="副组长">
          <el-select
            v-model="groupForm.deputyIds"
            multiple
            filterable
            style="width:100%"
          >
            <el-option
              v-for="p in persons"
              :key="'d' + p.id"
              :label="p.personName"
              :value="p.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="组员">
          <el-select
            v-model="groupForm.memberIds"
            multiple
            filterable
            style="width:100%"
          >
            <el-option
              v-for="p in persons"
              :key="'m' + p.id"
              :label="p.personName"
              :value="p.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="小组人数">
          <el-input :value="groupMemberCount + '人'" disabled />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="groupDlg = false">取消</el-button>
        <el-button type="primary" @click="saveGroup">保存</el-button>
      </template>
    </space-dialog>

    <space-dialog
      :visible.sync="shiftDlg"
      :title="shiftDlgTitle"
      width="480px"
      @cancel="shiftDlg = false"
    >
      <el-form
        ref="shiftFormRef"
        :model="shiftForm"
        :rules="shiftRules"
        label-width="100px"
        size="small"
      >
        <el-form-item label="班次名称" prop="shiftName">
          <el-input v-model="shiftForm.shiftName" maxlength="20" />
        </el-form-item>
        <el-form-item label="班次类型" prop="shiftType">
          <el-select v-model="shiftForm.shiftType" style="width:100%">
            <el-option label="工作日" value="工作日" />
            <el-option label="节假日" value="节假日" />
          </el-select>
        </el-form-item>
        <el-form-item label="排班时段" prop="timeRange">
          <el-time-select
            v-model="shiftForm.startTime"
            placeholder="开始"
            style="width:45%"
            :picker-options="{ start: '00:00', step: '00:30', end: '23:30' }"
          />
          <span style="margin:0 6px">-</span>
          <el-time-select
            v-model="shiftForm.endTime"
            placeholder="结束"
            style="width:45%"
            :picker-options="{ start: '00:00', step: '00:30', end: '23:30' }"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="shiftDlg = false">取消</el-button>
        <el-button type="primary" @click="saveShift">保存</el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import {
  MOCK_DUTY_GROUPS,
  MOCK_DUTY_POSTS,
  MOCK_SHIFTS,
  MOCK_DUTY_SCHEDULE,
  MOCK_PERSONS
} from "../mock/emergency-mock";

export default {
  name: "EmergencyDutyPage",
  data() {
    return {
      activeTab: "group",
      loadingGroup: false,
      loadingShift: false,
      groupTable: [],
      groupSearch: { groupName: "" },
      groupSearchProps: {
        resetBtn: true,
        queryBtn: true,
        addBtn: false,
        filterBtn: true,
        handleReset: () => {
          this.groupSearch = { groupName: "" };
          this.loadGroups();
        },
        handleQuery: this.loadGroups
      },
      groupPage: { total: 0, currentPage: 1, pageSize: 10 },
      shiftTable: [],
      shiftSearch: { shiftName: "" },
      shiftSearchProps: {
        resetBtn: true,
        queryBtn: true,
        addBtn: false,
        filterBtn: true,
        handleReset: () => {
          this.shiftSearch = { shiftName: "" };
          this.loadShifts();
        },
        handleQuery: this.loadShifts
      },
      shiftPage: { total: 0, currentPage: 1, pageSize: 10 },
      scheduleDate: "2026-04-28",
      scheduleTable: [],
      posts: MOCK_DUTY_POSTS,
      shifts: MOCK_SHIFTS,
      persons: MOCK_PERSONS,
      groupDlg: false,
      groupDlgTitle: "新增值班小组",
      groupEditId: null,
      groupForm: {
        groupName: "",
        postId: null,
        postPhone: "",
        shiftId: null,
        leaderId: null,
        deputyIds: [],
        memberIds: []
      },
      groupRules: {
        groupName: [
          { required: true, message: "请输入小组名称", trigger: "blur" }
        ],
        postId: [{ required: true, message: "请选择岗亭", trigger: "change" }],
        shiftId: [{ required: true, message: "请选择班次", trigger: "change" }],
        leaderId: [{ required: true, message: "请选择组长", trigger: "change" }]
      },
      shiftDlg: false,
      shiftDlgTitle: "添加班次",
      shiftEditId: null,
      shiftForm: {
        shiftName: "",
        shiftType: "工作日",
        startTime: "",
        endTime: ""
      },
      shiftRules: {
        shiftName: [
          { required: true, message: "请输入班次名称", trigger: "blur" }
        ],
        shiftType: [
          { required: true, message: "请选择类型", trigger: "change" }
        ]
      }
    };
  },
  computed: {
    groupCols() {
      return [
        { prop: "groupName", label: "小组名称", attrs: { minWidth: 120 } },
        { prop: "postName", label: "值班岗亭", attrs: { minWidth: 120 } },
        { prop: "shiftName", label: "值班班次", attrs: { minWidth: 100 } },
        { prop: "leaderName", label: "组长", attrs: { width: 90 } },
        { prop: "memberCount", label: "小组人数", attrs: { width: 90 } }
      ];
    },
    shiftCols() {
      return [
        { prop: "shiftName", label: "班次名称", attrs: { minWidth: 120 } },
        { prop: "shiftType", label: "班次类型", attrs: { width: 100 } },
        { prop: "timeRange", label: "排班时段", attrs: { minWidth: 160 } }
      ];
    },
    groupMemberCount() {
      let n = 0;
      if (this.groupForm.leaderId) n += 1;
      n += (this.groupForm.deputyIds || []).length;
      n += (this.groupForm.memberIds || []).length;
      return n;
    }
  },
  mounted() {
    this.loadGroups();
    this.loadShifts();
    this.loadSchedule();
  },
  methods: {
    loadGroups() {
      this.loadingGroup = true;
      setTimeout(() => {
        let list = JSON.parse(JSON.stringify(MOCK_DUTY_GROUPS));
        if (this.groupSearch.groupName) {
          list = list.filter(g =>
            g.groupName.includes(this.groupSearch.groupName.trim())
          );
        }
        this.groupTable = list;
        this.groupPage.total = list.length;
        this.loadingGroup = false;
      }, 120);
    },
    loadShifts() {
      this.loadingShift = true;
      setTimeout(() => {
        let list = JSON.parse(JSON.stringify(MOCK_SHIFTS));
        if (this.shiftSearch.shiftName) {
          list = list.filter(s =>
            s.shiftName.includes(this.shiftSearch.shiftName.trim())
          );
        }
        this.shiftTable = list;
        this.shiftPage.total = list.length;
        this.loadingShift = false;
      }, 120);
    },
    loadSchedule() {
      this.scheduleTable = JSON.parse(JSON.stringify(MOCK_DUTY_SCHEDULE));
    },
    onPostChange(id) {
      const p = MOCK_DUTY_POSTS.find(x => x.id === id);
      this.groupForm.postPhone = p ? p.phone : "";
    },
    openGroupEdit(row) {
      if (row) {
        this.groupDlgTitle = "编辑值班小组";
        this.groupEditId = row.id;
        const full = MOCK_DUTY_GROUPS.find(g => g.id === row.id);
        const post = MOCK_DUTY_POSTS.find(p => p.postName === full.postName);
        const sh = MOCK_SHIFTS.find(s => s.shiftName === full.shiftName);
        const leader = MOCK_PERSONS.find(p => p.personName === full.leaderName);
        this.groupForm = {
          groupName: full.groupName,
          postId: post ? post.id : null,
          postPhone: post ? post.phone : "",
          shiftId: sh ? sh.id : null,
          leaderId: leader ? leader.id : null,
          deputyIds: [],
          memberIds: []
        };
      } else {
        this.groupDlgTitle = "新增值班小组";
        this.groupEditId = null;
        this.groupForm = {
          groupName: "",
          postId: null,
          postPhone: "",
          shiftId: null,
          leaderId: null,
          deputyIds: [],
          memberIds: []
        };
      }
      this.groupDlg = true;
      this.$nextTick(
        () => this.$refs.groupFormRef && this.$refs.groupFormRef.clearValidate()
      );
    },
    saveGroup() {
      this.$refs.groupFormRef.validate(valid => {
        if (!valid) return;
        const post = MOCK_DUTY_POSTS.find(p => p.id === this.groupForm.postId);
        const sh = MOCK_SHIFTS.find(s => s.id === this.groupForm.shiftId);
        const leader = MOCK_PERSONS.find(p => p.id === this.groupForm.leaderId);
        const payload = {
          groupName: this.groupForm.groupName,
          postName: post ? post.postName : "",
          shiftName: sh ? sh.shiftName : "",
          leaderName: leader ? leader.personName : "",
          memberCount: this.groupMemberCount
        };
        if (this.groupEditId) {
          const g = MOCK_DUTY_GROUPS.find(x => x.id === this.groupEditId);
          if (g) Object.assign(g, payload);
        } else {
          MOCK_DUTY_GROUPS.push({ id: Date.now(), ...payload });
        }
        this.groupDlg = false;
        this.loadGroups();
        this.$message.success("已保存（Mock）");
      });
    },
    deleteGroup(row) {
      const i = MOCK_DUTY_GROUPS.findIndex(g => g.id === row.id);
      if (i > -1) MOCK_DUTY_GROUPS.splice(i, 1);
      this.loadGroups();
    },
    openShiftEdit(row) {
      if (row) {
        this.shiftDlgTitle = "编辑班次";
        this.shiftEditId = row.id;
        this.shiftForm = {
          shiftName: row.shiftName,
          shiftType: row.shiftType,
          startTime: row.startTime || "",
          endTime: row.endTime || ""
        };
      } else {
        this.shiftDlgTitle = "添加班次";
        this.shiftEditId = null;
        this.shiftForm = {
          shiftName: "",
          shiftType: "工作日",
          startTime: "",
          endTime: ""
        };
      }
      this.shiftDlg = true;
      this.$nextTick(
        () => this.$refs.shiftFormRef && this.$refs.shiftFormRef.clearValidate()
      );
    },
    saveShift() {
      if (!this.shiftForm.startTime || !this.shiftForm.endTime) {
        this.$message.warning("请选择排班时段");
        return;
      }
      this.$refs.shiftFormRef.validate(valid => {
        if (!valid) return;
        const timeRange = `${this.shiftForm.startTime}-${this.shiftForm.endTime}`;
        const payload = {
          shiftName: this.shiftForm.shiftName,
          shiftType: this.shiftForm.shiftType,
          startTime: this.shiftForm.startTime,
          endTime: this.shiftForm.endTime,
          timeRange
        };
        if (this.shiftEditId) {
          const s = MOCK_SHIFTS.find(x => x.id === this.shiftEditId);
          if (s) Object.assign(s, payload);
        } else {
          MOCK_SHIFTS.push({ id: Date.now(), ...payload });
        }
        this.shiftDlg = false;
        this.loadShifts();
        this.shifts = MOCK_SHIFTS;
        this.$message.success("已保存（Mock）");
      });
    },
    deleteShift(row) {
      const i = MOCK_SHIFTS.findIndex(s => s.id === row.id);
      if (i > -1) MOCK_SHIFTS.splice(i, 1);
      this.shifts = MOCK_SHIFTS;
      this.loadShifts();
    }
  }
};
</script>

<style lang="scss" scoped>
.emergency-duty-page {
  ::v-deep .page-card__content {
    padding: 20px;
  }
}

.emergency-duty-tabs {
  ::v-deep .el-tabs__content {
    padding-top: 12px;
  }
}

.schedule-toolbar {
  margin-bottom: 12px;
}

.tab-toolbar {
  margin-bottom: 12px;
}
</style>
