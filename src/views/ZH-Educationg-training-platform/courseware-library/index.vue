<template>
  <page-card
    :title="isDetailMode ? '详情' : $route.meta.title"
    border
    :go-back="isDetailMode ? handleBackToList : null"
    class="courseware-library"
  >
    <!-- 列表页面 -->
    <template v-if="!isDetailMode" #sider>
      <div class="tree-container">
        <div class="tree-header">
          <span>岗位架构</span>
          <el-button type="text" @click="handleCollapse">
            {{ isCollapsed ? "展开" : "收起" }}
          </el-button>
        </div>
        <div class="tree-search">
          <el-input
            v-model="filterText"
            placeholder="岗位名称"
            prefix-icon="el-icon-search"
            clearable
          />
        </div>
        <el-tree
          v-if="!isCollapsed"
          ref="positionTree"
          :data="treeData"
          :props="treeProps"
          :default-expanded-keys="defaultExpandedKeys"
          node-key="id"
          highlight-current
          :filter-node-method="filterNode"
          @node-click="handleNodeClick"
        />
      </div>
    </template>

    <space-table-page
      v-if="!isDetailMode"
      v-loading="tableLoading"
      :action="handleSearch"
      :columns="tableProps"
      :table-data="tableData"
      :search-props="searchProps"
      :page-props="pageProps"
    >
      <template #search>
        <el-input
          v-model="searchForm.coursewareName"
          class="search-input"
          placeholder="课件名称"
          @keyup.enter.native="handleSearch"
        >
          <em
            slot="suffix"
            class="el-input__icon el-icon-search"
            @click="handleSearch"
          />
        </el-input>

        <el-date-picker
          v-model="searchForm.createDate"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          style="width: 240px; margin-right: 10px;"
        />

        <el-button @click="handleReset">重置</el-button>
      </template>

      <template #searchBtns>
        <el-button type="primary" icon="el-icon-plus" @click="handleCreate">
          + 创建课件
        </el-button>
      </template>

      <template #coursewareCover="{ row }">
        <div v-if="row.coursewareCover" class="cover-image">
          <img :src="row.coursewareCover" alt="课件封面" />
        </div>
        <span v-else>-</span>
      </template>

      <template #isReferenced="{ row }">
        <el-tag :type="row.isReferenced ? 'success' : 'info'" size="small">
          {{ row.isReferenced ? "是" : "否" }}
        </el-tag>
      </template>

      <template #positionName="{ row }">
        <span>{{ row.positionName || "-" }}</span>
      </template>

      <template #columnAfter>
        <el-table-column label="操作" width="180" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleDetail(scope.row)">
              详情
            </el-button>
            <el-button type="text" @click="handleEdit(scope.row)">
              编辑
            </el-button>
            <el-button type="text" @click="handleDelete(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </template>
    </space-table-page>

    <!-- 详情页面 -->
    <div v-if="isDetailMode" class="detail-container">
      <!-- 基础信息 -->
      <detail-table
        title="基础信息"
        label-width="120px"
        :data="detailBasicInfo"
        :props="detailBasicProps"
      >
        <template #coursewareCover="{ data }">
          <div v-if="data.coursewareCover" class="cover-image-large">
            <img :src="data.coursewareCover" alt="课件封面" />
          </div>
          <span v-else>-</span>
        </template>
        <template #coursewareTags="{ data }">
          <el-tag
            v-for="(tag, index) in data.coursewareTags"
            :key="index"
            size="small"
            style="margin-right: 5px;"
          >
            {{ tag }}
          </el-tag>
          <span v-if="!data.coursewareTags || data.coursewareTags.length === 0"
            >-</span
          >
        </template>
      </detail-table>

      <!-- 课程内容 -->
      <div class="course-content-section">
        <div class="section-header">
          <span class="section-title">课程内容</span>
          <el-button
            v-if="courseContentList.length > 0"
            type="text"
            @click="handleToggleCourseContent"
          >
            {{ isCourseContentExpanded ? "收起" : "展开" }}
          </el-button>
        </div>
        <el-table
          v-if="isCourseContentExpanded && courseContentList.length > 0"
          :data="courseContentList"
          border
          style="width: 100%; margin-top: 15px;"
        >
          <el-table-column
            type="index"
            label="序号"
            width="60"
            align="center"
          />
          <el-table-column
            prop="coursewareName"
            label="课件名称"
            min-width="200"
          >
            <template slot-scope="scope">
              <span v-if="scope.row.isDirectory" class="directory-name">
                <i class="el-icon-folder"></i>
                {{ scope.row.coursewareName }}
              </span>
              <span v-else>{{ scope.row.coursewareName }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="coursewareType"
            label="课件类型"
            width="120"
            align="center"
          />
          <el-table-column
            prop="hours"
            label="课时"
            width="100"
            align="center"
          />
          <el-table-column
            prop="requiredWatchTime"
            label="必看时间(min)"
            width="140"
            align="center"
          />
          <el-table-column
            label="操作"
            width="200"
            align="center"
            fixed="right"
          >
            <template slot-scope="scope">
              <el-button
                v-if="scope.row.isDirectory"
                type="text"
                @click="handleViewDirectory(scope.row)"
              >
                查看
              </el-button>
              <template v-else>
                <el-button type="text" @click="handlePreview(scope.row)"
                  >预览</el-button
                >
                <span style="color: #dcdfe6;">|</span>
                <el-button type="text" @click="handleDownload(scope.row)"
                  >下载</el-button
                >
              </template>
            </template>
          </el-table-column>
        </el-table>
        <div v-else-if="courseContentList.length === 0" class="empty-content">
          暂无课程内容
        </div>
      </div>
    </div>
  </page-card>
</template>

<script>
export default {
  name: "CoursewareLibrary",
  data() {
    return {
      // 详情模式标识
      isDetailMode: false,
      // 当前查看的课件详情数据
      currentDetailId: null,
      // 树形控件相关
      filterText: "",
      isCollapsed: false,
      treeData: [],
      treeProps: {
        children: "children",
        label: "label"
      },
      defaultExpandedKeys: ["1"],
      selectedPositionId: null,
      // 表格加载状态
      tableLoading: false,
      // 搜索表单
      searchForm: {
        coursewareName: "",
        createDate: []
      },
      // 表格数据
      tableData: [],
      // 分页配置
      pageProps: {
        total: 0,
        currentPage: 1,
        pageSize: 10
      },
      // 搜索栏配置
      searchProps: {
        resetBtn: false,
        queryBtn: false,
        addBtn: false,
        filterBtn: true
      },
      // 详情数据
      detailBasicInfo: {},
      detailBasicProps: [
        { label: "课程名称", prop: "coursewareName", span: 12 },
        { label: "课程封面", prop: "coursewareCover", span: 12, slot: true },
        { label: "课程标签", prop: "coursewareTags", span: 12, slot: true },
        { label: "课程类型", prop: "coursewareType", span: 12 },
        { label: "课时", prop: "totalHours", span: 12 },
        { label: "制定人", prop: "formulator", span: 12 },
        { label: "创建人", prop: "creator", span: 12 },
        { label: "创建时间", prop: "createTime", span: 12 },
        { label: "最近变更时间", prop: "updateTime", span: 12 },
        { label: "课程详情", prop: "description", span: 24 },
        { label: "授课老师", prop: "teacher", span: 12 }
      ],
      // 课程内容列表
      courseContentList: [],
      // 课程内容展开/收起状态
      isCourseContentExpanded: true
    };
  },
  computed: {
    // 表格列配置
    tableProps() {
      return [
        {
          prop: "coursewareCover",
          label: "课件封面",
          slot: true,
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "coursewareName",
          label: "课件名称",
          attrs: { minWidth: 200 }
        },
        {
          prop: "positionName",
          label: "适用岗位",
          slot: true,
          attrs: { minWidth: 150 }
        },
        {
          prop: "totalHours",
          label: "总课时",
          attrs: { minWidth: 100, align: "center" }
        },
        {
          prop: "isReferenced",
          label: "是否被引用",
          slot: true,
          attrs: { minWidth: 120, align: "center" }
        },
        {
          prop: "creator",
          label: "创建人",
          attrs: { minWidth: 100 }
        },
        {
          prop: "createTime",
          label: "创建时间",
          attrs: { minWidth: 160 }
        },
        {
          prop: "updateTime",
          label: "最近更新时间",
          attrs: { minWidth: 160 }
        }
      ];
    }
  },
  watch: {
    // 监听树形过滤文本变化
    filterText(val) {
      if (this.$refs.positionTree) {
        this.$refs.positionTree.filter(val);
      }
    }
  },
  created() {
    this.initData();
  },
  methods: {
    /**
     * 初始化数据
     */
    initData() {
      this.initTreeData();
      this.handleSearch();
    },
    /**
     * 初始化树形数据
     */
    initTreeData() {
      // Mock数据 - 岗位架构树
      this.treeData = [
        {
          id: "1",
          label: "产品研发中心",
          children: [
            {
              id: "1-1",
              label: "技术质量部",
              children: [
                {
                  id: "1-1-1",
                  label: "生产班组安全生产",
                  children: [
                    { id: "1-1-1-1", label: "生产班组班长" },
                    { id: "1-1-1-2", label: "生产班组副班长" },
                    { id: "1-1-1-3", label: "精制主操" },
                    { id: "1-1-1-4", label: "精制副操" },
                    { id: "1-1-1-5", label: "聚合主操" },
                    { id: "1-1-1-6", label: "聚合副操" },
                    { id: "1-1-1-7", label: "脱挥主操" },
                    { id: "1-1-1-8", label: "脱挥副操" },
                    { id: "1-1-1-9", label: "凝聚后处理主操" },
                    { id: "1-1-1-10", label: "凝聚后处理副操" }
                  ]
                },
                {
                  id: "1-1-2",
                  label: "化验班组安全生产",
                  children: []
                }
              ]
            }
          ]
        }
      ];
    },
    /**
     * 树节点过滤方法
     * @param {String} value - 过滤值
     * @param {Object} data - 节点数据
     */
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    /**
     * 树节点点击事件
     * @param {Object} data - 节点数据
     */
    handleNodeClick(data) {
      this.selectedPositionId = data.id;
      this.handleSearch();
    },
    /**
     * 收起/展开树
     */
    handleCollapse() {
      this.isCollapsed = !this.isCollapsed;
    },
    /**
     * 搜索
     */
    handleSearch() {
      this.tableLoading = true;
      // TODO: 调用API获取数据
      // 模拟API调用
      setTimeout(() => {
        // Mock数据 - 所有课件数据
        const allCoursewareData = [
          {
            id: 1,
            coursewareCover: "",
            coursewareName: "安全生产基础知识",
            positionId: "1-1-1-3", // 精制主操
            positionName: "精制主操",
            totalHours: 8,
            isReferenced: true,
            creator: "张三",
            createTime: "2024-01-15 10:30:00",
            updateTime: "2024-01-20 14:20:00"
          },
          {
            id: 2,
            coursewareCover: "",
            coursewareName: "岗位技能培训",
            positionId: "1-1-1-3", // 精制主操
            positionName: "精制主操",
            totalHours: 12,
            isReferenced: false,
            creator: "李四",
            createTime: "2024-01-16 09:15:00",
            updateTime: "2024-01-18 16:45:00"
          },
          {
            id: 3,
            coursewareCover: "",
            coursewareName: "精制操作规范",
            positionId: "1-1-1-4", // 精制副操
            positionName: "精制副操",
            totalHours: 6,
            isReferenced: true,
            creator: "王五",
            createTime: "2024-01-17 11:20:00",
            updateTime: "2024-01-19 09:30:00"
          },
          {
            id: 4,
            coursewareCover: "",
            coursewareName: "聚合工艺培训",
            positionId: "1-1-1-5", // 聚合主操
            positionName: "聚合主操",
            totalHours: 10,
            isReferenced: false,
            creator: "赵六",
            createTime: "2024-01-18 14:15:00",
            updateTime: "2024-01-21 10:45:00"
          },
          {
            id: 5,
            coursewareCover: "",
            coursewareName: "生产班组管理培训",
            positionId: "1-1-1-1", // 生产班组班长
            positionName: "生产班组班长",
            totalHours: 15,
            isReferenced: true,
            creator: "钱七",
            createTime: "2024-01-19 09:00:00",
            updateTime: "2024-01-22 16:20:00"
          }
        ];

        // 根据选中的岗位ID过滤数据
        let filteredData = allCoursewareData;
        if (this.selectedPositionId) {
          filteredData = allCoursewareData.filter(
            item => item.positionId === this.selectedPositionId
          );
        }

        // 根据课件名称过滤
        if (this.searchForm.coursewareName) {
          filteredData = filteredData.filter(
            item =>
              item.coursewareName.indexOf(this.searchForm.coursewareName) !== -1
          );
        }

        // 根据创建日期过滤
        if (
          this.searchForm.createDate &&
          this.searchForm.createDate.length === 2
        ) {
          const startDate = this.searchForm.createDate[0];
          const endDate = this.searchForm.createDate[1];
          filteredData = filteredData.filter(item => {
            const createDate = item.createTime.split(" ")[0];
            return createDate >= startDate && createDate <= endDate;
          });
        }

        this.tableData = filteredData;
        this.pageProps.total = filteredData.length;
        this.tableLoading = false;
      }, 300);
    },
    /**
     * 重置搜索
     */
    handleReset() {
      this.searchForm = {
        coursewareName: "",
        createDate: []
      };
      this.selectedPositionId = null;
      this.filterText = "";
      if (this.$refs.positionTree) {
        this.$refs.positionTree.setCurrentKey(null);
      }
      this.pageProps.currentPage = 1;
      this.handleSearch();
    },
    /**
     * 创建课件
     */
    handleCreate() {
      // 获取当前选中的岗位信息（如果有）
      let positionId = null;
      let positionName = "";

      if (this.selectedPositionId) {
        // 获取选中的岗位名称
        const selectedNode = this.findNodeById(
          this.treeData,
          this.selectedPositionId
        );
        positionName = selectedNode ? selectedNode.label : "";
        positionId = this.selectedPositionId;
      }

      // 跳转到创建课件页面，传递岗位信息（如果有选中的岗位）
      const routeParams = {};
      if (positionId) {
        routeParams.positionId = positionId;
        routeParams.positionName = positionName;
      }

      this.$router.push({
        path: "/education-training/courseware-library/create",
        params: routeParams
      });
    },
    /**
     * 在树数据中查找节点
     * @param {Array} treeData - 树数据
     * @param {String} id - 节点ID
     */
    findNodeById(treeData, id) {
      for (let node of treeData) {
        if (node.id === id) {
          return node;
        }
        if (node.children && node.children.length > 0) {
          const found = this.findNodeById(node.children, id);
          if (found) {
            return found;
          }
        }
      }
      return null;
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      this.currentDetailId = row.id;
      // TODO: 调用API获取完整的课件详情数据
      // 这里使用Mock数据，实际应该根据row.id调用API获取完整数据
      this.loadDetailData(row);
      // 切换到详情模式
      this.isDetailMode = true;
    },
    /**
     * 加载详情数据
     * @param {Object} row - 行数据
     */
    loadDetailData(row) {
      // Mock数据 - 根据row.id返回对应的完整数据
      const mockDetailDataMap = {
        1: {
          coursewareName: "安全基础知识课件11501",
          coursewareCover: "",
          coursewareTags: ["保密知识标"],
          coursewareType: "必修课",
          totalHours: 10,
          formulator: "-",
          creator: "测试账号123",
          createTime: "2026-01-15 16:01:13",
          updateTime: "2026-01-15 16:05:53",
          description: "",
          teacher: "刘燕燕"
        },
        2: {
          coursewareName: "岗位技能培训课件",
          coursewareCover: "",
          coursewareTags: ["技能", "培训"],
          coursewareType: "选修课",
          totalHours: 12,
          formulator: "李四",
          creator: "李四",
          createTime: "2024-01-16 09:15:00",
          updateTime: "2024-01-18 16:45:00",
          description: "岗位技能培训相关课程内容",
          teacher: "张老师"
        },
        3: {
          coursewareName: "精制操作规范课件",
          coursewareCover: "",
          coursewareTags: ["操作", "规范"],
          coursewareType: "必修课",
          totalHours: 6,
          formulator: "王五",
          creator: "王五",
          createTime: "2024-01-17 11:20:00",
          updateTime: "2024-01-19 09:30:00",
          description: "精制操作规范详细说明",
          teacher: "王老师"
        },
        4: {
          coursewareName: "聚合工艺培训课件",
          coursewareCover: "",
          coursewareTags: ["工艺", "培训"],
          coursewareType: "选修课",
          totalHours: 10,
          formulator: "赵六",
          creator: "赵六",
          createTime: "2024-01-18 14:15:00",
          updateTime: "2024-01-21 10:45:00",
          description: "聚合工艺培训内容",
          teacher: "赵老师"
        },
        5: {
          coursewareName: "生产班组管理培训课件",
          coursewareCover: "",
          coursewareTags: ["管理", "培训"],
          coursewareType: "必修课",
          totalHours: 15,
          formulator: "钱七",
          creator: "钱七",
          createTime: "2024-01-19 09:00:00",
          updateTime: "2024-01-22 16:20:00",
          description: "生产班组管理培训内容",
          teacher: "钱老师"
        }
      };

      const detailData = mockDetailDataMap[row.id] || {
        coursewareName: row.coursewareName || "-",
        coursewareCover: row.coursewareCover || "",
        coursewareTags: [],
        coursewareType: "必修课",
        totalHours: row.totalHours || 0,
        formulator: "-",
        creator: row.creator || "-",
        createTime: row.createTime || "-",
        updateTime: row.updateTime || "-",
        description: "",
        teacher: "-"
      };

      // 设置基础信息
      this.detailBasicInfo = detailData;

      // 加载课程内容列表
      this.loadCourseContentList(row.id);
    },
    /**
     * 加载课程内容列表
     * @param {Number} coursewareId - 课件ID
     */
    loadCourseContentList(coursewareId) {
      // TODO: 调用API获取课程内容列表
      // Mock数据 - 根据coursewareId返回对应的课程内容
      const mockCourseContentMap = {
        1: [
          {
            id: 1,
            coursewareName: "自定义11501",
            coursewareType: "自定义编辑",
            hours: 2,
            requiredWatchTime: 5,
            isDirectory: true
          },
          {
            id: 2,
            coursewareName: "ppt11501",
            coursewareType: "ppt",
            hours: 2,
            requiredWatchTime: 5,
            isDirectory: false
          },
          {
            id: 3,
            coursewareName: "pdf11501",
            coursewareType: "pdf",
            hours: 2,
            requiredWatchTime: 5,
            isDirectory: false
          },
          {
            id: 4,
            coursewareName: "word11501",
            coursewareType: "word",
            hours: 2,
            requiredWatchTime: 5,
            isDirectory: false
          },
          {
            id: 5,
            coursewareName: "受限空间作业HSE教育宣传片3623",
            coursewareType: "视频",
            hours: 2,
            requiredWatchTime: 5,
            isDirectory: false
          }
        ],
        2: [
          {
            id: 6,
            coursewareName: "技能培训PPT",
            coursewareType: "ppt",
            hours: 3,
            requiredWatchTime: 10,
            isDirectory: false
          },
          {
            id: 7,
            coursewareName: "技能培训视频",
            coursewareType: "视频",
            hours: 3,
            requiredWatchTime: 10,
            isDirectory: false
          }
        ],
        3: [
          {
            id: 8,
            coursewareName: "操作规范文档",
            coursewareType: "word",
            hours: 2,
            requiredWatchTime: 5,
            isDirectory: false
          }
        ],
        4: [],
        5: []
      };

      this.courseContentList = mockCourseContentMap[coursewareId] || [];
      this.isCourseContentExpanded = true;
    },
    /**
     * 返回列表
     */
    handleBackToList() {
      this.isDetailMode = false;
      this.currentDetailId = null;
      this.detailBasicInfo = {};
      this.courseContentList = [];
    },
    /**
     * 切换课程内容展开/收起
     */
    handleToggleCourseContent() {
      this.isCourseContentExpanded = !this.isCourseContentExpanded;
    },
    /**
     * 查看目录
     * @param {Object} row - 行数据
     */
    handleViewDirectory(row) {
      this.$message.info(`查看目录：${row.coursewareName}`);
      // TODO: 实现目录查看功能
    },
    /**
     * 预览课件
     * @param {Object} row - 行数据
     */
    handlePreview(row) {
      this.$message.info(`预览课件：${row.coursewareName}`);
      // TODO: 实现课件预览功能
    },
    /**
     * 下载课件
     * @param {Object} row - 行数据
     */
    handleDownload(row) {
      this.$message.info(`下载课件：${row.coursewareName}`);
      // TODO: 实现课件下载功能
    },
    /**
     * 编辑
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      this.$message.info(`编辑：${row.coursewareName}`);
      // TODO: 打开编辑弹窗
    },
    /**
     * 删除
     * @param {Object} row - 行数据
     */
    handleDelete(row) {
      this.$confirm("确认删除该课件吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          // TODO: 调用删除API
          const index = this.tableData.findIndex(item => item.id === row.id);
          if (index > -1) {
            this.tableData.splice(index, 1);
            this.pageProps.total = this.tableData.length;
          }
          this.$message.success("删除成功");
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    }
  }
};
</script>

<style lang="scss" scoped>
.courseware-library {
  height: 100%;
  ::v-deep {
    .page-card__content {
      padding: 20px;
    }
    .page-card-sider__content {
      width: 300px;
    }
  }
}

.tree-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;

  .tree-header {
    height: 44px;
    line-height: 44px;
    padding: 0 20px;
    background: #f5f5f5;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: var(--contentTextColor);
    font-weight: bold;
    border-bottom: 1px solid var(--border2Color);

    .el-button {
      padding: 0;
      font-size: 12px;
    }
  }

  .tree-search {
    padding: 20px;
    padding-bottom: 12px;
  }
}

.search-input {
  width: 200px;
  margin-right: 10px;
}

.cover-image {
  width: 60px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 4px;
  background: #f5f5f5;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

// 详情页面样式
.detail-container {
  padding: 20px;
  min-height: 400px;
}

.cover-image-large {
  width: 120px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 4px;
  background: #f5f5f5;
  border: 1px solid var(--border2Color);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.course-content-section {
  margin-top: 30px;
  padding: 20px;
  background: #fff;
  border-radius: 4px;
  border: 1px solid var(--border2Color);

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 15px;
    border-bottom: 1px solid var(--border2Color);

    .section-title {
      font-size: 16px;
      font-weight: 500;
      color: var(--contentTextColor);
    }
  }

  .empty-content {
    padding: 40px 0;
    text-align: center;
    color: #909399;
    font-size: 14px;
  }

  .directory-name {
    display: flex;
    align-items: center;
    color: #409eff;

    i {
      margin-right: 5px;
    }
  }
}
</style>
