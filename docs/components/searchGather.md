# searchGather

## 使用方式

```html

	
<searchGather ref="searchGather" @allSearch="allSearch"></searchGather>



import searchGather from 'views/financeStatement/billLedger/components/searchGather.vue';

  components: {
    searchGather
  },

 methods: {
	allSearch(val) {
			this.pageProps.currentPage = 1;
			this.searchForm = { ...this.searchForm, ...val };
			let params = {
				...this.searchForm,
				pageNo: this.pageProps.currentPage,
				pageSize: this.pageProps.pageSize
			};
			this.search();
			this.$refs.cardStatistics.queryBillLedgerPanel(params);
			this.queryBillLedgerTotal(params);
		},
 }

```

## 回调方法

|  **名称**  |  **说明**  |
| --- | --- |
|  allSearch  |  获取所有选中值  |