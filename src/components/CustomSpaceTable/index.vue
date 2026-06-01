<template>
  <space-table-page
    v-loading="loading"
    :action="getData"
    :columns="columns"
    :table-data="tableData"
    :search-props="_filterBtnProps"
    :page-props="pageProps"
    @filter-method="handleFilterMethod"
    @sort-method="handleSortMethod"
  >
    <template #search>
      <template v-for="(item, index) in filters">
        <el-input
          v-if="item.type === 'input'"
          :key="index"
          v-model="query[item.key]"
          class="search-input"
          :placeholder="item.placeholder"
          @keyup.enter.native="reloadTable"
        >
          <em
            slot="suffix"
            class="el-input__icon el-icon-search"
            @click="reloadTable"
          ></em>
        </el-input>

        <el-date-picker
          v-if="item.type === 'daterange'"
          :key="index"
          v-model="dataRange"
          type="daterange"
          align="right"
          prefix-icon="el-icon-time"
          class="file-input"
          unlink-panels
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          :picker-options="item.pickerOptions || {}"
          @change="handleSelectDate"
        ></el-date-picker>
      </template>
    </template>

    <template #searchBtns>
      <el-button
        v-if="_filterBtnProps.exportBtn"
        v-permission="[_filterBtnProps.exportBtn.permission || '']"
        :loading="exportLoading"
        @click="exportTable"
        >{{ _filterBtnProps.exportBtn.label }}</el-button
      >

      <el-button
        v-if="_filterBtnProps.createBtn"
        v-permission="[_filterBtnProps.createBtn.permission || '']"
        type="primary"
        icon="el-icon-plus"
        class="addbtn"
        @click="createItem"
      >
        {{ _filterBtnProps.createBtn.label }}
      </el-button>
    </template>

    <!-- <template v-for="(item, index) in columns">
            <div v-if="item.render" :key="index">
                <component :is="renderComponent(item.render)" :row="scope.row" :index="scope.$index"></component>
            </div>
        </template> -->

    <template #columnAfter>
      <slot name="columnAfter" />
    </template>
  </space-table-page>
</template>

<script>
import { exportFile } from "@/utils/exportFile";
import { defaultFilterBtnProps } from "./helpers/config";

export default {
  name: "CustomSpaceTable",
  props: {
    service: {
      type: Function,
      default: () => null
    },
    columns: {
      type: Array,
      default: () => []
    },
    filters: {
      type: Array,
      default: () => []
    },
    filterBtnProps: {
      type: Object,
      default: () => {}
    },
    defaultQuery: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      loading: false,
      exportLoading: false,
      tableData: [],
      pageProps: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
        totalPage: 0
      },
      dataRange: [],
      query: {},
      list: [
        {
          render(h) {
            return h(
              "el-button",
              {
                props: {
                  type: "primary"
                },
                on: {
                  click: this.handleClick
                }
              },
              "Click Me"
            );
          }
        }
      ]
    };
  },
  computed: {
    _filterBtnProps() {
      return Object.assign(defaultFilterBtnProps, this.filterBtnProps);
    }
  },
  watch: {
    defaultQuery: {
      handler(val) {
        this.query = JSON.parse(JSON.stringify(val || {}));
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    getData() {
      if (!this.service) {
        console.log(`table请求service缺失`);
        return;
      }
      this.loading = true;
      const params = {
        ...this.query,
        curPage: this.pageProps.currentPage,
        pageSize: this.pageProps.pageSize
      };
      this.service(params)
        .then(res => {
          this.tableData = [...res.data];
          this.pageProps.totalPage = res.pageInfo.totalPage;
          this.pageProps.total = res.pageInfo.totalCount;
        })
        .finally(() => (this.loading = false));
    },

    reloadTable() {
      this.pageProps.currentPage = 1;
      this.getData();
    },
    resetTable() {
      this.query = this.defaultQuery;
      this.dataRange = [];
      this.pageProps.currentPage = 1;
      this.pageProps.pageSize = 10;
      this.getData();
    },

    handleFilterMethod(val) {
      this.pageProps.currentPage = 1;
      this.query = { ...this.query, ...val };
      this.getData();
    },

    handleSortMethod(val) {
      this.pageProps.currentPage = 1;
      this.query = { ...this.query, ...val };
      this.getData();
    },

    handleSelectDate(val) {
      this.query.startDate = val ? val[0] : "";
      this.query.endDate = val ? val[1] : "";
      this.pageProps.currentPage = 1;
      this.getData();
    },

    renderComponent(renderFn) {
      console.log("renderFn===", renderFn);
      const vm = this;
      return {
        name: "CustomColumn",
        functional: true,
        props: {
          row: Object,
          index: Number
        },
        render(h, ctx) {
          return renderFn.call(vm, h, {
            row: ctx.props.row,
            index: ctx.props.index
          });
        }
      };
    },

    exportTable() {
      const { method, service, fileName } = this._filterBtnProps.exportBtn;
      if (method) {
        typeof method === "function" && method();
        return;
      }
      if (!service) {
        console.log("缺失导出api地址");
        return;
      }
      service(this.query)
        .then(res => {
          exportFile(res, `${fileName || +new Date()}.xlsx`);
        })
        .finally(() => (this.exportLoading = false));
    },

    createItem() {
      const { method, url } = this._filterBtnProps.createBtn;
      if (method) {
        typeof method === "function" && method();
        return;
      }
      if (!url) {
        console.warn("新增 url 为空，请检查 createBtn 配置的 url");
        return;
      }
      this.$router.push({
        path: url
      });
    }
  }
};
</script>
