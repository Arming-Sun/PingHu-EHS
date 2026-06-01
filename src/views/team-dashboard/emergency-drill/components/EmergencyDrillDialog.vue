<template>
  <space-dialog
    :title="rowData ? '编辑应急演练' : '新增应急演练'"
    :visible.sync="dialogVisible"
    width="800px"
    :close-on-click-modal="false"
    :before-close="handleClose"
  >
    <el-form
      ref="form"
      :model="form"
      :rules="rules"
      label-width="120px"
      size="small"
    >
      <el-form-item label="演练编号" prop="drillNo">
        <el-input
          v-model="form.drillNo"
          placeholder="请输入演练编号"
          maxlength="20"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="演练部门" prop="teamId">
        <el-select
          v-model="form.teamId"
          placeholder="请选择部门"
          style="width: 100%"
        >
          <el-option
            v-for="item in teamOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="演练时间" prop="drillTime">
        <el-date-picker
          v-model="form.drillTime"
          type="datetime"
          placeholder="请选择演练时间"
          value-format="yyyy-MM-dd HH:mm:ss"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="地点" prop="location">
        <el-input
          v-model="form.location"
          placeholder="请输入演练地点"
          maxlength="100"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="演练名称" prop="drillName">
        <el-input
          v-model="form.drillName"
          placeholder="请输入演练名称"
          maxlength="50"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="演练内容" prop="drillContent">
        <el-input
          v-model="form.drillContent"
          type="textarea"
          :rows="3"
          placeholder="请输入演练内容"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="参加人员" prop="participants">
        <space-select-person
          v-model="form.participants"
          :multiple="true"
          placeholder="请选择参加人员"
        >
        </space-select-person>
      </el-form-item>
      <el-form-item label="演练情况" prop="drillSituation">
        <el-input
          v-model="form.drillSituation"
          type="textarea"
          :rows="3"
          placeholder="请输入演练情况"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="应急评价" prop="evaluation">
        <el-input
          v-model="form.evaluation"
          type="textarea"
          :rows="3"
          placeholder="请输入应急评价"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="应急预案评审" prop="planReview">
        <el-input
          v-model="form.planReview"
          type="textarea"
          :rows="3"
          placeholder="请输入应急预案评审意见"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="评审人签字" prop="reviewer">
        <el-input
          v-model="form.reviewer"
          placeholder="请输入评审人姓名"
          maxlength="20"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="备注" prop="remarks">
        <el-input
          v-model="form.remarks"
          type="textarea"
          :rows="2"
          placeholder="请输入备注信息"
          maxlength="200"
          show-word-limit
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="handleCancel">取 消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit"
        >确 定</el-button
      >
    </template>
  </space-dialog>
</template>

<script>
export default {
  name: "EmergencyDrillDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    rowData: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      dialogVisible: false,
      loading: false,
      // 班组选项
      teamOptions: [
        { value: "1", label: "生产一班" },
        { value: "2", label: "生产二班" },
        { value: "3", label: "生产三班" },
        { value: "4", label: "生产四班" },
        { value: "5", label: "维修班" },
        { value: "6", label: "安全班" }
      ],
      form: {
        drillNo: "",
        teamId: "",
        drillTime: "",
        location: "",
        drillName: "",
        drillContent: "",
        participants: [],
        drillSituation: "",
        evaluation: "",
        planReview: "",
        reviewer: "",
        remarks: ""
      },
      rules: {
        drillNo: [
          { required: true, message: "请输入演练编号", trigger: "blur" },
          {
            pattern: /^[A-Za-z0-9-]+$/,
            message: "演练编号只能包含字母、数字和横杠",
            trigger: "blur"
          }
        ],
        teamId: [
          { required: true, message: "请选择演练部门", trigger: "change" }
        ],
        drillTime: [
          { required: true, message: "请选择演练时间", trigger: "change" }
        ],
        location: [
          { required: true, message: "请输入演练地点", trigger: "blur" }
        ],
        drillName: [
          { required: true, message: "请输入演练名称", trigger: "blur" }
        ],
        drillContent: [
          { required: true, message: "请输入演练内容", trigger: "blur" }
        ],
        participants: [
          { required: true, message: "请选择参加人员", trigger: "change" }
        ],
        drillSituation: [
          { required: true, message: "请输入演练情况", trigger: "blur" }
        ],
        evaluation: [
          { required: true, message: "请输入应急评价", trigger: "blur" }
        ],
        planReview: [
          { required: true, message: "请输入应急预案评审意见", trigger: "blur" }
        ],
        reviewer: [
          { required: true, message: "请输入评审人姓名", trigger: "blur" }
        ]
      }
    };
  },
  watch: {
    visible: {
      handler(val) {
        this.dialogVisible = val;
        if (val) {
          this.$nextTick(() => {
            this.$refs.form && this.$refs.form.clearValidate();
          });
        }
      },
      immediate: true
    },
    rowData: {
      handler(val) {
        if (val) {
          this.form = { ...val };
        } else {
          this.resetForm();
        }
      },
      immediate: true
    }
  },
  methods: {
    resetForm() {
      this.form = {
        drillNo: "",
        teamId: "",
        drillTime: "",
        location: "",
        drillName: "",
        drillContent: "",
        participants: [],
        drillSituation: "",
        evaluation: "",
        planReview: "",
        reviewer: "",
        remarks: ""
      };
      this.$nextTick(() => {
        this.$refs.form && this.$refs.form.clearValidate();
      });
    },
    handleCancel() {
      this.$confirm("确认关闭？未保存的数据将会丢失", "提示", {
        type: "warning"
      })
        .then(() => {
          this.handleClose();
        })
        .catch(() => {});
    },
    handleClose() {
      this.resetForm();
      this.$emit("update:visible", false);
    },
    async handleSubmit() {
      try {
        await this.$refs.form.validate();
        this.loading = true;

        // 模拟提交操作
        await new Promise(resolve => setTimeout(resolve, 500));

        // 构造提交的数据
        const submitData = {
          ...this.form,
          id: this.rowData?.id || Date.now()
        };

        this.$message.success(this.rowData ? "编辑成功" : "新增成功");
        this.$emit("success", submitData);
        this.handleClose();
      } catch (error) {
        console.error("表单校验失败:", error);
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>
