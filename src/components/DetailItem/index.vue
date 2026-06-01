<template>
  <div class="info-content">
    <div ref="label" class="label">{{ label }}</div>
    <div v-if="type === 'form'" class="form">
      <slot name="header"></slot>
      <el-row>
        <el-col
          v-for="item in formOption"
          :key="item.value"
          class="form-col"
          :span="item.span || span"
        >
          <div class="form-label">{{ item.label || "-" }}</div>
          <div v-if="item.isFill" class="form-content" />
          <div v-else-if="item.autoWrap" class="form-content">
            {{ cpGetValue(value[item.value], item.unit) }}
          </div>
          <el-tooltip
            v-else-if="isOver(value[item.value] + (item.unit || ''), item.span)"
            :content="cpGetValue(value[item.value], item.unit)"
            effect="light"
          >
            <div class="form-content nowrap">
              {{ cpGetValue(value[item.value], item.unit) }}
            </div>
          </el-tooltip>
          <div v-else class="form-content nowrap">
            {{ cpGetValue(value[item.value], item.unit) }}
          </div>
        </el-col>
      </el-row>
      <slot name="footer"></slot>
    </div>
    <div v-else-if="type === 'table'" class="table">
      <slot name="header"></slot>
      <el-table border :data="value">
        <el-table-column
          v-for="col in option"
          :key="col.value"
          :prop="col.value"
          :label="col.unit ? col.label + '(' + col.unit + ')' : col.label"
          :min-width="col.minWidth"
          :width="col.width"
          :fixed="col.fixed"
        />
      </el-table>
      <slot name="footer"></slot>
    </div>
    <div v-else-if="type === 'coverImg'" class="cover-img">
      <slot name="header"></slot>
      <el-image
        :src="
          value + '?x-oss-process=image/resize,h_' + option.height ||
            90 + ',m_lfit'
        "
        :style="{
          width: option.width || 120 + 'px',
          height: option.height || 90 + 'px',
          cursor: value ? 'pointer' : 'auto'
        }"
        class="detail-image"
        :preview-src-list="[value]"
      >
        <div v-if="!value" slot="error">
          <i class="iconfont iconzhanweitubiao" style="font-size:19px" />
        </div>
      </el-image>
      <slot name="footer"></slot>
    </div>
    <div v-else-if="type === 'imgList'" class="cover-img">
      <slot name="header"></slot>
      <el-row>
        <el-col
          v-for="(item, index) in value"
          :key="index"
          class="form-col"
          :span="item.span || span"
        >
          <div class="img-box">
            <div class="img-box-title">{{ item.title }}</div>
            <el-image
              class="detail-image"
              :src="
                item.url + '?x-oss-process=image/resize,h_' + item.height ||
                  option.height ||
                  90 + ',m_lfit'
              "
              :style="{
                width: item.width + 'px',
                height: item.height + 'px',
                cursor: item.url ? 'pointer' : 'auto'
              }"
              :preview-src-list="previewSrcList(value, index)"
            >
              <div v-if="!item.url" slot="error">
                <i class="iconfont iconzhanweitubiao" style="font-size:19px" />
              </div>
            </el-image>
          </div>
        </el-col>
      </el-row>
      <slot name="footer"></slot>
    </div>
    <slot v-else-if="type === 'slot'" />
    <div class="detail-child">
      <slot name="child" />
    </div>
  </div>
</template>

<script>
const judgeLen = str => {
  let strlen = 0;
  for (let i = 0; i < str.length; i++) {
    if (str.charCodeAt(i) > 255) {
      strlen += 2; // 如果是汉字，则字符串长度加2
    } else {
      strlen++;
    }
  }
  return strlen;
};
export default {
  name: "DetailItem",
  props: {
    label: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      default: "form"
    },
    option: {
      type: Array | Object,
      default: () => []
    },
    span: {
      type: Number,
      default: 8
    },
    value: {
      type: Array | Object | String,
      default: ""
    }
  },
  data() {
    return {
      formOption: []
    };
  },
  computed: {
    previewSrcList() {
      return (list, index) => {
        if (list?.length > 1 || index === 0) {
          return [...list.slice(index), ...list.slice(0, index)].reduce(
            (re, val) => {
              re.push(val.url);
              return re;
            },
            []
          );
        }
        return [list.url];
      };
    },
    /** 是否超过 */
    isOver() {
      return (val, span) => {
        if (this.$refs.label) {
          return (
            judgeLen(val) * 6 >
            (this.$refs.label.clientWidth / 24) * span - 114 - 50
          );
        }
        return false;
      };
    },
    cpGetValue() {
      return (val, unit) => {
        if (val || val === 0) {
          if (unit || unit === 0) {
            return val + " " + unit;
          } else {
            return val;
          }
        } else {
          return "-";
        }
      };
    }
  },
  watch: {
    option: {
      handler(val) {
        this.fillOption(val);
      },
      deep: true
    }
  },
  mounted() {
    this.fillOption(this.option);
  },
  methods: {
    /** 整理填充option */
    fillOption(val) {
      const fillOptionsFun = option => {
        let span = option.reduce((total, item) => {
          total -= item.span;
          return total;
        }, 24);
        const isFill = true;
        let lastSpan = option[option.length - 1].span;
        while (span > lastSpan) {
          option.push({ isFill, span: lastSpan });
          span -= lastSpan;
        }
        if (span > 0) {
          option.push({ isFill, span });
        }
        return option;
      };
      const optionList = [];
      // 输出本体+填充对象
      if (this.type === "form") {
        let currIndex = 0;
        let totalSpan = val[0].span || this.span;
        for (let i = 0; i < val.length; i++) {
          const next = Number(i) + 1;
          if (!val[i].span && val[i].span !== 0) val[i].span = this.span;
          // 把最后一组数组加上
          if (i >= val.length - 1) {
            optionList.push(
              ...fillOptionsFun(
                JSON.parse(JSON.stringify(val.slice(currIndex)))
              )
            );
            break;
          }
          if (!val[next].span && val[next].span !== 0)
            val[next].span = this.span;
          if (totalSpan + val[next].span > 24) {
            optionList.push(
              ...fillOptionsFun(
                JSON.parse(JSON.stringify(val.slice(currIndex, next)))
              )
            );
            currIndex = next;
            totalSpan = val[next].span;
          } else {
            totalSpan += val[next].span || this.span;
          }
        }
      }
      if (optionList.length > 0) {
        this.formOption = optionList;
      } else {
        this.formOption = val;
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.info-content {
  margin-top: 30px;
}
.label {
  font-size: 14px;
  color: var(--contentTextColor);
  line-height: 22px;
  margin-bottom: 20px;
}
.cover-img {
  .detail-image {
    width: 120px;
    height: 90px;
    border-radius: 2px;

    background: #f4f7fa;
    display: table-cell;
    text-align: center;
    vertical-align: middle;
  }
  ::v-deep {
    .el-image {
      width: 120px;
      height: 90px;
      border-radius: 2px;
    }
    .error-slot {
      background: #f4f7fa;
      display: table-cell;
      text-align: center;
      vertical-align: middle;
    }
  }
  img {
    cursor: pointer;
    border-radius: 2px;
  }
  .img-box {
    &-title {
      font-size: 12px;
      color: var(--contentTextColor);
      padding-bottom: 10px;
    }
  }
}
.form {
  border-left: 1px solid var(--border2Color);
  border-top: 1px solid var(--border2Color);
  font-size: 12px;
  line-height: 22px;
  &-col {
    display: flex;
  }
  &-label {
    border-right: 1px solid var(--border2Color);
    border-bottom: 1px solid var(--border2Color);
    min-width: 114px;
    max-width: 114px;
    padding: 8px 10px 8px 20px;
    color: var(--mainTextColor);
    background: #fafafa;
  }
  &-content {
    border-right: 1px solid var(--border2Color);
    border-bottom: 1px solid var(--border2Color);
    color: var(--contentTextColor);
    padding: 8px 10px 8px 20px;
    min-height: 40px;
    width: 100%;
  }
  .nowrap {
    white-space: nowrap; //强制不换行
    overflow: hidden; //超出部分隐藏
    text-overflow: ellipsis; //显示‘...’
  }
}
.table {
  .el-table {
    font-size: 12px;
    border: 1px solid #efefef;
    border-bottom: 0;
    border-right: 0;
    ::v-deep th,
    td {
      padding-bottom: 10px;
      border-right: 1px solid #efefef;
    }
    ::v-deep.cell {
      line-height: 20px;
    }
  }
}
.detail-child {
  margin-bottom: 20px;
  ::v-deep {
    .label {
      font-size: 12px;
      margin-bottom: 10px;
    }
  }
}
</style>
