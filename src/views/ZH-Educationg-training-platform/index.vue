<template>
  <page-card :title="$route.meta.title" border class="target-question-list">
    <template #sider>
      <div class="position-structure">
        <div class="structure-header">
          <span class="structure-title">岗位架构</span>
          <el-button type="text" @click="toggleCollapse">
            {{ isCollapsed ? "展开" : "收起" }}
          </el-button>
        </div>
        <div v-show="!isCollapsed" class="structure-content">
          <div class="search-box">
            <el-input
              v-model="filterText"
              placeholder="岗位名称"
              maxlength="20"
              suffix-icon="el-icon-search"
              @input="handleFilter"
            ></el-input>
          </div>
          <el-tree
            ref="tree"
            :data="treeData"
            :props="treeProps"
            node-key="id"
            highlight-current
            :default-expanded-keys="defaultExpandedKeys"
            :filter-node-method="filterNode"
            @node-click="handleNodeClick"
          >
            <span slot-scope="{ node, data }" class="custom-tree-node">
              <span>{{ node.label }}</span>
            </span>
          </el-tree>
        </div>
      </div>
    </template>
    <template #header>
      <el-button type="primary" icon="el-icon-plus" @click="handleAdd">
        + 添加目标问题
      </el-button>
      <el-button
        type="primary"
        icon="el-icon-upload2"
        @click="handleBatchImport"
      >
        批量导入
      </el-button>
    </template>
    <div v-if="selectedNode" class="content-area">
      <space-table-page
        v-loading="tableLoading"
        :action="handleSearch"
        :columns="tableProps"
        :table-data="tableData"
        :search-props="searchProps"
        :page-props="pageProps"
      >
        <template #search>
          <el-input
            v-model="searchForm.targetQuestion"
            class="search-input"
            placeholder="请输入目标问题"
            clearable
            style="width: 300px; margin-right: 10px;"
            @keyup.enter.native="handleSearch"
          >
            <em
              slot="suffix"
              class="el-input__icon el-icon-search"
              @click="handleSearch"
            />
          </el-input>
          <el-button @click="handleReset">重置</el-button>
        </template>
        <template #isReferenced="{ row }">
          <span>{{ row.isReferenced ? "是" : "否" }}</span>
        </template>
        <template #referenceRecord="{ row }">
          <el-button
            v-if="row.isReferenced"
            type="text"
            @click="handleViewReference(row)"
          >
            查看
          </el-button>
          <span v-else>-</span>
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
    </div>
    <div v-else class="empty-state">
      <p class="empty-text">请从左侧选择岗位查看目标问题</p>
    </div>

    <!-- 编辑目标问题弹窗 -->
    <target-question-dialog
      v-if="currentForm && currentForm.id"
      :visible.sync="dialogVisible"
      :form="currentForm"
      :tag-list="tagList"
      @confirm="handleDialogConfirm"
      @cancel="handleDialogCancel"
      @add-tag="handleAddTag"
    />

    <!-- 目标问题详情弹窗 -->
    <space-dialog
      :visible.sync="detailDialogVisible"
      title="目标问题详情"
      width="900px"
      @cancel="detailDialogVisible = false"
    >
      <div class="target-question-detail-dialog">
        <!-- 基础信息 -->
        <detail-table
          title="基础信息"
          label-width="120px"
          :data="detailData"
          :props="basicInfoProps"
        />

        <!-- 课时信息 -->
        <div v-if="detailData.courseHour" class="course-hours-section">
          <detail-table
            title="课时信息"
            label-width="120px"
            :data="courseHourData"
            :props="courseHourProps"
          >
            <template #courseMaterials="{ data }">
              <div
                v-if="data.courseMaterials && data.courseMaterials.length > 0"
                class="course-materials"
              >
                <el-link
                  v-for="(file, fileIndex) in data.courseMaterials"
                  :key="fileIndex"
                  type="primary"
                  :href="file.url"
                  target="_blank"
                  style="margin-right: 8px;"
                >
                  <i class="el-icon-document"></i>
                  {{ file.name }}
                </el-link>
              </div>
              <span v-else>-</span>
            </template>
          </detail-table>
        </div>
        <div v-else class="course-hours-section">
          <div class="empty-course-hours">
            <span>暂无课时信息</span>
          </div>
        </div>
      </div>
    </space-dialog>

    <!-- 批量导入弹窗 -->
    <space-dialog
      :visible.sync="importDialogVisible"
      title="批量导入目标问题"
      width="600px"
      @cancel="handleCloseImportDialog"
    >
      <el-form
        ref="importForm"
        :model="importFormData"
        :rules="importRules"
        label-width="120px"
        size="small"
      >
        <el-form-item label="所属岗位" prop="positionId">
          <el-cascader
            v-model="importFormData.positionId"
            :options="treeData"
            :props="cascaderProps"
            placeholder="请选择所属岗位"
            style="width: 100%"
            clearable
            filterable
            :show-all-levels="false"
            :filter-method="filterPosition"
          />
        </el-form-item>
        <el-form-item prop="excel">
          <template #label>
            <div class="upload-label">
              文件上传
              <i style="color: #f56c6c;">*</i>
              <span style="color: #909399; font-size: 12px; margin-left: 5px;">
                请按照模版格式上传后缀为.xlsx的Excel文件
              </span>
            </div>
          </template>
          <el-upload
            ref="importUpload"
            :action="importUploadUrl"
            :data="getImportUploadData"
            :before-upload="beforeImportUpload"
            :on-success="handleImportSuccess"
            :on-error="handleImportFail"
            :on-remove="handleImportRemove"
            :file-list="importFileList"
            :limit="1"
            accept=".xlsx,.xls"
            :auto-upload="false"
          >
            <el-button icon="el-icon-upload2">上传文件</el-button>
            <el-button type="text" @click="handleDownloadTemplate"
              >模板下载</el-button
            >
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="handleCloseImportDialog">取消</el-button>
        <el-button
          type="primary"
          :loading="importLoading"
          @click="handleConfirmImport"
        >
          确定
        </el-button>
      </template>
    </space-dialog>
  </page-card>
</template>

<script>
import TargetQuestionDialog from "./components/TargetQuestionDialog.vue";
import {
  getTargetQuestionsFromCache,
  removeTargetQuestionFromCache,
  updateTargetQuestionInCache,
  saveTargetQuestionToCache
} from "@/utils/targetQuestionCache";

export default {
  name: "TargetQuestionList",
  components: {
    TargetQuestionDialog
  },
  data() {
    return {
      // 是否收起
      isCollapsed: false,
      // 树形过滤文本
      filterText: "",
      // 树形数据
      treeData: [
        {
          id: "1",
          label: "产品研发中心",
          children: []
        },
        {
          id: "2",
          label: "技术质量部",
          children: []
        },
        {
          id: "3",
          label: "生产班组安全生产",
          children: [
            {
              id: "3-1",
              label: "生产班组班长"
            },
            {
              id: "3-2",
              label: "生产班组副班长"
            },
            {
              id: "3-3",
              label: "精制主操"
            },
            {
              id: "3-4",
              label: "精制副操"
            },
            {
              id: "3-5",
              label: "聚合主操"
            },
            {
              id: "3-6",
              label: "聚合副操"
            },
            {
              id: "3-7",
              label: "脱挥主操"
            },
            {
              id: "3-8",
              label: "脱挥副操"
            },
            {
              id: "3-9",
              label: "凝聚后处理主操"
            },
            {
              id: "3-10",
              label: "凝聚后处理副操"
            }
          ]
        },
        {
          id: "4",
          label: "化验班组安全生产",
          children: []
        }
      ],
      // 树形配置
      treeProps: {
        children: "children",
        label: "label"
      },
      // 默认展开的节点
      defaultExpandedKeys: ["3"],
      // 当前选中的节点
      selectedNode: null,
      // 表格加载状态
      tableLoading: false,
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
      // 搜索表单
      searchForm: {
        targetQuestion: ""
      },
      // 原始表格数据（用于搜索过滤）
      originalTableData: [],
      // 弹窗相关
      dialogVisible: false,
      currentForm: {},
      // 标签列表（从标签管理获取，这里使用mock数据）
      tagList: [],
      // 详情弹窗
      detailDialogVisible: false,
      detailData: {},
      // 批量导入弹窗
      importDialogVisible: false,
      importLoading: false,
      importFormData: {
        positionId: [],
        excel: null
      },
      importFileList: [],
      importRules: {
        positionId: [
          { required: true, message: "请选择所属岗位", trigger: "change" },
          {
            type: "array",
            min: 1,
            message: "请选择所属岗位",
            trigger: "change"
          }
        ],
        excel: [
          { required: true, message: "请上传导入文件", trigger: "change" }
        ]
      },
      // 导入上传地址
      importUploadUrl: "/api/target-question/import", // TODO: 替换为实际导入接口
      // 级联选择器配置
      cascaderProps: {
        value: "id",
        label: "label",
        children: "children",
        emitPath: true,
        checkStrictly: false
      }
    };
  },
  computed: {
    // 表格列配置
    tableProps() {
      return [
        {
          prop: "questionCode",
          label: "目标问题编号",
          attrs: { minWidth: 140 }
        },
        {
          prop: "targetQuestion",
          label: "目标问题",
          attrs: { minWidth: 200 }
        },
        {
          prop: "trainingType",
          label: "课程类型",
          attrs: { minWidth: 120 }
        },
        {
          prop: "questionType",
          label: "目标问题类型",
          attrs: { minWidth: 140 }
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
        }
      ];
    },
    // 详情弹窗基础信息配置
    basicInfoProps() {
      return [
        { label: "目标问题编号", prop: "questionCode", span: 12 },
        { label: "目标问题", prop: "targetQuestion", span: 24 },
        { label: "所属岗位", prop: "positionName", span: 12 },
        { label: "课程类型", prop: "trainingType", span: 12 },
        { label: "目标问题类型", prop: "questionType", span: 12 },
        { label: "创建人", prop: "creator", span: 12 },
        { label: "创建时间", prop: "createTime", span: 12 }
      ];
    },
    // 课时数据（单个课时对象）
    courseHourData() {
      if (!this.detailData.courseHour) {
        return {};
      }
      return {
        ...this.detailData.courseHour,
        totalMinutesText: `${this.detailData.courseHour.totalMinutes || 0}分钟`
      };
    },
    // 课时信息配置
    courseHourProps() {
      return [
        { label: "课节名称", prop: "courseHourName", span: 24 },
        { label: "讲师", prop: "instructor", span: 12 },
        { label: "学习方式", prop: "learningMethod", span: 12 },
        { label: "总课时", prop: "totalMinutesText", span: 12 },
        { label: "课时内容", prop: "courseContent", span: 24 },
        { label: "课时资料", prop: "courseMaterials", span: 24, slot: true }
      ];
    },
    // 导入上传数据
    getImportUploadData() {
      const positionId =
        this.importFormData.positionId &&
        this.importFormData.positionId.length > 0
          ? this.importFormData.positionId[
              this.importFormData.positionId.length - 1
            ]
          : "";
      return {
        positionId: positionId
      };
    }
  },
  mounted() {
    this.initData();
    // 检查是否需要刷新（从添加页面返回）
    const needRefresh = this.$route.query.refresh === "true";
    const positionId = this.$route.query.positionId;

    // 默认选中"精制主操"岗位
    this.$nextTick(() => {
      if (this.$refs.tree) {
        const defaultKey = positionId || "3-3";
        this.$refs.tree.setCurrentKey(defaultKey);
        const node = this.$refs.tree.getNode(defaultKey);
        if (node) {
          this.handleNodeClick(node.data, node);
          // 如果需要刷新，重新加载列表
          if (needRefresh) {
            this.$nextTick(() => {
              this.loadQuestionList(defaultKey);
            });
          }
        }
      }
    });

    // 清除路由参数中的refresh标记
    if (needRefresh) {
      this.$router.replace({
        path: this.$route.path,
        query: {
          ...this.$route.query,
          refresh: undefined
        }
      });
    }
  },
  methods: {
    /**
     * 初始化数据
     */
    initData() {
      // 可以在这里调用API获取树形数据
      // 目前使用mock数据
    },
    /**
     * 切换收起/展开
     */
    toggleCollapse() {
      this.isCollapsed = !this.isCollapsed;
    },
    /**
     * 处理过滤
     */
    handleFilter() {
      if (this.$refs.tree) {
        this.$refs.tree.filter(this.filterText);
      }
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
     * 处理节点点击
     * @param {Object} data - 节点数据
     * @param {Object} node - 节点对象
     */
    handleNodeClick(data, node) {
      // 确保点击岗位时不会触发弹窗
      this.dialogVisible = false;
      this.currentForm = {};

      this.selectedNode = data;
      // 重置分页和搜索条件
      this.pageProps.currentPage = 1;
      this.searchForm.targetQuestion = "";
      // 这里可以调用API获取该岗位的目标问题列表
      this.loadQuestionList(data.id);
    },
    /**
     * 处理搜索（SpaceTablePage的action方法）
     */
    handleSearch() {
      if (!this.selectedNode) {
        return;
      }
      // 如果有搜索条件，进行过滤
      if (this.searchForm.targetQuestion) {
        const keyword = this.searchForm.targetQuestion.trim().toLowerCase();
        this.tableData = this.originalTableData.filter(item => {
          return (
            item.targetQuestion &&
            item.targetQuestion.toLowerCase().includes(keyword)
          );
        });
        this.pageProps.total = this.tableData.length;
        this.pageProps.currentPage = 1;
      } else {
        // 没有搜索条件，显示全部数据
        this.tableData = [...this.originalTableData];
        this.pageProps.total = this.tableData.length;
        this.pageProps.currentPage = 1;
      }
    },
    /**
     * 重置搜索条件
     */
    handleReset() {
      this.searchForm.targetQuestion = "";
      if (this.selectedNode) {
        this.loadQuestionList(this.selectedNode.id);
      }
    },
    /**
     * 加载问题列表
     * @param {String} positionId - 岗位ID（可选，如果不传则使用当前选中的岗位）
     */
    loadQuestionList(positionId) {
      if (!this.selectedNode && !positionId) {
        this.tableData = [];
        this.originalTableData = [];
        this.pageProps.total = 0;
        return;
      }
      const currentPositionId =
        positionId || (this.selectedNode && this.selectedNode.id);
      this.tableLoading = true;
      // TODO: 调用API获取目标问题列表
      // 模拟API调用
      setTimeout(() => {
        // 基础mock数据
        let mockData = [];

        // 根据选中的岗位ID生成mock数据
        if (currentPositionId === "3-3") {
          // 精制主操岗位的示例数据
          mockData = [
            {
              id: 1,
              questionCode: "000000000001",
              targetQuestion: "精制岗位的主要生产目的是什么？",
              trainingType: "岗位技术",
              questionType: "应知类",
              creator: "Alan",
              createTime: "2016-01-14 17:53:00",
              tags: []
            },
            {
              id: 2,
              questionCode: "000000000002",
              targetQuestion: "精制岗位的安全生产规范有哪些？",
              trainingType: "岗位技术",
              questionType: "应知类",
              creator: "Bob",
              createTime: "2016-01-15 10:20:00",
              tags: []
            },
            {
              id: 3,
              questionCode: "000000000003",
              targetQuestion: "如何操作精制设备？",
              trainingType: "岗位技术",
              questionType: "应会类",
              creator: "Charlie",
              createTime: "2016-01-16 14:30:00",
              tags: []
            }
          ];
        }

        // 从缓存中获取新添加的数据
        const cachedData = getTargetQuestionsFromCache(currentPositionId);
        if (cachedData && cachedData.length > 0) {
          // 合并缓存数据到mock数据
          // 避免重复：检查questionCode是否已存在
          const existingCodes = new Set(
            mockData.map(item => item.questionCode)
          );
          cachedData.forEach(cachedItem => {
            if (!existingCodes.has(cachedItem.questionCode)) {
              mockData.unshift(cachedItem); // 新数据添加到前面
            }
          });
        }

        this.originalTableData = [...mockData];
        // 如果有搜索条件，进行过滤
        if (this.searchForm.targetQuestion) {
          const keyword = this.searchForm.targetQuestion.trim().toLowerCase();
          this.tableData = this.originalTableData.filter(item => {
            return (
              item.targetQuestion &&
              item.targetQuestion.toLowerCase().includes(keyword)
            );
          });
        } else {
          this.tableData = [...this.originalTableData];
        }
        this.pageProps.total = this.tableData.length;
        this.pageProps.currentPage = 1;
        this.tableLoading = false;
      }, 300);
    },
    /**
     * 添加目标问题
     */
    handleAdd() {
      if (!this.selectedNode) {
        this.$message.warning("请先选择岗位");
        return;
      }
      // 跳转到新增页面
      this.$router.push({
        name: "TargetQuestionCreate",
        params: {
          positionId: this.selectedNode.id,
          positionName: this.selectedNode.label
        }
      });
    },
    /**
     * 查看详情
     * @param {Object} row - 行数据
     */
    handleDetail(row) {
      // TODO: 调用API获取目标问题详情数据（包含课时配置）
      // 模拟API调用
      this.detailData = {
        ...row,
        questionCode: row.questionCode || "000000000001",
        positionName: this.selectedNode ? this.selectedNode.label : "-",
        // 单个课时信息
        courseHour: {
          courseHourName: "精制岗位概述",
          instructor: "张三",
          learningMethod: "视频",
          totalMinutes: 30,
          courseContent: "介绍精制岗位的基本职责、工作流程和重要性",
          courseMaterials: [
            { name: "精制岗位概述.pdf", url: "#" },
            { name: "岗位职责说明.docx", url: "#" }
          ]
        }
      };
      this.detailDialogVisible = true;
    },
    /**
     * 编辑
     * @param {Object} row - 行数据
     */
    handleEdit(row) {
      this.currentForm = { ...row };
      this.dialogVisible = true;
    },
    /**
     * 删除
     * @param {Object} row - 行数据
     */
    handleDelete(row) {
      this.$confirm("确认删除该目标问题吗？", "提示", {
        type: "warning"
      })
        .then(() => {
          // TODO: 调用删除API
          // 从缓存中删除
          if (this.selectedNode && this.selectedNode.id) {
            removeTargetQuestionFromCache(
              this.selectedNode.id,
              row.id || row.questionCode
            );
          }

          // 模拟删除
          const index = this.tableData.findIndex(item => item.id === row.id);
          if (index > -1) {
            this.tableData.splice(index, 1);
            this.pageProps.total = this.tableData.length;
          }

          // 同时更新原始数据
          const originalIndex = this.originalTableData.findIndex(
            item => item.id === row.id
          );
          if (originalIndex > -1) {
            this.originalTableData.splice(originalIndex, 1);
          }

          this.$message.success("删除成功");
          this.loadQuestionList(this.selectedNode.id);
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    },
    /**
     * 弹窗确认
     * @param {Object} data - 表单数据
     */
    handleDialogConfirm(data) {
      // TODO: 调用API保存数据
      // 模拟保存
      if (data.id) {
        // 编辑
        // 更新缓存
        if (this.selectedNode && this.selectedNode.id) {
          updateTargetQuestionInCache(
            this.selectedNode.id,
            data.id || data.questionCode,
            data
          );
        }

        const index = this.tableData.findIndex(item => item.id === data.id);
        if (index > -1) {
          this.tableData[index] = {
            ...this.tableData[index],
            ...data
          };
        }

        // 同时更新原始数据
        const originalIndex = this.originalTableData.findIndex(
          item => item.id === data.id
        );
        if (originalIndex > -1) {
          this.originalTableData[originalIndex] = {
            ...this.originalTableData[originalIndex],
            ...data
          };
        }

        this.$message.success("编辑成功");
      } else {
        // 新增
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const hour = String(now.getHours()).padStart(2, "0");
        const minute = String(now.getMinutes()).padStart(2, "0");
        const second = String(now.getSeconds()).padStart(2, "0");
        const createTime = `${year}-${month}-${day} ${hour}:${minute}:${second}`;

        const newItem = {
          id: Date.now(), // 临时ID
          ...data,
          creator: "当前用户", // TODO: 从用户信息获取
          createTime: createTime
        };

        // 保存到缓存
        if (this.selectedNode && this.selectedNode.id) {
          saveTargetQuestionToCache(this.selectedNode.id, newItem);
        }

        this.tableData.unshift(newItem);
        this.originalTableData.unshift(newItem);
        this.pageProps.total = this.tableData.length;
        this.$message.success("添加成功");
      }
      this.dialogVisible = false;
      this.currentForm = {};
    },
    /**
     * 弹窗取消
     */
    handleDialogCancel() {
      this.dialogVisible = false;
      this.currentForm = {};
    },
    /**
     * 添加标签
     * @param {String} tagName - 标签名称
     */
    handleAddTag(tagName) {
      // TODO: 调用API添加标签到标签管理
      // 模拟添加标签
      if (!this.tagList.includes(tagName)) {
        this.tagList.push(tagName);
        this.$message.success("标签已添加到标签管理");
      }
    },
    /**
     * 批量导入
     */
    handleBatchImport() {
      if (!this.selectedNode) {
        this.$message.warning("请先选择岗位");
        return;
      }
      // 设置默认岗位
      const positionPath = this.findPositionPath(
        this.treeData,
        this.selectedNode.id
      );
      if (positionPath && positionPath.length > 0) {
        this.importFormData.positionId = positionPath;
      }
      this.importDialogVisible = true;
    },
    /**
     * 在树中查找节点的路径
     * @param {Array} treeData - 树数据
     * @param {String} targetId - 目标节点ID
     * @param {Array} path - 当前路径
     * @returns {Array} 节点路径数组
     */
    findPositionPath(treeData, targetId, path = []) {
      for (let node of treeData) {
        const currentPath = [...path, node.id];
        if (node.id === targetId) {
          return currentPath;
        }
        if (node.children && node.children.length > 0) {
          const found = this.findPositionPath(
            node.children,
            targetId,
            currentPath
          );
          if (found) {
            return found;
          }
        }
      }
      return null;
    },
    /**
     * 级联选择器过滤方法
     * @param {Object} node - 节点对象
     * @param {String} keyword - 关键字
     */
    filterPosition(node, keyword) {
      return node.label.indexOf(keyword) !== -1;
    },
    /**
     * 下载导入模板
     */
    handleDownloadTemplate() {
      // TODO: 调用API下载模板文件
      // 模拟下载
      this.$message.info("模板下载功能待实现");
      // 实际应该调用下载接口
      // downFile('/api/target-question/template', '目标问题导入模板.xlsx');
    },
    /**
     * 导入文件上传前验证
     * @param {Object} file - 文件对象
     */
    beforeImportUpload(file) {
      const isExcel =
        file.name.indexOf(".xlsx") > -1 || file.name.indexOf(".xls") > -1;
      const isLt10M = file.size / 1024 / 1024 < 10;

      if (!isExcel) {
        this.$message.error("只能上传Excel文件（.xlsx或.xls格式）!");
        return false;
      }
      if (!isLt10M) {
        this.$message.error("上传的文件大小不能超过10MB!");
        return false;
      }
      this.importFormData.excel = file;
      return true;
    },
    /**
     * 确认导入
     */
    handleConfirmImport() {
      this.$refs.importForm.validate(valid => {
        if (valid) {
          if (!this.importFormData.excel && this.importFileList.length === 0) {
            this.$message.warning("请上传导入文件");
            return;
          }
          // 触发上传
          if (this.$refs.importUpload && this.importFileList.length > 0) {
            this.importLoading = true;
            this.$refs.importUpload.submit();
          } else {
            this.$message.warning("请先上传文件");
          }
        }
      });
    },
    /**
     * 导入成功
     * @param {Object} response - 上传响应
     * @param {Object} file - 文件对象
     */
    handleImportSuccess(response, file) {
      this.importLoading = false;
      this.$message.success("批量导入成功");
      this.handleCloseImportDialog();
      // 刷新列表
      if (this.selectedNode) {
        this.loadQuestionList(this.selectedNode.id);
      }
    },
    /**
     * 导入失败
     * @param {Object} error - 错误信息
     * @param {Object} file - 文件对象
     */
    handleImportFail(error, file) {
      this.importLoading = false;
      const errorMsg =
        error?.message ||
        error?.response?.data?.message ||
        "批量导入失败，请检查文件格式";
      this.$message.error(errorMsg);
    },
    /**
     * 移除导入文件
     * @param {Object} file - 文件对象
     * @param {Array} fileList - 文件列表
     */
    handleImportRemove(file, fileList) {
      this.importFileList = fileList;
      this.importFormData.excel = null;
    },
    /**
     * 关闭导入弹窗
     */
    handleCloseImportDialog() {
      this.importDialogVisible = false;
      this.importFormData = {
        positionId: [],
        excel: null
      };
      this.importFileList = [];
      this.importLoading = false;
      if (this.$refs.importForm) {
        this.$refs.importForm.resetFields();
      }
      if (this.$refs.importUpload) {
        // 清空上传文件
        this.$refs.importUpload.clearFiles();
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.target-question-list {
  height: 100%;
  ::v-deep {
    .page-card-body.has-sider .page-card-sider__content {
      width: 300px;
      background: #fff;
    }
    .page-card__content {
      padding: 20px;
    }
  }
}

.position-structure {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;

  .structure-header {
    height: 44px;
    line-height: 44px;
    background: #f5f5f5;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    font-size: 12px;
    color: var(--contentTextColor);
    border-bottom: 1px solid var(--border2Color);

    .structure-title {
      font-weight: 500;
    }

    .el-button {
      padding: 0;
      font-size: 12px;
      color: var(--bisicColor);
    }
  }

  .structure-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-height: 0;

    .search-box {
      padding: 20px;
      padding-bottom: 12px;
      flex-shrink: 0;

      .el-input {
        width: 100%;
      }
    }
  }
}

.content-area {
  width: 100%;
  min-height: 400px;
}

.empty-state {
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;

  .empty-text {
    font-size: 14px;
    color: var(--minorTextColor);
    text-align: center;
  }
}

.structure-content ::v-deep {
  .el-tree {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 0 20px 20px;
    font-size: 12px;
    color: var(--contentTextColor);
    min-height: 0;

    .el-tree-node__content {
      height: 35px;
      line-height: 35px;

      &:hover {
        background-color: var(--selectHighlightColor);
      }
    }

    .is-current > .el-tree-node__content {
      background-color: var(--selectHighlightColor);
      color: var(--bisicColor);
    }

    .custom-tree-node {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      padding-right: 8px;
    }
  }
}

.target-question-detail-dialog {
  .course-hours-section {
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid var(--border2Color);

    .empty-course-hours {
      text-align: center;
      padding: 40px 0;
      color: var(--minorTextColor);
      font-size: 14px;
    }

    .course-materials {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;

      .el-link {
        font-size: 12px;
      }
    }
  }
}
</style>
