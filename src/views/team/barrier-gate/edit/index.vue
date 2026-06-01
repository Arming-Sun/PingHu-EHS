<template>
  <page-card :title="isEdit ? '编辑道闸' : '新增道闸'" border :go-back="goBack">
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      label-width="120px"
      class="barrier-form"
    >
      <el-form-item label="道闸编号" prop="code">
        <el-input v-model="formData.code" placeholder="请输入道闸编号" />
      </el-form-item>

      <el-form-item label="道闸位置" prop="location">
        <el-input v-model="formData.location" placeholder="请输入道闸位置" />
      </el-form-item>

      <el-form-item label="视频监控" prop="videoUrl">
        <el-input v-model="formData.videoUrl" placeholder="请输入视频监控地址">
          <template slot="append">
            <el-button @click="handleTestVideo">测试连接</el-button>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item label="控制接口" prop="controlUrl">
        <el-input
          v-model="formData.controlUrl"
          placeholder="请输入控制接口地址"
        >
          <template slot="append">
            <el-button @click="handleTestControl">测试连接</el-button>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item label="备注" prop="remark">
        <el-input
          v-model="formData.remark"
          type="textarea"
          placeholder="请输入备注信息"
          :rows="3"
        />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" :loading="loading" @click="handleSubmit"
          >保存</el-button
        >
        <el-button @click="goBack">取消</el-button>
      </el-form-item>
    </el-form>

    <!-- 测试视频弹窗 -->
    <space-dialog
      title="测试视频连接"
      :visible.sync="testVideoVisible"
      width="800px"
      :show-footer="false"
    >
      <div class="test-video-container">
        <div class="video-player">
          <!-- 这里放置视频播放器组件 -->
          <div class="video-placeholder">
            <i class="el-icon-video-camera"></i>
            <span>正在连接视频流...</span>
          </div>
        </div>
      </div>
    </space-dialog>
  </page-card>
</template>

<script>
export default {
  name: "BarrierGateEdit",
  data() {
    return {
      isEdit: false,
      loading: false,
      testVideoVisible: false,
      // 表单数据
      formData: {
        code: "",
        location: "",
        videoUrl: "",
        controlUrl: "",
        remark: ""
      },
      // 表单校验规则
      rules: {
        code: [
          { required: true, message: "请输入道闸编号", trigger: "blur" },
          { min: 3, max: 20, message: "长度在 3 到 20 个字符", trigger: "blur" }
        ],
        location: [
          { required: true, message: "请输入道闸位置", trigger: "blur" }
        ],
        videoUrl: [
          { required: true, message: "请输入视频监控地址", trigger: "blur" },
          { type: "url", message: "请输入正确的URL地址", trigger: "blur" }
        ],
        controlUrl: [
          { required: true, message: "请输入控制接口地址", trigger: "blur" },
          { type: "url", message: "请输入正确的URL地址", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    const id = this.$route.params.id;
    if (id && id !== "new") {
      this.isEdit = true;
      this.getDetail(id);
    }
  },
  methods: {
    // 获取详情
    async getDetail(id) {
      try {
        // 模拟接口请求
        await new Promise(resolve => setTimeout(resolve, 1000));
        // 模拟数据
        const detail = {
          code: "DZ001",
          location: "东门入口",
          videoUrl: "rtsp://example.com/camera1",
          controlUrl: "http://example.com/api/control",
          remark: "东门主要道闸"
        };
        this.formData = detail;
      } catch (error) {
        console.error(error);
        this.$message.error("获取详情失败");
      }
    },
    // 测试视频连接
    async handleTestVideo() {
      if (!this.formData.videoUrl) {
        this.$message.warning("请先输入视频监控地址");
        return;
      }
      this.testVideoVisible = true;
      try {
        // 模拟测试连接
        await new Promise(resolve => setTimeout(resolve, 2000));
        this.$message.success("视频连接测试成功");
      } catch (error) {
        console.error(error);
        this.$message.error("视频连接测试失败");
      }
    },
    // 测试控制接口
    async handleTestControl() {
      if (!this.formData.controlUrl) {
        this.$message.warning("请先输入控制接口地址");
        return;
      }
      try {
        // 模拟测试连接
        await new Promise(resolve => setTimeout(resolve, 1000));
        this.$message.success("控制接口测试成功");
      } catch (error) {
        console.error(error);
        this.$message.error("控制接口测试失败");
      }
    },
    // 提交表单
    handleSubmit() {
      this.$refs.form.validate(async valid => {
        if (!valid) return;

        this.loading = true;
        try {
          // 模拟提交请求
          await new Promise(resolve => setTimeout(resolve, 1000));
          this.$message.success(this.isEdit ? "编辑成功" : "新增成功");
          this.goBack();
        } catch (error) {
          console.error(error);
          this.$message.error(this.isEdit ? "编辑失败" : "新增失败");
        } finally {
          this.loading = false;
        }
      });
    },
    // 返回列表
    goBack() {
      this.$router.push("/team-dashboard/barrier-gate");
    }
  }
};
</script>

<style lang="scss" scoped>
.barrier-form {
  width: 600px;
  margin: 20px auto;
}

.test-video-container {
  .video-player {
    width: 100%;
    height: 400px;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;

    .video-placeholder {
      text-align: center;
      color: #909399;

      i {
        font-size: 48px;
        margin-bottom: 10px;
      }

      span {
        display: block;
      }
    }
  }
}
</style>
