<template>
  <page-card
    :title="$route.meta.title"
    border
    class="emergency-event-list-page"
  >
    <template #header>
      <el-button type="primary" icon="el-icon-plus" @click="openCreate">
        发起应急事件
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
          v-model="searchForm.eventCode"
          placeholder="事件编号"
          clearable
          class="search-item"
          style="width: 160px"
          @keyup.enter.native="handleSearch"
        />
        <el-select
          v-model="searchForm.eventType"
          placeholder="事件类型"
          clearable
          class="search-item"
          style="width: 140px"
        >
          <el-option
            v-for="t in eventTypeOptions"
            :key="t.value"
            :label="t.label"
            :value="t.value"
          />
        </el-select>
        <el-select
          v-model="searchForm.eventStatus"
          placeholder="事件状态"
          clearable
          class="search-item"
          style="width: 120px"
        >
          <el-option
            v-for="s in statusOptions"
            :key="s.value"
            :label="s.label"
            :value="s.value"
          />
        </el-select>
        <el-select
          v-model="searchForm.eventLevel"
          placeholder="事件等级"
          clearable
          class="search-item"
          style="width: 120px"
        >
          <el-option
            v-for="l in levelOptions"
            :key="l.value"
            :label="l.label"
            :value="l.value"
          />
        </el-select>
        <el-date-picker
          v-model="dateRange"
          type="datetimerange"
          range-separator="至"
          start-placeholder="事发开始"
          end-placeholder="事发结束"
          value-format="yyyy-MM-dd HH:mm:ss"
          class="search-item"
          style="width: 340px"
          @change="handleDateChange"
        />
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="140" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleDetail(scope.row)">
              详情
            </el-button>
            <el-button type="text" @click="handleDelete(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <space-dialog
      :visible.sync="createVisible"
      title="发起应急事件"
      width="720px"
      @cancel="closeCreate"
    >
      <el-form
        ref="createForm"
        :model="createForm"
        :rules="createRules"
        label-width="110px"
        size="small"
      >
        <el-form-item label="事件名称" prop="eventName">
          <el-input
            v-model="createForm.eventName"
            maxlength="100"
            show-word-limit
            placeholder="请输入事件名称"
          />
        </el-form-item>
        <el-form-item label="事件类型" prop="eventType">
          <el-select
            v-model="createForm.eventType"
            placeholder="请选择"
            filterable
            style="width:100%"
          >
            <el-option
              v-for="t in eventTypeOptions"
              :key="t.value"
              :label="t.label"
              :value="t.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="事发时间" prop="eventTime">
          <el-date-picker
            v-model="createForm.eventTime"
            type="datetime"
            placeholder="选择事发时间"
            value-format="yyyy-MM-dd HH:mm:ss"
            style="width:100%"
          />
        </el-form-item>
        <el-form-item label="事发位置" prop="longitude">
          <div class="coord-row">
            <el-input
              v-model="createForm.longitude"
              placeholder="经度"
              style="width:45%"
            />
            <el-input
              v-model="createForm.latitude"
              placeholder="纬度"
              style="width:45%"
            />
          </div>
          <gis-map-picker
            :lng="createForm.longitude"
            :lat="createForm.latitude"
            @change="onMapChange"
          />
        </el-form-item>
        <el-form-item label="位置说明" prop="locationDesc">
          <el-input
            v-model="createForm.locationDesc"
            placeholder="街道、建筑等"
          />
        </el-form-item>
        <el-form-item label="事件描述" prop="eventDescription">
          <el-input
            v-model="createForm.eventDescription"
            type="textarea"
            :rows="4"
            maxlength="2000"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="事件等级" prop="eventLevel">
          <el-select
            v-model="createForm.eventLevel"
            placeholder="请选择"
            style="width:100%"
          >
            <el-option
              v-for="l in levelOptions"
              :key="l.value"
              :label="l.label"
              :value="l.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="报事人">
          <el-input :value="createForm.reporter" disabled />
        </el-form-item>
        <el-form-item label="报事时间">
          <el-input :value="createForm.reportTime" disabled />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="closeCreate">取消</el-button>
        <el-button
          type="primary"
          :loading="submitLoading"
          @click="submitCreate"
        >
          提交
        </el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import GisMapPicker from "../components/gis-map-picker.vue";
import {
  EVENT_TYPES,
  EVENT_LEVEL_OPTIONS,
  EVENT_STATUS_OPTIONS,
  MOCK_EVENTS,
  genEventCode
} from "../mock/emergency-mock";

export default {
  name: "EmergencyEventList",
  components: { GisMapPicker },
  data() {
    return {
      tableLoading: false,
      tableData: [],
      dateRange: [],
      searchForm: {
        eventCode: "",
        eventType: "",
        eventStatus: "",
        eventLevel: "",
        eventTimeStart: "",
        eventTimeEnd: ""
      },
      searchProps: {
        resetBtn: true,
        queryBtn: true,
        addBtn: false,
        filterBtn: true,
        handleReset: this.handleReset,
        handleQuery: this.handleSearch
      },
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      },
      eventTypeOptions: EVENT_TYPES.map(t => ({
        label: t.label,
        value: t.label
      })),
      statusOptions: EVENT_STATUS_OPTIONS,
      levelOptions: EVENT_LEVEL_OPTIONS,
      createVisible: false,
      submitLoading: false,
      createForm: {
        eventName: "",
        eventType: "",
        eventTime: "",
        longitude: "",
        latitude: "",
        locationDesc: "",
        eventDescription: "",
        eventLevel: "",
        reporter: "管理员",
        reportTime: ""
      },
      createRules: {
        eventName: [
          { required: true, message: "请输入事件名称", trigger: "blur" }
        ],
        eventType: [
          { required: true, message: "请选择事件类型", trigger: "change" }
        ],
        eventTime: [
          { required: true, message: "请选择事发时间", trigger: "change" }
        ],
        eventDescription: [
          { required: true, message: "请输入事件描述", trigger: "blur" }
        ],
        eventLevel: [
          { required: true, message: "请选择事件等级", trigger: "change" }
        ]
      }
    };
  },
  computed: {
    tableProps() {
      return [
        { prop: "eventCode", label: "应急事件编号", attrs: { minWidth: 160 } },
        { prop: "eventType", label: "应急事件类型", attrs: { minWidth: 120 } },
        {
          prop: "eventDescription",
          label: "事件描述",
          attrs: { minWidth: 160 }
        },
        { prop: "eventTime", label: "事发时间", attrs: { minWidth: 155 } },
        {
          prop: "eventLocationStr",
          label: "事发位置",
          attrs: { minWidth: 140 }
        },
        { prop: "locationDesc", label: "位置说明", attrs: { minWidth: 120 } },
        { prop: "reportTime", label: "报事时间", attrs: { minWidth: 155 } },
        { prop: "reporter", label: "报事人", attrs: { minWidth: 90 } },
        { prop: "eventLevel", label: "事件等级", attrs: { minWidth: 90 } },
        { prop: "eventStatus", label: "事件状态", attrs: { minWidth: 90 } },
        { prop: "alarmTime", label: "消警时间", attrs: { minWidth: 140 } },
        { prop: "closeTime", label: "关闭时间", attrs: { minWidth: 140 } }
      ];
    }
  },
  mounted() {
    this.syncTableFromMock();
  },
  methods: {
    /**
     * 同步表格数据并补充展示字段
     */
    syncTableFromMock() {
      this.tableData = JSON.parse(JSON.stringify(MOCK_EVENTS)).map(r => ({
        ...r,
        eventLocationStr:
          r.longitude != null && r.latitude != null
            ? `${r.longitude}, ${r.latitude}`
            : "-"
      }));
      this.pageProps.total = this.tableData.length;
    },
    /**
     * 地图选址回调
     */
    onMapChange({ lng, lat }) {
      this.createForm.longitude = String(lng);
      this.createForm.latitude = String(lat);
    },
    /**
     * 日期范围变化
     */
    handleDateChange(val) {
      this.searchForm.eventTimeStart = val && val[0] ? val[0] : "";
      this.searchForm.eventTimeEnd = val && val[1] ? val[1] : "";
    },
    /**
     * 查询（Mock 过滤）
     */
    handleSearch() {
      this.tableLoading = true;
      setTimeout(() => {
        let list = JSON.parse(JSON.stringify(MOCK_EVENTS));
        const {
          eventCode,
          eventType,
          eventStatus,
          eventLevel
        } = this.searchForm;
        if (eventCode) {
          list = list.filter(r => r.eventCode.includes(eventCode.trim()));
        }
        if (eventType) list = list.filter(r => r.eventType === eventType);
        if (eventStatus) list = list.filter(r => r.eventStatus === eventStatus);
        if (eventLevel) list = list.filter(r => r.eventLevel === eventLevel);
        if (this.searchForm.eventTimeStart && this.searchForm.eventTimeEnd) {
          list = list.filter(
            r =>
              r.eventTime >= this.searchForm.eventTimeStart &&
              r.eventTime <= this.searchForm.eventTimeEnd
          );
        }
        this.tableData = list.map(r => ({
          ...r,
          eventLocationStr:
            r.longitude != null && r.latitude != null
              ? `${r.longitude}, ${r.latitude}`
              : "-"
        }));
        this.pageProps.total = list.length;
        this.tableLoading = false;
      }, 200);
    },
    /**
     * 重置查询
     */
    handleReset() {
      this.searchForm = {
        eventCode: "",
        eventType: "",
        eventStatus: "",
        eventLevel: "",
        eventTimeStart: "",
        eventTimeEnd: ""
      };
      this.dateRange = [];
      this.searchForm.eventTimeStart = "";
      this.searchForm.eventTimeEnd = "";
      this.handleSearch();
    },
    /**
     * 打开发起事件弹窗
     */
    openCreate() {
      const d = new Date();
      const pad = n => String(n).padStart(2, "0");
      const now = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
        d.getDate()
      )} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
      this.createForm = {
        eventName: "",
        eventType: "",
        eventTime: now,
        longitude: "",
        latitude: "",
        locationDesc: "",
        eventDescription: "",
        eventLevel: "",
        reporter: "管理员",
        reportTime: now
      };
      this.createVisible = true;
      this.$nextTick(
        () => this.$refs.createForm && this.$refs.createForm.clearValidate()
      );
    },
    /**
     * 关闭发起弹窗
     */
    closeCreate() {
      this.createVisible = false;
    },
    /**
     * 提交发起事件
     */
    submitCreate() {
      if (!this.createForm.longitude || !this.createForm.latitude) {
        this.$message.warning("请在地图上点选事发位置");
        return;
      }
      this.$refs.createForm.validate(valid => {
        if (!valid) return;
        this.submitLoading = true;
        setTimeout(() => {
          const row = {
            id: Date.now(),
            eventCode: genEventCode(),
            eventName: this.createForm.eventName,
            eventType: this.createForm.eventType,
            eventDescription: this.createForm.eventDescription,
            eventTime: this.createForm.eventTime,
            longitude: parseFloat(this.createForm.longitude),
            latitude: parseFloat(this.createForm.latitude),
            locationDesc: this.createForm.locationDesc || "",
            reportTime: this.createForm.reportTime,
            reporter: this.createForm.reporter,
            eventLevel: this.createForm.eventLevel,
            eventStatus: "待处理",
            alarmTime: "",
            closeTime: ""
          };
          MOCK_EVENTS.unshift(row);
          this.syncTableFromMock();
          this.submitLoading = false;
          this.createVisible = false;
          this.$message.success("事件已登记（Mock）");
        }, 300);
      });
    },
    /**
     * 详情（新标签打开无侧栏详情页）
     */
    handleDetail(row) {
      const url = this.$router.resolve({
        name: "EmergencyEventDetailStandalone",
        params: { id: String(row.id) }
      }).href;
      window.open(url, "_blank");
    },
    /**
     * 删除事件
     */
    handleDelete(row) {
      this.$confirm(`确认删除事件「${row.eventCode}」吗？`, "提示", {
        type: "warning"
      })
        .then(() => {
          const idx = MOCK_EVENTS.findIndex(e => e.id === row.id);
          if (idx > -1) MOCK_EVENTS.splice(idx, 1);
          this.syncTableFromMock();
          this.$message.success("已删除");
        })
        .catch(() => {});
    }
  }
};
</script>

<style lang="scss" scoped>
.emergency-event-list-page {
  ::v-deep .page-card__content {
    padding: 20px;
  }
}

.search-item {
  margin-right: 10px;
  margin-bottom: 8px;
}

.coord-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}
</style>
