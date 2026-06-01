# SpaceExcelUpload组件

引入方式

```plaintext
// 全局组件
import { SpaceExcelUpload } from "space-excel-upload";
```
```plaintext
<space-excel-upload
  v-model="baseInfo.excelName"
  :action="uploadUrl"
  template-name="设备保养项标准"
  :down-template="downloadTemplate"
  :data="baseInfo"
  @upload-success="uploadSuccess"
></space-excel-upload>
```

示例：

```plaintext
<template>
  <space-dialog :title="dialog.title" :visible.sync="dialog.visible">
    <el-form ref="baseInfo" :model="baseInfo" class="space-form" :rules="rules">
      <el-form-item label="所属项目" prop="name">
        <el-input v-model="ruleForm.name"></el-input>
      </el-form-item>
      <template>
        <el-form-item prop="excel">
          <template #label>
            <div class="upload-label">
              文件上传
              <i>*</i>
              <span>请按照模版格式上传后缀为.xlsx的Excel文件</span>
            </div>
          </template>
          <space-excel-upload
            ref="importExcel"
            v-model="baseInfo.excelName"
            :action="uploadUrl"
            template-name="设备保养项标准"
            :down-template="downloadTemplate"
            :data="baseInfo"
            @upload-success="uploadSuccess"
          ></space-excel-upload>
        </el-form-item>
      </template>
    </el-form>
    <template #footer>
      <el-button type="primary" :loading="loading" @click="submit"
        >确 认</el-button
      >
      <el-button @click="handClose">取 消</el-button>
    </template>
  </space-dialog>
</template>

<script>
import { SpaceExcelUpload } from "space-excel-upload";

export default {
  components: { ImportExcel },
  data() {
    return {
      dialog: {
        visible: false,
        title: "导入",
      },
      baseInfo: {
        name: "",
        excelName: "",
      },
      uploadUrl: `/estate/inspection/deviceMaintemnacelCycleMgt/doloadExceptionExcel`,
      rules: {
        name: [{ required: true, message: "请输入所属项目", trigger: "blur" }],
        excelName: [
          { required: true, message: "请上传导入文件", trigger: "change" },
        ],
      },
    };
  },
  methods: {
    downloadTemplate() {
      downFile(url, "模版文件.xlsx");
    },
    submit() {
      this.$refs.baseInfo.validate((valid) => {
        if (valid) {
          this.$refs.importExcel.upload();
        }
      });
    },
    uploadSuccess() {
      this.dialog.visible = false;
    },
  },
};
</script>
```

## 组件

**Attributes**

|  参数  |  说明  |  类型  |  可选值  |  默认值  |
| --- | --- | --- | --- | --- |
|  name  |  上传的文件字段名  |  String  |  ——  |  file  |
|  action  |  上传的地址  |  String  |  ——  |  ——  |
|  data  |  上传时附带的额外参数  |  Object  |  ——  |  ——  |
|  v-model  |  文件名，可以判断上传列表中是否已有文件  |  String  |  ——  |  ——  |
|  size  |  上传的 Excel 文件大小(有自带校验文件方法，所以只需要限制文件大小)  |  String  |  ——  |  10  |
|  before-upload  |  上传文件之前的钩子，会使 size 失效  |  Function(file)  |  ——  |  ——  |
|  template-url  |  模版文件的下载地址  |  String  |  ——  |  ——  |
|  template-name  |  必选参数，模版文件的名称  |  String  |  ——  |  ——  |
|  down-template  |  自定义模版下载方法，会使 template-url 失效  |  Function  |  ——  |  ——  |
|  on-success  |  文件上传成功时的钩子，会覆盖 upload-success 和 upload-fail 事件  |  Function  |  ——  |  ——  |

**Events** | 事件名称 | 说明 | 回调参数 | | ------------- | ---------- | -------------- | | upload-success | 专注于导入成功事件 | —— | | upload-fail | 专注于导入失败事件 | —— |