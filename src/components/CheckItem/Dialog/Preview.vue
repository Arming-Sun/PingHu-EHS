<template>
  <space-dialog
    :title="dialog.title"
    width="480px"
    :visible.sync="dialog.visible"
  >
    <div class="mobile">
      <div class="mobile-page-title">巡检记录</div>
      <div class="mobile-page">
        <div class="mobile-page-content">
          <div class="part">
            <div class="part-title">巡检项</div>
            <div
              v-for="(item, index) in formList"
              :key="index"
              class="part-content"
            >
              <div v-if="item.contentType == 0" class="item switch">
                <div :class="[item.required ? 'require' : '', 'label']">
                  {{ item.checkContent }}
                </div>
                <div class="value">
                  <el-switch
                    v-model="item.selectNormalItem"
                    active-text="正常"
                    active-value="正常"
                    inactive-value="异常"
                    inactive-text="异常"
                    @change="changeSwitch(item.selectNormalItem)"
                  >
                    )
                  </el-switch>
                </div>
              </div>
              <div v-if="item.contentType == 1" class="item input">
                <div>
                  <div :class="[item.required ? 'require' : '', 'label']">
                    {{ item.checkContent }}
                  </div>
                  <div class="numberstyle">参考值：30~40(℃)</div>
                </div>
                <div class="value">
                  <div class="input">请输入</div>
                </div>
              </div>
              <div v-if="item.contentType == 2" class="item text-area">
                <div :class="[item.required ? 'require' : '', 'label']">
                  {{ item.checkContent }}
                </div>
                <div class="value">
                  <p class="placeholder">请输入文字描述</p>
                  <p class="limit">0/200</p>
                </div>
              </div>
              <div
                v-if="item.contentType == 3 || item.contentType == 4"
                class="item image"
              >
                <div :class="[item.required ? 'require' : '', 'label']">
                  {{ item.checkContent }}
                </div>
                <div class="value">最多拍摄3张</div>
                <div class="image-list">
                  <i class="el-icon-camera-solid"></i>
                  <i class="el-icon-camera-solid"></i>
                  <i class="el-icon-camera-solid"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <template #footer>
      <el-button type="primary" @click="dialog.visible = false"
        >确 认</el-button
      >
    </template>
  </space-dialog>
</template>

<script>
export default {
  data() {
    return {
      dialog: {
        visible: false,
        title: "预览巡检顺序"
      },
      formList: [],
      value1: true
    };
  },
  methods: {
    openDialog(val) {
      this.dialog.visible = true;
      console.log(val);
      this.formList = [...val];
    },
    changeSwitch(val) {
      console.log(val);
    }
  }
};
</script>

<style lang="scss" scoped>
.mobile {
  position: relative;
  width: 285px;
  height: 545px;
  margin: 0 auto;
  background: url("~@/assets/images/mobile_border.png") no-repeat 100% 100%;
  .mobile-page-title {
    padding-top: 30px;
    padding-left: 35px;
    height: 60px;
    font-size: 12px;
    color: var(--mainTextColor);
    line-height: 16px;
  }
  .mobile-page {
    width: 100%;
    padding: 0 13px 0 10px;
    overflow-y: auto;
    .mobile-page-content {
      padding: 12px 8px;
      height: 460px;
      overflow-x: hidden;
      overflow-y: auto;
      // background: #fafafa;
      box-sizing: border-box;
      .part {
        border-radius: 12px;
        background: #fff;
        .part-title {
          width: 100%;
          height: 36px;
          line-height: 36px;
          padding: 0px 10px;
          font-size: 14px;
          font-weight: bold;
          border-bottom: 1px solid var(--border2Color);
        }
        .part-content {
          padding: 0 10px;
          width: 100%;
          border-bottom: 1px solid var(--border2Color);
          .item {
            width: 100%;
            padding: 16px 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            &:not(:last-child) {
              border-bottom: 1px solid var(--border2Color);
            }
            .label {
              position: relative;
              flex: 1;
              padding-right: 15px;
              font-size: 12px;
              line-height: 18px;
              color: var(--mainTextColor);
              &.require::after {
                position: relative;
                content: "*";
                color: red;
                right: -4px;
              }
            }
            .numberstyle {
              font-size: 12px;
              color: #bfbfbf;
              line-height: 17px;
            }
            .value {
              width: 50px;
              flex-shrink: 0;
            }
            &.input {
              .input {
                width: 100%;
                height: 30px;
                background: #fafafa;
                text-align: center;
                font-size: 12px;
                line-height: 30px;
                color: #bfbfbf;
              }
            }
            &.image {
              flex-wrap: wrap;
              .value {
                font-size: 12px;
                line-height: 18px;
                color: #bfbfbf;
                text-align: right;
                width: 80px;
              }
              .image-list {
                width: 100%;
                display: flex;
                flex-wrap: wrap;
                align-content: flex-start;
                i {
                  width: 44px;
                  height: 44px;
                  text-align: center;
                  line-height: 44px;
                  color: #ddd;
                  background: #f8f8f8;
                  font-size: 18px;
                  margin-top: 10px;
                  margin-right: 10px;
                }
              }
            }
            &.text-area {
              flex-wrap: wrap;
              .value {
                margin-top: 10px;
                width: 100%;
                height: 70px;
                background: #fafafa;
                padding: 8px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                p {
                  font-size: 12px;
                  line-height: 18px;
                  color: #bfbfbf;
                  &:last-child {
                    text-align: right;
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
.el-switch ::v-deep {
  .el-switch__label {
    position: absolute;
    display: none;
    color: #fff;
    &.is-active {
      display: block;
    }
  }
  .el-switch__label--left {
    z-index: 9;
    left: 22px;
  }
  .el-switch__label--right {
    z-index: 9;
    right: -7px;
  }
  .el-switch__core,
  .el-switch__label {
    width: 50px !important;
  }
}
</style>
