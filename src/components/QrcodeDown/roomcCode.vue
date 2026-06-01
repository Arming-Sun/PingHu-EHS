<template>
  <space-dialog
    class="space-dialog"
    :title="dialog.title"
    :width="dialog.width"
    :visible.sync="dialog.visible"
  >
    <div
      class="qr-list"
      style="	display: flex;
	flex-wrap: wrap;
	align-items: center;"
    >
      <div
        v-for="(item, index) in qrList"
        :ref="`qr${index}`"
        :key="index"
        :style="
          'width: 320px; height:' +
            qrHeight +
            'px; border: 1px solid var(--border2Color); box-sizing: border-box; text-align: center; margin: 0 10px 20px 10px; padding-bottom:10px'
        "
        class="qr-content"
      >
        <img
          class="qr-img"
          :src="item.url"
          alt=""
          style="position: relative;
			width: 300px;
			height: 300px;
			margin: 10px auto 0;"
        />
        <div class="info">
          <p
            v-for="i in props"
            :key="i"
            style="font-size: 16px;
						margin: 0;
			line-height: 22px;
			color: var(--contentTextColor);"
            class="info-item"
          >
            {{ item[i] }}
          </p>
        </div>
      </div>
    </div>
    <template #footer>
      <el-button type="primary" @click="download">下 载</el-button>
      <el-button @click="dialog.visible = false">取 消</el-button>
    </template>
  </space-dialog>
</template>

<script>
import html2canvas from "html2canvas";
import QRCode from "qrcode";
import JSZip from "jszip";
import FileSaver from "file-saver";
export default {
  props: {
    // 将要渲染成二维码的字段名key
    qrcode: {
      type: String,
      default: ""
    },
    // 依次渲染字段
    props: {
      type: Array,
      default: () => []
    },
    nameProps: {
      type: Array,
      default: () => []
    },
    dir: {
      type: String,
      default: ""
    },
    qrHeight: {
      type: Number,
      default: 370
    }
  },
  data() {
    return {
      dialog: {
        visible: false,
        title: "",
        batch: false,
        width: "920px"
      },
      qrList: []
    };
  },
  methods: {
    openDialog(val) {
      this.qrList = [];
      // 初始化项目信息
      if (Array.isArray(val)) {
        this.dialog.title = `二维码批量下载(${val.length})`;
        let rows = val.length > 4 ? 4 : val.length;
        this.dialog.width = 340 * rows + 20 + "px";
        this.dialog.batch = true;
        val.forEach(item => {
          if (item[this.qrcode] !== "") {
            this.getQrCode(item);
          }
        });
      } else {
        this.dialog.title = `二维码下载`;
        this.dialog.width = "360px";
        this.dialog.batch = false;
        if (val[this.qrcode]) {
          this.getQrCode(val);
        }
      }
      this.dialog.visible = true;
    },
    // 查看二维码
    getQrCode(val) {
      let qrInfo = JSON.parse(val[this.qrcode]);

      let qrData = {};
      //2-设备，1-空间，3-巡更点
      console.log(qrInfo.objectType);
      switch (qrInfo.objectType) {
        case 1:
          qrData = {
            t: qrInfo.objectType,
            a: qrInfo.computerRoom.areaCode,
            c: qrInfo.computerRoom.code,
            i: qrInfo.computerRoom.id
          };
          break;
        case 2:
          qrData = {
            t: qrInfo.objectType,
            c: qrInfo.device.code,
            i: qrInfo.device.id
          };
          break;
        case 3:
          qrData = {
            t: qrInfo.objectType,
            a: qrInfo.patrolPoint.areaCode,
            c: qrInfo.patrolPoint.code,
            i: qrInfo.patrolPoint.id
          };
          break;
        default:
          break;
      }
      // QRCode.toDataURL(val[this.qrcode], { width: 300, height: 300, margin: 1, errorCorrectionLevel: 'H' })
      QRCode.toDataURL(JSON.stringify(qrData), {
        width: 300,
        height: 300,
        margin: 1,
        errorCorrectionLevel: "H"
      })
        .then(url => {
          this.qrList.push({
            ...val,
            url
          });
        })
        .catch(err => {
          console.warn(err);
        });
    },
    download() {
      if (this.dialog.batch) {
        this.batchQrcodeDownload();
      } else {
        this.singleQrcodeDownload();
      }
    },
    // div转base64图片
    batchQrcodeDownload() {
      const base64Array = [];
      this.qrList.forEach((item, index) => {
        let fileName = this.props
          .map(key => {
            return item[key];
          })
          .join("_");
        const name = fileName.replace(/\//g, "_");
        html2canvas(this.$refs[`qr${index}`][0], {
          imageTimeout: 0,
          logging: false,
          width: 320,
          height: this.qrHeight,
          x: 0,
          y: 0
        }).then(canvas => {
          console.log(canvas);
          const data = canvas
            .toDataURL()
            .replace(/^data:image\/(png|jpg);base64,/, "");
          base64Array.push({
            name: `${name}.png`,
            data
          });
          if (base64Array.length === this.qrList.length) {
            this.createZip(base64Array);
          }
        });
      });
    },
    // 字节流存入jszip中
    createZip(arr) {
      // 定义压缩包名
      const date = new Date();
      const year = date.getFullYear();
      const month = ("00" + (date.getMonth() + 1)).substr(-2, 2);
      const day = ("00" + date.getDate()).substr(-2, 2);
      const zipName = `${year}${month}${day}${this.dir}(${this.qrList.length}个)`;

      const zip = new JSZip();
      arr.forEach(item => {
        zip.file(item.name, item.data, { base64: true });
      });
      zip.generateAsync({ type: "blob" }).then(content => {
        FileSaver.saveAs(content, `${zipName}.zip`);
      });
    },
    singleQrcodeDownload() {
      let qrcode = this.qrList[0];
      var opts = {
        width: "320", //dom 原始宽度
        height: this.qrHeight
      };
      html2canvas(this.$refs[`qr${0}`][0], opts).then(canvas => {
        let a = document.createElement("a"); // 生成一个a元素
        let event = new MouseEvent("click"); // 创建一个单击事件
        let fileName = this.props
          .map(key => {
            return qrcode[key];
          })
          .join("_");
        a.download = `${fileName}.png`; // 设置图片名称
        a.href = canvas.toDataURL(); // 将生成的URL设置为a.href属性,url可以是base64
        a.dispatchEvent(event); // 触发a的单击事件
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.space-dialog ::v-deep {
  .el-dialog__header {
    padding: 13px 20px;
    background-color: #fafafa;
    .el-dialog__title {
      font-size: 14px;
      line-height: 24px;
      color: var(--mainTextColor);
    }
    .el-dialog__headerbtn {
      top: 16px;
    }
  }
  .el-dialog__body {
    padding: 30px 10px 10px 10px;
  }
  .el-dialog__footer {
    padding: 10px 20px;
    box-shadow: 0 -1px 2px 0 rgba(0, 0, 0, 0.06);
  }
}
</style>
