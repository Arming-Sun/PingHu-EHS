<template>
  <el-pagination
    v-if="searchForm"
    :total="searchForm.totalCount"
    :page-size="searchForm.pageSize"
    :current-page="searchForm.curPage"
    @size-change="onChangePageSize"
    @current-change="onChangePageIndex"
  ></el-pagination>
</template>

<script>
export default {
  prop: {
    searchForm: {
      type: Object,
      default: {
        pageSize: 10,
        curPage: 1,
        totalCount: 0
      }
    },
    search: {
      type: Function,
      default: null
    }
  },
  data() {
    return {};
  },
  mounted() {
    console.log(123);
    console.log(this.searchForm);
  },
  methods: {
    onChangePageSize(pageSize) {
      this.searchForm.curPage = 1;
      this.searchForm.pageSize = pageSize;
      this.search();
    },
    onChangePageIndex(curPage) {
      this.searchForm.curPage = curPage;
      this.search();
    }
  }
};
</script>
