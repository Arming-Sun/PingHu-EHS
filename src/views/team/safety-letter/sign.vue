<template>
  <page-card :title="$route.meta.title" border>
    <div class="safety-letter-sign">
      <!-- 责任书内容展示 -->
      <div class="content-wrapper">
        <div class="content" v-html="templateContent"></div>
      </div>

      <!-- 签名区域 -->
      <div class="sign-area">
        <div class="sign-title">签名区域</div>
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
  name: "SafetyLetterSign",
  data() {
    return {
      loading: false,
      isDrawing: false,
      context: null,
      canvasWidth: 400,
      canvasHeight: 200,
      lastX: 0,
      lastY: 0,
      templateContent: "这里是安全责任书的内容..." // 实际项目中需要从API获取
    };
  },
  mounted() {
    this.initCanvas();
    this.fetchTemplateContent();
  },
  methods: {
    // 初始化画布
    initCanvas() {
      const canvas = this.$refs.signCanvas;
      this.context = canvas.getContext("2d");
      this.context.strokeStyle = "#000";
      this.context.lineWidth = 2;
      this.context.lineCap = "round";
    },

    // 获取模板内容
    async fetchTemplateContent() {
      try {
        // 模拟获取模板内容
        this.templateContent = `
          <h3>安全责任书</h3>
          <p>为了确保安全生产，防止事故发生，特制定本责任书。</p>
          <p>一、严格遵守各项安全规章制度...</p>
          <p>二、认真执行操作规程...</p>
          <!-- 实际内容需要从API获取 -->
        `;
      } catch (error) {
        console.error(error);
        this.$message.error("获取模板内容失败");
      }
    },

    // 开始绘制
    startDrawing(event) {
      this.isDrawing = true;
      const { offsetX, offsetY } = this.getCoordinates(event);
      this.lastX = offsetX;
      this.lastY = offsetY;
    },

    // 绘制过程
    draw(event) {
      if (!this.isDrawing) return;

      const { offsetX, offsetY } = this.getCoordinates(event);
      this.context.beginPath();
      this.context.moveTo(this.lastX, this.lastY);
      this.context.lineTo(offsetX, offsetY);
      this.context.stroke();
      this.lastX = offsetX;
      this.lastY = offsetY;
    },

    // 停止绘制
    stopDrawing() {
      this.isDrawing = false;
    },

    // 处理触摸开始事件
    handleTouchStart(event) {
      event.preventDefault();
      const touch = event.touches[0];
      const canvas = this.$refs.signCanvas;
      const rect = canvas.getBoundingClientRect();
      this.lastX = touch.clientX - rect.left;
      this.lastY = touch.clientY - rect.top;
      this.isDrawing = true;
    },

    // 处理触摸移动事件
    handleTouchMove(event) {
      event.preventDefault();
      if (!this.isDrawing) return;

      const touch = event.touches[0];
      const canvas = this.$refs.signCanvas;
      const rect = canvas.getBoundingClientRect();
      const offsetX = touch.clientX - rect.left;
      const offsetY = touch.clientY - rect.top;

      this.context.beginPath();
      this.context.moveTo(this.lastX, this.lastY);
      this.context.lineTo(offsetX, offsetY);
      this.context.stroke();
      this.lastX = offsetX;
      this.lastY = offsetY;
    },

    // 获取坐标
    getCoordinates(event) {
      if (event.type.startsWith("touch")) {
        const touch = event.touches[0];
        const canvas = this.$refs.signCanvas;
        const rect = canvas.getBoundingClientRect();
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
      this.context.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
    },

    // 提交签名
    async handleSubmit() {
      const canvas = this.$refs.signCanvas;
      const imageData = canvas.toDataURL("image/png");

      if (this.isCanvasEmpty()) {
        this.$message.warning("请先完成签名");
        return;
      }

      this.loading = true;
      try {
        // 模拟提交签名
        await new Promise(resolve => setTimeout(resolve, 1000));
        this.$message.success("提交成功");
        this.$router.push({ name: "SafetyLetter" });
      } catch (error) {
        console.error(error);
        this.$message.error("提交失败");
      } finally {
        this.loading = false;
      }
    },

    // 检查画布是否为空
    isCanvasEmpty() {
      const canvas = this.$refs.signCanvas;
      const context = canvas.getContext("2d");
      const pixelBuffer = new Uint32Array(
        context.getImageData(0, 0, canvas.width, canvas.height).data.buffer
      );
      return !pixelBuffer.some(color => color !== 0);
    }
  }
};
</script>

<style lang="scss" scoped>
.safety-letter-sign {
  padding: 20px;

  .content-wrapper {
    background: #fff;
    padding: 20px;
    border: 1px solid #eee;
    border-radius: 4px;
    margin-bottom: 20px;

    .content {
      line-height: 1.8;
    }
  }

  .sign-area {
    background: #fff;
    padding: 20px;
    border: 1px solid #eee;
    border-radius: 4px;

    .sign-title {
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 20px;
    }

    .canvas-wrapper {
      border: 1px solid #ddd;
      margin-bottom: 20px;

      canvas {
        display: block;
        background: #fff;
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
</style>
