<template>
  <page-card v-loading="tableLoading" title="树和表格" class="deviceAccount">
    <template #sider>
      <div class="tree">
        <div class="tree-title">
          设备分类
          <el-button type="text" @click="setCheckedKeys">收起</el-button>
        </div>
        <div class="tree-search">
          <el-input
            v-model="filterText"
            placeholder="请输入"
            maxlength="20"
            suffix-icon="el-icon-search"
          ></el-input>
        </div>

        <el-button plain class="batch-edit" @click="editDevice('batch')"
          >批量编辑</el-button
        >
        <el-tree
          ref="tree"
          class="user-tree"
          node-key="id"
          highlight-current
          show-checkbox
          :data="treeData"
          :filter-node-method="filterNode"
          :props="treeProps"
          :expand-on-click-node="false"
          :check-on-click-node="true"
          @check="handleCheckChange"
        >
          <div slot-scope="{ node, data }" class="custom-tree-node">
            <div class="label">
              {{ data.label }}
              <i v-if="data.assetProperty && data.assetProperty != 1">{{
                data.assetPropertyName
              }}</i>
            </div>
            <el-popover
              :ref="`popover-${data.id}`"
              placement="bottom-end"
              trigger="click"
              width="80"
              popper-class="porover-class"
              @show="showPopover(data)"
            >
              <div @click.stop="">
                <el-button type="text" @click="editDevice('edit', node, data)"
                  >编辑</el-button
                >
              </div>
              <el-button slot="reference" type="text" class="more"
                >···</el-button
              >
            </el-popover>
          </div>
        </el-tree>
      </div>
    </template>
    <div class="head">
      <div class="top">
        <div class="left">
          <span>设备总数：{{ pageProps.total }}</span>
        </div>
      </div>
    </div>
    <space-table-page
      :action="search"
      max-height="574px"
      :columns="tableProps"
      :table-data="tableData"
      :selected="tableSelected"
      :search-props="searchProps"
      :page-props="pageProps"
      @filter-method="filterMethod"
    >
      <template #search>
        <el-input
          v-model="searchForm.searchInput"
          class="search-input"
          placeholder="请输入设备名称/编码"
          @keyup.enter.native="reSearch"
        >
          <em
            slot="suffix"
            class="el-input__icon el-icon-search"
            @click="reSearch"
          ></em>
        </el-input>

        <el-cascader
          ref="cascaderArea"
          v-model="searchForm.areaIds"
          style="margin-right: 6px; width: 280px"
          collapse-tags
          :options="areaSelector"
          :props="{
            label: 'name',
            value: 'id',
            children: 'children',
            emitPath: false,
            multiple: true,
            checkStrictly: false
          }"
          placeholder="所在位置"
          @change="areaSelectorChange"
        ></el-cascader>

        <el-button @click="reset">重置</el-button>
      </template>
      <template #searchBtns>
        <el-button
          v-permission="['assets_2_1_2']"
          type="primary"
          icon="el-icon-plus"
          class="addbtn"
          @click="addItem"
        >
          新 增
        </el-button>
        <el-button
          v-permission="['assets_2_1_16']"
          :loading="QRcodeLoading"
          @click="downloadQRcode"
        >
          下载二维码
        </el-button>
        <el-button
          v-permission="['assets_2_1_12']"
          :loading="exportLoading"
          @click="exprotExcels"
          >导 出</el-button
        >
        <!-- 金地导入按钮 -->
        <el-button
          v-permission="['gold_01_01']"
          :loading="iLoading"
          @click="goldImport"
          >导 入</el-button
        >
        <el-dropdown v-permission="['assets_2_1_1']" @command="batchImport">
          <el-button>
            导入
            <i class="el-icon-arrow-down el-icon--right"></i>
          </el-button>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="add">新增导入</el-dropdown-item>
            <el-dropdown-item command="change">修改导入</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </template>
      <template #multiple>
        <el-popover placement="top-start" width="146" trigger="click">
          <div class="operation-list">
            <div
              v-if="tableSelected.filter(i => i.processStatus == 0).length < 1"
              v-permission="['assets_2_1_10']"
              class="operation-item"
              @click="deleteItem({}, 0)"
            >
              删 除
            </div>
            <div
              v-if="tableSelected.filter(i => i.processStatus == 0).length < 1"
              v-permission="['assets_2_1_14']"
              class="operation-item"
              @click="alterationItem({}, 0)"
            >
              变更状态
            </div>
            <div
              v-if="tableSelected.filter(i => i.processStatus == 0).length < 1"
              v-permission="['assets_2_1_15']"
              class="operation-item"
              @click="batchEdit()"
            >
              编 辑
            </div>
          </div>
          <el-button
            slot="reference"
            v-permission="['assets_2_1_11']"
            :disabled="
              tableSelected.length === 0 ||
                tableSelected.filter(i => i.processStatus == 0).length
            "
          >
            批量处理
          </el-button>
        </el-popover>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="280px">
          <template #default="{ row, $index }">
            <el-button type="text" @click="handleAdd(row)">新增</el-button>
            <el-button type="text" @click="handleEdit(row)">编辑</el-button>
            <el-button type="text" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>
  </page-card>
</template>

<script>
export default {
  name: "TreeTable",
  data() {
    return {
      // 树形控件数据
      treeData: [
        {
          id: 1,
          label: "生产设备",
          assetProperty: 1,
          assetPropertyName: "自有",
          children: [
            {
              id: 11,
              label: "加工设备",
              assetProperty: 1,
              assetPropertyName: "自有"
            },
            {
              id: 12,
              label: "包装设备",
              assetProperty: 2,
              assetPropertyName: "租赁"
            }
          ]
        },
        {
          id: 2,
          label: "办公设备",
          assetProperty: 1,
          assetPropertyName: "自有",
          children: [
            {
              id: 21,
              label: "电脑设备",
              assetProperty: 1,
              assetPropertyName: "自有"
            },
            {
              id: 22,
              label: "打印设备",
              assetProperty: 2,
              assetPropertyName: "租赁"
            }
          ]
        }
      ],
      // 树形控件配置
      treeProps: {
        children: "children",
        label: "label"
      },
      filterText: "", // 树形过滤文本
      tableLoading: false, // 表格加载状态
      shrink: false, // 收缩状态
      showPanel: true, // 显示面板
      searchForm: {
        searchInput: "", // 搜索输入
        areaIds: [] // 区域选择
      },
      // 区域选择器数据
      areaSelector: [
        {
          id: 1,
          name: "生产区域",
          children: [
            { id: 11, name: "车间A" },
            { id: 12, name: "车间B" }
          ]
        },
        {
          id: 2,
          name: "办公区域",
          children: [
            { id: 21, name: "办公楼1层" },
            { id: 22, name: "办公楼2层" }
          ]
        }
      ],
      // 表格数据
      tableData: [],
      tableSelected: [], // 表格选中数据
      // 分页配置
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      },
      // 导出加载状态
      exportLoading: false,
      // 二维码加载状态
      QRcodeLoading: false,
      // 导入加载状态
      iLoading: false
    };
  },
  computed: {
    // 表格列配置
    tableProps() {
      return [
        {
          prop: "deviceCode",
          label: "设备编号",
          attrs: { minWidth: 120 }
        },
        {
          prop: "deviceName",
          label: "设备名称",
          attrs: { minWidth: 120 }
        },
        {
          prop: "deviceType",
          label: "设备类型",
          attrs: { minWidth: 120 }
        },
        {
          prop: "location",
          label: "所在位置",
          attrs: { minWidth: 150 }
        },
        {
          prop: "status",
          label: "设备状态",
          type: "enum",
          dict: [
            { label: "正常", value: 1 },
            { label: "维修中", value: 2 },
            { label: "报废", value: 3 }
          ],
          attrs: { minWidth: 100 }
        },
        {
          prop: "purchaseDate",
          label: "购置日期",
          attrs: { minWidth: 120 }
        }
      ];
    },
    // 搜索配置
    searchProps() {
      return {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      };
    }
  },
  watch: {
    // 监听树形过滤文本变化
    filterText(val) {
      this.$refs.tree.filter(val);
    }
  },
  created() {
    this.initData();
  },
  methods: {
    // 初始化数据
    initData() {
      this.search();
    },
    // 树节点过滤方法
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    // 显示更多操作
    showPopover(data) {
      // 关闭其他popover
      this.treeData.forEach(item => {
        if (item.id !== data.id) {
          this.$refs[`popover-${item.id}`]?.[0]?.doClose();
        }
      });
    },
    // 收起树形控件
    setCheckedKeys() {
      this.$refs.tree.setCheckedKeys([]);
    },
    // 树节点选中变化
    handleCheckChange() {
      this.search();
    },
    // 区域选择变化
    areaSelectorChange() {
      this.search();
    },
    // 搜索方法
    search() {
      this.tableLoading = true;
      // 模拟API调用
      setTimeout(() => {
        const mockData = [];
        for (let i = 1; i <= 20; i++) {
          mockData.push({
            id: i,
            deviceCode: `DEV${String(i).padStart(4, "0")}`,
            deviceName: `测试设备${i}`,
            deviceType: i % 2 === 0 ? "生产设备" : "办公设备",
            location: i % 2 === 0 ? "生产区域/车间A" : "办公区域/办公楼1层",
            status: Math.floor(Math.random() * 3) + 1,
            purchaseDate: "2024-01-01",
            processStatus: 0
          });
        }
        this.tableData = mockData;
        this.pageProps.total = 100;
        this.tableLoading = false;
      }, 500);
    },
    // 重置搜索
    reset() {
      this.searchForm = {
        searchInput: "",
        areaIds: []
      };
      this.$refs.tree.setCheckedKeys([]);
      this.search();
    },
    // 重新搜索
    reSearch() {
      this.pageProps.currentPage = 1;
      this.search();
    },
    // 收缩状态切换
    shrinkStatus() {
      this.shrink = !this.shrink;
    },
    // 表格筛选方法
    filterMethod(val) {
      console.log("筛选条件：", val);
      this.search();
    },
    // 新增设备
    addItem() {
      this.$message.success("点击了新增按钮");
    },
    // 下载二维码
    downloadQRcode() {
      if (this.tableSelected.length === 0) {
        this.$message.warning("请选择需要下载二维码的设备");
        return;
      }
      this.QRcodeLoading = true;
      setTimeout(() => {
        this.QRcodeLoading = false;
        this.$message.success("二维码下载成功");
      }, 1000);
    },
    // 导出Excel
    exprotExcels() {
      this.exportLoading = true;
      setTimeout(() => {
        this.exportLoading = false;
        this.$message.success("导出成功");
      }, 1000);
    },
    // 金地导入
    goldImport() {
      this.iLoading = true;
      setTimeout(() => {
        this.iLoading = false;
        this.$message.success("导入成功");
      }, 1000);
    },
    // 批量导入
    batchImport(command) {
      this.$message.success(`点击了${command === "add" ? "新增" : "修改"}导入`);
    },
    // 编辑设备
    editDevice(type, node, data) {
      if (type === "batch") {
        this.$message.success("点击了批量编辑按钮");
      } else {
        this.$message.success(`点击了编辑按钮：${data.label}`);
      }
      if (this.$refs[`popover-${data?.id}`]?.[0]) {
        this.$refs[`popover-${data.id}`][0].doClose();
      }
    },
    // 删除设备
    deleteItem() {
      this.$confirm("确认删除选中的设备吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          this.$message.success("删除成功");
          this.search();
        })
        .catch(() => {});
    },
    // 变更状态
    alterationItem() {
      this.$message.success("点击了变更状态按钮");
    },
    // 批量编辑
    batchEdit() {
      this.$message.success("点击了批量编辑按钮");
    },
    // 操作按钮配置
    btnData(row) {
      return [
        {
          label: "编辑",
          permission: ["assets_2_1_3"],
          disabled: row.processStatus !== 0,
          onClick: () => {
            this.$message.success(`点击了编辑按钮：${row.deviceName}`);
          }
        },
        {
          label: "删除",
          permission: ["assets_2_1_10"],
          disabled: row.processStatus !== 0,
          onClick: () => {
            this.deleteItem();
          }
        },
        {
          label: "变更状态",
          permission: ["assets_2_1_14"],
          disabled: row.processStatus !== 0,
          onClick: () => {
            this.alterationItem();
          }
        }
      ];
    }
  }
};
</script>

<style lang="scss" scoped>
.deviceAccount {
  height: 100%;
  ::v-deep {
    .page-card-body.has-sider .page-card-sider__content {
      width: 300px;
    }
    // .page-card-body .page-card__content {
    // 	padding-top: 8px;
    // 	overflow-y: auto;
    // }
  }
}
.search-input {
  width: 200px;
}
.el-dropdown {
  margin-left: 10px;
}
.operation-item {
  font-size: 12px;
  padding: 4px 0;
  cursor: pointer;
}
.operation-item:hover {
  background: #0000001a;
}
::v-deep .tree {
  .batch-edit {
    position: absolute;
    bottom: 20px;
    left: 20px;
    z-index: 1000;
  }
  .tree-title {
    width: 100%;
    height: 44px;
    line-height: 44px;
    background: #f5f5f5;
    display: flex;
    font-size: 12px;
    color: var(--contentTextColor);
    padding: 0 20px;
    justify-content: space-between;
  }
  .tree-search {
    margin: 20px 20px 12px;
  }
  .el-tree-node__content {
    overflow: inherit;
  }
  .custom-tree-node {
    flex: 1;
    // overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    height: 35px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    padding-right: 8px;
    position: relative;

    .hover {
      position: absolute;
      display: none;
      top: 20px;
      left: 100px;
      background: #fff;
      border: 1px solid var(--border2Color);
      border-radius: 2px;
      padding: 8px 20px;
      line-height: 20px;
    }
    .label {
      display: flex;
      line-height: 20px;
      i {
        font-style: normal;
        display: block;
        // width: 40px;
        padding: 0 5px;
        height: 20px;
        background: #f1fbf1;
        border: 1px solid #a2dfa2;
        border-radius: 2px;
        font-size: 12px;
        color: #15af15;
        line-height: 20px;
        text-align: center;
        margin-left: 10px;
      }
      position: relative;
    }
    .el-button {
      width: 100%;
    }
    .custom-tree-node-label {
      padding-right: 28px;
    }
    .tree-node-item {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      margin-right: 10px;
      .tooltip {
        margin-top: 5px;
        margin-left: 8px;
      }
    }
    .more {
      display: none;
      font-size: 20px;
      font-weight: 600;
      transform: rotate(90deg);
      color: var(--textButtonColor);
    }
    &:hover {
      .more {
        display: inline-block;
      }
    }
  }
}
::v-deep {
  .el-cascader__tags {
    max-width: 190px !important;
    flex-wrap: nowrap;
  }
  .el-tree {
    height: calc(100vh - 265px);
    overflow-y: auto;
    overflow-x: hidden;
    font-size: 12px;
    color: var(--contentTextColor);
    .is-current {
      > .el-tree-node__content {
        background: var(--selectHighlightColor);
        color: var(--bisicColor);
        .more {
          display: inline-block;
        }
      }
    }
  }
  .el-tree-node__content {
    height: 30px;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
.head {
  width: 100%;
  // border: 1px solid var(--border2Color);
  margin-bottom: 20px;
  .top {
    font-size: 12px;
    color: var(--contentTextColor);

    height: 30px;
    display: flex;
    line-height: 30px;
    padding: 0 0px 0 0;
    justify-content: space-between;
    .left {
      width: 100%;
      height: 100%;
      background: var(--selectHighlightColor);
      border-left: 1px solid var(--bisicColor);
      padding-left: 18px;
    }
    span {
      margin-right: 15px;
    }
    .shrink {
      transform: rotate(180deg);
    }
  }
  .part-list {
    margin-top: 20px;
    width: 100%;
    height: 87px;
    position: relative;
    white-space: nowrap;
    .item {
      display: inline-block;
      width: 20%;
      border: 1px solid var(--border2Color);
      border-radius: 4px;
      height: 87px;
      &:hover {
        border: 1px solid var(--bisicColor);
      }
    }
    .scroll-btn {
      width: 14px;
      height: 20px;
      position: absolute;
      top: 50px;
      cursor: pointer;
    }
    .swiper-button-prev {
      left: 0;
      transform: rotate(180deg);
      &::after {
        display: none;
      }
    }
    .swiper-button-next {
      right: 0;
      &::after {
        display: none;
      }
    }
    .my-button-disabled {
      display: none;
    }
    .active {
      background: var(--selectHighlightColor);
      border: 1px solid var(--bisicColor);
    }
    .item-li {
      position: relative;
      border: 1px solid transparent;
      border-radius: 2px;
      cursor: pointer;
      box-sizing: border-box;
      p.label {
        font-size: 12px;
        padding: 20px 20px 0;
        color: var(--minorTextColor);
        line-height: 20px;
        margin-bottom: 8px;
      }
      p.value {
        font-size: 24px;
        padding: 0 20px 20px;
        line-height: 20px;
        color: var(--contentTextColor);
      }
    }
  }
}
</style>
<style lang="scss">
.porover-class {
  width: 80px;
  min-width: 80px;
  padding: 10px 0;
  .el-button--text {
    width: 100%;
    margin: 0;
    text-align: left;
    color: var(--contentTextColor);
    padding: 8px 16px;
    &:hover {
      background: #f5f7fa;
      opacity: 1;
    }
  }
}
</style>
