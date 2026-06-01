<template>
  <el-dialog
    :title="dialogTitle"
    :visible.sync="visible"
    width="600px"
    @close="handleClose"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="140px">
      <el-form-item label="装卸区编号" prop="code">
        <el-input v-model="form.code" placeholder="请输入装卸区编号" />
      </el-form-item>
      <el-form-item label="装卸区名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入装卸区名称" />
      </el-form-item>
      <el-form-item label="是否涉及重大危险源" prop="isMajorHazard">
        <el-switch
          v-model="form.isMajorHazard"
          active-text="是"
          inactive-text="否"
        />
      </el-form-item>
      <el-form-item
        v-if="form.isMajorHazard"
        label="所属重大危险源"
        prop="hazardName"
      >
        <el-input
          v-model="form.hazardName"
          placeholder="请输入所属重大危险源"
        />
      </el-form-item>
      <el-form-item
        v-if="form.isMajorHazard"
        label="重大危险源编码"
        prop="hazardCode"
      >
        <el-input
          v-model="form.hazardCode"
          placeholder="请输入重大危险源编码"
        />
      </el-form-item>
      <el-form-item label="区域位置" prop="location">
        <el-input v-model="form.location" placeholder="请输入区域位置" />
        <el-button type="text" @click="showDrawArea">在线绘制</el-button>
      </el-form-item>

      <!-- 区域绘制弹窗 -->
      <el-dialog
        title="区域绘制"
        :visible.sync="drawDialogVisible"
        width="800px"
        append-to-body
        @close="handleDrawClose"
      >
        <div class="draw-container">
          <div id="drawMap" style="width: 100%; height: 500px;"></div>
        </div>
        <div slot="footer">
          <el-button @click="drawDialogVisible = false">取 消</el-button>
          <el-button type="primary" @click="saveDrawArea">确 定</el-button>
        </div>
      </el-dialog>
    </el-form>

    <template #footer>
      <el-button @click="visible = false">取 消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit"
        >确 定</el-button
      >
    </template>
  </el-dialog>
</template>

<script>
import { addService, updateService } from "../api";

// 引入高德地图API
const AMap = window.AMap;

export default {
  name: "LoadingAreaDialog",
  data() {
    return {
      visible: false,
      loading: false,
      isEdit: false,
      drawDialogVisible: false,
      map: null,
      mouseTool: null,
      overlays: [],
      form: {
        code: "",
        name: "",
        isMajorHazard: false,
        hazardName: "",
        hazardCode: "",
        location: ""
      },
      rules: {
        code: [
          { required: true, message: "请输入装卸区编号", trigger: "blur" }
        ],
        name: [
          { required: true, message: "请输入装卸区名称", trigger: "blur" }
        ],
        location: [
          { required: true, message: "请输入区域位置", trigger: "blur" }
        ],
        hazardName: [
          { required: true, message: "请输入所属重大危险源", trigger: "blur" }
        ],
        hazardCode: [
          { required: true, message: "请输入重大危险源编码", trigger: "blur" }
        ]
      }
    };
  },
  computed: {
    dialogTitle() {
      return this.isEdit ? "编辑装卸区信息" : "新增装卸区信息";
    }
  },
  methods: {
    // 打开弹窗
    open(row) {
      this.isEdit = !!row;
      if (row) {
        this.form = { ...row };
      }
      this.visible = true;
    },

    // 关闭弹窗
    handleClose() {
      this.$refs.form.resetFields();
      this.form = {
        code: "",
        name: "",
        isMajorHazard: false,
        hazardName: "",
        hazardCode: "",
        location: ""
      };
      this.isEdit = false;
      this.loading = false;
    },

    // 显示绘制区域弹窗
    showDrawArea() {
      this.drawDialogVisible = true;
      this.$nextTick(() => {
        this.initMap();
      });
    },

    // 初始化地图
    initMap() {
      if (this.map) {
        return;
      }

      // 创建地图
      this.map = new AMap.Map("drawMap", {
        zoom: 13,
        center: [110.919229, 21.659751], // 茂名市中心坐标
        resizeEnable: true
      });

      // 初始化鼠标工具
      this.mouseTool = new AMap.MouseTool(this.map);

      // 绘制多边形
      this.mouseTool.polygon({
        strokeColor: "#FF33FF",
        strokeOpacity: 1,
        strokeWeight: 2,
        fillColor: "#1791fc",
        fillOpacity: 0.4,
        // 线样式还支持 'dashed'
        strokeStyle: "solid",
        // strokeStyle是dashed时有效
        strokeDasharray: [10, 5]
      });

      // 监听绘制完成事件
      this.mouseTool.on("draw", event => {
        // 清除之前的覆盖物
        this.overlays.forEach(overlay => {
          this.map.remove(overlay);
        });
        this.overlays = [];

        // 保存新绘制的覆盖物
        this.overlays.push(event.obj);
      });
    },

    // 保存绘制区域
    saveDrawArea() {
      if (this.overlays.length === 0) {
        this.$message.warning("请先绘制区域");
        return;
      }

      // 获取绘制的区域坐标
      const path = this.overlays[0].getPath();
      const coordinates = path.map(point => [point.getLng(), point.getLat()]);

      // 更新表单数据
      this.form.location = JSON.stringify(coordinates);
      this.drawDialogVisible = false;
    },

    // 关闭绘制弹窗
    handleDrawClose() {
      if (this.mouseTool) {
        this.mouseTool.close(true);
      }
      if (this.map) {
        this.map.clearMap();
      }
    },

    // 提交表单
    handleSubmit() {
      this.$refs.form.validate(async valid => {
        if (!valid) return;

        this.loading = true;
        try {
          const service = this.isEdit ? updateService : addService;
          const res = await service(this.form);
          if (res.code === 200) {
            this.$message.success(this.isEdit ? "编辑成功" : "新增成功");
            this.visible = false;
            this.$emit("success");
          }
        } catch (error) {
          console.error(error);
          this.$message.error(this.isEdit ? "编辑失败" : "新增失败");
        } finally {
          this.loading = false;
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.draw-container {
  width: 100%;
  height: 500px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
}
</style>
