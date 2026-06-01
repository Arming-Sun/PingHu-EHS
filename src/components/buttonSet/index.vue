<template>
  <div class="buttonSet_all">
    <div v-if="data.length === 1">
      <el-button
        v-for="(item, index) in data[0]"
        :key="index"
        size="small"
        type="text"
        @click="item.handler(row, $event)"
      >
        {{ item.name }}
      </el-button>
    </div>
    <div v-else-if="data.length > 1">
      <el-button
        v-for="(item, index) in data[0]"
        :key="index"
        size="small"
        type="text"
        @click="item.handler(row, $event)"
      >
        {{ item.name }}
      </el-button>
      <el-button size="small" type="text">
        <el-dropdown trigger="hover">
          <span>
            <svg-icon name="more"></svg-icon>
          </span>
          <el-dropdown-menu slot="dropdown" class="dropdown-class">
            <el-dropdown-item
              v-for="(obj, index) in data[1]"
              :key="index"
              :v-permission="[obj.permission]"
            >
              <span class="span-btn" @click="obj.handler(row, $event)">{{
                obj.name
              }}</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </el-button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    btnData: {
      type: Array,
      default: function() {
        return [];
      }
    },
    row: {
      type: Object
    },
    option: {
      type: Object,
      default: function() {
        return {
          isHidden: true,
          showNum: 3,
          trigger: "click",
          placement: "left"
        };
      }
    }
  },
  data() {
    return {
      data: []
    };
  },
  computed: {},
  watch: {
    row(val) {
      this.init();
    }
  },
  created() {
    this.init();
  },
  beforeDestroy() {
    // eslint-disable-next-line no-undef
    // $('.buttonSet_style').remove()
  },
  methods: {
    init() {
      const arr = [];
      this.btnData.map(item => {
        if (item.v_if && item.v_noBtn) {
          if (item.v_if(this.row) && this.permissionJudge(item.v_noBtn))
            arr.push(item);
        } else if (item.v_if && !item.v_noBtn) {
          if (item.v_if(this.row)) arr.push(item);
        } else if (!item.v_if && item.v_noBtn) {
          if (this.permissionJudge(item.v_noBtn)) arr.push(item);
        } else {
          arr.push(item);
        }
      });
      if (arr.length > this.option.showNum && this.option.isHidden) {
        this.data = [
          arr.slice(0, this.option.showNum),
          arr.slice(this.option.showNum)
        ];
      } else {
        this.data = [arr];
      }
    },
    permissionJudge(value) {
      const authMenu = this.$store.getters.buttons; // 获取所有一级目录
      return authMenu[value];
    }
  }
};
</script>

<style lang="scss" scoped>
.moreLogo {
  font-size: 24px;
  color: var(--bisicColor);
}
.span-btn {
  display: inline-block;
  width: 100%;
}
.buttonSet_all {
  div {
    .el-button:first-child {
      padding-left: 0px;
    }
  }
}
::v-deep {
  .dropdown-class {
    padding: 5px 0;
    .el-dropdown-menu__item {
      line-height: 25px !important;
    }
  }
}
</style>
