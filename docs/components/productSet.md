# productSet

```vue
<template>
	<space-dialog :append-to-body="true" :title="dialog.title" :visible.sync="dialog.visible" width="860px">
		<div class="content">
			<el-table class="space-table" :data="tableData" border style="width: 100%">
				<el-table-column type="index" label="序号" width="70"></el-table-column>
				<el-table-column prop="goodsTypeName" label="商品分类名称" width="180">
					<template slot-scope="scope">
						<el-input v-model="scope.row.goodsTypeName" maxlength="10" placeholder="请输入内容"></el-input>
					</template>
				</el-table-column>
				<el-table-column prop="goodsTypeCode" label="商品分类编码" width="180">
					<template slot-scope="scope">
						<el-input v-model="scope.row.goodsTypeCode" maxlength="10" placeholder="请输入内容"></el-input>
					</template>
				</el-table-column>

				<el-table-column prop="limitQuantity" label="商品选购数量上限" width="180">
					<template slot-scope="scope">
						<el-input
							v-model="scope.row.limitQuantity"
							oninput="value=value.replace(/[^0-9]/g, '').replace(/^0/, '')"
							maxlength="10"
							placeholder="商品选购数量"
						></el-input>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="180">
					<template slot-scope="scope">
						<el-button @click="upMove(scope)" :disabled="scope.$index === 0" type="text" size="small">
							上移
						</el-button>
						<el-button
							@click="downMove(scope)"
							:disabled="scope.$index === tableData.length - 1"
							type="text"
							size="small"
						>
							下移
						</el-button>
						<el-button @click="deleteClick(scope)" type="text" size="small">删除</el-button>
					</template>
				</el-table-column>
			</el-table>
			<div class="tenancyTableAfter">
				<el-button type="text" @click="onAddTable()">
					<i class="el-icon-plus"></i>
					添 加
				</el-button>
			</div>
		</div>
		<template slot="footer">
			<el-button type="primary" @click="onSubmit">提 交</el-button>
			<el-button @click="dialog.visible = false">取 消</el-button>
		</template>
	</space-dialog>
</template>

<script>
import api from '@/api/wisdomRestaurant/diningOperation';
import api2 from '@/api/wisdomRestaurant/boxkeeper';
export default {
	data() {
		return {
			dialog: {
				visible: false,
				title: '商品分类设置'
			},
			tableData: [
				{
					goodsTypeName: '',
					goodsTypeCode: ''
				}
			],
			baseInfo: {}
		};
	},
	methods: {
		openDialog(val) {
			this.baseInfo = val;
			this.dialog.visible = true;
			this.queryEnableGoodsTypeList();
		},
		// 回显
		queryEnableGoodsTypeList() {
			if (!this.baseInfo.canteenCode) return;
			let params = {
				projectCode: this.$store.state.user.activeProject.code,
				tenementCode: this.$store.state.user.activeProject.tenementCode,
				canteenCode: this.baseInfo.canteenCode,
				standCode: this.baseInfo.standCode
			};
			api.queryEnableGoodsTypeList(params).then(res => {
				let arr = res?.data || [];
				this.tableData = arr;
			});
		},
		onAddTable() {
			this.tableData.push({ goodsTypeName: '', goodsTypeCode: '' });
		},

		upMove({ row, $index }) {
			[this.tableData[$index], this.tableData[$index - 1]] = [this.tableData[$index - 1], this.tableData[$index]];
			this.tableData = [...this.tableData];
		},
		downMove({ row, $index }) {
			// 直接交换当前元素与后一个元素
			[this.tableData[$index], this.tableData[$index + 1]] = [this.tableData[$index + 1], this.tableData[$index]];
			this.tableData = [...this.tableData];
		},

		deleteClick(val) {
			let this_ = this;
			this.$confirm('是否确定删除？', '提示', {
				confirmButtonText: '确 定',
				cancelButtonText: '取消',
				type: 'warning'
			}).then(() => {
				if (val.row.id) {
					api2.deleteGoodsTypeById({ goodsTypeId: val.row.id }).then(() => {
						this_.tableData.splice(val.$index, 1);
					});
				} else {
					this_.tableData.splice(val.$index, 1);
				}
			});
		},
		onSubmit() {
			if (!this.baseInfo.canteenCode) {
				this.$message({
					duration: 1200,
					message: '请先配置餐厅',
					type: 'warning'
				});
				return;
			}
			if (this.tableData.some(item => !item.goodsTypeName || !item.goodsTypeCode)) {
				this.$message({
					duration: 1200,
					message: '不能为空',
					type: 'warning'
				});
				return;
			}
			let params = {
				canteenCode: this.baseInfo.canteenCode,
				standCode: this.baseInfo.standCode,
				goodsTypeList: this.tableData.map(item => {
					return {
						goodsTypeId: item.id || '',
						goodsTypeCode: item.goodsTypeCode,
						goodsTypeName: item.goodsTypeName,
						limitQuantity: Number(item.limitQuantity) || null
					};
				})
			};
			api
				.saveGoodsTypeInfoBatch(params)
				.then(res => {
					if (res.code == 200) {
						this.$message({
							duration: 1200,
							message: '提交成功',
							type: 'success'
						});
					}
					this.dialog.visible = false;
					this.$emit('rc-search');
				})
				.catch(() => {})
				.finally(() => {});
		}
	}
};
</script>
<style lang="scss" scoped>
.tenancyTableAfter {
	height: 40px;
	display: flex;
	align-items: center;
	justify-content: center;
	border: 1px solid #ebebeb;
	border-top: none;
	color: #4f7aff;
	font-size: 12px;
	margin-bottom: 5px;
}
</style>

```

## 使用方式

```vue
<productSet ref="productSet" @rc-search="search"></productSet>

 this.$refs.productSet.openDialog(val);

```