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
      this.$emit("download", this.qrList);
      this.dialog.visible = true;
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
