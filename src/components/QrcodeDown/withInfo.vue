<template>
  <space-dialog
    class="space-dialog"
    :title="dialog.title"
    :width="dialog.width"
    :visible.sync="dialog.visible"
  >
    <div
      class="qr-list"
      style="display: flex;
	flex-wrap: wrap;
	align-items: center;"
    >
      <div
        v-for="(item, index) in qrList"
        :ref="`qr${index}`"
        :key="index"
        class="qr-content"
        style="	width: 360px;
		height: 140px;
		border: 1px solid var(--border2Color);
		box-sizing: border-box;
		text-align: center;
		margin: 0 10px 20px 10px;
		display: flex;
		align-items: flex-start;"
      >
        <img
          :src="item.url"
          alt=""
          style="	width: 130px;
			height: 130px;"
        />
        <div
          class="info"
          style="width: 220px;
			padding: 20px 10px 20px 0;"
        >
          <div
            v-for="(i, idx) in infoProps"
            :key="idx"
            class="item"
            style="	display: flex;"
          >
            <p
              class="label"
              style="
					white-space: nowrap;font-size: 12px;
			line-height: 20px;
			color: var(--contentTextColor); margin: 0;"
            >
              {{ i.label }}：
            </p>
            <p
              class="value"
              style="word-wrap: break-word; font-size: 12px;
			line-height: 20px;
			color: var(--contentTextColor); margin: 0;"
            >
              {{ item[i.prop] }}
            </p>
          </div>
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
    // 左侧信息渲染配置项
    infoProps: {
      type: Array,
      default: () => [
        { label: "资产设备名称", prop: "name" },
        { label: "资产设备编码", prop: "code" },
        { label: "资产录入日期", prop: "entryDate" },
        { label: "资产管理员", prop: "manager" }
      ]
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
      this.qrList = [];
      this.folderName = folderName || "";
      // 初始化项目信息
      if (Array.isArray(val)) {
        this.dialog.title = `二维码批量下载(${val.length})`;
        let rows = val.length > 3 ? 3 : val.length;
        this.dialog.width = 380 * rows + 20 + "px";
        this.dialog.batch = true;
        val.forEach(item => this.getQrCode(item));
      } else {
        this.dialog.title = `二维码下载`;
        this.dialog.width = "400px";
        this.dialog.batch = false;
        this.getQrCode(val);
        console.log(val);
      }
      this.dialog.visible = true;
    },
    // 查看二维码
    getQrCode(val) {
      console.log(this.infoProps);
      QRCode.toDataURL(val[this.qrcode || this.folderName.code])
        .then(url => {
          let item = { url };
          this.infoProps.forEach(i => {
            item[i.prop] = val[i.prop];
          });
          this.qrList.push(item);
          console.log(item);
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
    // div转base64图片
    batchQrcodeDownload() {
      const base64Array = [];

      // base64导入zip，导入完毕下载
      this.qrList.forEach((item, index) => {
        html2canvas(this.$refs[`qr${index}`][0]).then(canvas => {
          base64Array.push({
            name: `${item[this.infoProps[0].prop]}_${index + 1}.png`,
            data: canvas
              .toDataURL()
              .replace(/^data:image\/(png|jpg);base64,/, "")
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
      html2canvas(this.$refs[`qr${0}`][0]).then(canvas => {
        let a = document.createElement("a"); // 生成一个a元素
        let event = new MouseEvent("click"); // 创建一个单击事件
        // 设置图片名称
        if (this.dir === "巡更点二维码") {
          a.download = "";
          this.infoProps.forEach((item, index) => {
            a.download += qrcode[item.prop];
            if (index !== this.infoProps.length - 1) {
              a.download += "_";
            } else {
              a.download += ".png";
            }
          });
        } else {
          a.download = `${qrcode[this.infoProps[0].prop]}.png`;
        }

        a.href = canvas.toDataURL(); // 将生成的URL设置为a.href属性,url可以是base64
        a.dispatchEvent(event); // 触发a的单击事件
      });
    }
  }
};
</script>

<style lang="scss" scoped>
// .qr-list {
// 	display: flex;
// 	flex-wrap: wrap;
// 	align-items: center;
// 	.qr-content {
// 		width: 360px;
// 		height: 140px;
// 		border: 1px solid var(--border2Color);
// 		box-sizing: border-box;
// 		text-align: center;
// 		margin-right: 20px;
// 		margin-bottom: 20px;
// 		display: flex;
// 		align-items: flex-start;
// 		&:last-child,
// 		&:nth-child(3n) {
// 			margin-right: 0;
// 		}
// 		.el-image {
// 			width: 138px;
// 			height: 138px;
// 		}
// 		.info {
// 			width: 220px;
// 			padding: 20px 10px 20px 0;
// 			.item {
// 				display: flex;
// 				.label {
// 					margin-right: 5px;
// 					white-space: nowrap;
// 				}
// 				.value {
// 					word-wrap: break-word;
// 				}
// 			}
// 		}
// 		p {
// 			font-size: 12px;
// 			line-height: 20px;
// 			color: var(--contentTextColor);
// 		}
// 	}
// }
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
