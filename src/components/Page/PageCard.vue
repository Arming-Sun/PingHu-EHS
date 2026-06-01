<template>
  <div class="page-card" :class="{ 'has-bottom': $slots.bottom }">
    <div
      v-if="$slots.header || title"
      class="page-card__header"
      :class="{ 'border-bottom': border || $slots.sider }"
    >
      <span class="card-title" :class="{ dot: dot }">
        <i v-if="goBack" class="iconfont iconfanhui" @click="goBack"></i>
        {{ title }}
        <span v-if="subTitle" class="sub-title">{{ subTitle }}</span>
        <slot name="subTitle"></slot>
      </span>
      <div v-if="$slots.header" class="card-control-groups">
        <slot name="header"></slot>
      </div>
    </div>
    <div class="page-card-body" :class="{ 'has-sider': $slots.sider }">
      <div v-if="$slots.sider" class="page-card-sider__content">
        <slot name="sider"></slot>
      </div>
      <div class="page-card__content">
        <slot></slot>
      </div>
    </div>
    <div v-if="$slots.bottom" class="page-card-bottom">
      <div class="page-card-bottom__content">
        <slot name="bottom"></slot>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * 组件封装说明
 * 属性-title: 传入之后，渲染头部左侧标题（带圆点）
 * 属性-border: 传入true，渲染头部下边框
 * slot-header: 头部右侧控制组
 * slot: 内容部分
 * 当属性-title和slot-header都没有传入时，头部隐藏，渲染结果为一个padding:20px的白色卡片
 */
export default {
  name: "PageCard",
  props: {
    title: String, // 标题
    subTitle: {
      // 副标题
      type: String,
      default: ""
    },
    border: {
      type: Boolean,
      default: false
    }, // 头部是否带下边框
    dot: {
      type: Boolean,
      default: false
    }, // 头部是否带下边框
    goBack: {
      type: Function,
      default: null
    } // 头部是否带下边框
  }
};
</script>

<style lang="scss" scoped>
.page-card.has-bottom {
  margin-bottom: 20px;
}
.page-card ::v-deep {
  background: #fff;
  border-radius: 2px;
  width: 100%;
  min-height: calc(100% - 20px);
  .page-card__header {
    height: 50px;
    padding-left: 20px;
    padding-right: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    &.border-bottom {
      border-bottom: 1px solid var(--border2Color);
    }
    .card-title {
      position: relative;
      color: var(--mainTextColor);
      font-size: 14px;
      line-height: 30px;
      font-family: "PingFangSC-Regular, PingFang SC";
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      .iconfont {
        font-size: 14px;
        padding: 10px;
        padding-left: 0px;
        cursor: pointer;
        color: #bcbcbc;
      }
      .sub-title {
        font-size: 14px;
        margin-left: 15px;
        color: var(--mainTextColor);
        font-weight: normal;
        font-family: "PingFangSC-Regular, PingFang SC";
        line-height: 30px;
      }
      &.dot {
        padding-left: 14px;
        font-weight: normal;
        .sub-title {
          font-size: 12px;
          margin-left: 20px;
          color: var(--contentTextColor);
        }
        &::after {
          content: "";
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #bfbfbf;
          position: absolute;
          top: 12px;
          left: 0px;
        }
      }
    }
    .card-control-groups {
      position: relative;
      .unit {
        color: var(--contentTextColor);
        font-size: 12px;
        line-height: 30px;
        text-align: right;
      }
    }
  }
  .page-card-body {
    width: 100%;
    height: calc(100% - 50px);
    &.has-sider {
      display: flex;
      .page-card-sider__content {
        width: 250px;
        height: 100%;
        flex-shrink: 0;
        border-right: 1px solid var(--border2Color);
        box-sizing: border-box;
        margin-right: -1px;
        .sider-title {
          width: 100%;
          height: 40px;
          padding: 0 20px;
          line-height: 40px;
          background: #fafafa;
          font-size: 12px;
          color: var(--mainTextColor);
          font-weight: bold;
          & + .sider-content {
            height: calc(100% - 40px);
          }
        }
        .sider-content {
          padding: 20px;
          height: 100%;
          overflow-y: auto;
        }
      }
      .page-card__content {
        flex: 1;
        width: 0;
        overflow-y: auto;
        border-left: 1px solid var(--border2Color);
        &::-webkit-scrollbar {
          width: 16px;
          height: 16px;
        }
        &::-webkit-scrollbar:vertical {
          width: 8px;
        }
        &::-webkit-scrollbar:horizontal {
          height: 8px;
        }
        &::-webkit-scrollbar-thumb {
          border-radius: 8px;
          padding-left: -10px;
          background-clip: padding-box;
          background-color: #e5e5e5;
        }
      }
    }
    .page-card__content {
      position: relative;
      padding: 20px;
      box-sizing: border-box;
    }
  }
  .page-card-bottom {
    position: fixed;
    bottom: 0;
    right: 0;
    width: 100%;
    height: 50px;
    background: #fff;
    box-shadow: 0 -1px 2px 0 rgba(0, 0, 0, 0.06);
    padding-right: 20px;
    box-sizing: border-box;
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
  }
}
</style>
