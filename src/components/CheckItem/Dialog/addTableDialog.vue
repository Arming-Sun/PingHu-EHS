<template>
  <space-dialog :title="title" :visible.sync="dialogVisible" width="600px">
    <el-form
      ref="dialogForm"
      :model="dialogForm"
      :rules="rules"
      label-position="top"
      label-width="70px"
    >
      <el-form-item label="所属项目" prop="projectCode">
        <el-select
          v-model="dialogForm.projectCode"
          style="width: 100%"
          class="select"
          disabled
          placeholder="请选择所属项目"
        >
          <el-option
            v-for="item in projectList"
            :key="item.code"
            :label="item.name"
            :value="item.code"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item
        v-if="this.inspectionType == 'device'"
        label="设备系统"
        prop="belongSystemCode"
      >
        <el-select
          v-model="dialogForm.belongSystemCode"
          style="width: 100%"
          class="select"
          :disabled="isDisabled"
          placeholder="请选择设备系统"
          @change="changeDevice"
        >
          <el-option
            v-for="item in deviceOpList"
            :key="item.key"
            :label="item.label"
            :value="item.key"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item
        v-if="this.inspectionType == 'device'"
        label="产品品类"
        prop="productCategoryId"
      >
        <el-select
          v-model="dialogForm.productCategoryId"
          :disabled="isDisabled1"
          style="width: 100%"
          class="select"
          placeholder="请选择产品品类"
        >
          <el-option
            v-for="item in productOp"
            :key="item.key"
            :label="item.label"
            :value="item.key"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item v-else label="空间类型" prop="roomTypeId">
        <el-select
          v-model="dialogForm.roomTypeId"
          :disabled="isDisabled2"
          style="width: 100%"
          class="select"
          placeholder="请选择空间类型"
        >
          <el-option
            v-for="item in roomList"
            :key="item.id"
            :label="item.label"
            :value="item.id"
            :value-key="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="新增类型" prop="contentType">
        <el-select
          v-model="dialogForm.contentType"
          style="width: 100%"
          class="select"
          placeholder="请选择"
          @change="changeSelect"
        >
          <el-option
            v-for="item in typeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="检查项" prop="checkContent">
        <el-input
          v-model="dialogForm.checkContent"
          :type="checkContentConfig.type"
          :maxlength="checkContentConfig.maxlength"
          :placeholder="checkContentConfig.placeholder"
          :rows="checkContentConfig.row"
        ></el-input>
        <span class="maxlength"
          >{{ checkContentConfig.length }}/{{
            checkContentConfig.maxlength
          }}</span
        >
      </el-form-item>

      <el-form-item
        v-if="dialogForm.contentType == 0"
        label="选择项"
        prop="selectItems"
      >
        <el-row>
          <el-col :span="11">
            <el-input
              v-model="dialogForm.selectItems"
              maxlength="5"
              @change="changeSelectI"
            ></el-input>
          </el-col>
          <el-col :span="4" style="text-align: right"
            ><p style="padding-right: 15px; font-size:12px">正常值</p></el-col
          >
          <el-col :span="9">
            <el-select
              v-model="dialogForm.selectNormalItem"
              class="select"
              placeholder="请选择"
            >
              <el-option
                v-for="item in normalOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-col>
        </el-row>
      </el-form-item>

      <el-form-item
        v-if="dialogForm.contentType == 1"
        label="上下限设置"
        prop="numberTopValue"
      >
        <el-row>
          <el-col :span="2" style="font-size:12px">上限</el-col>
          <el-col :span="9">
            <el-input
              v-model="dialogForm.numberTopValue"
              oninput="value=value.replace(/[^\d]/g,'')"
            ></el-input>
          </el-col>
          <el-col :span="4" style="text-align: right"
            ><p style="padding-right: 15px; font-size:12px">下限</p></el-col
          >
          <el-col :span="9">
            <el-input
              v-model="dialogForm.numberBottomValue"
              oninput="value=value.replace(/[^\d]/g,'')"
            ></el-input>
          </el-col>
        </el-row>
      </el-form-item>

      <el-form-item label="是否必填" prop="required">
        <el-select
          v-model="dialogForm.required"
          style="width: 100%"
          class="select"
          placeholder="请选择"
        >
          <el-option label="是" :value="true"></el-option>
          <el-option label="否" :value="false"></el-option>
        </el-select>
      </el-form-item>
    </el-form>
    <template slot="footer">
      <el-button type="primary" @click="save('dialogForm')">保存</el-button>
      <el-button @click="dialogVisible = false">取消</el-button>
    </template>
  </space-dialog>
</template>

<script>
import apiTree from "@/api/maintainManager";
import apiRoom from "@/api/computerRoom";
export default {
  data() {
    return {
      inspectionType: {},
      normalOptions: [
        { label: "正常", value: "正常", id: 0 }, //判断
        { label: "异常", value: "异常", id: 1 } //判断
      ],
      typeOptions: [
        { label: "判断", value: 0 }, //判断
        { label: "数值", value: 1 },
        { label: "文字", value: 2 },
        { label: "拍图", value: 3 }
        // { label: '附近', value: 4 }
      ],
      dialogVisible: false,
      title: "新增检查项",
      dialogForm: {},
      rules: {
        projectCode: [
          {
            required: true,
            message: "请选择所属项目",
            trigger: ["blur", "change"]
          }
        ],
        belongSystemCode: [
          {
            required: true,
            message: "请选择设备系统",
            trigger: ["blur", "change"]
          }
        ],
        productCategoryId: [
          {
            required: true,
            message: "请选择产品品类",
            trigger: ["blur", "change"]
          }
        ],
        roomTypeId: [
          {
            required: true,
            message: "请选择空间类型",
            trigger: ["blur", "change"]
          }
        ],
        contentType: [
          { required: true, message: "请输入类型", trigger: ["blur", "change"] }
        ],
        checkContent: [
          {
            required: true,
            message: "请输入检查项",
            trigger: ["blur", "change"]
          }
        ],
        numberBottomValue: [
          { required: true, message: "请输入下限", trigger: ["blur", "change"] }
        ],
        numberTopValue: [
          { required: true, message: "请输入上限", trigger: ["blur", "change"] }
        ],
        selectItems: [
          {
            required: true,
            message: "请输入选择项",
            trigger: ["blur", "change"]
          }
        ],
        selectNormalItem: [
          {
            required: true,
            message: "请输入正常值",
            trigger: ["blur", "change"]
          }
        ],
        required: [
          { required: true, message: "请输入必填", trigger: ["blur", "change"] }
        ]
      },
      checkContentConfig: {
        type: "textarea",
        row: 2,
        placeholder: "此处填写需判断的内容",
        maxlength: 100,
        length: 0
      },
      productOp: [],
      deviceOpList: [],
      projectList: [],
      roomList: [],
      isDisabled: true,
      isDisabled1: true,
      isDisabled2: true,
      info: {}
    };
  },
  watch: {
    "dialogForm.checkContent": {
      handler(val) {
        if (val) {
          this.checkContentConfig.length = val.length;
        }
      },
      deep: true
    }
  },
  methods: {
    // 数据检查
    changeSelectI(val) {
      console.log(val);
      // 限制
      const status = /^[^/]+\/[^/]+(\/[^/]+)*$/.test(val);
      if (!status) {
        this.$message({
          type: "error",
          message: "模板比如：正常/异常 or 大/小等类型 ，五个字符之内"
        });
        this.dialogForm.selectItems = "";
      } else {
        const list = val.split("/");
        this.normalOptions = [];
        this.normalOptions = list.map((item, index) => {
          return {
            label: item,
            value: item,
            id: index
          };
        });
        console.log(this.normalOptions);
      }
    },
    getTreeData() {
      apiTree.getTreeData().then(res => {
        let treeList = res.data || [];
        treeList.map(item => {
          if (item.key == this.dialogForm.projectCode) {
            this.deviceOpList = item.children;
          }
        });
        this.productOp = [];
        this.changeDevice(this.dialogForm.belongSystemCode);
        if (this.dialogForm.productCategoryId == "") {
          this.isDisabled1 = false;
        }
      });
    },
    // 所属项目
    getProject() {
      this.projectList = this.$store.state.user.projectList;
    },
    changeDevice(key) {
      this.deviceOpList.forEach(item => {
        if (item.key == key) {
          this.productOp = item.children;
        }
      });
      let length = 0;
      this.productOp.forEach(item => {
        if (item.key == this.dialogForm.productCategoryId) {
          length += 1;
        }
      });
      if (length < 1) {
        this.dialogForm.productCategoryId = "";
      }
    },
    // 获取空间列表
    getRoomList() {
      apiRoom
        .getComputerRoomType({
          curPage: 0,
          order: "",
          pageSize: 100,
          projectCode: this.info.projectCode,
          sidx: ""
        })
        .then(res => {
          let roomList = res.data || "";
          roomList.map(item => {
            item.key = item.typeCode;
            item.label = item.typeName;
          });
          this.roomList = [...res.data];
        });
    },
    // 修改类型时取消必填
    changeSelect() {
      let val = this.dialogForm.contentType;
      this.dialogForm.selectItems = "";
      this.dialogForm.selectNormalItem = "";
      this.dialogForm.numberBottomValue = "";
      this.dialogForm.numberTopValue = "";
      console.log(val);
      if (val === 0) {
        this.checkContentConfig = {
          type: "textarea",
          row: 2,
          placeholder: "此处填写需判断的内容",
          maxlength: 100,
          length: this.checkContentConfig.length || 0
        };
        this.rules.selectItems[0].required = true;
        this.rules.selectNormalItem[0].required = true;
        this.rules.numberTopValue[0].required = false;
        this.rules.numberBottomValue[0].required = false;
        this.dialogForm.selectItems = "正常/异常";
        this.dialogForm.selectNormalItem = "正常";
      } else if (val === 1) {
        this.checkContentConfig = {
          type: "textarea",
          row: 2,
          placeholder: "此处填写需输入数值的描述",
          maxlength: 100,
          length: this.checkContentConfig.length || 0
        };
        this.rules.selectItems[0].required = false;
        this.rules.selectNormalItem[0].required = false;
        this.rules.numberTopValue[0].required = true;
        this.rules.numberBottomValue[0].required = true;
      } else if (val === 2) {
        this.checkContentConfig = {
          type: "input",
          row: 1,
          placeholder: "请简单说明需什么内容",
          maxlength: 20,
          length: this.checkContentConfig.length || 0
        };
        this.rules.selectItems[0].required = false;
        this.rules.selectNormalItem[0].required = false;
        this.rules.numberTopValue[0].required = false;
        this.rules.numberBottomValue[0].required = false;
      } else if (val === 3) {
        this.checkContentConfig = {
          type: "input",
          row: 2,
          placeholder: "请简单说明需拍什么照片",
          maxlength: 10,
          length: this.checkContentConfig.length || 0
        };
        this.rules.selectItems[0].required = false;
        this.rules.selectNormalItem[0].required = false;
        this.rules.numberTopValue[0].required = false;
        this.rules.numberBottomValue[0].required = false;
      }
    },
    openDialog(info, type, val) {
      this.dialogVisible = true;
      this.inspectionType = type;
      this.info = info;
      console.log(this.info);
      this.getProject();
      if (type == "room") {
        this.getRoomList();
        this.rules.belongSystemCode[0].required = false;
        this.rules.productCategoryId[0].required = false;
        this.rules.roomTypeId[0].required = true;
      } else {
        this.getTreeData();
        this.rules.belongSystemCode[0].required = true;
        this.rules.productCategoryId[0].required = true;
        this.rules.roomTypeId[0].required = false;
      }

      if (val) {
        this.title = "编辑检查项";
        this.dialogForm = val;
        this.isDisabled = true;
        this.isDisabled1 = true;
        this.isDisabled2 = true;
      } else {
        this.title = "新增检查项";
        this.checkContentConfig.length = 0;
        this.dialogForm = {
          contentType: 0,
          selectItems: "正常/异常",
          selectNormalItem: "正常",
          required: true,
          checkContent: "",
          projectCode: info.projectCode,
          belongSystemCode: info.belongSystemCode,
          productCategoryId: info.productCategoryId,
          roomTypeId: info.roomTypeId,
          numberTopValue: "",
          numberBottomValue: ""
        };
        if (this.dialogForm.belongSystemCode == "" && val == undefined) {
          this.isDisabled = false;
        } else {
          this.isDisabled = true;
        }
        if (this.dialogForm.productCategoryId == "" && val == undefined) {
          this.isDisabled1 = false;
        } else {
          this.isDisabled1 = true;
        }
        if (this.dialogForm.roomTypeId == "" && val == undefined) {
          this.isDisabled2 = false;
        } else {
          this.isDisabled2 = true;
        }
      }
      this.$nextTick(() => {
        this.$refs.dialogForm.clearValidate();
      });
    },
    closeDialog() {
      this.dialogVisible = false;
    },
    //保存
    save(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          if (this.dialogForm.contentType == 1) {
            if (
              parseInt(this.dialogForm.numberTopValue) <
              parseInt(this.dialogForm.numberBottomValue)
            ) {
              this.$message({
                duration: 1200,
                message: "下限不得大于上限",
                type: "error"
              });
              return;
            }
          }
          this.$emit("submit", this.dialogForm);
        }
        console.log("error submit!!");
        return false;
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.el-form-item {
  margin-bottom: 10px;
  position: relative;
  .el-textarea {
    margin: 5px 0;
  }
}
.el-form-item::v-deep .el-form-item__label {
  line-height: 20px !important;
  padding: 0;
}
.maxlength {
  position: absolute;
  right: 15px;
  bottom: 9px;
  line-height: 20px;
  font-size: 12px;
}
</style>
