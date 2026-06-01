<template>
  <page-card :title="$route.meta.title" border class="canvas-page">
    <div class="canvas-board">
      <div class="tool-bar">
        <!-- 基础工具组 -->
        <div class="tool-group">
          <el-button-group>
            <el-tooltip content="移动画布" placement="top">
              <el-button
                type="primary"
                size="small"
                :class="{ active: currentTool === 'move' }"
                @click="setTool('move')"
              >
                <i class="el-icon-rank"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="铅笔" placement="top">
              <el-button
                type="primary"
                size="small"
                :class="{ active: currentTool === 'pencil' }"
                @click="setTool('pencil')"
              >
                <i class="el-icon-edit"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="橡皮擦" placement="top">
              <el-button
                type="primary"
                size="small"
                :class="{ active: currentTool === 'eraser' }"
                @click="setTool('eraser')"
              >
                <i class="el-icon-delete"></i>
              </el-button>
            </el-tooltip>
          </el-button-group>
        </div>

        <!-- 形状工具组 -->
        <div class="tool-group">
          <el-button-group>
            <el-tooltip content="直线" placement="top">
              <el-button
                type="primary"
                size="small"
                :class="{ active: currentTool === 'line' }"
                @click="setTool('line')"
              >
                <i class="el-icon-minus"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="矩形" placement="top">
              <el-button
                type="primary"
                size="small"
                :class="{ active: currentTool === 'rect' }"
                @click="setTool('rect')"
              >
                <i class="el-icon-crop"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="圆形" placement="top">
              <el-button
                type="primary"
                size="small"
                :class="{ active: currentTool === 'circle' }"
                @click="setTool('circle')"
              >
                <i class="el-icon-help"></i>
              </el-button>
            </el-tooltip>
          </el-button-group>
        </div>

        <!-- 风险图标工具组 -->
        <div class="tool-group">
          <el-button-group>
            <el-tooltip content="一般风险" placement="top">
              <el-button
                type="primary"
                size="small"
                :class="{ active: currentTool === 'risk-normal' }"
                @click="setTool('risk-normal')"
              >
                <div class="risk-icon normal"></div>
              </el-button>
            </el-tooltip>
            <el-tooltip content="中风险" placement="top">
              <el-button
                type="primary"
                size="small"
                :class="{ active: currentTool === 'risk-medium' }"
                @click="setTool('risk-medium')"
              >
                <div class="risk-icon medium"></div>
              </el-button>
            </el-tooltip>
            <el-tooltip content="较大风险" placement="top">
              <el-button
                type="primary"
                size="small"
                :class="{ active: currentTool === 'risk-high' }"
                @click="setTool('risk-high')"
              >
                <div class="risk-icon high"></div>
              </el-button>
            </el-tooltip>
            <el-tooltip content="高风险" placement="top">
              <el-button
                type="primary"
                size="small"
                :class="{ active: currentTool === 'risk-severe' }"
                @click="setTool('risk-severe')"
              >
                <div class="risk-icon severe"></div>
              </el-button>
            </el-tooltip>
          </el-button-group>
        </div>

        <!-- 文字工具 -->
        <div class="tool-group">
          <el-tooltip content="添加文字" placement="top">
            <el-button
              type="primary"
              size="small"
              :class="{ active: currentTool === 'text' }"
              @click="setTool('text')"
            >
              <i class="el-icon-edit-outline"></i>
            </el-button>
          </el-tooltip>
        </div>

        <!-- 分隔线 -->
        <el-divider direction="vertical"></el-divider>

        <!-- 样式设置 -->
        <div class="tool-group">
          <el-tooltip content="线条颜色" placement="top">
            <el-color-picker
              v-model="strokeColor"
              size="small"
              show-alpha
              :predefine="predefineColors"
            />
          </el-tooltip>
          <el-tooltip content="填充颜色" placement="top">
            <el-color-picker
              v-model="fillColor"
              size="small"
              show-alpha
              :predefine="predefineColors"
            />
          </el-tooltip>
          <el-tooltip :content="isFillEnabled ? '关闭填充' : '开启填充'" placement="top">
            <el-button
              type="primary"
              size="small"
              :class="{ active: isFillEnabled }"
              @click="isFillEnabled = !isFillEnabled"
            >
              <i class="el-icon-brush"></i>
            </el-button>
          </el-tooltip>
          <el-tooltip content="线条粗细" placement="top">
            <el-select v-model="lineWidth" size="small" placeholder="粗细">
              <el-option
                v-for="item in lineWidthOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-tooltip>
        </div>

        <!-- 分隔线 -->
        <el-divider direction="vertical"></el-divider>

        <!-- 图片工具 -->
        <div class="tool-group">
          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            style="display: none"
            @change="handleImageUpload"
          />
          <el-tooltip content="导入图片" placement="top">
            <el-button type="primary" size="small" @click="triggerImageUpload">
              <i class="el-icon-picture"></i>
            </el-button>
          </el-tooltip>
          <el-button-group v-if="hasImage">
            <el-tooltip content="向左移动" placement="top">
              <el-button size="small" @click="moveImage('left')">
                <i class="el-icon-arrow-left"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="向右移动" placement="top">
              <el-button size="small" @click="moveImage('right')">
                <i class="el-icon-arrow-right"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="向上移动" placement="top">
              <el-button size="small" @click="moveImage('up')">
                <i class="el-icon-arrow-up"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="向下移动" placement="top">
              <el-button size="small" @click="moveImage('down')">
                <i class="el-icon-arrow-down"></i>
              </el-button>
            </el-tooltip>
          </el-button-group>
          <el-button-group v-if="hasImage">
            <el-tooltip content="缩小图片" placement="top">
              <el-button size="small" @click="scaleImage(0.9)">
                <i class="el-icon-zoom-out"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="放大图片" placement="top">
              <el-button size="small" @click="scaleImage(1.1)">
                <i class="el-icon-zoom-in"></i>
              </el-button>
            </el-tooltip>
          </el-button-group>
        </div>

        <!-- 分隔线 -->
        <el-divider direction="vertical"></el-divider>

        <!-- 画布控制 -->
        <div class="tool-group">
          <el-button-group>
            <el-tooltip content="放大画布" placement="top">
              <el-button type="primary" size="small" @click="zoomIn">
                <i class="el-icon-plus"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="缩小画布" placement="top">
              <el-button type="primary" size="small" @click="zoomOut">
                <i class="el-icon-minus"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="重置缩放" placement="top">
              <el-button type="primary" size="small" @click="resetZoom">
                <i class="el-icon-refresh"></i>
              </el-button>
            </el-tooltip>
            <el-tooltip content="重置位置" placement="top">
              <el-button type="primary" size="small" @click="resetPosition">
                <i class="el-icon-aim"></i>
              </el-button>
            </el-tooltip>
          </el-button-group>
          <el-tooltip content="保存图片" placement="top">
            <el-button type="success" size="small" @click="saveImage">
              <i class="el-icon-download"></i>
            </el-button>
          </el-tooltip>
          <el-tooltip content="清空画板" placement="top">
            <el-button type="warning" size="small" @click="clearCanvas">
              <i class="el-icon-delete"></i>
            </el-button>
          </el-tooltip>
          <el-tooltip content="撤销" placement="top">
            <el-button 
              type="info" 
              size="small" 
              :disabled="currentHistoryIndex <= 0"
              @click="undo"
            >
              <i class="el-icon-refresh-left"></i>
            </el-button>
          </el-tooltip>
        </div>
      </div>

        <!-- 文字输入对话框 -->
        <el-dialog
          title="添加文字"
          :visible.sync="textDialogVisible"
          width="400px"
          :close-on-click-modal="false"
          :show-close="false"
          :close-on-press-escape="false"
        >
          <div class="text-input-container">
            <el-input
              v-model="textContent"
              type="textarea"
              :rows="3"
              placeholder="请输入文字内容"
            />
            <div class="text-settings">
              <el-select v-model="textSize" size="small" placeholder="文字大小">
                <el-option
                  v-for="size in textSizeOptions"
                  :key="size"
                  :label="size + 'px'"
                  :value="size"
                />
              </el-select>
              <el-select v-model="textFont" size="small" placeholder="字体">
                <el-option
                  v-for="font in fontFamilyOptions"
                  :key="font"
                  :label="font"
                  :value="font"
                />
              </el-select>
              <el-color-picker
                v-model="textColor"
                size="small"
                show-alpha
                :predefine="predefineColors"
              />
            </div>
          </div>
          <span slot="footer" class="dialog-footer">
            <el-button @click="cancelAddText">取消</el-button>
            <el-button type="primary" @click="confirmAddText">确定</el-button>
          </span>
        </el-dialog>
      </div>
      <div class="canvas-container">
        <div class="canvas-wrapper">
          <canvas
            ref="canvas"
            :width="canvasWidth"
            :height="canvasHeight"
            :style="canvasStyle"
            @mousedown="handleMouseDown"
            @mousemove="handleMouseMove"
            @mouseup="handleMouseUp"
            @mouseleave="handleMouseLeave"
            @click="handleCanvasClick"
            @wheel.prevent="handleWheel"
          />
        </div>
        <div 
          v-if="isAddingText && currentTool === 'text'"
          class="text-preview-layer"
          :style="previewLayerStyle"
        >
          <div 
            class="text-preview-content"
            :style="textPreviewStyle"
          >
            {{ textContent }}
          </div>
        </div>
      </div>
    </div>
  </page-card>
</template>

<script>
export default {
  name: "CanvasBoard",
  data() {
    return {
      // 画布基本配置
      canvasWidth: 1200,
      canvasHeight: 800,
      riskIconSize: 20, // 风险图标大小
      fillColor: 'rgba(64, 158, 255, 0.1)', // 形状填充颜色
      isFillEnabled: false, // 是否启用填充
      // 历史记录
      history: [],
      currentHistoryIndex: -1,
      maxHistoryLength: 50, // 最大历史记录数
      scale: 1,
      minScale: 0.5,
      maxScale: 3,
      scaleStep: 0.1,
      offsetX: 0,
      offsetY: 0,
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,

      // 绘画工具状态
      currentTool: "pencil",
      strokeColor: "#000000",
      lineWidth: 2,
      isDrawing: false,
      lastX: 0,
      lastY: 0,
      startX: 0,
      startY: 0,
      tempImageData: null,

      // 图片相关状态
      hasImage: false,
      currentImage: null,
      imageX: 0,
      imageY: 0,
      imageScale: 1,

      // 文字工具状态
      textDialogVisible: false,
      textContent: "",
      textSize: 24,
      textColor: "#000000",
      textFont: "Microsoft YaHei",
      isAddingText: false,
      previewX: 0,
      previewY: 0,

      // 选项配置
      lineWidthOptions: [
        { value: 1, label: "1px" },
        { value: 2, label: "2px" },
        { value: 4, label: "4px" },
        { value: 6, label: "6px" },
        { value: 8, label: "8px" }
      ],
      predefineColors: [
        // 基础颜色
        "#000000", // 黑色
        "#FFFFFF", // 白色
        "#FF0000", // 红色
        "#00FF00", // 绿色
        "#0000FF", // 蓝色
        // 常用颜色
        "#FFA500", // 橙色
        "#FFFF00", // 黄色
        "#800080", // 紫色
        "#FFC0CB", // 粉色
        "#A52A2A", // 棕色
        // 浅色系
        "#FFB6C1", // 浅粉红
        "#98FB98", // 浅绿色
        "#87CEFA", // 浅蓝色
        "#DDA0DD", // 浅紫色
        "#F0E68C", // 浅黄色
        // 深色系
        "#8B0000", // 深红色
        "#006400", // 深绿色
        "#00008B", // 深蓝色
        "#4B0082", // 靛青色
        "#800000"  // 栗色
      ],
      commonColors: {
        basic: ["#000000", "#FFFFFF", "#FF0000", "#00FF00", "#0000FF"],
        warm: ["#FFA500", "#FFFF00", "#FFC0CB", "#A52A2A", "#FF69B4"],
        cool: ["#87CEEB", "#4169E1", "#800080", "#008080", "#40E0D0"]
      },
      // 文字选项配置
      textSizeOptions: [12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64],
      fontFamilyOptions: [
        "Microsoft YaHei",
        "SimSun",
        "SimHei",
        "KaiTi",
        "Arial",
        "Times New Roman"
      ],
      textPosition: { x: 0, y: 0 }
    }
  },
  computed: {
    getToolName() {
      const toolNames = {
        move: '移动',
        pencil: '铅笔',
        eraser: '橡皮擦',
        line: '直线',
        rect: '矩形',
        circle: '圆形',
        text: '文字'
      };
      return (tool) => toolNames[tool] || '选择工具';
    },
    canvasStyle() {
      return {
        transform: `translate(${this.offsetX}px, ${this.offsetY}px) scale(${this.scale})`,
        transformOrigin: 'center center',
        cursor: this.isDragging ? 'grabbing' : (this.currentTool === 'move' ? 'grab' : 'crosshair')
      };
    },
    previewLayerStyle() {
      return {
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        transform: `scale(${this.scale})`,
        transformOrigin: 'center center'
      };
    },
    textPreviewStyle() {
      return {
        position: 'absolute',
        left: `${this.previewX}px`,
        top: `${this.previewY}px`,
        transform: 'translate(-50%, -50%)',
        fontSize: `${this.textSize}px`,
        fontFamily: this.textFont,
        color: this.textColor,
        whiteSpace: 'pre-line',
        textAlign: 'center',
        userSelect: 'none',
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        padding: '2px 4px',
        borderRadius: '2px'
      };
    }
  },
  mounted() {
    this.initCanvas();
  },
  methods: {
    initCanvas() {
      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);
      this.saveToHistory(); // 保存初始状态
    },

    // 保存当前状态到历史记录
    saveToHistory() {
      const canvas = this.$refs.canvas;
      const imageData = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
      
      // 如果当前不在历史记录的末尾，删除当前位置之后的记录
      if (this.currentHistoryIndex < this.history.length - 1) {
        this.history = this.history.slice(0, this.currentHistoryIndex + 1);
      }
      
      // 添加新的状态
      this.history.push(imageData);
      
      // 如果历史记录超过最大长度，删除最早的记录
      if (this.history.length > this.maxHistoryLength) {
        this.history.shift();
      }
      
      this.currentHistoryIndex = this.history.length - 1;
    },

    // 撤销到上一步
    undo() {
      if (this.currentHistoryIndex > 0) {
        this.currentHistoryIndex--;
        const canvas = this.$refs.canvas;
        const ctx = canvas.getContext("2d");
        ctx.putImageData(this.history[this.currentHistoryIndex], 0, 0);
      }
    },
    setTool(tool) {
      if (this.isAddingText && tool !== 'text') {
        this.$message.warning('请先完成文字添加');
        return;
      }
      
      this.currentTool = tool;
      
      if (tool === "text") {
        this.textContent = "";
        this.textColor = this.strokeColor;
        this.textSize = 24;
        this.textFont = "Microsoft YaHei";
        this.textDialogVisible = true;
      }
    },
    setColor(color) {
      this.strokeColor = color;
      if (this.currentTool === "eraser") {
        this.currentTool = "pencil";
      }
    },
    getScaledCoordinates(event) {
      const rect = event.target.getBoundingClientRect();
      const x = (event.clientX - rect.left) / this.scale;
      const y = (event.clientY - rect.top) / this.scale;
      return { x, y };
    },
    // 绘制风险图标
    drawRiskIcon(x, y, riskLevel) {
      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext('2d');
      const radius = this.riskIconSize / 2;

      // 保存当前画布状态
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      try {
        // 绘制圆形背景
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        
        // 设置颜色
        switch(riskLevel) {
          case 'normal':
            ctx.fillStyle = '#67c23a';
            break;
          case 'medium':
            ctx.fillStyle = '#e6a23c';
            break;
          case 'high':
            ctx.fillStyle = '#f56c6c';
            break;
          case 'severe':
            ctx.fillStyle = '#ff0000';
            break;
        }
        
        ctx.fill();

        // 绘制白色边框
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 添加阴影效果
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // 重置阴影
        ctx.shadowColor = 'transparent';
        this.saveToHistory();
      } catch (error) {
        console.error('绘制风险图标时出错:', error);
        // 恢复原始画布内容
        ctx.putImageData(imageData, 0, 0);
      }
    },

    handleMouseDown(event) {
      // 如果是文字工具模式或风险图标模式，不处理鼠标事件
      if (this.currentTool === "text" || this.isAddingText || this.currentTool.startsWith('risk-')) {
        return;
      }

      // 如果是移动工具，处理拖拽
      if (this.currentTool === "move") {
        this.isDragging = true;
        this.dragStartX = event.clientX - this.offsetX;
        this.dragStartY = event.clientY - this.offsetY;
        return;
      }

      const { x, y } = this.getScaledCoordinates(event);

      this.isDrawing = true;
      this.startX = x;
      this.startY = y;
      this.lastX = x;
      this.lastY = y;

      // 保存当前画布状态
      if (["line", "rect", "circle"].includes(this.currentTool)) {
        const canvas = this.$refs.canvas;
        const ctx = canvas.getContext("2d");
        this.tempImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      }
    },
    handleMouseMove(event) {
      // 处理画布拖拽
      if (this.isDragging && this.currentTool === "move") {
        this.offsetX = event.clientX - this.dragStartX;
        this.offsetY = event.clientY - this.dragStartY;
        return;
      }

      const { x, y } = this.getScaledCoordinates(event);

      // 更新文字预览位置
      if (this.isAddingText && this.currentTool === "text") {
        this.previewX = x;
        this.previewY = y;
        return;
      }

      // 如果不是绘画状态，不处理
      if (!this.isDrawing) {
        return;
      }

      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext("2d");

      switch (this.currentTool) {
        case "pencil":
          ctx.beginPath();
          ctx.moveTo(this.lastX, this.lastY);
          ctx.lineTo(x, y);
          ctx.strokeStyle = this.strokeColor;
          ctx.lineWidth = this.lineWidth;
          ctx.lineCap = "round";
          ctx.stroke();
          this.lastX = x;
          this.lastY = y;
          break;

        case "eraser":
          ctx.beginPath();
          ctx.moveTo(this.lastX, this.lastY);
          ctx.lineTo(x, y);
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = this.lineWidth;
          ctx.lineCap = "round";
          ctx.stroke();
          this.lastX = x;
          this.lastY = y;
          break;

        case "line":
        case "rect":
        case "circle":
          // 恢复保存的画布状态
          ctx.putImageData(this.tempImageData, 0, 0);
          
          ctx.beginPath();
          ctx.strokeStyle = this.strokeColor;
          ctx.lineWidth = this.lineWidth;

          if (this.currentTool === "line") {
            // 绘制直线
            ctx.moveTo(this.startX, this.startY);
            ctx.lineTo(x, y);
          } else if (this.currentTool === "rect") {
            // 绘制矩形
            const width = x - this.startX;
            const height = y - this.startY;
            ctx.rect(this.startX, this.startY, width, height);
            if (this.isFillEnabled) {
              ctx.fillStyle = this.fillColor;
              ctx.fill();
            }
          } else if (this.currentTool === "circle") {
            // 绘制圆形
            const radius = Math.sqrt(
              Math.pow(x - this.startX, 2) + Math.pow(y - this.startY, 2)
            );
            ctx.arc(this.startX, this.startY, radius, 0, Math.PI * 2);
            if (this.isFillEnabled) {
              ctx.fillStyle = this.fillColor;
              ctx.fill();
            }
          }

          ctx.stroke();
          this.saveToHistory();
          break;
      }
    },
    handleMouseUp(event) {
      // 如果是文字工具模式，不处理鼠标事件
      if (this.currentTool === "text" || this.isAddingText) {
        return;
      }

      // 结束拖拽
      if (this.isDragging) {
        this.isDragging = false;
        return;
      }

      this.isDrawing = false;
      this.tempImageData = null;
    },
    handleMouseLeave(event) {
      // 如果是文字工具模式，不处理鼠标事件
      if (this.currentTool === "text" || this.isAddingText) {
        return;
      }

      // 结束拖拽
      if (this.isDragging) {
        this.isDragging = false;
        return;
      }

      this.isDrawing = false;
      this.tempImageData = null;
    },
    saveImage() {
      const canvas = this.$refs.canvas;
      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `canvas-${Date.now()}.png`;
      link.href = image;
      link.click();
    },
    triggerImageUpload() {
      this.$refs.fileInput.click();
    },
    handleImageUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = e => {
        const img = new Image();
        img.onload = () => {
          // 计算适当的缩放比例，使图片适应画布
          const scaleX = this.canvasWidth / img.width;
          const scaleY = this.canvasHeight / img.height;
          this.imageScale = Math.min(scaleX, scaleY, 1); // 不超过原始大小

          this.currentImage = img;
          this.hasImage = true;
          
          // 计算居中位置
          const scaledWidth = img.width * this.imageScale;
          const scaledHeight = img.height * this.imageScale;
          this.imageX = (this.canvasWidth - scaledWidth) / 2;
          this.imageY = (this.canvasHeight - scaledHeight) / 2;

          // 确保在下一个渲染周期绘制图片
          this.$nextTick(() => {
            this.drawImage();
          });
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    },
    drawImage() {
      if (!this.currentImage) return;

      const canvas = this.$refs.canvas;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // 保存当前画布状态
      const imageData = ctx.getImageData(0, 0, this.canvasWidth, this.canvasHeight);

      // 清空画布
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);

      // 绘制图片
      const scaledWidth = this.currentImage.width * this.imageScale;
      const scaledHeight = this.currentImage.height * this.imageScale;
      
      try {
        ctx.drawImage(
          this.currentImage,
          this.imageX,
          this.imageY,
          scaledWidth,
          scaledHeight
        );

        // 恢复之前的绘画内容
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = this.canvasWidth;
        tempCanvas.height = this.canvasHeight;
        const tempCtx = tempCanvas.getContext("2d");
        tempCtx.putImageData(imageData, 0, 0);
        
        // 使用globalCompositeOperation来保持图片在底层
        ctx.globalCompositeOperation = "destination-over";
        ctx.drawImage(tempCanvas, 0, 0);
        ctx.globalCompositeOperation = "source-over";
      } catch (error) {
        console.error("绘制图片时出错:", error);
        // 恢复原始画布内容
        ctx.putImageData(imageData, 0, 0);
      }
    },
    moveImage(direction) {
      const step = 10;
      switch (direction) {
        case "left":
          this.imageX -= step;
          break;
        case "right":
          this.imageX += step;
          break;
        case "up":
          this.imageY -= step;
          break;
        case "down":
          this.imageY += step;
          break;
      }
      this.drawImage();
    },
    scaleImage(factor) {
      this.imageScale *= factor;
      this.drawImage();
    },
    clearCanvas() {
      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);
      this.hasImage = false;
      this.currentImage = null;
      this.imageX = 0;
      this.imageY = 0;
      this.imageScale = 1;
      this.saveToHistory();
    },
    handleCanvasClick(event) {
      const { x, y } = this.getScaledCoordinates(event);

      // 处理风险图标
      if (this.currentTool.startsWith('risk-')) {
        this.drawRiskIcon(x, y, this.currentTool.split('-')[1]);
        return;
      }

      if (!this.isAddingText || this.currentTool !== "text") {
        return;
      }

      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext('2d');

      // 保存当前画布状态
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      try {
        // 设置文字样式
        ctx.save();
        ctx.font = `${this.textSize}px ${this.textFont}`;
        ctx.fillStyle = this.textColor;
        ctx.textBaseline = "middle";
        ctx.textAlign = "center";

        // 绘制文本行
        const lines = this.textContent.split('\n');
        const lineHeight = this.textSize * 1.2;
        const totalHeight = lineHeight * (lines.length - 1);
        const startY = y - totalHeight / 2;

        // 在画布上绘制每一行文字
        lines.forEach((line, index) => {
          const lineY = startY + (index * lineHeight);
          ctx.fillText(line.trim(), x, lineY);
        });

          ctx.restore();
          this.saveToHistory();

          // 重置工具状态
          this.isAddingText = false;
          this.currentTool = "pencil";
          this.textContent = "";

        // 显示成功消息
        this.$message.success("文字添加成功");
      } catch (error) {
        // 如果出错，恢复画布状态
        ctx.putImageData(imageData, 0, 0);
        console.error('Error drawing text:', error);
        this.$message.error("添加文字失败，请重试");
      }
    },
    resetTextTool() {
      this.currentTool = "pencil";
      this.textContent = "";
      this.textDialogVisible = false;
    },
    handleTextDialogClose() {
      this.resetTextTool();
    },
    confirmAddText() {
      const trimmedText = this.textContent.trim();
      if (!trimmedText) {
        this.$message.warning("请输入文字内容");
        return;
      }

      this.textContent = trimmedText;
      this.textDialogVisible = false;
      this.isAddingText = true;

      // 显示提示消息
      this.$message({
        message: "请点击画布选择文字位置",
        type: "info",
        duration: 0,
        showClose: true
      });
    },
    
    cancelAddText() {
      this.textDialogVisible = false;
      this.textContent = "";
      this.currentTool = "pencil";
      this.isAddingText = false;
    },
    zoomIn() {
      const newScale = Math.min(this.scale + this.scaleStep, this.maxScale);
      if (newScale !== this.scale) {
        this.scale = newScale;
        this.$message.success(`缩放比例: ${Math.round(this.scale * 100)}%`);
      }
    },
    zoomOut() {
      const newScale = Math.max(this.scale - this.scaleStep, this.minScale);
      if (newScale !== this.scale) {
        this.scale = newScale;
        this.$message.success(`缩放比例: ${Math.round(this.scale * 100)}%`);
      }
    },
    resetZoom() {
      this.scale = 1;
      this.$message.success("已重置缩放");
    },
    resetPosition() {
      this.offsetX = 0;
      this.offsetY = 0;
      this.$message.success("已重置位置");
    },
    handleWheel(event) {
      // 按住Ctrl键时才进行缩放
      if (!event.ctrlKey) return;

      // 获取鼠标在画布上的相对位置
      const rect = event.target.getBoundingClientRect();
      const mouseX = event.clientX - rect.left;
      const mouseY = event.clientY - rect.top;

      // 计算鼠标相对于画布中心的偏移
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // 计算鼠标位置相对于当前变换后的画布位置
      const relativeX = (mouseX - centerX - this.offsetX) / this.scale;
      const relativeY = (mouseY - centerY - this.offsetY) / this.scale;

      // 根据滚轮方向计算新的缩放比例
      const delta = event.deltaY > 0 ? -this.scaleStep : this.scaleStep;
      const newScale = Math.min(Math.max(this.scale + delta, this.minScale), this.maxScale);

      if (newScale !== this.scale) {
        // 更新缩放比例
        this.scale = newScale;

        // 调整画布位置，使鼠标指向的点保持在相同的屏幕位置
        this.offsetX = mouseX - (relativeX * newScale + centerX);
        this.offsetY = mouseY - (relativeY * newScale + centerY);

        // 显示当前缩放比例
        this.$message.success(`缩放比例: ${Math.round(this.scale * 100)}%`);
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.text-input-container {
  .text-settings {
    margin-top: 15px;
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .text-preview {
    margin-top: 15px;
    padding: 10px;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    min-height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #fff;
  }
}

.canvas-page {
  :deep(.el-card__body) {
    height: calc(100vh - 120px);
    padding: 0;
    overflow: hidden;
  }
}

.canvas-board {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1d4c9c 0%, #0c2d63 100%);

    .tool-bar {
    padding: 16px 20px;
    display: flex;
    align-items: center;
    gap: 24px;
    background: #fff;
    border-bottom: 1px solid #dcdfe6;
    z-index: 100;

    .tool-group {
      display: flex;
      align-items: center;
      gap: 4px;

      :deep(.el-button) {
        padding: 8px;
        height: 32px;
        width: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        
        i {
          font-size: 16px;
        }
      }

      :deep(.el-select) {
        width: 80px;
      }

      :deep(.el-color-picker__trigger) {
        padding: 2px;
        width: 32px;
        height: 32px;
      }
    }

    :deep(.el-divider--vertical) {
      height: 20px;
      margin: 0 8px;
    }

    .risk-icon {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid #fff;
      box-shadow: 0 0 2px rgba(0, 0, 0, 0.2);

      &.normal {
        background-color: #67c23a;  // 绿色 - 一般风险
      }

      &.medium {
        background-color: #e6a23c;  // 黄色 - 中风险
      }

      &.high {
        background-color: #f56c6c;  // 红色 - 较大风险
      }

      &.severe {
        background-color: #ff0000;  // 深红色 - 高风险
      }
    }
  }

  .canvas-container {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    height: calc(100% - 72px);
    padding: 40px;
    background: transparent;
    overflow: auto;

    .canvas-wrapper {
      position: relative;
      padding: 0;
      background: #fff;
      border: 4px solid #409eff;
      box-shadow: 
        0 0 0 4px rgba(255, 255, 255, 0.8),
        0 0 0 8px rgba(64, 158, 255, 0.6),
        0 0 30px rgba(0, 0, 0, 0.3);

      canvas {
        display: block;
        background-color: #fff;
        cursor: crosshair;
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
      }
    }

    .text-preview {
      position: absolute;
      pointer-events: none;
      user-select: none;
      white-space: pre-line;
      transform: translate(-50%, -50%);
      background-color: rgba(255, 255, 255, 0.5);
      padding: 2px 4px;
      border-radius: 2px;
    }
  }

  .active {
    background-color: #409eff;
    color: #fff;
  }
}
</style>
