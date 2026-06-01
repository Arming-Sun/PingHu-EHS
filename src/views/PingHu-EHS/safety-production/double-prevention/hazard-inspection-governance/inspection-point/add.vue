<template>
  <page-card
    title="新增巡检点"
    border
    :go-back="handleGoBack"
    class="inspection-point-add-page"
  >
    <el-form
      ref="pointForm"
      :model="formData"
      :rules="formRules"
      label-width="140px"
      size="small"
      class="m-point-form"
    >
      <!-- 基本信息 -->
      <div class="m-form-section">
        <div class="m-form-section__header">
          <i class="el-icon-d-arrow-right m-form-section__icon" />
          <span>基本信息</span>
        </div>
        <div class="m-form-section__body">
          <el-form-item label="巡检点编号">
            <el-input value="保存后自动生成" disabled />
          </el-form-item>
          <el-form-item label="巡检点名称" prop="pointName">
            <el-input
              v-model="formData.pointName"
              placeholder="请输入巡检点名称"
              maxlength="100"
              show-word-limit
              clearable
            />
          </el-form-item>
          <el-form-item label="巡检点类型" prop="pointType">
            <el-select
              v-model="formData.pointType"
              placeholder="请选择巡检点类型"
              style="width: 100%"
              clearable
            >
              <el-option
                v-for="item in pointTypeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="所属单位" prop="orgName">
            <el-select
              v-model="formData.orgName"
              placeholder="请选择所属单位"
              style="width: 100%"
              clearable
            >
              <el-option
                v-for="item in orgOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="所属区域" prop="areaPath">
            <el-cascader
              v-model="formData.areaPath"
              :options="areaTreeOptions"
              :props="areaCascaderProps"
              placeholder="请选择所属区域"
              style="width: 100%"
              clearable
              filterable
              @change="handleAreaChange"
            />
          </el-form-item>
          <el-form-item label="详细位置" prop="location">
            <el-input
              v-model="formData.location"
              placeholder="请输入详细位置，如园区北门岗亭至主干道"
              maxlength="200"
              show-word-limit
              clearable
            />
          </el-form-item>
          <el-form-item label="点位描述" prop="pointDesc">
            <el-input
              v-model="formData.pointDesc"
              type="textarea"
              :rows="3"
              placeholder="可补充该点位的安全关注点"
              maxlength="500"
              show-word-limit
            />
          </el-form-item>
        </div>
      </div>

      <!-- 责任人信息 -->
      <div class="m-form-section">
        <div class="m-form-section__header">
          <i class="el-icon-d-arrow-right m-form-section__icon" />
          <span>责任人信息</span>
        </div>
        <div class="m-form-section__body">
          <el-form-item label="点位负责人" prop="pointLeaderName">
            <el-input
              v-model="formData.pointLeaderName"
              placeholder="请选择点位负责人"
              readonly
              @focus="handleSelectPerson('pointLeader')"
            >
              <el-button
                slot="append"
                icon="el-icon-user"
                @click="handleSelectPerson('pointLeader')"
              />
            </el-input>
          </el-form-item>
          <el-form-item label="隐患整改人" prop="rectifyPersonName">
            <el-input
              v-model="formData.rectifyPersonName"
              placeholder="请选择隐患整改人"
              readonly
              @focus="handleSelectPerson('rectifyPerson')"
            >
              <el-button
                slot="append"
                icon="el-icon-user"
                @click="handleSelectPerson('rectifyPerson')"
              />
            </el-input>
          </el-form-item>
          <el-form-item label="隐患复核人" prop="reviewPersonName">
            <el-input
              v-model="formData.reviewPersonName"
              placeholder="请选择隐患复核人（选填）"
              readonly
              clearable
              @focus="handleSelectPerson('reviewPerson')"
            >
              <el-button
                slot="append"
                icon="el-icon-user"
                @click="handleSelectPerson('reviewPerson')"
              />
            </el-input>
          </el-form-item>
        </div>
      </div>

      <!-- 其他配置 -->
      <div class="m-form-section">
        <div class="m-form-section__header">
          <i class="el-icon-d-arrow-right m-form-section__icon" />
          <span>其他配置</span>
        </div>
        <div class="m-form-section__body">
          <el-form-item label="重点部位" prop="keySite">
            <el-radio-group v-model="formData.keySite">
              <el-radio :label="true">是</el-radio>
              <el-radio :label="false">否</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="排查频次" prop="inspectFrequency">
            <el-select
              v-model="formData.inspectFrequency"
              placeholder="请选择排查频次"
              style="width: 100%"
              clearable
            >
              <el-option
                v-for="item in inspectFrequencyOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="关联风险点" prop="relatedRiskCode">
            <el-select
              v-model="formData.relatedRiskCode"
              placeholder="可选关联已有风险点"
              style="width: 100%"
              clearable
              filterable
            >
              <el-option
                v-for="item in relatedRiskOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="状态" prop="status">
            <el-radio-group v-model="formData.status">
              <el-radio
                v-for="item in statusOptions"
                :key="item.value"
                :label="item.value"
              >
                {{ item.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </div>
      </div>

      <!-- 关联检查表 -->
      <div class="m-form-section">
        <div class="m-form-section__header">
          <i class="el-icon-d-arrow-right m-form-section__icon" />
          <span>关联检查表</span>
        </div>
        <div class="m-form-section__body">
          <el-form-item label="检查表" class="is-optional-item">
            <div class="m-sheet-toolbar">
              <el-select
                v-model="pendingSheetCode"
                placeholder="请选择检查表"
                filterable
                clearable
                style="width: 360px"
                size="small"
              >
                <el-option
                  v-for="item in checkSheetOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="isSheetSelected(item.value)"
                />
              </el-select>
              <el-button
                type="primary"
                plain
                size="small"
                :disabled="!pendingSheetCode"
                @click="handleAddCheckSheet"
              >
                添加检查表
              </el-button>
            </div>
            <el-table
              :data="formData.checkSheets"
              border
              size="small"
              class="m-sheet-table"
            >
              <el-table-column
                type="index"
                label="序号"
                width="60"
                align="center"
              />
              <el-table-column
                prop="sheetCode"
                label="检查表编号"
                min-width="140"
              />
              <el-table-column
                prop="sheetName"
                label="检查表名称"
                min-width="200"
                show-overflow-tooltip
              />
              <el-table-column
                prop="sheetType"
                label="检查表类型"
                min-width="100"
              />
              <el-table-column label="操作" width="80" align="center">
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    size="small"
                    class="u-danger-text"
                    @click="handleRemoveCheckSheet(scope.$index)"
                  >
                    删除
                  </el-button>
                </template>
              </el-table-column>
              <template slot="empty">
                <div class="m-table-empty">暂未关联检查表，可点击上方添加</div>
              </template>
            </el-table>
          </el-form-item>
        </div>
      </div>
    </el-form>

    <div class="m-form-footer">
      <el-button @click="handleGoBack">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
        >确认</el-button
      >
    </div>

    <space-select-person
      ref="selectPerson"
      :category-hide="['position', 'role', 'device']"
      @get-data="handleGetPerson"
    />
  </page-card>
</template>

<script>
import {
  POINT_TYPE_FORM_OPTIONS,
  ORG_OPTIONS,
  INSPECT_FREQUENCY_OPTIONS,
  POINT_STATUS_OPTIONS,
  RELATED_RISK_OPTIONS,
  AREA_TREE_OPTIONS,
  CHECK_SHEET_SELECT_OPTIONS
} from "./mock/inspection-point-add-mock";

const DEFAULT_FORM = () => ({
  pointName: "",
  pointType: "",
  orgName: "万筑集团",
  areaPath: [],
  areaName: "",
  location: "",
  pointDesc: "",
  pointLeaderId: "",
  pointLeaderName: "",
  rectifyPersonId: "",
  rectifyPersonName: "",
  reviewPersonId: "",
  reviewPersonName: "",
  keySite: false,
  inspectFrequency: "",
  relatedRiskCode: "",
  status: "启用",
  checkSheets: []
});

const PERSON_FIELD_MAP = {
  pointLeader: { id: "pointLeaderId", name: "pointLeaderName" },
  rectifyPerson: { id: "rectifyPersonId", name: "rectifyPersonName" },
  reviewPerson: { id: "reviewPersonId", name: "reviewPersonName" }
};

export default {
  name: "PhEhsInspectionPointAdd",
  data() {
    return {
      submitLoading: false,
      currentPersonField: "",
      pendingSheetCode: "",
      pointTypeOptions: POINT_TYPE_FORM_OPTIONS,
      orgOptions: ORG_OPTIONS,
      inspectFrequencyOptions: INSPECT_FREQUENCY_OPTIONS,
      statusOptions: POINT_STATUS_OPTIONS,
      relatedRiskOptions: RELATED_RISK_OPTIONS,
      areaTreeOptions: AREA_TREE_OPTIONS,
      checkSheetOptions: CHECK_SHEET_SELECT_OPTIONS,
      areaCascaderProps: {
        expandTrigger: "hover",
        value: "value",
        label: "label",
        children: "children"
      },
      formData: DEFAULT_FORM(),
      formRules: {
        pointName: [
          { required: true, message: "请输入巡检点名称", trigger: "blur" }
        ],
        pointType: [
          { required: true, message: "请选择巡检点类型", trigger: "change" }
        ],
        orgName: [
          { required: true, message: "请选择所属单位", trigger: "change" }
        ],
        areaPath: [
          { required: true, message: "请选择所属区域", trigger: "change" }
        ],
        location: [
          { required: true, message: "请输入详细位置", trigger: "blur" }
        ],
        pointLeaderName: [
          { required: true, message: "请选择点位负责人", trigger: "change" }
        ],
        rectifyPersonName: [
          { required: true, message: "请选择隐患整改人", trigger: "change" }
        ],
        keySite: [
          { required: true, message: "请选择是否重点部位", trigger: "change" }
        ],
        status: [{ required: true, message: "请选择状态", trigger: "change" }]
      }
    };
  },
  methods: {
    /**
     * 返回列表（自定义巡检点 Tab）
     */
    handleGoBack() {
      this.$router.push({
        name: "PingHuEhsInspectionPoint",
        query: { tab: "custom" }
      });
    },
    /**
     * 所属区域变更，解析展示名称
     * @param {Array} path - 级联路径
     */
    handleAreaChange(path) {
      if (!path || !path.length) {
        this.formData.areaName = "";
        return;
      }
      const leaf = this.findAreaNode(this.areaTreeOptions, path, 0);
      this.formData.areaName =
        leaf && leaf.leafLabel
          ? leaf.leafLabel
          : this.resolveAreaLabels(path).join("-");
    },
    /**
     * 递归查找区域节点
     */
    findAreaNode(nodes, path, depth) {
      if (!nodes || depth >= path.length) {
        return null;
      }
      const node = nodes.find(n => n.value === path[depth]);
      if (!node) {
        return null;
      }
      if (depth === path.length - 1) {
        return node;
      }
      return this.findAreaNode(node.children, path, depth + 1);
    },
    /**
     * 拼接区域标签
     */
    resolveAreaLabels(path) {
      const labels = [];
      let nodes = this.areaTreeOptions;
      path.forEach(val => {
        const node = (nodes || []).find(n => n.value === val);
        if (node) {
          labels.push(node.label);
          nodes = node.children;
        }
      });
      return labels;
    },
    /**
     * 打开选人弹窗
     * @param {string} field - 人员字段标识
     */
    handleSelectPerson(field) {
      this.currentPersonField = field;
      const map = PERSON_FIELD_MAP[field];
      const users = this.formData[map.id]
        ? [
            {
              type: 0,
              code: this.formData[map.id],
              name: this.formData[map.name]
            }
          ]
        : [];
      this.$refs.selectPerson.openDialog(users);
    },
    /**
     * 选人回调
     * @param {Array} users - 已选人员
     */
    handleGetPerson(users) {
      const map = PERSON_FIELD_MAP[this.currentPersonField];
      if (!map) {
        return;
      }
      if (!users || !users.length) {
        this.formData[map.id] = "";
        this.formData[map.name] = "";
      } else {
        const user = users[0];
        this.formData[map.id] = user.code || user.id || "";
        this.formData[map.name] = user.name || "";
      }
      this.$refs.pointForm.validateField(map.name);
    },
    /**
     * 检查表是否已选
     */
    isSheetSelected(sheetCode) {
      return this.formData.checkSheets.some(
        item => item.sheetCode === sheetCode
      );
    },
    /**
     * 添加关联检查表
     */
    handleAddCheckSheet() {
      const option = this.checkSheetOptions.find(
        item => item.value === this.pendingSheetCode
      );
      if (!option || this.isSheetSelected(option.value)) {
        return;
      }
      this.formData.checkSheets.push({
        sheetCode: option.sheetCode,
        sheetName: option.sheetName,
        sheetType: option.sheetType
      });
      this.pendingSheetCode = "";
    },
    /**
     * 移除关联检查表
     * @param {number} index - 行索引
     */
    handleRemoveCheckSheet(index) {
      this.formData.checkSheets.splice(index, 1);
    },
    /**
     * 提交表单
     */
    handleSubmit() {
      this.$refs.pointForm.validate(valid => {
        if (!valid) {
          return;
        }
        this.$confirm("确认新增该自定义巡检点？", "提示", { type: "warning" })
          .then(() => {
            this.submitLoading = true;
            setTimeout(() => {
              this.submitLoading = false;
              this.$message.success("新增巡检点成功");
              this.handleGoBack();
            }, 400);
          })
          .catch(() => {});
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.inspection-point-add-page {
  .m-point-form {
    max-width: 900px;
    margin: 0 auto;
  }

  .m-form-section {
    margin-bottom: 20px;
    border: 1px solid #e8eef5;
    border-radius: 4px;
    overflow: hidden;
    background: #fff;

    &__header {
      display: flex;
      align-items: center;
      padding: 10px 16px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      background: linear-gradient(90deg, #e8f4ff 0%, #f5faff 100%);
      border-bottom: 1px solid #dce8f5;
    }

    &__icon {
      margin-right: 6px;
      color: #409eff;
      transform: rotate(90deg);
    }

    &__body {
      padding: 20px 24px 8px;
    }
  }

  .m-sheet-toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
  }

  .m-sheet-table {
    width: 100%;
  }

  .m-table-empty {
    padding: 24px 0;
    color: #909399;
    font-size: 13px;
    text-align: center;
  }

  .is-optional-item {
    ::v-deep .el-form-item__label {
      padding-left: 0;
    }
  }

  .u-danger-text {
    color: #f56c6c;
  }

  .m-form-footer {
    max-width: 900px;
    margin: 24px auto 0;
    padding-top: 16px;
    text-align: center;
    border-top: 1px solid #ebeef5;
  }
}
</style>
