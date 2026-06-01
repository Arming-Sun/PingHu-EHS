<template>
  <page-card :title="$route.meta.title" border :go-back="goBack">
    <div class="safety-letter-sign">
      <!-- 基本信息表单 -->
      <el-form
        ref="form"
        :model="form"
        :rules="rules"
        label-width="120px"
        size="small"
        class="form-section"
      >
        <div class="section-title">基本信息</div>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="责任书编号" prop="code">
              <el-input v-model="form.code" placeholder="请输入责任书编号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名" prop="name">
              <el-input v-model="form.name" placeholder="请输入姓名" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="部门名称" prop="departmentName">
              <el-select
                v-model="form.departmentName"
                placeholder="请选择部门"
                style="width: 100%"
                @change="handleDepartmentChange"
              >
                <el-option
                  v-for="dept in departmentOptions"
                  :key="dept.value"
                  :label="dept.label"
                  :value="dept.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="部门领导" prop="departmentLeader">
              <el-input
                v-model="form.departmentLeader"
                placeholder="请输入部门领导姓名"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="岗位名称" prop="positionName">
              <el-select
                v-model="form.positionName"
                placeholder="请选择岗位"
                style="width: 100%"
                @change="handlePositionChange"
              >
                <el-option
                  v-for="pos in positionOptions[form.departmentName]"
                  :key="pos.value"
                  :label="pos.label"
                  :value="pos.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="岗位序号" prop="positionNo">
              <el-input
                v-model="form.positionNo"
                placeholder="请输入岗位序号"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="责任人" prop="responsible">
              <el-input
                v-model="form.responsible"
                placeholder="请输入责任人姓名"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="签署日期" prop="signDate">
              <el-date-picker
                v-model="form.signDate"
                type="date"
                placeholder="请选择签署日期"
                value-format="yyyy-MM-dd"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <!-- 责任书内容 -->
      <div class="content-section form-section">
        <div class="section-title">责任书内容</div>
        <el-form
          ref="contentForm"
          :model="form"
          label-width="120px"
          size="small"
        >
          <el-form-item label="责任内容" prop="content">
            <el-input
              v-model="form.content"
              type="textarea"
              :rows="8"
              placeholder="请输入责任内容"
              :readonly="true"
              class="content-textarea"
            />
          </el-form-item>
          <el-form-item label="工作要求" prop="requirements">
            <el-input
              v-model="form.requirements"
              type="textarea"
              :rows="6"
              placeholder="请输入工作要求"
              :readonly="true"
              class="content-textarea"
            />
          </el-form-item>
        </el-form>
      </div>

      <!-- 备注信息 -->
      <div class="remark-section form-section">
        <div class="section-title">备注信息</div>
        <el-form
          ref="remarkForm"
          :model="form"
          label-width="120px"
          size="small"
        >
          <el-form-item label="备注说明" prop="remark">
            <el-input
              v-model="form.remark"
              type="textarea"
              :rows="4"
              placeholder="请输入备注说明"
              :readonly="true"
              class="content-textarea"
            />
          </el-form-item>
          <el-form-item label="附件" prop="attachments">
            <space-comm-uploadfile
              v-model="form.attachments"
              :limit="5"
              :file-list="attachmentList"
              @change="handleAttachmentChange"
            >
              <el-button size="small" type="primary">点击上传</el-button>
              <div slot="tip" class="el-upload__tip">
                支持上传PDF、Word、Excel文件，单个文件不超过10MB
              </div>
            </space-comm-uploadfile>
          </el-form-item>
        </el-form>
      </div>

      <!-- 签名区域 -->
      <div class="sign-section">
        <div class="section-title">签名区域</div>
        <div class="canvas-wrapper">
          <canvas
            ref="signCanvas"
            :width="canvasWidth"
            :height="canvasHeight"
            @mousedown="startDrawing"
            @mousemove="draw"
            @mouseup="stopDrawing"
            @mouseleave="stopDrawing"
            @touchstart="handleTouchStart"
            @touchmove="handleTouchMove"
            @touchend="stopDrawing"
          ></canvas>
        </div>
        <div class="button-group">
          <el-button @click="clearCanvas">重新签名</el-button>
          <el-button type="primary" :loading="loading" @click="handleSubmit"
            >确认提交</el-button
          >
        </div>
      </div>
    </div>
  </page-card>
</template>

<script>
export default {
  name: "SafetyLetterSignForm",
  components: {
    SpaceCommUploadfile: () => import("@/components/SpaceCommUploadfile")
  },
  data() {
    return {
      loading: false,
      // 表单数据
      form: {
        code:
          "AQZRS" +
          new Date().getFullYear() +
          (Math.floor(Math.random() * 9000) + 1000),
        name: "",
        positionName: "",
        positionNo: "",
        departmentName: "",
        departmentLeader: "",
        position: "",
        responsible: "",
        signDate: new Date().toISOString().split("T")[0],
        content: `一、安全生产基本责任
1. 严格遵守国家安全生产法律法规和公司安全管理制度
2. 认真执行岗位安全操作规程，规范操作，不违章作业
3. 正确佩戴和使用劳动防护用品，确保防护设备完好有效
4. 及时发现和报告安全隐患，积极配合隐患整改工作
5. 参加安全培训和应急演练，提高安全意识和应急处置能力
6. 遵守各项安全规章制度，服从安全管理人员的监督检查

二、岗位安全职责
7. 维护工作场所安全秩序，保持作业环境整洁有序
8. 严禁酒后上岗、疲劳作业，确保作业时精神状态良好
9. 正确使用、维护保养设备设施，确保设备安全运行
10. 做好交接班安全确认，及时传达安全注意事项
11. 发生事故或险情时，立即停止作业并按程序报告
12. 有权拒绝违章指挥和强令冒险作业

三、安全管理义务
13. 积极参与安全文化建设，营造良好安全氛围
14. 主动学习安全知识，不断提升安全技能水平
15. 协助做好新员工安全教育和安全技术交底工作
16. 爱护安全设施和标识，不得随意拆除或损坏
17. 节约使用劳保用品，妥善保管个人防护装备
18. 积极提出安全改进建议，参与安全管理活动`,
        requirements: `一、日常安全管理要求
1. 每日进行岗位安全检查，认真填写安全检查记录
2. 定期参加安全培训和考核，确保培训合格率100%
3. 严格遵守岗位操作规程，按标准化作业流程执行
4. 做好安全防护措施，确保个人防护用品正确使用
5. 及时报告安全隐患，配合完成隐患整改验收

二、应急处置要求
6. 熟练掌握本岗位应急处置程序和逃生路线
7. 定期检查应急设备设施，确保应急器材完好可用
8. 发生紧急情况时，按应急预案要求进行处置
9. 积极参加应急演练，提高应急响应能力
10. 事故发生后及时报告，配合事故调查处理

三、安全绩效考核要求
11. 安全培训参与率达到100%，考核成绩不低于80分
12. 个人年度安全事故为零，无违章作业记录
13. 安全隐患排查整改及时率达到100%
14. 劳动防护用品使用规范，设备维护保养到位
15. 积极参与安全活动，安全建议采纳率不低于30%`,
        remark: `1. 本责任书自签署之日起生效，有效期为一年。
2. 特殊岗位人员（如：高空作业、特种设备操作等）需同时签署专项安全责任书。
3. 责任书签署前，需完成相应的安全培训并取得合格证书。
4. 岗位变动时需重新签署相应岗位的安全责任书。
5. 本责任书一式两份，公司、个人各执一份。`,
        attachments: []
      },
      // 表单校验规则
      rules: {
        code: [
          { required: true, message: "请输入责任书编号", trigger: "blur" }
        ],
        name: [{ required: true, message: "请输入姓名", trigger: "blur" }],
        departmentName: [
          { required: true, message: "请选择部门", trigger: "change" }
        ],
        departmentLeader: [
          { required: true, message: "请输入部门领导", trigger: "blur" }
        ],
        positionName: [
          { required: true, message: "请选择岗位", trigger: "change" }
        ],
        positionNo: [
          { required: true, message: "请输入岗位序号", trigger: "blur" }
        ],
        responsible: [
          { required: true, message: "请输入责任人", trigger: "blur" }
        ],
        signDate: [
          { required: true, message: "请选择签署日期", trigger: "change" }
        ]
      },
      // 部门选项
      departmentOptions: [
        { label: "生产部", value: "生产部", leader: "李主任" },
        { label: "安全部", value: "安全部", leader: "张经理" },
        { label: "质检部", value: "质检部", leader: "刘经理" },
        { label: "维修部", value: "维修部", leader: "钱经理" }
      ],
      // 岗位选项
      positionOptions: {
        生产部: [
          { label: "操作工", value: "操作工", prefix: "CZG" },
          { label: "班组长", value: "班组长", prefix: "BZZ" },
          { label: "技术员", value: "技术员", prefix: "JSY" }
        ],
        安全部: [
          { label: "安全员", value: "安全员", prefix: "AQY" },
          { label: "安全主管", value: "安全主管", prefix: "AQZ" },
          { label: "安全工程师", value: "安全工程师", prefix: "AQG" }
        ],
        质检部: [
          { label: "质检员", value: "质检员", prefix: "ZJY" },
          { label: "质检主管", value: "质检主管", prefix: "ZJZ" },
          { label: "质量工程师", value: "质量工程师", prefix: "ZLG" }
        ],
        维修部: [
          { label: "维修工", value: "维修工", prefix: "WXG" },
          { label: "维修主管", value: "维修主管", prefix: "WXZ" },
          { label: "设备工程师", value: "设备工程师", prefix: "SBG" }
        ]
      },
      // 责任人选项
      responsibleOptions: {
        生产部: ["王组长", "李组长", "张组长"],
        安全部: ["赵科长", "钱科长", "孙科长"],
        质检部: ["孙主管", "周主管", "吴主管"],
        维修部: ["周组长", "吴组长", "郑组长"]
      },
      // 附件列表
      attachmentList: [],
      // 画布配置
      canvasWidth: 600,
      canvasHeight: 200,
      isDrawing: false,
      lastX: 0,
      lastY: 0,
      ctx: null
    };
  },
  watch: {
    "form.departmentName"(val) {
      if (val) {
        // 自动填充部门领导
        const dept = this.departmentOptions.find(d => d.value === val);
        if (dept) {
          this.form.departmentLeader = dept.leader;
        }
        // 重置岗位相关字段
        this.form.positionName = "";
        this.form.positionNo = "";
        this.form.responsible = "";
      }
    },
    "form.positionName"(val) {
      if (val && this.form.departmentName) {
        // 自动生成岗位序号
        const position = this.positionOptions[this.form.departmentName].find(
          p => p.value === val
        );
        if (position) {
          const randomNum = Math.floor(Math.random() * 90) + 10;
          this.form.positionNo = `${position.prefix}${randomNum}`;
        }
      }
    }
  },
  created() {
    console.log("页面created，开始初始化数据");
    this.getDetail();
  },
  mounted() {
    console.log("页面mounted，初始化画布");
    this.initCanvas();
    // 如果是编辑模式，获取数据
    const id = this.$route.query.id;
    if (id) {
      this.getDetail(id);
    }
  },
  methods: {
    // 返回上一页
    goBack() {
      this.$router.push({
        name: "SafetyLetterSignList"
      });
    },
    // 获取详情
    async getDetail(id) {
      try {
        // 模拟获取数据
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockData = {
          id,
          code: "AQZRS202401001",
          name: "张三",
          departmentName: "生产部",
          departmentLeader: "李主任",
          positionName: "操作工",
          positionNo: "CZG01",
          responsible: "王组长",
          signDate: new Date().toISOString().split("T")[0],
          content: this.form.content,
          requirements: this.form.requirements,
          remark: this.form.remark,
          attachments: []
        };
        this.form = { ...mockData };
      } catch (error) {
        console.error(error);
        this.$message.error("获取数据失败");
      }
    },
    // 初始化画布
    initCanvas() {
      const canvas = this.$refs.signCanvas;
      this.ctx = canvas.getContext("2d");
      this.ctx.strokeStyle = "#000";
      this.ctx.lineWidth = 2;
      this.ctx.lineCap = "round";
    },
    // 开始绘制
    startDrawing(event) {
      event.preventDefault();
      this.isDrawing = true;
      const { offsetX, offsetY } = this.getEventPosition(event);
      this.lastX = offsetX;
      this.lastY = offsetY;
    },
    // 绘制中
    draw(event) {
      if (!this.isDrawing) return;
      event.preventDefault();
      const { offsetX, offsetY } = this.getEventPosition(event);
      this.ctx.beginPath();
      this.ctx.moveTo(this.lastX, this.lastY);
      this.ctx.lineTo(offsetX, offsetY);
      this.ctx.stroke();
      this.lastX = offsetX;
      this.lastY = offsetY;
    },
    // 停止绘制
    stopDrawing() {
      this.isDrawing = false;
    },
    // 处理触摸事件开始
    handleTouchStart(event) {
      event.preventDefault();
      const touch = event.touches[0];
      const rect = event.target.getBoundingClientRect();
      this.lastX = touch.clientX - rect.left;
      this.lastY = touch.clientY - rect.top;
      this.isDrawing = true;
    },
    // 处理触摸移动
    handleTouchMove(event) {
      if (!this.isDrawing) return;
      event.preventDefault();
      const touch = event.touches[0];
      const rect = event.target.getBoundingClientRect();
      const offsetX = touch.clientX - rect.left;
      const offsetY = touch.clientY - rect.top;
      this.ctx.beginPath();
      this.ctx.moveTo(this.lastX, this.lastY);
      this.ctx.lineTo(offsetX, offsetY);
      this.ctx.stroke();
      this.lastX = offsetX;
      this.lastY = offsetY;
    },
    // 获取事件坐标
    getEventPosition(event) {
      if (event.touches) {
        const touch = event.touches[0];
        const rect = event.target.getBoundingClientRect();
        return {
          offsetX: touch.clientX - rect.left,
          offsetY: touch.clientY - rect.top
        };
      }
      return {
        offsetX: event.offsetX,
        offsetY: event.offsetY
      };
    },
    // 清空画布
    clearCanvas() {
      this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
    },
    // 提交表单
    handleSubmit() {
      this.$refs.form.validate(async valid => {
        if (!valid) return;

        // 获取签名图片
        const signatureImage = this.$refs.signCanvas.toDataURL("image/png");
        if (
          signatureImage ===
          "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAADICAYAAADGFbfiAAABHklEQVR4nO3BAQ0AAADCoPdPbQ8HFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwYrqQAAcB8iZIAAAAASUVORK5CYII="
        ) {
          this.$message.warning("请先完成签名");
          return;
        }

        this.loading = true;
        try {
          // 构建提交数据
          const submitData = {
            ...this.form,
            signatureImage
          };

          // 模拟提交
          await new Promise(resolve => setTimeout(resolve, 1000));
          console.log("提交数据:", submitData);

          this.$message.success("提交成功");
          this.goBack();
        } catch (error) {
          console.error(error);
          this.$message.error("提交失败");
        } finally {
          this.loading = false;
        }
      });
    },
    // 附件上传变化
    handleAttachmentChange(file, fileList) {
      this.attachmentList = fileList;
      this.form.attachments = fileList.map(item => ({
        name: item.name,
        url: item.url || URL.createObjectURL(item.raw)
      }));
    },
    // 处理部门变化
    handleDepartmentChange(val) {
      if (val) {
        // 自动填充部门领导
        const dept = this.departmentOptions.find(d => d.value === val);
        if (dept) {
          this.form.departmentLeader = dept.leader;
        }
        // 重置岗位相关字段
        this.form.positionName = "";
        this.form.positionNo = "";
        this.form.responsible = "";
      }
    },
    // 处理岗位变化
    handlePositionChange(val) {
      if (val && this.form.departmentName) {
        // 自动生成岗位序号
        const position = this.positionOptions[this.form.departmentName].find(
          p => p.value === val
        );
        if (position) {
          const randomNum = Math.floor(Math.random() * 90) + 10;
          this.form.positionNo = `${position.prefix}${randomNum}`;
        }
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.safety-letter-sign {
  padding: 20px;
  background: #fff;

  .section-title {
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 15px;
    padding-left: 10px;
    border-left: 4px solid #409eff;
  }

  .form-section {
    margin-bottom: 30px;
    padding: 20px;
    background: #f5f7fa;
    border-radius: 4px;
  }

  .content-section {
    margin-bottom: 20px;
  }

  .remark-section {
    margin-bottom: 20px;
  }

  .sign-section {
    padding: 20px;
    background: #f5f7fa;
    border-radius: 4px;

    .canvas-wrapper {
      border: 1px solid #dcdfe6;
      border-radius: 4px;
      margin-bottom: 20px;
      background: #fff;

      canvas {
        display: block;
      }
    }

    .button-group {
      text-align: center;

      .el-button + .el-button {
        margin-left: 20px;
      }
    }
  }
}

::v-deep {
  .el-form-item {
    margin-bottom: 22px;
  }
  .el-form-item__label {
    font-weight: normal;
    color: #606266;
  }
  .el-textarea.is-readonly .el-textarea__inner {
    background-color: #f5f7fa;
    border-color: #e4e7ed;
    color: #606266;
    cursor: not-allowed;
  }
}

.form-section {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;

  .section-title {
    font-size: 16px;
    font-weight: 500;
    color: #303133;
    margin-bottom: 20px;
    padding-left: 10px;
    border-left: 4px solid #409eff;
  }

  ::v-deep .content-textarea {
    .el-textarea__inner {
      color: #606266;
      background-color: #fff;
      border-color: #dcdfe6;

      &:hover,
      &:focus {
        border-color: #dcdfe6;
      }
    }
  }
}
</style>
