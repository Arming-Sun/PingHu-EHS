<template>
  <space-dialog
    class="space-dialog"
    :title="dialog.title"
    :width="dialog.width"
    :visible.sync="dialog.visible"
  >
    <div class="qr-list">
      <div v-for="(item, index) in qrList" :key="index" class="qr-content">
        <el-image :src="item.url" fit="cover"></el-image>
        <p class="code">{{ item.code }}</p>
        <p class="name">{{ item.name }}</p>
      </div>
    </div>
    <template #footer>
      <el-button type="primary" @click="download">下 载</el-button>
      <el-button @click="dialog.visible = false">取 消</el-button>
    </template>
  </space-dialog>
</template>

<script>
import QRCode from "qrcode";
import JSZip from "jszip";
import FileSaver from "file-saver";
export default {
  props: {
    // 名称
    name: {
      type: String,
      default: ""
    },
    // 编码
    code: {
      type: String,
      default: ""
    },
    // 将要渲染成二维码的字段名key
    qrcode: {
      type: String,
      default: ""
    },
    dir: {
      type: String,
      default: "二维码批量"
    }
  },
  data() {
    return {
      dialog: {
        visible: false,
        title: "",
        batch: false,
        width: "900px"
      },
      qrList: [],
      folderName: ""
    };
  },
  methods: {
    openDialog(val, folderName) {
      console.log(val);
      this.qrList = [];
      this.folderName = folderName || "";
      // 初始化项目信息
      if (Array.isArray(val)) {
        this.dialog.title = `二维码批量下载(${val.length})`;
        let rows = val.length > 4 ? 4 : val.length;
        this.dialog.width = 220 * rows + 20 + "px";
        this.dialog.batch = true;
        val.forEach(item => this.getQrCode(item));
      } else {
        this.dialog.title = `二维码下载`;
        this.dialog.width = "240px";
        this.dialog.batch = false;
        this.getQrCode(val);
      }
      this.dialog.visible = true;
    },
    // 查看二维码
    getQrCode(val) {
      QRCode.toDataURL(val[this.qrcode || this.code])
        .then(url => {
          this.qrList.push({
            url,
            code: val[this.code],
            name: val[this.name]
          });
        })
        .catch(err => {
          console.log(err);
        });
    },
    download() {
      if (this.dialog.batch) {
        this.batchQrcodeDownload();
      } else {
        this.singleQrcodeDownload();
      }
    },
    batchQrcodeDownload() {
      // 定义压缩包名
      const date = new Date();
      const year = date.getFullYear();
      const month = ("00" + (date.getMonth() + 1)).substr(-2, 2);
      const day = ("00" + date.getDate()).substr(-2, 2);
      const zipName =
        this.folderName ||
        `${year}${month}${day}${this.dir}(${this.qrList.length}个)`;
      const zip = new JSZip();
      const zipFolder = zip.folder(zipName);
      // base64导入zip，导入完毕下载
      this.qrList.forEach((item, index) => {
        console.log(item.url);
        zipFolder.file(
          `${item.code}_${item.name}.png`,
          item.url.replace(/^data:image\/(png|jpg);base64,/, ""),
          {
            base64: true
          }
        );
        if (index === this.qrList.length - 1) {
          zip.generateAsync({ type: "blob" }).then(function(content) {
            FileSaver.saveAs(content, zipName + ".zip");
          });
        }
      });
    },
    singleQrcodeDownload() {
      let qrcode = this.qrList[0];
      let a = document.createElement("a"); // 生成一个a元素
      let event = new MouseEvent("click"); // 创建一个单击事件
      a.download = `${qrcode.code}_${qrcode.name}.png`; // 设置图片名称
      a.href = qrcode.url; // 将生成的URL设置为a.href属性,url可以是base64
      a.dispatchEvent(event); // 触发a的单击事件
    }
  }
};
</script>

<style lang="scss" scoped>
.qr-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  .qr-content {
    width: 200px;
    height: 200px;
    border: 1px solid var(--border2Color);
    box-sizing: border-box;
    text-align: center;
    margin-right: 20px;
    margin-bottom: 20px;
    &:last-child,
    &:nth-child(4n) {
      margin-right: 0;
    }
    .el-image {
      width: 142px;
      height: 142px;
    }
    p {
      font-size: 12px;
      line-height: 20px;
      color: var(--contentTextColor);
    }
  }
}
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
    padding: 30px 20px 10px 20px;
  }
  .el-dialog__footer {
    padding: 10px 20px;
    box-shadow: 0 -1px 2px 0 rgba(0, 0, 0, 0.06);
  }
}
</style>
